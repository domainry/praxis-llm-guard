var Qy = (n) => {
  throw TypeError(n);
};
var Zy = (n, l, a) => l.has(n) || Qy("Cannot " + a);
var Ct = (n, l, a) => (Zy(n, l, "read from private field"), a ? a.call(n) : l.get(n)), Jy = (n, l, a) => l.has(n) ? Qy("Cannot add the same private member more than once") : l instanceof WeakSet ? l.add(n) : l.set(n, a), Sd = (n, l, a, r) => (Zy(n, l, "write to private field"), r ? r.call(n, a) : l.set(n, a), a);
function IE(n, l) {
  for (var a = 0; a < l.length; a++) {
    const r = l[a];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const s in r)
        if (s !== "default" && !(s in n)) {
          const f = Object.getOwnPropertyDescriptor(r, s);
          f && Object.defineProperty(n, s, f.get ? f : {
            enumerable: !0,
            get: () => r[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function cS(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var xd = { exports: {} }, er = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wy;
function BE() {
  if (Wy) return er;
  Wy = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.fragment");
  function a(r, s, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      f = {};
      for (var g in s)
        g !== "key" && (f[g] = s[g]);
    } else f = s;
    return s = f.ref, {
      $$typeof: n,
      type: r,
      key: d,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return er.Fragment = l, er.jsx = a, er.jsxs = a, er;
}
var e0;
function GE() {
  return e0 || (e0 = 1, xd.exports = BE()), xd.exports;
}
var x = GE(), bd = { exports: {} }, tr = {}, wd = { exports: {} }, Cd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var t0;
function qE() {
  return t0 || (t0 = 1, (function(n) {
    function l(k, ne) {
      var X = k.length;
      k.push(ne);
      e: for (; 0 < X; ) {
        var ae = X - 1 >>> 1, W = k[ae];
        if (0 < s(W, ne))
          k[ae] = ne, k[X] = W, X = ae;
        else break e;
      }
    }
    function a(k) {
      return k.length === 0 ? null : k[0];
    }
    function r(k) {
      if (k.length === 0) return null;
      var ne = k[0], X = k.pop();
      if (X !== ne) {
        k[0] = X;
        e: for (var ae = 0, W = k.length, ye = W >>> 1; ae < ye; ) {
          var Me = 2 * (ae + 1) - 1, se = k[Me], A = Me + 1, q = k[A];
          if (0 > s(se, X))
            A < W && 0 > s(q, se) ? (k[ae] = q, k[A] = X, ae = A) : (k[ae] = se, k[Me] = X, ae = Me);
          else if (A < W && 0 > s(q, X))
            k[ae] = q, k[A] = X, ae = A;
          else break e;
        }
      }
      return ne;
    }
    function s(k, ne) {
      var X = k.sortIndex - ne.sortIndex;
      return X !== 0 ? X : k.id - ne.id;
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
    var p = [], h = [], b = 1, y = null, S = 3, E = !1, _ = !1, C = !1, R = !1, T = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function H(k) {
      for (var ne = a(h); ne !== null; ) {
        if (ne.callback === null) r(h);
        else if (ne.startTime <= k)
          r(h), ne.sortIndex = ne.expirationTime, l(p, ne);
        else break;
        ne = a(h);
      }
    }
    function N(k) {
      if (C = !1, H(k), !_)
        if (a(p) !== null)
          _ = !0, U || (U = !0, ie());
        else {
          var ne = a(h);
          ne !== null && pe(N, ne.startTime - k);
        }
    }
    var U = !1, P = -1, G = 5, Q = -1;
    function J() {
      return R ? !0 : !(n.unstable_now() - Q < G);
    }
    function oe() {
      if (R = !1, U) {
        var k = n.unstable_now();
        Q = k;
        var ne = !0;
        try {
          e: {
            _ = !1, C && (C = !1, V(P), P = -1), E = !0;
            var X = S;
            try {
              t: {
                for (H(k), y = a(p); y !== null && !(y.expirationTime > k && J()); ) {
                  var ae = y.callback;
                  if (typeof ae == "function") {
                    y.callback = null, S = y.priorityLevel;
                    var W = ae(
                      y.expirationTime <= k
                    );
                    if (k = n.unstable_now(), typeof W == "function") {
                      y.callback = W, H(k), ne = !0;
                      break t;
                    }
                    y === a(p) && r(p), H(k);
                  } else r(p);
                  y = a(p);
                }
                if (y !== null) ne = !0;
                else {
                  var ye = a(h);
                  ye !== null && pe(
                    N,
                    ye.startTime - k
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              y = null, S = X, E = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? ie() : U = !1;
        }
      }
    }
    var ie;
    if (typeof L == "function")
      ie = function() {
        L(oe);
      };
    else if (typeof MessageChannel < "u") {
      var fe = new MessageChannel(), ge = fe.port2;
      fe.port1.onmessage = oe, ie = function() {
        ge.postMessage(null);
      };
    } else
      ie = function() {
        T(oe, 0);
      };
    function pe(k, ne) {
      P = T(function() {
        k(n.unstable_now());
      }, ne);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(k) {
      k.callback = null;
    }, n.unstable_forceFrameRate = function(k) {
      0 > k || 125 < k ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < k ? Math.floor(1e3 / k) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(k) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = S;
      }
      var X = S;
      S = ne;
      try {
        return k();
      } finally {
        S = X;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(k, ne) {
      switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          k = 3;
      }
      var X = S;
      S = k;
      try {
        return ne();
      } finally {
        S = X;
      }
    }, n.unstable_scheduleCallback = function(k, ne, X) {
      var ae = n.unstable_now();
      switch (typeof X == "object" && X !== null ? (X = X.delay, X = typeof X == "number" && 0 < X ? ae + X : ae) : X = ae, k) {
        case 1:
          var W = -1;
          break;
        case 2:
          W = 250;
          break;
        case 5:
          W = 1073741823;
          break;
        case 4:
          W = 1e4;
          break;
        default:
          W = 5e3;
      }
      return W = X + W, k = {
        id: b++,
        callback: ne,
        priorityLevel: k,
        startTime: X,
        expirationTime: W,
        sortIndex: -1
      }, X > ae ? (k.sortIndex = X, l(h, k), a(p) === null && k === a(h) && (C ? (V(P), P = -1) : C = !0, pe(N, X - ae))) : (k.sortIndex = W, l(p, k), _ || E || (_ = !0, U || (U = !0, ie()))), k;
    }, n.unstable_shouldYield = J, n.unstable_wrapCallback = function(k) {
      var ne = S;
      return function() {
        var X = S;
        S = ne;
        try {
          return k.apply(this, arguments);
        } finally {
          S = X;
        }
      };
    };
  })(Cd)), Cd;
}
var n0;
function FE() {
  return n0 || (n0 = 1, wd.exports = qE()), wd.exports;
}
var Ed = { exports: {} }, Se = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var i0;
function YE() {
  if (i0) return Se;
  i0 = 1;
  var n = Symbol.for("react.transitional.element"), l = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), h = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), y = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), E = Symbol.iterator;
  function _(A) {
    return A === null || typeof A != "object" ? null : (A = E && A[E] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var C = {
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
  function V(A, q, K) {
    this.props = A, this.context = q, this.refs = T, this.updater = K || C;
  }
  V.prototype.isReactComponent = {}, V.prototype.setState = function(A, q) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, q, "setState");
  }, V.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function L() {
  }
  L.prototype = V.prototype;
  function H(A, q, K) {
    this.props = A, this.context = q, this.refs = T, this.updater = K || C;
  }
  var N = H.prototype = new L();
  N.constructor = H, R(N, V.prototype), N.isPureReactComponent = !0;
  var U = Array.isArray;
  function P() {
  }
  var G = { H: null, A: null, T: null, S: null }, Q = Object.prototype.hasOwnProperty;
  function J(A, q, K) {
    var le = K.ref;
    return {
      $$typeof: n,
      type: A,
      key: q,
      ref: le !== void 0 ? le : null,
      props: K
    };
  }
  function oe(A, q) {
    return J(A.type, q, A.props);
  }
  function ie(A) {
    return typeof A == "object" && A !== null && A.$$typeof === n;
  }
  function fe(A) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(K) {
      return q[K];
    });
  }
  var ge = /\/+/g;
  function pe(A, q) {
    return typeof A == "object" && A !== null && A.key != null ? fe("" + A.key) : q.toString(36);
  }
  function k(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(P, P) : (A.status = "pending", A.then(
          function(q) {
            A.status === "pending" && (A.status = "fulfilled", A.value = q);
          },
          function(q) {
            A.status === "pending" && (A.status = "rejected", A.reason = q);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function ne(A, q, K, le, be) {
    var we = typeof A;
    (we === "undefined" || we === "boolean") && (A = null);
    var te = !1;
    if (A === null) te = !0;
    else
      switch (we) {
        case "bigint":
        case "string":
        case "number":
          te = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case n:
            case l:
              te = !0;
              break;
            case b:
              return te = A._init, ne(
                te(A._payload),
                q,
                K,
                le,
                be
              );
          }
      }
    if (te)
      return be = be(A), te = le === "" ? "." + pe(A, 0) : le, U(be) ? (K = "", te != null && (K = te.replace(ge, "$&/") + "/"), ne(be, q, K, "", function(xe) {
        return xe;
      })) : be != null && (ie(be) && (be = oe(
        be,
        K + (be.key == null || A && A.key === be.key ? "" : ("" + be.key).replace(
          ge,
          "$&/"
        ) + "/") + te
      )), q.push(be)), 1;
    te = 0;
    var Z = le === "" ? "." : le + ":";
    if (U(A))
      for (var re = 0; re < A.length; re++)
        le = A[re], we = Z + pe(le, re), te += ne(
          le,
          q,
          K,
          we,
          be
        );
    else if (re = _(A), typeof re == "function")
      for (A = re.call(A), re = 0; !(le = A.next()).done; )
        le = le.value, we = Z + pe(le, re++), te += ne(
          le,
          q,
          K,
          we,
          be
        );
    else if (we === "object") {
      if (typeof A.then == "function")
        return ne(
          k(A),
          q,
          K,
          le,
          be
        );
      throw q = String(A), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return te;
  }
  function X(A, q, K) {
    if (A == null) return A;
    var le = [], be = 0;
    return ne(A, le, "", "", function(we) {
      return q.call(K, we, be++);
    }), le;
  }
  function ae(A) {
    if (A._status === -1) {
      var q = A._result, K = q();
      K.then(
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = le, K.status === void 0 && (K.status = "fulfilled", K.value = le));
        },
        function(le) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = le, K.status === void 0 && (K.status = "rejected", K.reason = le));
        }
      ), A._status === -1 && (A._status = 0, A._result = K);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var W = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  };
  function ye(A) {
    var q = G.T, K = {};
    K.types = q !== null ? q.types : null, G.T = K;
    try {
      var le = A(), be = G.S;
      be !== null && be(K, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(P, W);
    } catch (we) {
      W(we);
    } finally {
      q !== null && K.types !== null && (q.types = K.types), G.T = q;
    }
  }
  function Me(A) {
    var q = G.T;
    if (q !== null) {
      var K = q.types;
      K === null ? q.types = [A] : K.indexOf(A) === -1 && K.push(A);
    } else ye(Me.bind(null, A));
  }
  var se = {
    map: X,
    forEach: function(A, q, K) {
      X(
        A,
        function() {
          q.apply(this, arguments);
        },
        K
      );
    },
    count: function(A) {
      var q = 0;
      return X(A, function() {
        q++;
      }), q;
    },
    toArray: function(A) {
      return X(A, function(q) {
        return q;
      }) || [];
    },
    only: function(A) {
      if (!ie(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return Se.Activity = y, Se.Children = se, Se.Component = V, Se.Fragment = a, Se.Profiler = s, Se.PureComponent = H, Se.StrictMode = r, Se.Suspense = p, Se.ViewTransition = S, Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, Se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return G.H.useMemoCache(A);
    }
  }, Se.addTransitionType = Me, Se.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, Se.cacheSignal = function() {
    return null;
  }, Se.cloneElement = function(A, q, K) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var le = R({}, A.props), be = A.key;
    if (q != null)
      for (we in q.key !== void 0 && (be = "" + q.key), q)
        !Q.call(q, we) || we === "key" || we === "__self" || we === "__source" || we === "ref" && q.ref === void 0 || (le[we] = q[we]);
    var we = arguments.length - 2;
    if (we === 1) le.children = K;
    else if (1 < we) {
      for (var te = Array(we), Z = 0; Z < we; Z++)
        te[Z] = arguments[Z + 2];
      le.children = te;
    }
    return J(A.type, be, le);
  }, Se.createContext = function(A) {
    return A = {
      $$typeof: d,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: f,
      _context: A
    }, A;
  }, Se.createElement = function(A, q, K) {
    var le, be = {}, we = null;
    if (q != null)
      for (le in q.key !== void 0 && (we = "" + q.key), q)
        Q.call(q, le) && le !== "key" && le !== "__self" && le !== "__source" && (be[le] = q[le]);
    var te = arguments.length - 2;
    if (te === 1) be.children = K;
    else if (1 < te) {
      for (var Z = Array(te), re = 0; re < te; re++)
        Z[re] = arguments[re + 2];
      be.children = Z;
    }
    if (A && A.defaultProps)
      for (le in te = A.defaultProps, te)
        be[le] === void 0 && (be[le] = te[le]);
    return J(A, we, be);
  }, Se.createRef = function() {
    return { current: null };
  }, Se.forwardRef = function(A) {
    return { $$typeof: g, render: A };
  }, Se.isValidElement = ie, Se.lazy = function(A) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: A },
      _init: ae
    };
  }, Se.memo = function(A, q) {
    return {
      $$typeof: h,
      type: A,
      compare: q === void 0 ? null : q
    };
  }, Se.startTransition = ye, Se.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, Se.use = function(A) {
    return G.H.use(A);
  }, Se.useActionState = function(A, q, K) {
    return G.H.useActionState(A, q, K);
  }, Se.useCallback = function(A, q) {
    return G.H.useCallback(A, q);
  }, Se.useContext = function(A) {
    return G.H.useContext(A);
  }, Se.useDebugValue = function() {
  }, Se.useDeferredValue = function(A, q) {
    return G.H.useDeferredValue(A, q);
  }, Se.useEffect = function(A, q) {
    return G.H.useEffect(A, q);
  }, Se.useEffectEvent = function(A) {
    return G.H.useEffectEvent(A);
  }, Se.useId = function() {
    return G.H.useId();
  }, Se.useImperativeHandle = function(A, q, K) {
    return G.H.useImperativeHandle(A, q, K);
  }, Se.useInsertionEffect = function(A, q) {
    return G.H.useInsertionEffect(A, q);
  }, Se.useLayoutEffect = function(A, q) {
    return G.H.useLayoutEffect(A, q);
  }, Se.useMemo = function(A, q) {
    return G.H.useMemo(A, q);
  }, Se.useOptimistic = function(A, q) {
    return G.H.useOptimistic(A, q);
  }, Se.useReducer = function(A, q, K) {
    return G.H.useReducer(A, q, K);
  }, Se.useRef = function(A) {
    return G.H.useRef(A);
  }, Se.useState = function(A) {
    return G.H.useState(A);
  }, Se.useSyncExternalStore = function(A, q, K) {
    return G.H.useSyncExternalStore(
      A,
      q,
      K
    );
  }, Se.useTransition = function() {
    return G.H.useTransition();
  }, Se.version = "19.3.1", Se;
}
var l0;
function _g() {
  return l0 || (l0 = 1, Ed.exports = YE()), Ed.exports;
}
var _d = { exports: {} }, Et = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var o0;
function kE() {
  if (o0) return Et;
  o0 = 1;
  var n = _g();
  function l(b) {
    var y = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      y += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        y += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + b + "; visit " + y + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function a() {
  }
  var r = {
    d: {
      f: a,
      r: function() {
        throw Error(l(522));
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
  }, s = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function g(b, y, S) {
    var E = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: E == null ? null : E === d ? d : "" + E,
      children: b,
      containerInfo: y,
      implementation: S
    };
  }
  var p = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function h(b, y) {
    if (b === "font") return "";
    if (typeof y == "string")
      return y === "use-credentials" ? y : "";
  }
  return Et.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Et.browser = function(b) {
    return { $$typeof: f, _reason: b };
  }, Et.createPortal = function(b, y) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!y || y.nodeType !== 1 && y.nodeType !== 9 && y.nodeType !== 11)
      throw Error(l(299));
    return g(b, y, null, S);
  }, Et.flushSync = function(b) {
    var y = p.T, S = r.p;
    try {
      if (p.T = null, r.p = 2, b) return b();
    } finally {
      p.T = y, r.p = S, r.d.f();
    }
  }, Et.preconnect = function(b, y) {
    typeof b == "string" && (y ? (y = y.crossOrigin, y = typeof y == "string" ? y === "use-credentials" ? y : "" : void 0) : y = null, r.d.C(b, y));
  }, Et.prefetchDNS = function(b) {
    typeof b == "string" && r.d.D(b);
  }, Et.preinit = function(b, y) {
    if (typeof b == "string" && y && typeof y.as == "string") {
      var S = y.as, E = h(S, y.crossOrigin), _ = typeof y.integrity == "string" ? y.integrity : void 0, C = typeof y.fetchPriority == "string" ? y.fetchPriority : void 0;
      S === "style" ? r.d.S(
        b,
        typeof y.precedence == "string" ? y.precedence : void 0,
        {
          crossOrigin: E,
          integrity: _,
          fetchPriority: C
        }
      ) : S === "script" && r.d.X(b, {
        crossOrigin: E,
        integrity: _,
        fetchPriority: C,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0
      });
    }
  }, Et.preinitModule = function(b, y) {
    if (typeof b == "string")
      if (typeof y == "object" && y !== null) {
        if (y.as == null || y.as === "script") {
          var S = h(
            y.as,
            y.crossOrigin
          );
          r.d.M(b, {
            crossOrigin: S,
            integrity: typeof y.integrity == "string" ? y.integrity : void 0,
            nonce: typeof y.nonce == "string" ? y.nonce : void 0,
            fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
          });
        }
      } else y == null && r.d.M(b);
  }, Et.preload = function(b, y) {
    if (typeof b == "string" && typeof y == "object" && y !== null && typeof y.as == "string") {
      var S = y.as, E = h(S, y.crossOrigin);
      r.d.L(b, S, {
        crossOrigin: E,
        integrity: typeof y.integrity == "string" ? y.integrity : void 0,
        nonce: typeof y.nonce == "string" ? y.nonce : void 0,
        type: typeof y.type == "string" ? y.type : void 0,
        fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0,
        referrerPolicy: typeof y.referrerPolicy == "string" ? y.referrerPolicy : void 0,
        imageSrcSet: typeof y.imageSrcSet == "string" ? y.imageSrcSet : void 0,
        imageSizes: typeof y.imageSizes == "string" ? y.imageSizes : void 0,
        media: typeof y.media == "string" ? y.media : void 0
      });
    }
  }, Et.preloadModule = function(b, y) {
    if (typeof b == "string")
      if (y) {
        var S = h(y.as, y.crossOrigin);
        r.d.m(b, {
          as: typeof y.as == "string" && y.as !== "script" ? y.as : void 0,
          crossOrigin: S,
          integrity: typeof y.integrity == "string" ? y.integrity : void 0,
          nonce: typeof y.nonce == "string" ? y.nonce : void 0,
          fetchPriority: typeof y.fetchPriority == "string" ? y.fetchPriority : void 0
        });
      } else r.d.m(b);
  }, Et.requestFormReset = function(b) {
    r.d.r(b);
  }, Et.unstable_batchedUpdates = function(b, y) {
    return b(y);
  }, Et.useFormState = function(b, y, S) {
    return p.H.useFormState(b, y, S);
  }, Et.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Et.version = "19.3.1", Et;
}
var a0;
function fS() {
  if (a0) return _d.exports;
  a0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), _d.exports = kE(), _d.exports;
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
var r0;
function XE() {
  if (r0) return tr;
  r0 = 1;
  var n = FE(), l = _g(), a = fS();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var i = 2; i < arguments.length; i++)
        t += "&args[]=" + encodeURIComponent(arguments[i]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, i = t; i && !i.alternate; )
      t = i, (t.flags & 4098) !== 0 && (e = t.return), i = t.return;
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
  function h(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var i = e, o = t; ; ) {
      var u = i.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (o = u.return, o !== null) {
          i = o;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === i) return p(u), e;
          if (c === o) return p(u), t;
          c = c.sibling;
        }
        throw Error(r(188));
      }
      if (i.return !== o.return) i = u, o = c;
      else {
        for (var m = !1, w = u.child; w; ) {
          if (w === i) {
            m = !0, i = u, o = c;
            break;
          }
          if (w === o) {
            m = !0, o = u, i = c;
            break;
          }
          w = w.sibling;
        }
        if (!m) {
          for (w = c.child; w; ) {
            if (w === i) {
              m = !0, i = c, o = u;
              break;
            }
            if (w === o) {
              m = !0, o = c, i = u;
              break;
            }
            w = w.sibling;
          }
          if (!m) throw Error(r(189));
        }
      }
      if (i.alternate !== o) throw Error(r(190));
    }
    if (i.tag !== 3) throw Error(r(188));
    return i.stateNode.current === i ? e : t;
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
  function y(e, t, i, o, u, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && i(e, o, u, c) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && y(
        e.child,
        t,
        i,
        o,
        u,
        c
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
  function E(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function _(e) {
    var t = [null, null], i = S(e);
    return i === null || C(
      t,
      e,
      i.child,
      { foundSelf: !1 }
    ), t;
  }
  function C(e, t, i, o) {
    for (; i !== null; ) {
      if (i === t) o.foundSelf = !0;
      else if (i.tag === 5 || i.tag === 27 || i.tag === 6) {
        if (o.foundSelf) return e[1] = i, !0;
        e[0] = i;
      } else if ((i.tag !== 22 || i.memoizedState === null) && C(
        e,
        t,
        i.child,
        o
      ))
        return !0;
      i = i.sibling;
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
  var T = null, V = null;
  function L(e, t, i) {
    return e === i ? !0 : e === t ? (T = e, !0) : !1;
  }
  function H(e, t, i) {
    return e === i ? (V = e, !1) : e === t ? (V !== null && (T = e), !0) : !1;
  }
  function N(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function U(e, t, i) {
    for (var o = 0, u = e; u; u = i(u)) o++;
    u = 0;
    for (var c = t; c; c = i(c)) u++;
    for (; 0 < o - u; ) e = i(e), o--;
    for (; 0 < u - o; ) t = i(t), u--;
    for (; o--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = i(e), t = i(t);
    }
    return null;
  }
  var P = Object.assign, G = Symbol.for("react.element"), Q = Symbol.for("react.transitional.element"), J = Symbol.for("react.portal"), oe = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), fe = Symbol.for("react.profiler"), ge = Symbol.for("react.consumer"), pe = Symbol.for("react.context"), k = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), X = Symbol.for("react.suspense_list"), ae = Symbol.for("react.memo"), W = Symbol.for("react.lazy"), ye = Symbol.for("react.activity"), Me = Symbol.for("react.legacy_hidden"), se = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), q = Symbol.for("react.recoverable"), K = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = K && e[K] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function we(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oe:
        return "Fragment";
      case fe:
        return "Profiler";
      case ie:
        return "StrictMode";
      case ne:
        return "Suspense";
      case X:
        return "SuspenseList";
      case ye:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case J:
          return "Portal";
        case pe:
          return e.displayName || "Context";
        case ge:
          return (e._context.displayName || "Context") + ".Consumer";
        case k:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ae:
          return t = e.displayName || null, t !== null ? t : we(e.type) || "Memo";
        case W:
          t = e._payload, e = e._init;
          try {
            return we(e(t));
          } catch {
          }
      }
    return null;
  }
  var te = Array.isArray, Z = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, xe = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Ae = -1;
  function dt(e) {
    return { current: e };
  }
  function ke(e) {
    0 > Ae || (e.current = Re[Ae], Re[Ae] = null, Ae--);
  }
  function je(e, t) {
    Ae++, Re[Ae] = e.current, e.current = t;
  }
  var an = dt(null), bl = dt(null), Nn = dt(null), li = dt(null);
  function pr(e, t) {
    switch (je(Nn, t), je(bl, e), je(an, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? oy(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = oy(t), e = ay(t, e);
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
    ke(an), je(an, e);
  }
  function io() {
    ke(an), ke(bl), ke(Nn);
  }
  function Us(e) {
    var t = e.memoizedState;
    t !== null && (Fo._currentValue = t.memoizedState, je(li, e)), t = an.current;
    var i = ay(t, e.type);
    t !== i && (je(bl, e), je(an, i));
  }
  function mr(e) {
    bl.current === e && (ke(an), ke(bl)), li.current === e && (ke(li), Fo._currentValue = xe);
  }
  var $s, Rp;
  function Pi(e) {
    if ($s === void 0)
      try {
        throw Error();
      } catch (i) {
        var t = i.stack.trim().match(/\n( *(at )?)/);
        $s = t && t[1] || "", Rp = -1 < i.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + $s + e + Rp;
  }
  var Vs = !1;
  function Is(e, t) {
    if (!e || Vs) return "";
    Vs = !0;
    var i = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var o = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Y = function() {
                throw Error();
              };
              if (Object.defineProperty(Y.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Y, []);
                } catch (ee) {
                  var M = ee;
                }
                Reflect.construct(e, [], Y);
              } else {
                try {
                  Y.call();
                } catch (ee) {
                  M = ee;
                }
                Y = !1;
                try {
                  var I = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), Y = !0, new e();
                } finally {
                  Y && (I !== void 0 ? Object.defineProperty(e.prototype, "props", I) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ee) {
                M = ee;
              }
              (Y = e()) && typeof Y.catch == "function" && Y.catch(function() {
              });
            }
          } catch (ee) {
            if (ee && M && typeof ee.stack == "string")
              return [ee.stack, M.stack];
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
      var c = o.DetermineComponentFrameRoot(), m = c[0], w = c[1];
      if (m && w) {
        var O = m.split(`
`), j = w.split(`
`);
        for (u = o = 0; o < O.length && !O[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; u < j.length && !j[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (o === O.length || u === j.length)
          for (o = O.length - 1, u = j.length - 1; 1 <= o && 0 <= u && O[o] !== j[u]; )
            u--;
        for (; 1 <= o && 0 <= u; o--, u--)
          if (O[o] !== j[u]) {
            if (o !== 1 || u !== 1)
              do
                if (o--, u--, 0 > u || O[o] !== j[u]) {
                  var B = `
` + O[o].replace(" at new ", " at ");
                  return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)), B;
                }
              while (1 <= o && 0 <= u);
            break;
          }
      }
    } finally {
      Vs = !1, Error.prepareStackTrace = i;
    }
    return (i = e ? e.displayName || e.name : "") ? Pi(i) : "";
  }
  function Fw(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Pi(e.type);
      case 16:
        return Pi("Lazy");
      case 13:
        return e.child !== t && t !== null ? Pi("Suspense Fallback") : Pi("Suspense");
      case 19:
        return Pi("SuspenseList");
      case 0:
      case 15:
        return Is(e.type, !1);
      case 11:
        return Is(e.type.render, !1);
      case 1:
        return Is(e.type, !0);
      case 31:
        return Pi("Activity");
      case 30:
        return Pi("ViewTransition");
      default:
        return "";
    }
  }
  function Tp(e) {
    try {
      var t = "", i = null;
      do
        t += Fw(e, i), i = e, e = e.return;
      while (e);
      return t;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var Bs = Object.prototype.hasOwnProperty, Gs = n.unstable_scheduleCallback, qs = n.unstable_cancelCallback, Yw = n.unstable_shouldYield, kw = n.unstable_requestPaint, Gt = n.unstable_now, Xw = n.unstable_getCurrentPriorityLevel, Op = n.unstable_ImmediatePriority, Ap = n.unstable_UserBlockingPriority, vr = n.unstable_NormalPriority, Kw = n.unstable_LowPriority, Dp = n.unstable_IdlePriority, Qw = n.log, Zw = n.unstable_setDisableYieldValue, ra = null, qt = null;
  function Ui(e) {
    if (typeof Qw == "function" && Zw(e), qt && typeof qt.setStrictMode == "function")
      try {
        qt.setStrictMode(ra, e);
      } catch {
      }
  }
  var Ft = Math.clz32 ? Math.clz32 : e1, Jw = Math.log, Ww = Math.LN2;
  function e1(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Jw(e) / Ww | 0) | 0;
  }
  var hr = 256, yr = 262144, Sr = 4194304;
  function wl(e) {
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
  function xr(e, t, i) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var u = 0, c = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var w = o & 134217727;
    return w !== 0 ? (o = w & ~c, o !== 0 ? u = wl(o) : (m &= w, m !== 0 ? u = wl(m) : i || (i = w & ~e, i !== 0 && (u = wl(i))))) : (w = o & ~c, w !== 0 ? u = wl(w) : m !== 0 ? u = wl(m) : i || (i = o & ~e, i !== 0 && (u = wl(i)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, i = t & -t, c >= i || c === 32 && (i & 4194048) !== 0) ? t : u;
  }
  function ua(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Np(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var i = e.entangledLanes;
    if (i !== 0)
      for (e = e.entanglements, i &= t; 0 < i; ) {
        var o = 31 - Ft(i), u = 1 << o;
        t |= e[o], i &= ~u;
      }
    return t;
  }
  function t1(e, t) {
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
  function Mp() {
    var e = Sr;
    return Sr <<= 1, (Sr & 62914560) === 0 && (Sr = 4194304), e;
  }
  function Fs(e) {
    for (var t = [], i = 0; 31 > i; i++) t.push(e);
    return t;
  }
  function sa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function n1(e, t, i, o, u, c) {
    var m = e.pendingLanes;
    e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= i, e.entangledLanes &= i, e.errorRecoveryDisabledLanes &= i, e.shellSuspendCounter = 0;
    var w = e.entanglements, O = e.expirationTimes, j = e.hiddenUpdates;
    for (i = m & ~i; 0 < i; ) {
      var B = 31 - Ft(i), Y = 1 << B;
      w[B] = 0, O[B] = -1;
      var M = j[B];
      if (M !== null)
        for (j[B] = null, B = 0; B < M.length; B++) {
          var I = M[B];
          I !== null && (I.lane &= -536870913);
        }
      i &= ~Y;
    }
    o !== 0 && zp(e, o, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(m & ~t));
  }
  function zp(e, t, i) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var o = 31 - Ft(t);
    e.entangledLanes |= t, e.entanglements[o] = e.entanglements[o] | 1073741824 | i & 261930;
  }
  function jp(e, t) {
    var i = e.entangledLanes |= t;
    for (e = e.entanglements; i; ) {
      var o = 31 - Ft(i), u = 1 << o;
      u & t | e[o] & t && (e[o] |= t), i &= ~u;
    }
  }
  function Lp(e, t) {
    var i = t & -t;
    return i = (i & 42) !== 0 ? 1 : Ys(i), (i & (e.suspendedLanes | t)) !== 0 ? 0 : i;
  }
  function Ys(e) {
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
  function ks(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Hp() {
    var e = re.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Gy(e.type));
  }
  function Pp(e, t) {
    var i = re.p;
    try {
      return re.p = e, t();
    } finally {
      re.p = i;
    }
  }
  var oi = Math.random().toString(36).slice(2), ht = "__reactFiber$" + oi, zt = "__reactProps$" + oi, lo = "__reactContainer$" + oi, Up = "__reactEvents$" + oi, i1 = "__reactListeners$" + oi, l1 = "__reactHandles$" + oi, $p = "__reactResources$" + oi, ca = "__reactMarker$" + oi, br = "__reactLoad$" + oi;
  function wr(e) {
    delete e[ht], delete e[zt], delete e[i1], delete e[l1];
  }
  function Cl(e) {
    var t;
    if (t = e[ht]) return t;
    for (var i = e.parentNode; i; ) {
      if (t = i[lo] || i[ht]) {
        if (i = t.alternate, t.child !== null || i !== null && i.child !== null)
          for (e = Cy(e); e !== null; ) {
            if (i = e[ht]) return i;
            e = Cy(e);
          }
        return t;
      }
      e = i, i = e.parentNode;
    }
    return null;
  }
  function oo(e) {
    if (e = e[ht] || e[lo]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function fa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ao(e) {
    var t = e[$p];
    return t || (t = e[$p] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function gt(e) {
    e[ca] = !0;
  }
  function Vp(e) {
    e[br] = void 0;
  }
  var Ip = /* @__PURE__ */ new Set(), Bp = {};
  function El(e, t) {
    ro(e, t), ro(e + "Capture", t);
  }
  function ro(e, t) {
    for (Bp[e] = t, e = 0; e < t.length; e++)
      Ip.add(t[e]);
  }
  var o1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Gp = {}, qp = {};
  function a1(e) {
    return Bs.call(qp, e) ? !0 : Bs.call(Gp, e) ? !1 : o1.test(e) ? qp[e] = !0 : (Gp[e] = !0, !1);
  }
  var Le = !1;
  function Fp() {
    var e = Le;
    return Le = !1, e;
  }
  function Cr(e, t, i) {
    if (a1(t))
      if (i === null) e.removeAttribute(t);
      else {
        switch (typeof i) {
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
        e.setAttribute(t, i);
      }
  }
  function Er(e, t, i) {
    if (i === null) e.removeAttribute(t);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, i);
    }
  }
  function ai(e, t, i, o) {
    if (o === null) e.removeAttribute(i);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(i);
          return;
      }
      e.setAttributeNS(t, i, o);
    }
  }
  function Yt(e) {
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
  function Yp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function r1(e, t, i) {
    var o = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var u = o.get, c = o.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          i = "" + m, c.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return i;
        },
        setValue: function(m) {
          i = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Xs(e) {
    if (!e._valueTracker) {
      var t = Yp(e) ? "checked" : "value";
      e._valueTracker = r1(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function kp(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var i = t.getValue(), o = "";
    return e && (o = Yp(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== i ? (t.setValue(e), !0) : !1;
  }
  var u1 = /[\n"\\]/g;
  function rn(e) {
    return e.replace(
      u1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ks(e, t, i, o, u, c, m, w) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Yt(t)) : e.value !== "" + Yt(t) && (e.value = "" + Yt(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? Qs(e, Yt(e.value)) : Qs(e, Yt(t)) : i != null ? Qs(e, Yt(i)) : o != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), w != null && typeof w != "function" && typeof w != "symbol" && typeof w != "boolean" ? e.name = "" + Yt(w) : e.removeAttribute("name");
  }
  function Xp(e, t, i, o, u, c, m, w) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || i != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Xs(e);
        return;
      }
      i = i != null ? "" + Yt(i) : "", t = t != null ? "" + Yt(t) : i, w || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = o ?? u, o = typeof o != "function" && typeof o != "symbol" && !!o, e.checked = w ? e.checked : !!o, e.defaultChecked = !!o, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), Xs(e);
  }
  function Qs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function uo(e, t, i, o) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < i.length; u++)
        t["$" + i[u]] = !0;
      for (i = 0; i < e.length; i++)
        u = t.hasOwnProperty("$" + e[i].value), e[i].selected !== u && (e[i].selected = u), u && o && (e[i].defaultSelected = !0);
    } else {
      for (i = "" + Yt(i), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === i) {
          e[u].selected = !0, o && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Kp(e, t, i) {
    if (t != null && (t = "" + Yt(t), t !== e.value && (e.value = t), i == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = i != null ? "" + Yt(i) : "";
  }
  function Qp(e, t, i, o) {
    if (t == null) {
      if (o != null) {
        if (i != null) throw Error(r(92));
        if (te(o)) {
          if (1 < o.length) throw Error(r(93));
          o = o[0];
        }
        i = o;
      }
      i == null && (i = ""), t = i;
    }
    i = Yt(t), e.defaultValue = i, o = e.textContent, o === i && o !== "" && o !== null && (e.value = o), Xs(e);
  }
  function so(e, t) {
    if (t) {
      var i = e.firstChild;
      if (i && i === e.lastChild && i.nodeType === 3) {
        i.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var s1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Zp(e, t, i) {
    var o = t.indexOf("--") === 0;
    i == null || typeof i == "boolean" || i === "" ? o ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : o ? e.setProperty(t, i) : typeof i != "number" || i === 0 || s1.has(t) ? t === "float" ? e.cssFloat = i : e[t] = ("" + i).trim() : e[t] = i + "px";
  }
  function Jp(e, t, i) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, i != null) {
      for (var o in i)
        !i.hasOwnProperty(o) || t != null && t.hasOwnProperty(o) || (o.indexOf("--") === 0 ? e.setProperty(o, "") : o === "float" ? e.cssFloat = "" : e[o] = "", Le = !0);
      for (var u in t)
        o = t[u], t.hasOwnProperty(u) && i[u] !== o && (Zp(e, u, o), Le = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && Zp(e, c, t[c]);
  }
  function Zs(e) {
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
  var c1 = /* @__PURE__ */ new Map([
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
  ]), f1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function _r(e) {
    return f1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Mn() {
  }
  var Js = null;
  function Ws(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var co = null, fo = null;
  function Wp(e) {
    var t = oo(e);
    if (t && (e = t.stateNode)) {
      var i = e[zt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ks(
            e,
            i.value,
            i.defaultValue,
            i.defaultValue,
            i.checked,
            i.defaultChecked,
            i.type,
            i.name
          ), t = i.name, i.type === "radio" && t != null) {
            for (i = e; i.parentNode; ) i = i.parentNode;
            for (i = i.querySelectorAll(
              'input[name="' + rn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < i.length; t++) {
              var o = i[t];
              if (o !== e && o.form === e.form) {
                var u = o[zt] || null;
                if (!u) throw Error(r(90));
                Ks(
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
            for (t = 0; t < i.length; t++)
              o = i[t], o.form === e.form && kp(o);
          }
          break e;
        case "textarea":
          Kp(e, i.value, i.defaultValue);
          break e;
        case "select":
          t = i.value, t != null && uo(e, !!i.multiple, t, !1);
      }
    }
  }
  var ec = !1;
  function em(e, t, i) {
    if (ec) return e(t, i);
    ec = !0;
    try {
      var o = e(t);
      return o;
    } finally {
      if (ec = !1, (co !== null || fo !== null) && (_u(), co && (t = co, e = fo, fo = co = null, Wp(t), e)))
        for (t = 0; t < e.length; t++) Wp(e[t]);
    }
  }
  function da(e, t) {
    var i = e.stateNode;
    if (i === null) return null;
    var o = i[zt] || null;
    if (o === null) return null;
    i = o[t];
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
    if (i && typeof i != "function")
      throw Error(
        r(231, t, typeof i)
      );
    return i;
  }
  var ri = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tc = !1;
  if (ri)
    try {
      var ga = {};
      Object.defineProperty(ga, "passive", {
        get: function() {
          tc = !0;
        }
      }), window.addEventListener("test", ga, ga), window.removeEventListener("test", ga, ga);
    } catch {
      tc = !1;
    }
  var $i = null, nc = null, Rr = null;
  function tm() {
    if (Rr) return Rr;
    var e, t = nc, i = t.length, o, u = "value" in $i ? $i.value : $i.textContent, c = u.length;
    for (e = 0; e < i && t[e] === u[e]; e++) ;
    var m = i - e;
    for (o = 1; o <= m && t[i - o] === u[c - o]; o++) ;
    return Rr = u.slice(e, 1 < o ? 1 - o : void 0);
  }
  function Tr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Or() {
    return !0;
  }
  function nm() {
    return !1;
  }
  function Tt(e) {
    function t(i, o, u, c, m) {
      this._reactName = i, this._targetInst = u, this.type = o, this.nativeEvent = c, this.target = m, this.currentTarget = null;
      for (var w in e)
        e.hasOwnProperty(w) && (i = e[w], this[w] = i ? i(c) : c[w]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Or : nm, this.isPropagationStopped = nm, this;
    }
    return P(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var i = this.nativeEvent;
        i && (i.preventDefault ? i.preventDefault() : typeof i.returnValue != "unknown" && (i.returnValue = !1), this.isDefaultPrevented = Or);
      },
      stopPropagation: function() {
        var i = this.nativeEvent;
        i && (i.stopPropagation ? i.stopPropagation() : typeof i.cancelBubble != "unknown" && (i.cancelBubble = !0), this.isPropagationStopped = Or);
      },
      persist: function() {
      },
      isPersistent: Or
    }), t;
  }
  var Vi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ar = Tt(Vi), pa = P({}, Vi, { view: 0, detail: 0 }), d1 = Tt(pa), ic, lc, ma, Dr = P({}, pa, {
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
    getModifierState: ac,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== ma && (ma && e.type === "mousemove" ? (ic = e.screenX - ma.screenX, lc = e.screenY - ma.screenY) : lc = ic = 0, ma = e), ic);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : lc;
    }
  }), im = Tt(Dr), g1 = P({}, Dr, { dataTransfer: 0 }), p1 = Tt(g1), m1 = P({}, pa, { relatedTarget: 0 }), oc = Tt(m1), v1 = P({}, Vi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), h1 = Tt(v1), y1 = P({}, Vi, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), S1 = Tt(y1), x1 = P({}, Vi, { data: 0 }), lm = Tt(x1), b1 = {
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
  }, w1 = {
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
  }, C1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function E1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = C1[e]) ? !!t[e] : !1;
  }
  function ac() {
    return E1;
  }
  var _1 = P({}, pa, {
    key: function(e) {
      if (e.key) {
        var t = b1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Tr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? w1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ac,
    charCode: function(e) {
      return e.type === "keypress" ? Tr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Tr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), R1 = Tt(_1), T1 = P({}, Dr, {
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
  }), om = Tt(T1), O1 = P({}, Vi, { submitter: 0 }), A1 = Tt(O1), D1 = P({}, pa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ac
  }), N1 = Tt(D1), M1 = P({}, Vi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), z1 = Tt(M1), j1 = P({}, Dr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), L1 = Tt(j1), H1 = P({}, Vi, {
    newState: 0,
    oldState: 0,
    source: 0
  }), P1 = Tt(H1), U1 = [9, 13, 27, 32], rc = ri && "CompositionEvent" in window, va = null;
  ri && "documentMode" in document && (va = document.documentMode);
  var $1 = ri && "TextEvent" in window && !va, am = ri && (!rc || va && 8 < va && 11 >= va), rm = " ", um = !1;
  function sm(e, t) {
    switch (e) {
      case "keyup":
        return U1.indexOf(t.keyCode) !== -1;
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
  function cm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var go = !1;
  function V1(e, t) {
    switch (e) {
      case "compositionend":
        return cm(t);
      case "keypress":
        return t.which !== 32 ? null : (um = !0, rm);
      case "textInput":
        return e = t.data, e === rm && um ? null : e;
      default:
        return null;
    }
  }
  function I1(e, t) {
    if (go)
      return e === "compositionend" || !rc && sm(e, t) ? (e = tm(), Rr = nc = $i = null, go = !1, e) : null;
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
        return am && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var B1 = {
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
  function fm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!B1[e.type] : t === "textarea";
  }
  function dm(e, t, i, o) {
    co ? fo ? fo.push(o) : fo = [o] : co = o, t = Nu(t, "onChange"), 0 < t.length && (i = new Ar(
      "onChange",
      "change",
      null,
      i,
      o
    ), e.push({ event: i, listeners: t }));
  }
  var ha = null, ya = null;
  function G1(e) {
    Wh(e, 0);
  }
  function Nr(e) {
    var t = fa(e);
    if (kp(t)) return e;
  }
  function gm(e, t) {
    if (e === "change") return t;
  }
  var pm = !1;
  if (ri) {
    var uc;
    if (ri) {
      var sc = "oninput" in document;
      if (!sc) {
        var mm = document.createElement("div");
        mm.setAttribute("oninput", "return;"), sc = typeof mm.oninput == "function";
      }
      uc = sc;
    } else uc = !1;
    pm = uc && (!document.documentMode || 9 < document.documentMode);
  }
  function vm() {
    ha && (ha.detachEvent("onpropertychange", hm), ya = ha = null);
  }
  function hm(e) {
    if (e.propertyName === "value" && Nr(ya)) {
      var t = [];
      dm(
        t,
        ya,
        e,
        Ws(e)
      ), em(G1, t);
    }
  }
  function q1(e, t, i) {
    e === "focusin" ? (vm(), ha = t, ya = i, ha.attachEvent("onpropertychange", hm)) : e === "focusout" && vm();
  }
  function F1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Nr(ya);
  }
  function Y1(e, t) {
    if (e === "click") return Nr(t);
  }
  function k1(e, t) {
    if (e === "input" || e === "change")
      return Nr(t);
  }
  function X1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var kt = typeof Object.is == "function" ? Object.is : X1;
  function Sa(e, t) {
    if (kt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var i = Object.keys(e), o = Object.keys(t);
    if (i.length !== o.length) return !1;
    for (o = 0; o < i.length; o++) {
      var u = i[o];
      if (!Bs.call(t, u) || !kt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function cc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function ym(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Sm(e, t) {
    var i = ym(e);
    e = 0;
    for (var o; i; ) {
      if (i.nodeType === 3) {
        if (o = e + i.textContent.length, e <= t && o >= t)
          return { node: i, offset: t - e };
        e = o;
      }
      e: {
        for (; i; ) {
          if (i.nextSibling) {
            i = i.nextSibling;
            break e;
          }
          i = i.parentNode;
        }
        i = void 0;
      }
      i = ym(i);
    }
  }
  function xm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function bm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = cc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var i = typeof t.contentWindow.location.href == "string";
      } catch {
        i = !1;
      }
      if (i) e = t.contentWindow;
      else break;
      t = cc(e.document);
    }
    return t;
  }
  function fc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var K1 = ri && "documentMode" in document && 11 >= document.documentMode, po = null, dc = null, xa = null, gc = !1;
  function wm(e, t, i) {
    var o = i.window === i ? i.document : i.nodeType === 9 ? i : i.ownerDocument;
    gc || po == null || po !== cc(o) || (o = po, "selectionStart" in o && fc(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), xa && Sa(xa, o) || (xa = o, o = Nu(dc, "onSelect"), 0 < o.length && (t = new Ar(
      "onSelect",
      "select",
      null,
      t,
      i
    ), e.push({ event: t, listeners: o }), t.target = po)));
  }
  function _l(e, t) {
    var i = {};
    return i[e.toLowerCase()] = t.toLowerCase(), i["Webkit" + e] = "webkit" + t, i["Moz" + e] = "moz" + t, i;
  }
  var mo = {
    animationend: _l("Animation", "AnimationEnd"),
    animationiteration: _l("Animation", "AnimationIteration"),
    animationstart: _l("Animation", "AnimationStart"),
    transitionrun: _l("Transition", "TransitionRun"),
    transitionstart: _l("Transition", "TransitionStart"),
    transitioncancel: _l("Transition", "TransitionCancel"),
    transitionend: _l("Transition", "TransitionEnd")
  }, pc = {}, Cm = {};
  ri && (Cm = document.createElement("div").style, "AnimationEvent" in window || (delete mo.animationend.animation, delete mo.animationiteration.animation, delete mo.animationstart.animation), "TransitionEvent" in window || delete mo.transitionend.transition);
  function Rl(e) {
    if (pc[e]) return pc[e];
    if (!mo[e]) return e;
    var t = mo[e], i;
    for (i in t)
      if (t.hasOwnProperty(i) && i in Cm)
        return pc[e] = t[i];
    return e;
  }
  var Em = Rl("animationend"), _m = Rl("animationiteration"), Rm = Rl("animationstart"), Q1 = Rl("transitionrun"), Z1 = Rl("transitionstart"), J1 = Rl("transitioncancel"), Tm = Rl("transitionend"), Om = /* @__PURE__ */ new Map(), mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  mc.push("scrollEnd");
  function xn(e, t) {
    Om.set(e, t), El(t, [e]);
  }
  var W1 = 0;
  function ui(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = En.identifierPrefix;
    var i = W1++;
    return e = "_" + e + "t_" + i.toString(32) + "_", t.autoName = e;
  }
  function Am(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, i = Lo;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var u = e[i[o]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function si(e, t) {
    return e = Am(e), t = Am(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Mr = typeof reportError == "function" ? reportError : function(e) {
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
  }, un = [], vo = 0, vc = 0;
  function zr() {
    for (var e = vo, t = vc = vo = 0; t < e; ) {
      var i = un[t];
      un[t++] = null;
      var o = un[t];
      un[t++] = null;
      var u = un[t];
      un[t++] = null;
      var c = un[t];
      if (un[t++] = null, o !== null && u !== null) {
        var m = o.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), o.pending = u;
      }
      c !== 0 && Dm(i, u, c);
    }
  }
  function jr(e, t, i, o) {
    un[vo++] = e, un[vo++] = t, un[vo++] = i, un[vo++] = o, vc |= o, e.lanes |= o, e = e.alternate, e !== null && (e.lanes |= o);
  }
  function hc(e, t, i, o) {
    return jr(e, t, i, o), Lr(e);
  }
  function Tl(e, t) {
    return jr(e, null, null, t), Lr(e);
  }
  function Dm(e, t, i) {
    e.lanes |= i;
    var o = e.alternate;
    o !== null && (o.lanes |= i);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= i, o = c.alternate, o !== null && (o.childLanes |= i), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - Ft(i), e = c.hiddenUpdates, o = e[u], o === null ? e[u] = [t] : o.push(t), t.lane = i | 536870912), c) : null;
  }
  function Lr(e) {
    if (50 < Ba)
      throw Ba = 0, Eu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ho = {};
  function eC(e, t, i, o) {
    this.tag = e, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function jt(e, t, i, o) {
    return new eC(e, t, i, o);
  }
  function yc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ci(e, t) {
    var i = e.alternate;
    return i === null ? (i = jt(
      e.tag,
      t,
      e.key,
      e.mode
    ), i.elementType = e.elementType, i.type = e.type, i.stateNode = e.stateNode, i.alternate = e, e.alternate = i) : (i.pendingProps = t, i.type = e.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = e.flags & 1206910976, i.childLanes = e.childLanes, i.lanes = e.lanes, i.child = e.child, i.memoizedProps = e.memoizedProps, i.memoizedState = e.memoizedState, i.updateQueue = e.updateQueue, t = e.dependencies, i.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, i.sibling = e.sibling, i.index = e.index, i.ref = e.ref, i.refCleanup = e.refCleanup, i;
  }
  function Nm(e, t) {
    e.flags &= 1206910978;
    var i = e.alternate;
    return i === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = i.childLanes, e.lanes = i.lanes, e.child = i.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = i.memoizedProps, e.memoizedState = i.memoizedState, e.updateQueue = i.updateQueue, e.type = i.type, t = i.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Hr(e, t, i, o, u, c) {
    var m = 0;
    if (o = e, typeof o == "function") yc(o) && (m = 1);
    else if (typeof o == "string")
      m = OE(
        e,
        i,
        an.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (o) {
        case ye:
          return e = jt(31, i, t, u), e.elementType = ye, e.lanes = c, e;
        case oe:
          return Ol(i.children, u, c, t);
        case ie:
          m = 8, u |= 24;
          break;
        case fe:
          return e = jt(12, i, t, u | 2), e.elementType = fe, e.lanes = c, e;
        case ne:
          return e = jt(13, i, t, u), e.elementType = ne, e.lanes = c, e;
        case X:
          return e = jt(19, i, t, u), e.elementType = X, e.lanes = c, e;
        case Me:
        case A:
          return e = u | 32, e = jt(30, i, t, e), e.elementType = A, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof o == "object" && o !== null)
            switch (o.$$typeof) {
              case pe:
                m = 10;
                break e;
              case ge:
                m = 9;
                break e;
              case k:
                m = 11;
                break e;
              case ae:
                m = 14;
                break e;
              case W:
                m = 16, o = null;
                break e;
            }
          m = 29, i = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), o = null;
      }
    return t = jt(m, i, t, u), t.elementType = e, t.type = o, t.lanes = c, t;
  }
  function Ol(e, t, i, o) {
    return e = jt(7, e, o, t), e.lanes = i, e;
  }
  function Sc(e, t, i) {
    return e = jt(6, e, null, t), e.lanes = i, e;
  }
  function Mm(e) {
    var t = jt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function xc(e, t, i) {
    return t = jt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = i, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var zm = /* @__PURE__ */ new WeakMap();
  function sn(e, t) {
    if (typeof e == "object" && e !== null) {
      var i = zm.get(e);
      return i !== void 0 ? i : (t = {
        value: e,
        source: t,
        stack: Tp(t)
      }, zm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Tp(t)
    };
  }
  var yo = [], So = 0, Pr = null, ba = 0, cn = [], fn = 0, Ii = null, zn = 1, jn = "";
  function fi(e, t) {
    yo[So++] = ba, yo[So++] = Pr, Pr = e, ba = t;
  }
  function jm(e, t, i) {
    cn[fn++] = zn, cn[fn++] = jn, cn[fn++] = Ii, Ii = e;
    var o = zn;
    e = jn;
    var u = 32 - Ft(o) - 1;
    o &= ~(1 << u), i += 1;
    var c = 32 - Ft(t) + u;
    if (30 < c) {
      var m = u - u % 5;
      c = (o & (1 << m) - 1).toString(32), o >>= m, u -= m, zn = 1 << 32 - Ft(t) + u | i << u | o, jn = c + e;
    } else
      zn = 1 << c | i << u | o, jn = e;
  }
  function Ur(e) {
    e.return !== null && (fi(e, 1), jm(e, 1, 0));
  }
  function bc(e) {
    for (; e === Pr; )
      Pr = yo[--So], yo[So] = null, ba = yo[--So], yo[So] = null;
    for (; e === Ii; )
      Ii = cn[--fn], cn[fn] = null, jn = cn[--fn], cn[fn] = null, zn = cn[--fn], cn[fn] = null;
  }
  function Lm(e, t) {
    cn[fn++] = zn, cn[fn++] = jn, cn[fn++] = Ii, zn = t.id, jn = t.overflow, Ii = e;
  }
  var pt = null, Fe = null, _e = !1, Bi = null, dn = !1, wc = Error(r(519));
  function Gi(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw wa(sn(t, e)), wc;
  }
  function Hm(e) {
    var t = e.stateNode, i = e.type, o = e.memoizedProps;
    switch (t[ht] = e, t[zt] = o, i) {
      case "dialog":
        Oe("cancel", t), Oe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Oe("load", t);
        break;
      case "video":
      case "audio":
        for (i = 0; i < qa.length; i++)
          Oe(qa[i], t);
        break;
      case "source":
        Oe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Oe("error", t), Oe("load", t);
        break;
      case "details":
        Oe("toggle", t);
        break;
      case "input":
        Oe("invalid", t), Xp(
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
        Oe("invalid", t);
        break;
      case "textarea":
        Oe("invalid", t), Qp(t, o.value, o.defaultValue, o.children);
    }
    i = o.children, typeof i != "string" && typeof i != "number" && typeof i != "bigint" || t.textContent === "" + i || o.suppressHydrationWarning === !0 || iy(t.textContent, i) ? (o.popover != null && (Oe("beforetoggle", t), Oe("toggle", t)), o.onScroll != null && Oe("scroll", t), o.onScrollEnd != null && Oe("scrollend", t), o.onClick != null && (t.onclick = Mn), t = !0) : t = !1, t || Gi(e, !0);
  }
  function $r(e) {
    for (pt = e.return; pt; )
      switch (pt.tag) {
        case 5:
        case 31:
        case 13:
          dn = !1;
          return;
        case 27:
        case 3:
          dn = !0;
          return;
        default:
          pt = pt.return;
      }
  }
  function xo(e) {
    if (e !== pt) return !1;
    if (!_e) return $r(e), _e = !0, !1;
    var t = e.tag, i;
    if ((i = t !== 3 && t !== 27) && ((i = t === 5) && (i = e.type, i = !(i !== "form" && i !== "button") || Wf(e.type, e.memoizedProps)), i = !i), i && Fe && Gi(e), $r(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Fe = wy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Fe = wy(e);
    } else
      t === 27 ? (t = Fe, ol(e.type) ? (e = ud, ud = null, Fe = e) : Fe = t) : Fe = pt ? pn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Al() {
    Fe = pt = null, _e = !1;
  }
  function Cc() {
    var e = Bi;
    return e !== null && (Pt === null ? Pt = e : Pt.push.apply(
      Pt,
      e
    ), Bi = null), e;
  }
  function wa(e) {
    Bi === null ? Bi = [e] : Bi.push(e);
  }
  var Ec = dt(null), Dl = null, di = null;
  function qi(e, t, i) {
    je(Ec, t._currentValue), t._currentValue = i;
  }
  function gi(e) {
    e._currentValue = Ec.current, ke(Ec);
  }
  function Vr(e, t, i) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === i) break;
      e = e.return;
    }
  }
  function _c(e, t, i, o) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var m = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var w = c;
          c = u;
          for (var O = 0; O < t.length; O++)
            if (w.context === t[O]) {
              c.lanes |= i, w = c.alternate, w !== null && (w.lanes |= i), Vr(
                c.return,
                i,
                e
              ), o || (m = null);
              break e;
            }
          c = w.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(r(341));
        m.lanes |= i, c = m.alternate, c !== null && (c.lanes |= i), Vr(m, i, e), m = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= i, m = u.alternate, m !== null && (m.lanes |= i), Vr(
          u.return,
          i,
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
  function Nl(e, t, i, o) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var m = u.alternate;
        if (m === null) throw Error(r(387));
        if (m = m.memoizedProps, m !== null) {
          var w = u.type;
          kt(u.pendingProps.value, m.value) || (e !== null ? e.push(w) : e = [w]);
        }
      } else if (u === li.current) {
        if (m = u.alternate, m === null) throw Error(r(387));
        m.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(Fo) : e = [Fo]);
      }
      u = u.return;
    }
    return e !== null && _c(
      t,
      e,
      i,
      o
    ), t.flags |= 262144, e !== null;
  }
  function Ir(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!kt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ml(e) {
    Dl = e, di = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return Pm(Dl, e);
  }
  function Br(e, t) {
    return Dl === null && Ml(e), Pm(e, t);
  }
  function Pm(e, t) {
    var i = t._currentValue;
    if (t = { context: t, memoizedValue: i, next: null }, di === null) {
      if (e === null) throw Error(r(308));
      di = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else di = di.next = t;
    return i;
  }
  var tC = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(i, o) {
        e.push(o);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(i) {
        return i();
      });
    };
  }, nC = n.unstable_scheduleCallback, iC = n.unstable_NormalPriority, it = {
    $$typeof: pe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Rc() {
    return {
      controller: new tC(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ca(e) {
    e.refCount--, e.refCount === 0 && nC(iC, function() {
      e.controller.abort();
    });
  }
  function Um(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var i = e.transitionTypes;
      for (i === null && (i = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var o = t[e];
        i.indexOf(o) === -1 && i.push(o);
      }
    }
  }
  var Ea = null;
  function lC(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var _a = null, Tc = 0, zl = 0, bo = null;
  function oC(e, t) {
    if (_a === null) {
      var i = _a = [];
      Tc = 0, zl = qf(), bo = {
        status: "pending",
        value: void 0,
        then: function(o) {
          i.push(o);
        }
      };
    }
    return Tc++, t.then($m, $m), t;
  }
  function $m() {
    if (--Tc === 0 && (Ea = null, _a !== null)) {
      bo !== null && (bo.status = "fulfilled");
      var e = _a;
      _a = null, zl = 0, bo = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function aC(e, t) {
    var i = [], o = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        i.push(u);
      }
    };
    return e.then(
      function() {
        o.status = "fulfilled", o.value = t;
        for (var u = 0; u < i.length; u++) (0, i[u])(t);
      },
      function(u) {
        for (o.status = "rejected", o.reason = u, u = 0; u < i.length; u++)
          (0, i[u])(void 0);
      }
    ), o;
  }
  var Vm = Z.S;
  Z.S = function(e, t) {
    if (Mh = Gt(), typeof t == "object" && t !== null && typeof t.then == "function" && oC(e, t), Ea !== null)
      for (var i = $o; i !== null; )
        Um(i, Ea), i = i.next;
    if (i = e.types, i !== null) {
      for (var o = $o; o !== null; )
        Um(o, i), o = o.next;
      if (zl !== 0) {
        o = Ea, o === null && (o = Ea = []);
        for (var u = 0; u < i.length; u++) {
          var c = i[u];
          o.indexOf(c) === -1 && o.push(c);
        }
      }
    }
    Vm !== null && Vm(e, t);
  };
  var jl = dt(null);
  function Oc() {
    var e = jl.current;
    return e !== null ? e : qe.pooledCache;
  }
  function Gr(e, t) {
    t === null ? je(jl, jl.current) : je(jl, t.pool);
  }
  function Im() {
    var e = Oc();
    return e === null ? null : { parent: it._currentValue, pool: e };
  }
  var wo = Error(r(460)), Ac = Error(r(474)), qr = Error(r(542)), Fr = { then: function() {
  } };
  function Bm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Gm(e, t, i) {
    switch (i = e[i], i === void 0 ? e.push(t) : i !== t && (t.then(Mn, Mn), t = i), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Fm(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Mn, Mn);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Fm(e), e;
        }
        throw Hl = t, wo;
    }
  }
  function Ll(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (i) {
      throw i !== null && typeof i == "object" && typeof i.then == "function" ? (Hl = i, wo) : i;
    }
  }
  var Hl = null;
  function qm() {
    if (Hl === null) throw Error(r(459));
    var e = Hl;
    return Hl = null, e;
  }
  function Fm(e) {
    if (e === wo || e === qr)
      throw Error(r(483));
  }
  var Co = null, Ra = 0;
  function Yr(e) {
    var t = Ra;
    return Ra += 1, Co === null && (Co = []), Gm(Co, e, t);
  }
  function Fi(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function kr(e, t) {
    throw t.$$typeof === G ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Ym(e) {
    function t(z, D) {
      if (e) {
        var $ = z.deletions;
        $ === null ? (z.deletions = [D], z.flags |= 16) : $.push(D);
      }
    }
    function i(z, D) {
      if (!e) return null;
      for (; D !== null; )
        t(z, D), D = D.sibling;
      return null;
    }
    function o(z) {
      for (var D = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? D.set(z.index, z) : D.set(z.key, z), z = z.sibling;
      return D;
    }
    function u(z, D) {
      return z = ci(z, D), z.index = 0, z.sibling = null, z;
    }
    function c(z, D, $) {
      return z.index = $, e ? ($ = z.alternate, $ !== null ? ($ = $.index, $ < D ? (z.flags |= 2, D) : $) : (z.flags |= 134217730, D)) : (z.flags |= 1048576, D);
    }
    function m(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function w(z, D, $, F) {
      return D === null || D.tag !== 6 ? (D = Sc($, z.mode, F), D.return = z, D) : (D = u(D, $), D.return = z, D);
    }
    function O(z, D, $, F) {
      var ue = $.type;
      return ue === oe ? (z = B(
        z,
        D,
        $.props.children,
        F,
        $.key
      ), Fi(z, $), z) : D !== null && (D.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === W && Ll(ue) === D.type) ? (D = u(D, $.props), Fi(D, $), D.return = z, D) : (D = Hr(
        $.type,
        $.key,
        $.props,
        null,
        z.mode,
        F
      ), Fi(D, $), D.return = z, D);
    }
    function j(z, D, $, F) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== $.containerInfo || D.stateNode.implementation !== $.implementation ? (D = xc($, z.mode, F), D.return = z, D) : (D = u(D, $.children || []), D.return = z, D);
    }
    function B(z, D, $, F, ue) {
      return D === null || D.tag !== 7 ? (D = Ol(
        $,
        z.mode,
        F,
        ue
      ), D.return = z, D) : (D = u(D, $), D.return = z, D);
    }
    function Y(z, D, $) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = Sc(
          "" + D,
          z.mode,
          $
        ), D.return = z, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Q:
            return $ = Hr(
              D.type,
              D.key,
              D.props,
              null,
              z.mode,
              $
            ), Fi($, D), $.return = z, $;
          case J:
            return D = xc(
              D,
              z.mode,
              $
            ), D.return = z, D;
          case W:
            return D = Ll(D), Y(z, D, $);
        }
        if (te(D) || le(D))
          return D = Ol(
            D,
            z.mode,
            $,
            null
          ), D.return = z, D;
        if (typeof D.then == "function")
          return Y(z, Yr(D), $);
        if (D.$$typeof === pe)
          return Y(
            z,
            Br(z, D),
            $
          );
        kr(z, D);
      }
      return null;
    }
    function M(z, D, $, F) {
      var ue = D !== null ? D.key : null;
      if (typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint")
        return ue !== null ? null : w(z, D, "" + $, F);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Q:
            return $.key === ue ? O(z, D, $, F) : null;
          case J:
            return $.key === ue ? j(z, D, $, F) : null;
          case W:
            return $ = Ll($), M(z, D, $, F);
        }
        if (te($) || le($))
          return ue !== null ? null : B(z, D, $, F, null);
        if (typeof $.then == "function")
          return M(
            z,
            D,
            Yr($),
            F
          );
        if ($.$$typeof === pe)
          return M(
            z,
            D,
            Br(z, $),
            F
          );
        kr(z, $);
      }
      return null;
    }
    function I(z, D, $, F, ue) {
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return z = z.get($) || null, w(D, z, "" + F, ue);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Q:
            return z = z.get(
              F.key === null ? $ : F.key
            ) || null, O(D, z, F, ue);
          case J:
            return z = z.get(
              F.key === null ? $ : F.key
            ) || null, j(D, z, F, ue);
          case W:
            return F = Ll(F), I(
              z,
              D,
              $,
              F,
              ue
            );
        }
        if (te(F) || le(F))
          return z = z.get($) || null, B(D, z, F, ue, null);
        if (typeof F.then == "function")
          return I(
            z,
            D,
            $,
            Yr(F),
            ue
          );
        if (F.$$typeof === pe)
          return I(
            z,
            D,
            $,
            Br(D, F),
            ue
          );
        kr(D, F);
      }
      return null;
    }
    function ee(z, D, $, F) {
      for (var ue = null, Ne = null, de = D, me = D = 0, at = null; de !== null && me < $.length; me++) {
        de.index > me ? (at = de, de = null) : at = de.sibling;
        var ze = M(
          z,
          de,
          $[me],
          F
        );
        if (ze === null) {
          de === null && (de = at);
          break;
        }
        e && de && ze.alternate === null && t(z, de), D = c(ze, D, me), Ne === null ? ue = ze : Ne.sibling = ze, Ne = ze, de = at;
      }
      if (me === $.length)
        return i(z, de), _e && fi(z, me), ue;
      if (de === null) {
        for (; me < $.length; me++)
          de = Y(z, $[me], F), de !== null && (D = c(
            de,
            D,
            me
          ), Ne === null ? ue = de : Ne.sibling = de, Ne = de);
        return _e && fi(z, me), ue;
      }
      for (de = o(de); me < $.length; me++)
        at = I(
          de,
          z,
          me,
          $[me],
          F
        ), at !== null && (e && (ze = at.alternate, ze !== null && de.delete(ze.key === null ? me : ze.key)), D = c(
          at,
          D,
          me
        ), Ne === null ? ue = at : Ne.sibling = at, Ne = at);
      return e && de.forEach(function(cl) {
        return t(z, cl);
      }), _e && fi(z, me), ue;
    }
    function ce(z, D, $, F) {
      if ($ == null) throw Error(r(151));
      for (var ue = null, Ne = null, de = D, me = D = 0, at = null, ze = $.next(); de !== null && !ze.done; me++, ze = $.next()) {
        de.index > me ? (at = de, de = null) : at = de.sibling;
        var cl = M(z, de, ze.value, F);
        if (cl === null) {
          de === null && (de = at);
          break;
        }
        e && de && cl.alternate === null && t(z, de), D = c(cl, D, me), Ne === null ? ue = cl : Ne.sibling = cl, Ne = cl, de = at;
      }
      if (ze.done)
        return i(z, de), _e && fi(z, me), ue;
      if (de === null) {
        for (; !ze.done; me++, ze = $.next())
          ze = Y(z, ze.value, F), ze !== null && (D = c(ze, D, me), Ne === null ? ue = ze : Ne.sibling = ze, Ne = ze);
        return _e && fi(z, me), ue;
      }
      for (de = o(de); !ze.done; me++, ze = $.next())
        ze = I(de, z, me, ze.value, F), ze !== null && (e && (at = ze.alternate, at !== null && de.delete(
          at.key === null ? me : at.key
        )), D = c(ze, D, me), Ne === null ? ue = ze : Ne.sibling = ze, Ne = ze);
      return e && de.forEach(function(VE) {
        return t(z, VE);
      }), _e && fi(z, me), ue;
    }
    function Ee(z, D, $, F) {
      if (typeof $ == "object" && $ !== null && $.type === oe && $.key === null && $.props.ref === void 0 && ($ = $.props.children), typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case Q:
            e: {
              for (var ue = $.key; D !== null; ) {
                if (D.key === ue) {
                  if (ue = $.type, ue === oe) {
                    if (D.tag === 7) {
                      i(
                        z,
                        D.sibling
                      ), F = u(
                        D,
                        $.props.children
                      ), Fi(F, $), F.return = z, z = F;
                      break e;
                    }
                  } else if (D.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === W && Ll(ue) === D.type) {
                    i(
                      z,
                      D.sibling
                    ), F = u(D, $.props), Fi(F, $), F.return = z, z = F;
                    break e;
                  }
                  i(z, D);
                  break;
                } else t(z, D);
                D = D.sibling;
              }
              $.type === oe ? (F = Ol(
                $.props.children,
                z.mode,
                F,
                $.key
              ), Fi(F, $), F.return = z, z = F) : (F = Hr(
                $.type,
                $.key,
                $.props,
                null,
                z.mode,
                F
              ), Fi(F, $), F.return = z, z = F);
            }
            return m(z);
          case J:
            e: {
              for (ue = $.key; D !== null; ) {
                if (D.key === ue)
                  if (D.tag === 4 && D.stateNode.containerInfo === $.containerInfo && D.stateNode.implementation === $.implementation) {
                    i(
                      z,
                      D.sibling
                    ), F = u(D, $.children || []), F.return = z, z = F;
                    break e;
                  } else {
                    i(z, D);
                    break;
                  }
                else t(z, D);
                D = D.sibling;
              }
              F = xc($, z.mode, F), F.return = z, z = F;
            }
            return m(z);
          case W:
            return $ = Ll($), Ee(
              z,
              D,
              $,
              F
            );
        }
        if (te($))
          return ee(
            z,
            D,
            $,
            F
          );
        if (le($)) {
          if (ue = le($), typeof ue != "function") throw Error(r(150));
          return $ = ue.call($), ce(
            z,
            D,
            $,
            F
          );
        }
        if (typeof $.then == "function")
          return Ee(
            z,
            D,
            Yr($),
            F
          );
        if ($.$$typeof === pe)
          return Ee(
            z,
            D,
            Br(z, $),
            F
          );
        kr(z, $);
      }
      return typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint" ? ($ = "" + $, D !== null && D.tag === 6 ? (i(z, D.sibling), F = u(D, $), F.return = z, z = F) : (i(z, D), F = Sc($, z.mode, F), F.return = z, z = F), m(z)) : i(z, D);
    }
    return function(z, D, $, F) {
      try {
        Ra = 0;
        var ue = Ee(
          z,
          D,
          $,
          F
        );
        return Co = null, ue;
      } catch (de) {
        if (de === wo || de === qr) throw de;
        var Ne = jt(29, de, null, z.mode);
        return Ne.lanes = F, Ne.return = z, Ne;
      } finally {
      }
    };
  }
  var Pl = Ym(!0), km = Ym(!1), Yi = !1;
  function Dc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Nc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ki(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Xi(e, t, i) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (He & 2) !== 0) {
      var u = o.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), o.pending = t, t = Lr(e), Dm(e, null, i), t;
    }
    return jr(e, o, t, i), Lr(e);
  }
  function Ta(e, t, i) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (i & 4194048) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, jp(e, i);
    }
  }
  function Mc(e, t) {
    var i = e.updateQueue, o = e.alternate;
    if (o !== null && (o = o.updateQueue, i === o)) {
      var u = null, c = null;
      if (i = i.firstBaseUpdate, i !== null) {
        do {
          var m = {
            lane: i.lane,
            tag: i.tag,
            payload: i.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = m : c = c.next = m, i = i.next;
        } while (i !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      i = {
        baseState: o.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: o.shared,
        callbacks: o.callbacks
      }, e.updateQueue = i;
      return;
    }
    e = i.lastBaseUpdate, e === null ? i.firstBaseUpdate = t : e.next = t, i.lastBaseUpdate = t;
  }
  var zc = !1;
  function Oa() {
    if (zc) {
      var e = bo;
      if (e !== null) throw e;
    }
  }
  function Aa(e, t, i, o) {
    zc = !1;
    var u = e.updateQueue;
    Yi = !1;
    var c = u.firstBaseUpdate, m = u.lastBaseUpdate, w = u.shared.pending;
    if (w !== null) {
      u.shared.pending = null;
      var O = w, j = O.next;
      O.next = null, m === null ? c = j : m.next = j, m = O;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, w = B.lastBaseUpdate, w !== m && (w === null ? B.firstBaseUpdate = j : w.next = j, B.lastBaseUpdate = O));
    }
    if (c !== null) {
      var Y = u.baseState;
      m = 0, B = j = O = null, w = c;
      do {
        var M = w.lane & -536870913, I = M !== w.lane;
        if (I ? (De & M) === M : (o & M) === M) {
          M !== 0 && M === zl && (zc = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: w.tag,
            payload: w.payload,
            callback: null,
            next: null
          });
          e: {
            var ee = e, ce = w;
            M = t;
            var Ee = i;
            switch (ce.tag) {
              case 1:
                if (ee = ce.payload, typeof ee == "function") {
                  Y = ee.call(Ee, Y, M);
                  break e;
                }
                Y = ee;
                break e;
              case 3:
                ee.flags = ee.flags & -65537 | 128;
              case 0:
                if (ee = ce.payload, M = typeof ee == "function" ? ee.call(Ee, Y, M) : ee, M == null) break e;
                Y = P({}, Y, M);
                break e;
              case 2:
                Yi = !0;
            }
          }
          M = w.callback, M !== null && (e.flags |= 64, I && (e.flags |= 8192), I = u.callbacks, I === null ? u.callbacks = [M] : I.push(M));
        } else
          I = {
            lane: M,
            tag: w.tag,
            payload: w.payload,
            callback: w.callback,
            next: null
          }, B === null ? (j = B = I, O = Y) : B = B.next = I, m |= M;
        if (w = w.next, w === null) {
          if (w = u.shared.pending, w === null)
            break;
          I = w, w = I.next, I.next = null, u.lastBaseUpdate = I, u.shared.pending = null;
        }
      } while (!0);
      B === null && (O = Y), u.baseState = O, u.firstBaseUpdate = j, u.lastBaseUpdate = B, c === null && (u.shared.lanes = 0), tl |= m, e.lanes = m, e.memoizedState = Y;
    }
  }
  function Xm(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Km(e, t) {
    var i = e.callbacks;
    if (i !== null)
      for (e.callbacks = null, e = 0; e < i.length; e++)
        Xm(i[e], t);
  }
  var Ki = dt(null), Xr = dt(0);
  function Qm(e, t) {
    e = yi, je(Xr, e), je(Ki, t), yi = e | t.baseLanes;
  }
  function jc() {
    je(Xr, yi), je(Ki, Ki.current);
  }
  function Lc() {
    yi = Xr.current, ke(Ki), ke(Xr);
  }
  var St = dt(null), _t = null;
  function Qi(e) {
    var t = e.alternate;
    je(xt, xt.current & 1), je(St, e), _t === null && (t === null || Ki.current !== null || t.memoizedState !== null) && (_t = e);
  }
  function Hc(e) {
    je(xt, xt.current), je(St, e), _t === null && (_t = e);
  }
  function Zm(e) {
    e.tag === 22 ? (je(xt, xt.current), je(St, e), _t === null && (_t = e)) : Zi();
  }
  function Zi() {
    je(xt, xt.current), je(St, St.current);
  }
  function Xt(e) {
    ke(St), _t === e && (_t = null), ke(xt);
  }
  var xt = dt(0);
  function Da(e, t) {
    je(St, St.current), je(xt, t);
  }
  function Pc(e) {
    ke(xt), ke(St), _t === e && (_t = null);
  }
  function Kr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var i = t.memoizedState;
        if (i !== null && (i = i.dehydrated, i === null || ad(i) || rd(i)))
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
  var pi = 0, Ce = null, Ge = null, lt = null, Qr = !1, Eo = !1, Ul = !1, Zr = 0, Na = 0, _o = null, rC = 0;
  function Ze() {
    throw Error(r(321));
  }
  function Uc(e, t) {
    if (t === null) return !1;
    for (var i = 0; i < t.length && i < e.length; i++)
      if (!kt(e[i], t[i])) return !1;
    return !0;
  }
  function $c(e, t, i, o, u, c) {
    return pi = c, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Z.H = e === null || e.memoizedState === null ? jv : Lv, Ul = !1, c = i(o, u), Ul = !1, Eo && (c = Wm(
      t,
      i,
      o,
      u
    )), Jm(e), c;
  }
  function Jm(e) {
    Z.H = lu;
    var t = Ge !== null && Ge.next !== null;
    if (pi = 0, lt = Ge = Ce = null, Qr = !1, Na = 0, _o = null, t) throw Error(r(300));
    e === null || ot || (e = e.dependencies, e !== null && Ir(e) && (ot = !0));
  }
  function Wm(e, t, i, o) {
    Ce = e;
    var u = 0;
    do {
      if (Eo && (_o = null), Na = 0, Eo = !1, 25 <= u) throw Error(r(301));
      if (u += 1, lt = Ge = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      Z.H = mC, c = t(i, o);
    } while (Eo);
    return c;
  }
  function uC() {
    var e = Z.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ma(t) : t, e = e.useState()[0], (Ge !== null ? Ge.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function Vc() {
    var e = Zr !== 0;
    return Zr = 0, e;
  }
  function Ic(e, t, i) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i;
  }
  function Bc(e) {
    if (Qr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Qr = !1;
    }
    pi = 0, lt = Ge = Ce = null, Eo = !1, Na = Zr = 0, _o = null;
  }
  function Ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return lt === null ? Ce.memoizedState = lt = e : lt = lt.next = e, lt;
  }
  function et() {
    if (Ge === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = lt === null ? Ce.memoizedState : lt.next;
    if (t !== null)
      lt = t, Ge = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(r(467)) : Error(r(310));
      Ge = e, e = {
        memoizedState: Ge.memoizedState,
        baseState: Ge.baseState,
        baseQueue: Ge.baseQueue,
        queue: Ge.queue,
        next: null
      }, lt === null ? Ce.memoizedState = lt = e : lt = lt.next = e;
    }
    return lt;
  }
  function Jr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ma(e) {
    var t = Na;
    return Na += 1, _o === null && (_o = []), e = Gm(_o, e, t), t = Ce, (lt === null ? t.memoizedState : lt.next) === null && (t = t.alternate, Z.H = t === null || t.memoizedState === null ? jv : Lv), e;
  }
  function Wr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ma(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === pe) return yt(e);
    }
    throw Error(r(438, String(e)));
  }
  function Gc(e) {
    var t = null, i = Ce.updateQueue;
    if (i !== null && (t = i.memoCache), t == null) {
      var o = Ce.alternate;
      o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (t = {
        data: o.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), i === null && (i = Jr(), Ce.updateQueue = i), i.memoCache = t, i = t.data[t.index], i === void 0)
      for (i = t.data[t.index] = Array(e), o = 0; o < e; o++)
        i[o] = se;
    return t.index++, i;
  }
  function mi(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function eu(e) {
    var t = et();
    return qc(t, Ge, e);
  }
  function qc(e, t, i) {
    var o = e.queue;
    if (o === null) throw Error(r(311));
    o.lastRenderedReducer = i;
    var u = e.baseQueue, c = o.pending;
    if (c !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = c.next, c.next = m;
      }
      t.baseQueue = u = c, o.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var w = m = null, O = null, j = t, B = !1;
      do {
        var Y = j.lane & -536870913;
        if (Y !== j.lane ? (De & Y) === Y : (pi & Y) === Y) {
          var M = j.revertLane;
          if (M === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }), Y === zl && (B = !0);
          else if ((pi & M) === M) {
            j = j.next, M === zl && (B = !0);
            continue;
          } else
            Y = {
              lane: 0,
              revertLane: j.revertLane,
              gesture: null,
              action: j.action,
              hasEagerState: j.hasEagerState,
              eagerState: j.eagerState,
              next: null
            }, O === null ? (w = O = Y, m = c) : O = O.next = Y, Ce.lanes |= M, tl |= M;
          Y = j.action, Ul && i(c, Y), c = j.hasEagerState ? j.eagerState : i(c, Y);
        } else
          M = {
            lane: Y,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, O === null ? (w = O = M, m = c) : O = O.next = M, Ce.lanes |= Y, tl |= Y;
        j = j.next;
      } while (j !== null && j !== t);
      if (O === null ? m = c : O.next = w, !kt(c, e.memoizedState) && (ot = !0, B && (i = bo, i !== null)))
        throw i;
      e.memoizedState = c, e.baseState = m, e.baseQueue = O, o.lastRenderedState = c;
    }
    return u === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
  }
  function Fc(e) {
    var t = et(), i = t.queue;
    if (i === null) throw Error(r(311));
    i.lastRenderedReducer = e;
    var o = i.dispatch, u = i.pending, c = t.memoizedState;
    if (u !== null) {
      i.pending = null;
      var m = u = u.next;
      do
        c = e(c, m.action), m = m.next;
      while (m !== u);
      kt(c, t.memoizedState) || (ot = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), i.lastRenderedState = c;
    }
    return [c, o];
  }
  function ev(e, t, i) {
    var o = Ce, u = et(), c = _e;
    if (c) {
      if (i === void 0) throw Error(r(407));
      i = i();
    } else i = t();
    var m = !kt(
      (Ge || u).memoizedState,
      i
    );
    if (m && (u.memoizedState = i, ot = !0), u = u.queue, Xc(iv.bind(null, o, u, e), [
      e
    ]), e = u.getSnapshot !== t || m || lt !== null && (lt.memoizedState.tag & 1) !== 0, Ro(
      e ? 9 : 8,
      { destroy: void 0 },
      nv.bind(null, o, u, i, t),
      null
    ), e) {
      if (o.flags |= 2048, qe === null) throw Error(r(349));
      c || (pi & 127) !== 0 || tv(o, t, i);
    }
    return i;
  }
  function tv(e, t, i) {
    e.flags |= 16384, e = { getSnapshot: t, value: i }, t = Ce.updateQueue, t === null ? (t = Jr(), Ce.updateQueue = t, t.stores = [e]) : (i = t.stores, i === null ? t.stores = [e] : i.push(e));
  }
  function nv(e, t, i, o) {
    t.value = i, t.getSnapshot = o, lv(t) && ov(e);
  }
  function iv(e, t, i) {
    return i(function() {
      lv(t) && ov(e);
    });
  }
  function lv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var i = t();
      return !kt(e, i);
    } catch {
      return !0;
    }
  }
  function ov(e) {
    var t = Tl(e, 2);
    t !== null && Ut(t, e, 2);
  }
  function Yc(e) {
    var t = Ot();
    if (typeof e == "function") {
      var i = e;
      if (e = i(), Ul) {
        Ui(!0);
        try {
          i();
        } finally {
          Ui(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: mi,
      lastRenderedState: e
    }, t;
  }
  function av(e, t, i, o) {
    return e.baseState = i, qc(
      e,
      Ge,
      typeof o == "function" ? o : mi
    );
  }
  function sC(e, t, i, o, u) {
    if (iu(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(m) {
          c.listeners.push(m);
        }
      };
      Z.T !== null ? i(!0) : c.isTransition = !1, o(c), i = t.pending, i === null ? (c.next = t.pending = c, rv(t, c)) : (c.next = i.next, t.pending = i.next = c);
    }
  }
  function rv(e, t) {
    var i = t.action, o = t.payload, u = e.state;
    if (t.isTransition) {
      var c = Z.T, m = {};
      m.types = c !== null ? c.types : null, Z.T = m;
      try {
        var w = i(u, o), O = Z.S;
        O !== null && O(m, w), uv(e, t, w);
      } catch (j) {
        kc(e, t, j);
      } finally {
        c !== null && m.types !== null && (c.types = m.types), Z.T = c;
      }
    } else
      try {
        c = i(u, o), uv(e, t, c);
      } catch (j) {
        kc(e, t, j);
      }
  }
  function uv(e, t, i) {
    i !== null && typeof i == "object" && typeof i.then == "function" ? i.then(
      function(o) {
        sv(e, t, o);
      },
      function(o) {
        return kc(e, t, o);
      }
    ) : sv(e, t, i);
  }
  function sv(e, t, i) {
    t.status = "fulfilled", t.value = i, cv(t), e.state = i, t = e.pending, t !== null && (i = t.next, i === t ? e.pending = null : (i = i.next, t.next = i, rv(e, i)));
  }
  function kc(e, t, i) {
    var o = e.pending;
    if (e.pending = null, o !== null) {
      o = o.next;
      do
        t.status = "rejected", t.reason = i, cv(t), t = t.next;
      while (t !== o);
    }
    e.action = null;
  }
  function cv(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function fv(e, t) {
    return t;
  }
  function dv(e, t) {
    if (_e) {
      var i = qe.formState;
      if (i !== null) {
        e: {
          var o = Ce;
          if (_e) {
            if (Fe) {
              t: {
                for (var u = Fe, c = dn; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = pn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                Fe = pn(
                  u.nextSibling
                ), o = u.data === "F!";
                break e;
              }
            }
            Gi(o);
          }
          o = !1;
        }
        o && (t = i[0]);
      }
    }
    return i = Ot(), i.memoizedState = i.baseState = t, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: fv,
      lastRenderedState: t
    }, i.queue = o, i = Nv.bind(
      null,
      Ce,
      o
    ), o.dispatch = i, o = Yc(!1), c = Wc.bind(
      null,
      Ce,
      !1,
      o.queue
    ), o = Ot(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, o.queue = u, i = sC.bind(
      null,
      Ce,
      u,
      c,
      i
    ), u.dispatch = i, o.memoizedState = e, [t, i, !1];
  }
  function gv(e) {
    var t = et();
    return pv(t, Ge, e);
  }
  function pv(e, t, i) {
    if (t = qc(
      e,
      t,
      fv
    )[0], e = eu(mi)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var o = Ma(t);
      } catch (m) {
        throw m === wo ? qr : m;
      }
    else o = t;
    t = et();
    var u = t.queue, c = u.dispatch;
    return i !== t.memoizedState && (Ce.flags |= 2048, Ro(
      9,
      { destroy: void 0 },
      cC.bind(null, u, i),
      null
    )), [o, c, e];
  }
  function cC(e, t) {
    e.action = t;
  }
  function mv(e) {
    var t = et(), i = Ge;
    if (i !== null)
      return pv(t, i, e);
    et(), t = t.memoizedState, i = et();
    var o = i.queue.dispatch;
    return i.memoizedState = e, [t, o, !1];
  }
  function Ro(e, t, i, o) {
    return e = { tag: e, create: i, deps: o, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Jr(), Ce.updateQueue = t), i = t.lastEffect, i === null ? t.lastEffect = e.next = e : (o = i.next, i.next = e, e.next = o, t.lastEffect = e), e;
  }
  function vv() {
    return et().memoizedState;
  }
  function tu(e, t, i, o) {
    var u = Ot();
    Ce.flags |= e, u.memoizedState = Ro(
      1 | t,
      { destroy: void 0 },
      i,
      o === void 0 ? null : o
    );
  }
  function nu(e, t, i, o) {
    var u = et();
    o = o === void 0 ? null : o;
    var c = u.memoizedState.inst;
    Ge !== null && o !== null && Uc(o, Ge.memoizedState.deps) ? u.memoizedState = Ro(t, c, i, o) : (Ce.flags |= e, u.memoizedState = Ro(
      1 | t,
      c,
      i,
      o
    ));
  }
  function hv(e, t) {
    tu(8390656, 8, e, t);
  }
  function Xc(e, t) {
    nu(2048, 8, e, t);
  }
  function fC(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Jr(), Ce.updateQueue = t, t.events = [e];
    else {
      var i = t.events;
      i === null ? t.events = [e] : i.push(e);
    }
  }
  function yv(e) {
    var t = et().memoizedState;
    return fC({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Sv(e, t) {
    return nu(4, 2, e, t);
  }
  function xv(e, t) {
    return nu(4, 4, e, t);
  }
  function bv(e, t) {
    if (typeof t == "function") {
      e = e();
      var i = t(e);
      return function() {
        typeof i == "function" ? i() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function wv(e, t, i) {
    i = i != null ? i.concat([e]) : null, nu(4, 4, bv.bind(null, t, e), i);
  }
  function Kc() {
  }
  function Cv(e, t) {
    var i = et();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    return t !== null && Uc(t, o[1]) ? o[0] : (i.memoizedState = [e, t], e);
  }
  function Ev(e, t) {
    var i = et();
    t = t === void 0 ? null : t;
    var o = i.memoizedState;
    if (t !== null && Uc(t, o[1]))
      return o[0];
    if (o = e(), Ul) {
      Ui(!0);
      try {
        e();
      } finally {
        Ui(!1);
      }
    }
    return i.memoizedState = [o, t], o;
  }
  function Qc(e, t, i) {
    return i === void 0 || (pi & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = i, e = jh(), Ce.lanes |= e, tl |= e, i);
  }
  function _v(e, t, i, o) {
    return kt(i, t) ? i : Ki.current !== null ? (e = Qc(e, i, o), kt(e, t) || (ot = !0), e) : (pi & 106) === 0 || (pi & 1073741824) !== 0 && (De & 261930) === 0 ? (ot = !0, e.memoizedState = i) : (e = jh(), Ce.lanes |= e, tl |= e, t);
  }
  function Rv(e, t, i, o, u) {
    var c = re.p;
    re.p = c !== 0 && 8 > c ? c : 8;
    var m = Z.T, w = {};
    w.types = m !== null ? m.types : null, Z.T = w, Wc(e, !1, t, i);
    try {
      var O = u(), j = Z.S;
      if (j !== null && j(w, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var B = aC(
          O,
          o
        );
        za(
          e,
          t,
          B,
          Jt(e)
        );
      } else
        za(
          e,
          t,
          o,
          Jt(e)
        );
    } catch (Y) {
      za(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Y },
        Jt()
      );
    } finally {
      re.p = c, m !== null && w.types !== null && (m.types = w.types), Z.T = m;
    }
  }
  function dC() {
  }
  function Zc(e, t, i, o) {
    if (e.tag !== 5) throw Error(r(476));
    var u = Tv(e).queue;
    Rv(
      e,
      u,
      t,
      xe,
      i === null ? dC : function() {
        return Ov(e), i(o);
      }
    );
  }
  function Tv(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: xe,
      baseState: xe,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: mi,
        lastRenderedState: xe
      },
      next: null
    };
    var i = {};
    return t.next = {
      memoizedState: i,
      baseState: i,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: mi,
        lastRenderedState: i
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Ov(e) {
    var t = Tv(e);
    t.next === null && (t = e.alternate.memoizedState), za(
      e,
      t.next.queue,
      {},
      Jt()
    );
  }
  function Jc() {
    return yt(Fo);
  }
  function Av() {
    return et().memoizedState;
  }
  function Dv() {
    return et().memoizedState;
  }
  function gC(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var i = Jt();
          e = ki(i);
          var o = Xi(t, e, i);
          o !== null && (Ut(o, t, i), Ta(o, t, i)), t = { cache: Rc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function pC(e, t, i) {
    var o = Jt();
    i = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, iu(e) ? Mv(t, i) : (i = hc(e, t, i, o), i !== null && (Ut(i, e, o), zv(i, t, o)));
  }
  function Nv(e, t, i) {
    var o = Jt();
    za(e, t, i, o);
  }
  function za(e, t, i, o) {
    var u = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (iu(e)) Mv(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var m = t.lastRenderedState, w = c(m, i);
          if (u.hasEagerState = !0, u.eagerState = w, kt(w, m))
            return jr(e, t, u, 0), qe === null && zr(), !1;
        } catch {
        } finally {
        }
      if (i = hc(e, t, u, o), i !== null)
        return Ut(i, e, o), zv(i, t, o), !0;
    }
    return !1;
  }
  function Wc(e, t, i, o) {
    if (o = {
      lane: 2,
      revertLane: qf(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, iu(e)) {
      if (t) throw Error(r(479));
    } else
      t = hc(
        e,
        i,
        o,
        2
      ), t !== null && Ut(t, e, 2);
  }
  function iu(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function Mv(e, t) {
    Eo = Qr = !0;
    var i = e.pending;
    i === null ? t.next = t : (t.next = i.next, i.next = t), e.pending = t;
  }
  function zv(e, t, i) {
    if ((i & 4194048) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, i |= o, t.lanes = i, jp(e, i);
    }
  }
  var lu = {
    readContext: yt,
    use: Wr,
    useCallback: Ze,
    useContext: Ze,
    useEffect: Ze,
    useImperativeHandle: Ze,
    useLayoutEffect: Ze,
    useInsertionEffect: Ze,
    useMemo: Ze,
    useReducer: Ze,
    useRef: Ze,
    useState: Ze,
    useDebugValue: Ze,
    useDeferredValue: Ze,
    useTransition: Ze,
    useSyncExternalStore: Ze,
    useId: Ze,
    useHostTransitionStatus: Ze,
    useFormState: Ze,
    useActionState: Ze,
    useOptimistic: Ze,
    useMemoCache: Ze,
    useCacheRefresh: Ze,
    useEffectEvent: Ze
  }, jv = {
    readContext: yt,
    use: Wr,
    useCallback: function(e, t) {
      return Ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: hv,
    useImperativeHandle: function(e, t, i) {
      i = i != null ? i.concat([e]) : null, tu(
        4194308,
        4,
        bv.bind(null, t, e),
        i
      );
    },
    useLayoutEffect: function(e, t) {
      return tu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      tu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var i = Ot();
      t = t === void 0 ? null : t;
      var o = e();
      if (Ul) {
        Ui(!0);
        try {
          e();
        } finally {
          Ui(!1);
        }
      }
      return i.memoizedState = [o, t], o;
    },
    useReducer: function(e, t, i) {
      var o = Ot();
      if (i !== void 0) {
        var u = i(t);
        if (Ul) {
          Ui(!0);
          try {
            i(t);
          } finally {
            Ui(!1);
          }
        }
      } else u = t;
      return o.memoizedState = o.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, o.queue = e, e = e.dispatch = pC.bind(
        null,
        Ce,
        e
      ), [o.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Yc(e);
      var t = e.queue, i = Nv.bind(null, Ce, t);
      return t.dispatch = i, [e.memoizedState, i];
    },
    useDebugValue: Kc,
    useDeferredValue: function(e, t) {
      var i = Ot();
      return Qc(i, e, t);
    },
    useTransition: function() {
      var e = Yc(!1);
      return e = Rv.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), Ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, i) {
      var o = Ce, u = Ot();
      if (_e) {
        if (i === void 0)
          throw Error(r(407));
        i = i();
      } else {
        if (i = t(), qe === null)
          throw Error(r(349));
        (De & 127) !== 0 || tv(o, t, i);
      }
      u.memoizedState = i;
      var c = { value: i, getSnapshot: t };
      return u.queue = c, hv(iv.bind(null, o, c, e), [
        e
      ]), o.flags |= 2048, Ro(
        9,
        { destroy: void 0 },
        nv.bind(
          null,
          o,
          c,
          i,
          t
        ),
        null
      ), i;
    },
    useId: function() {
      var e = Ot(), t = qe.identifierPrefix;
      if (_e) {
        var i = jn, o = zn;
        i = (o & ~(1 << 32 - Ft(o) - 1)).toString(32) + i, t = "_" + t + "R_" + i, i = Zr++, 0 < i && (t += "H" + i.toString(32)), t += "_";
      } else
        i = rC++, t = "_" + t + "r_" + i.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Jc,
    useFormState: dv,
    useActionState: dv,
    useOptimistic: function(e) {
      var t = Ot();
      t.memoizedState = t.baseState = e;
      var i = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = i, t = Wc.bind(
        null,
        Ce,
        !0,
        i
      ), i.dispatch = t, [e, t];
    },
    useMemoCache: Gc,
    useCacheRefresh: function() {
      return Ot().memoizedState = gC.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = Ot(), i = { impl: e };
      return t.memoizedState = i, function() {
        if ((He & 2) !== 0)
          throw Error(r(440));
        return i.impl.apply(void 0, arguments);
      };
    }
  }, Lv = {
    readContext: yt,
    use: Wr,
    useCallback: Cv,
    useContext: yt,
    useEffect: Xc,
    useImperativeHandle: wv,
    useInsertionEffect: Sv,
    useLayoutEffect: xv,
    useMemo: Ev,
    useReducer: eu,
    useRef: vv,
    useState: function() {
      return eu(mi);
    },
    useDebugValue: Kc,
    useDeferredValue: function(e, t) {
      var i = et();
      return _v(
        i,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = eu(mi)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Ma(e),
        t
      ];
    },
    useSyncExternalStore: ev,
    useId: Av,
    useHostTransitionStatus: Jc,
    useFormState: gv,
    useActionState: gv,
    useOptimistic: function(e, t) {
      var i = et();
      return av(i, Ge, e, t);
    },
    useMemoCache: Gc,
    useCacheRefresh: Dv,
    useEffectEvent: yv
  }, mC = {
    readContext: yt,
    use: Wr,
    useCallback: Cv,
    useContext: yt,
    useEffect: Xc,
    useImperativeHandle: wv,
    useInsertionEffect: Sv,
    useLayoutEffect: xv,
    useMemo: Ev,
    useReducer: Fc,
    useRef: vv,
    useState: function() {
      return Fc(mi);
    },
    useDebugValue: Kc,
    useDeferredValue: function(e, t) {
      var i = et();
      return Ge === null ? Qc(i, e, t) : _v(
        i,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Fc(mi)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : Ma(e),
        t
      ];
    },
    useSyncExternalStore: ev,
    useId: Av,
    useHostTransitionStatus: Jc,
    useFormState: mv,
    useActionState: mv,
    useOptimistic: function(e, t) {
      var i = et();
      return Ge !== null ? av(i, Ge, e, t) : (i.baseState = e, [e, i.queue.dispatch]);
    },
    useMemoCache: Gc,
    useCacheRefresh: Dv,
    useEffectEvent: yv
  };
  function ef(e, t, i, o) {
    t = e.memoizedState, i = i(o, t), i = i == null ? t : P({}, t, i), e.memoizedState = i, e.lanes === 0 && (e.updateQueue.baseState = i);
  }
  var tf = {
    enqueueSetState: function(e, t, i) {
      e = e._reactInternals;
      var o = Jt(), u = ki(o);
      u.payload = t, i != null && (u.callback = i), t = Xi(e, u, o), t !== null && (Ut(t, e, o), Ta(t, e, o));
    },
    enqueueReplaceState: function(e, t, i) {
      e = e._reactInternals;
      var o = Jt(), u = ki(o);
      u.tag = 1, u.payload = t, i != null && (u.callback = i), t = Xi(e, u, o), t !== null && (Ut(t, e, o), Ta(t, e, o));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var i = Jt(), o = ki(i);
      o.tag = 2, t != null && (o.callback = t), t = Xi(e, o, i), t !== null && (Ut(t, e, i), Ta(t, e, i));
    }
  };
  function Hv(e, t, i, o, u, c, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, c, m) : t.prototype && t.prototype.isPureReactComponent ? !Sa(i, o) || !Sa(u, c) : !0;
  }
  function Pv(e, t, i, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(i, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(i, o), t.state !== e && tf.enqueueReplaceState(t, t.state, null);
  }
  function $l(e, t) {
    var i = t;
    if ("ref" in t) {
      i = {};
      for (var o in t)
        o !== "ref" && (i[o] = t[o]);
    }
    if (e = e.defaultProps) {
      i === t && (i = P({}, i));
      for (var u in e)
        i[u] === void 0 && (i[u] = e[u]);
    }
    return i;
  }
  function Uv(e) {
    Mr(e);
  }
  function $v(e) {
    console.error(e);
  }
  function Vv(e) {
    Mr(e);
  }
  function ou(e, t) {
    try {
      var i = e.onUncaughtError;
      i(t.value, { componentStack: t.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Iv(e, t, i) {
    try {
      var o = e.onCaughtError;
      o(i.value, {
        componentStack: i.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function nf(e, t, i) {
    return i = ki(i), i.tag = 3, i.payload = { element: null }, i.callback = function() {
      ou(e, t);
    }, i;
  }
  function Bv(e) {
    return e = ki(e), e.tag = 3, e;
  }
  function Gv(e, t, i, o) {
    var u = i.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = o.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Iv(t, i, o);
      };
    }
    var m = i.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      Iv(t, i, o), typeof u != "function" && (nl === null ? nl = /* @__PURE__ */ new Set([this]) : nl.add(this));
      var w = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: w !== null ? w : ""
      });
    });
  }
  function vC(e, t, i, o, u) {
    if (i.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (t = i.alternate, t !== null && Nl(
        t,
        i,
        u,
        !0
      ), i = St.current, i !== null) {
        switch (i.tag) {
          case 31:
          case 13:
          case 19:
            return _t === null ? Ru() : i.alternate === null && Je === 0 && (Je = 3), i.flags &= -257, i.flags |= 65536, i.lanes = u, o === Fr ? i.flags |= 16384 : (t = i.updateQueue, t === null ? i.updateQueue = /* @__PURE__ */ new Set([o]) : t.add(o), If(e, o, u)), !1;
          case 22:
            return i.flags |= 65536, o === Fr ? i.flags |= 16384 : (t = i.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, i.updateQueue = t) : (i = t.retryQueue, i === null ? t.retryQueue = /* @__PURE__ */ new Set([o]) : i.add(o)), If(e, o, u)), !1;
        }
        throw Error(r(435, i.tag));
      }
      return If(e, o, u), Ru(), !1;
    }
    if (_e)
      return t = St.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, o !== wc && (e = Error(r(422), { cause: o }), wa(sn(e, i)))) : (o !== wc && (t = Error(r(423), {
        cause: o
      }), wa(
        sn(t, i)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, o = sn(o, i), u = nf(
        e.stateNode,
        o,
        u
      ), Mc(e, u), Je !== 4 && (Je = 2)), !1;
    var c = Error(r(520), { cause: o });
    if (c = sn(c, i), Ia === null ? Ia = [c] : Ia.push(c), Je !== 4 && (Je = 2), t === null) return !0;
    o = sn(o, i), i = t;
    do {
      switch (i.tag) {
        case 3:
          return i.flags |= 65536, e = u & -u, i.lanes |= e, e = nf(i.stateNode, o, e), Mc(i, e), !1;
        case 1:
          if (t = i.type, c = i.stateNode, (i.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (nl === null || !nl.has(c))))
            return i.flags |= 65536, u &= -u, i.lanes |= u, u = Bv(u), Gv(
              u,
              e,
              i,
              o
            ), Mc(i, u), !1;
          break;
        case 22:
          if (i.memoizedState !== null)
            return i.flags |= 65536, !1;
      }
      i = i.return;
    } while (i !== null);
    return !1;
  }
  var lf = Error(r(461)), ot = !1;
  function st(e, t, i, o) {
    t.child = e === null ? km(t, null, i, o) : Pl(
      t,
      e.child,
      i,
      o
    );
  }
  function qv(e, t, i, o, u) {
    i = i.render;
    var c = t.ref;
    if ("ref" in o) {
      var m = {};
      for (var w in o)
        w !== "ref" && (m[w] = o[w]);
    } else m = o;
    return Ml(t), o = $c(
      e,
      t,
      i,
      m,
      c,
      u
    ), w = Vc(), e !== null && !ot ? (Ic(e, t, u), vi(e, t, u)) : (_e && w && Ur(t), t.flags |= 1, st(e, t, o, u), t.child);
  }
  function Fv(e, t, i, o, u) {
    if (e === null) {
      var c = i.type;
      return typeof c == "function" && !yc(c) && c.defaultProps === void 0 && i.compare === null ? (t.tag = 15, t.type = c, Yv(
        e,
        t,
        c,
        o,
        u
      )) : (e = Hr(
        i.type,
        null,
        o,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !df(e, u)) {
      var m = c.memoizedProps;
      if (i = i.compare, i = i !== null ? i : Sa, i(m, o) && e.ref === t.ref)
        return vi(e, t, u);
    }
    return t.flags |= 1, e = ci(c, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Yv(e, t, i, o, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Sa(c, o) && e.ref === t.ref)
        if (ot = !1, t.pendingProps = o = c, df(e, u))
          (e.flags & 131072) !== 0 && (ot = !0);
        else
          return t.lanes = e.lanes, vi(e, t, u);
    }
    return of(
      e,
      t,
      i,
      o,
      u
    );
  }
  function kv(e, t, i, o) {
    var u = o.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), o.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | i : i, e !== null) {
          for (o = t.child = e.child, u = 0; o !== null; )
            u = u | o.lanes | o.childLanes, o = o.sibling;
          o = u & ~c;
        } else o = 0, t.child = null;
        return Xv(
          e,
          t,
          c,
          i,
          o
        );
      }
      if ((i & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Gr(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? Qm(t, c) : jc(), Zm(t);
      else
        return o = t.lanes = 536870912, Xv(
          e,
          t,
          c !== null ? c.baseLanes | i : i,
          i,
          o
        );
    } else
      c !== null ? (Gr(t, c.cachePool), Qm(t, c), Zi(), t.memoizedState = null) : (e !== null && Gr(t, null), jc(), Zi());
    return st(e, t, u, i), t.child;
  }
  function ja(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Xv(e, t, i, o, u) {
    var c = Oc();
    return c = c === null ? null : { parent: it._currentValue, pool: c }, t.memoizedState = {
      baseLanes: i,
      cachePool: c
    }, e !== null && Gr(t, null), jc(), Zm(t), e !== null && Nl(e, t, o, !0), t.childLanes = u, null;
  }
  function au(e, t) {
    return t = ru(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Kv(e, t, i) {
    return Pl(t, e.child, null, i), e = au(t, t.pendingProps), e.flags |= 2, Xt(t), t.memoizedState = null, e;
  }
  function hC(e, t, i) {
    var o = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (o.mode === "hidden")
          return e = au(t, o), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ja(null, e);
        if (Hc(t), (e = Fe) ? (e = by(
          e,
          dn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ii !== null ? { id: zn, overflow: jn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Mm(e), i.return = t, t.child = i, pt = t, Fe = null)) : e = null, e === null) throw Gi(t);
        return t.lanes = 536870912, null;
      }
      return au(t, o);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var m = c.dehydrated;
      if (Hc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Kv(
            e,
            t,
            i
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ot || Nl(e, t, i, !1), u = (i & e.childLanes) !== 0, ot || u) {
        if (Ki.current === null) {
          if (o = qe, o !== null && (m = Lp(o, i), m !== 0 && m !== c.retryLane))
            throw c.retryLane = m, Tl(e, m), Ut(o, e, m), lf;
          Ru();
        }
        t = Kv(
          e,
          t,
          i
        );
      } else
        e = c.treeContext, Fe = pn(m.nextSibling), pt = t, _e = !0, Bi = null, dn = !1, e !== null && Lm(t, e), t = au(t, o), t.flags |= 134221824;
      return t;
    }
    return e = ci(e.child, {
      mode: o.mode,
      children: o.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function To(e, t) {
    var i = t.ref;
    if (i === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof i != "function" && typeof i != "object")
        throw Error(r(284));
      (e === null || e.ref !== i) && (t.flags |= 4194816);
    }
  }
  function of(e, t, i, o, u) {
    return Ml(t), i = $c(
      e,
      t,
      i,
      o,
      void 0,
      u
    ), o = Vc(), e !== null && !ot ? (Ic(e, t, u), vi(e, t, u)) : (_e && o && Ur(t), t.flags |= 1, st(e, t, i, u), t.child);
  }
  function Qv(e, t, i, o, u, c) {
    return Ml(t), t.updateQueue = null, i = Wm(
      t,
      o,
      i,
      u
    ), Jm(e), o = Vc(), e !== null && !ot ? (Ic(e, t, c), vi(e, t, c)) : (_e && o && Ur(t), t.flags |= 1, st(e, t, i, c), t.child);
  }
  function Zv(e, t, i, o, u) {
    if (Ml(t), t.stateNode === null) {
      var c = ho, m = i.contextType;
      typeof m == "object" && m !== null && (c = yt(m)), c = new i(o, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = tf, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = o, c.state = t.memoizedState, c.refs = {}, Dc(t), m = i.contextType, c.context = typeof m == "object" && m !== null ? yt(m) : ho, c.state = t.memoizedState, m = i.getDerivedStateFromProps, typeof m == "function" && (ef(
        t,
        i,
        m,
        o
      ), c.state = t.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (m = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), m !== c.state && tf.enqueueReplaceState(c, c.state, null), Aa(t, o, c, u), Oa(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), o = !0;
    } else if (e === null) {
      c = t.stateNode;
      var w = t.memoizedProps, O = $l(i, w);
      c.props = O;
      var j = c.context, B = i.contextType;
      m = ho, typeof B == "object" && B !== null && (m = yt(B));
      var Y = i.getDerivedStateFromProps;
      B = typeof Y == "function" || typeof c.getSnapshotBeforeUpdate == "function", w = t.pendingProps !== w, B || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (w || j !== m) && Pv(
        t,
        c,
        o,
        m
      ), Yi = !1;
      var M = t.memoizedState;
      c.state = M, Aa(t, o, c, u), Oa(), j = t.memoizedState, w || M !== j || Yi ? (typeof Y == "function" && (ef(
        t,
        i,
        Y,
        o
      ), j = t.memoizedState), (O = Yi || Hv(
        t,
        i,
        O,
        o,
        M,
        j,
        m
      )) ? (B || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = j), c.props = o, c.state = j, c.context = m, o = O) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      c = t.stateNode, Nc(e, t), m = t.memoizedProps, B = $l(i, m), c.props = B, Y = t.pendingProps, M = c.context, j = i.contextType, O = ho, typeof j == "object" && j !== null && (O = yt(j)), w = i.getDerivedStateFromProps, (j = typeof w == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m !== Y || M !== O) && Pv(
        t,
        c,
        o,
        O
      ), Yi = !1, M = t.memoizedState, c.state = M, Aa(t, o, c, u), Oa();
      var I = t.memoizedState;
      m !== Y || M !== I || Yi || e !== null && e.dependencies !== null && Ir(e.dependencies) ? (typeof w == "function" && (ef(
        t,
        i,
        w,
        o
      ), I = t.memoizedState), (B = Yi || Hv(
        t,
        i,
        B,
        o,
        M,
        I,
        O
      ) || e !== null && e.dependencies !== null && Ir(e.dependencies)) ? (j || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(o, I, O), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        o,
        I,
        O
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = I), c.props = o, c.state = I, c.context = O, o = B) : (typeof c.componentDidUpdate != "function" || m === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return c = o, To(e, t), o = (t.flags & 128) !== 0, c || o ? (c = t.stateNode, i = o && typeof i.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && o ? (t.child = Pl(
      t,
      e.child,
      null,
      u
    ), t.child = Pl(
      t,
      null,
      i,
      u
    )) : st(e, t, i, u), t.memoizedState = c.state, e = t.child) : e = vi(
      e,
      t,
      u
    ), e;
  }
  function Jv(e, t, i, o) {
    return Al(), t.flags |= 256, st(e, t, i, o), t.child;
  }
  var af = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function rf(e) {
    return { baseLanes: e, cachePool: Im() };
  }
  function uf(e, t, i) {
    return e = e !== null ? e.childLanes & ~i : 0, t && (e |= Zt), e;
  }
  function Wv(e, t, i) {
    var o = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, m;
    if ((m = c) || (m = e !== null && e.memoizedState === null ? !1 : (xt.current & 2) !== 0), m && (u = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (u ? Qi(t) : Zi(), (e = Fe) ? (e = by(
          e,
          dn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ii !== null ? { id: zn, overflow: jn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, i = Mm(e), i.return = t, t.child = i, pt = t, Fe = null)) : e = null, e === null) throw Gi(t);
        return rd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = o.children, o = o.fallback, u ? (Zi(), u = t.mode, c = ru(
        { mode: "hidden", children: c },
        u
      ), o = Ol(
        o,
        u,
        i,
        null
      ), c.return = t, o.return = t, c.sibling = o, t.child = c, o = t.child, o.memoizedState = rf(i), o.childLanes = uf(
        e,
        m,
        i
      ), t.memoizedState = af, ja(null, o)) : (Qi(t), sf(t, c));
    }
    var w = e.memoizedState;
    if (w !== null) {
      var O = w.dehydrated;
      if (O !== null)
        return yC(
          e,
          t,
          c,
          m,
          o,
          O,
          w,
          i
        );
    }
    return u ? (Zi(), u = o.fallback, c = t.mode, w = e.child, O = w.sibling, o = ci(w, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = w.subtreeFlags & 1206910976, O !== null ? u = ci(O, u) : (u = Ol(
      u,
      c,
      i,
      null
    ), u.flags |= 2), u.return = t, o.return = t, o.sibling = u, t.child = o, ja(null, o), o = t.child, u = e.child.memoizedState, u === null ? u = rf(i) : (c = u.cachePool, c !== null ? (w = it._currentValue, c = c.parent !== w ? { parent: w, pool: w } : c) : c = Im(), u = {
      baseLanes: u.baseLanes | i,
      cachePool: c
    }), o.memoizedState = u, o.childLanes = uf(
      e,
      m,
      i
    ), t.memoizedState = af, ja(e.child, o)) : (Qi(t), i = e.child, e = i.sibling, i = ci(i, {
      mode: "visible",
      children: o.children
    }), i.return = t, i.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = i, t.memoizedState = null, i);
  }
  function sf(e, t) {
    return t = ru(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function ru(e, t) {
    return e = jt(22, e, null, t), e.lanes = 0, e;
  }
  function uu(e, t, i) {
    return Pl(t, e.child, null, i), e = sf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function yC(e, t, i, o, u, c, m, w) {
    if (i)
      return t.flags & 256 ? (Qi(t), t.flags &= -257, uu(
        e,
        t,
        w
      )) : t.memoizedState !== null ? (Zi(), t.child = e.child, t.flags |= 128, null) : (Zi(), c = u.fallback, m = t.mode, u = ru(
        { mode: "visible", children: u.children },
        m
      ), c = Ol(
        c,
        m,
        w,
        null
      ), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, Pl(t, e.child, null, w), u = t.child, u.memoizedState = rf(w), u.childLanes = uf(
        e,
        o,
        w
      ), t.memoizedState = af, ja(null, u));
    if (Qi(t), rd(c)) {
      if (o = c.nextSibling && c.nextSibling.dataset, o) var O = o.dgst;
      return o = O, o !== "" && (u = Error(r(419)), u.stack = "", u.digest = o, wa({ value: u, source: null, stack: null })), uu(
        e,
        t,
        w
      );
    }
    if (ot || Nl(e, t, w, !1), o = (w & e.childLanes) !== 0, ot || o) {
      if (Ki.current !== null)
        return uu(
          e,
          t,
          w
        );
      if (o = qe, o !== null && (u = Lp(
        o,
        w
      ), u !== 0 && u !== m.retryLane))
        throw m.retryLane = u, Tl(e, u), Ut(o, e, u), lf;
      return ad(c) || Ru(), uu(
        e,
        t,
        w
      );
    }
    return ad(c) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, Fe = pn(c.nextSibling), pt = t, _e = !0, Bi = null, dn = !1, e !== null && Lm(t, e), t = sf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function eh(e, t, i) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), Vr(e.return, t, i);
  }
  function th(e) {
    for (var t = null; e !== null; ) {
      var i = e.alternate;
      i !== null && Kr(i) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function su(e, t, i, o, u, c) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: o,
      tail: i,
      tailMode: u,
      treeForkCount: c
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = o, m.tail = i, m.tailMode = u, m.treeForkCount = c);
  }
  function cf(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var i = t.sibling;
      t.sibling = e.child, e.child = t, t = i;
    }
  }
  function ff(e, t, i) {
    var o = t.pendingProps, u = o.revealOrder, c = o.tail;
    o = o.children;
    var m = xt.current;
    if (t.flags & 128)
      return Da(t, m), null;
    var w = (m & 2) !== 0;
    if (w ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, Da(t, m), u === "backwards" && e !== null ? (cf(e), st(e, t, o, i), cf(e)) : st(e, t, o, i), o = _e ? ba : 0, !w && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && eh(e, i, t);
        else if (e.tag === 19)
          eh(e, i, t);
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
        i = th(t.child), i === null ? (u = t.child, t.child = null) : (u = i.sibling, i.sibling = null, cf(t)), su(
          t,
          !0,
          u,
          null,
          c,
          o
        );
        break;
      case "unstable_legacy-backwards":
        for (i = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && Kr(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = i, i = u, u = e;
        }
        su(
          t,
          !0,
          i,
          null,
          c,
          o
        );
        break;
      case "together":
        su(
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
        i = th(t.child), i === null ? (u = t.child, t.child = null) : (u = i.sibling, i.sibling = null), su(
          t,
          !1,
          u,
          i,
          c,
          o
        );
    }
    return t.child;
  }
  function nh(e, t, i) {
    var o = t.pendingProps;
    return qi(t, t.type, o.value), st(e, t, o.children, i), t.child;
  }
  function vi(e, t, i) {
    if (e !== null && (t.dependencies = e.dependencies), tl |= t.lanes, (i & t.childLanes) === 0)
      if (e !== null) {
        if (Nl(
          e,
          t,
          i,
          !1
        ), (i & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, i = ci(e, e.pendingProps), t.child = i, i.return = t; e.sibling !== null; )
        e = e.sibling, i = i.sibling = ci(e, e.pendingProps), i.return = t;
      i.sibling = null;
    }
    return t.child;
  }
  function df(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Ir(e)));
  }
  function SC(e, t, i) {
    switch (t.tag) {
      case 3:
        pr(t, t.stateNode.containerInfo), qi(t, it, e.memoizedState.cache), Al();
        break;
      case 27:
      case 5:
        Us(t);
        break;
      case 4:
        pr(t, t.stateNode.containerInfo);
        break;
      case 10:
        qi(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Hc(t), null;
        break;
      case 13:
        var o = t.memoizedState;
        if (o !== null) {
          if (o.dehydrated !== null)
            return Qi(t), t.flags |= 128, null;
          o = Nl(
            e,
            t,
            i,
            !1
          );
          var u = t.child.childLanes;
          return o || (i & u) !== 0 ? Wv(e, t, i) : (Qi(t), e = vi(
            e,
            t,
            i
          ), e !== null ? e.sibling : null);
        }
        Qi(t);
        break;
      case 19:
        if (t.flags & 128)
          return ff(
            e,
            t,
            i
          );
        if (u = (e.flags & 128) !== 0, o = (i & t.childLanes) !== 0, o || (Nl(
          e,
          t,
          i,
          !1
        ), o = (i & t.childLanes) !== 0), u) {
          if (o)
            return ff(
              e,
              t,
              i
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Da(t, xt.current), o) break;
        return null;
      case 22:
        return t.lanes = 0, kv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        qi(t, it, e.memoizedState.cache);
    }
    return vi(e, t, i);
  }
  function ih(e, t, i) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ot = !0;
      else {
        if (!df(e, i) && (t.flags & 128) === 0)
          return ot = !1, SC(
            e,
            t,
            i
          );
        ot = (e.flags & 131072) !== 0;
      }
    else
      ot = !1, _e && (t.flags & 1048576) !== 0 && jm(t, ba, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var o = t.pendingProps;
          if (e = Ll(t.elementType), t.type = e, typeof e == "function")
            yc(e) ? (o = $l(e, o), t.tag = 1, t = Zv(
              null,
              t,
              e,
              o,
              i
            )) : (t.tag = 0, t = of(
              null,
              t,
              e,
              o,
              i
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === k) {
                t.tag = 11, t = qv(
                  null,
                  t,
                  e,
                  o,
                  i
                );
                break e;
              } else if (u === ae) {
                t.tag = 14, t = Fv(
                  null,
                  t,
                  e,
                  o,
                  i
                );
                break e;
              } else if (u === pe) {
                t.tag = 10, t.type = e, t = nh(
                  null,
                  t,
                  i
                );
                break e;
              }
            }
            throw t = we(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return of(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 1:
        return o = t.type, u = $l(
          o,
          t.pendingProps
        ), Zv(
          e,
          t,
          o,
          u,
          i
        );
      case 3:
        e: {
          if (pr(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          o = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, Nc(e, t), Aa(t, o, null, i);
          var m = t.memoizedState;
          if (o = m.cache, qi(t, it, o), o !== c.cache && _c(
            t,
            [it],
            i,
            !0
          ), Oa(), o = m.element, c.isDehydrated)
            if (c = {
              element: o,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = Jv(
                e,
                t,
                o,
                i
              );
              break e;
            } else if (o !== u) {
              u = sn(
                Error(r(424)),
                t
              ), wa(u), t = Jv(
                e,
                t,
                o,
                i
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
              for (Fe = pn(e.firstChild), pt = t, _e = !0, Bi = null, dn = !0, i = km(
                t,
                null,
                o,
                i
              ), t.child = i; i; )
                i.flags = i.flags & -3 | 134221824, i = i.sibling;
            }
          else {
            if (Al(), o === u) {
              t = vi(
                e,
                t,
                i
              );
              break e;
            }
            st(e, t, o, i);
          }
          t = t.child;
        }
        return t;
      case 26:
        return To(e, t), e === null ? (i = Oy(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = i : _e || (t.stateNode = ry(
          t.type,
          t.pendingProps,
          Nn.current,
          t
        )) : t.memoizedState = Oy(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Us(t), e === null && _e && (o = t.stateNode = Ey(
          t.type,
          t.pendingProps,
          Nn.current
        ), pt = t, dn = !0, u = Fe, ol(t.type) ? (ud = u, Fe = pn(o.firstChild)) : Fe = u), st(
          e,
          t,
          t.pendingProps.children,
          i
        ), To(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((u = o = Fe) && (o = gE(
          o,
          t.type,
          t.pendingProps,
          dn
        ), o !== null ? (t.stateNode = o, pt = t, Fe = pn(o.firstChild), dn = !1, u = !0) : u = !1), u || Gi(t)), Us(t), u = t.type, c = t.pendingProps, m = e !== null ? e.memoizedProps : null, o = c.children, Wf(u, c) ? o = null : m !== null && Wf(u, m) && (t.flags |= 32), t.memoizedState !== null && (u = $c(
          e,
          t,
          uC,
          null,
          null,
          i
        ), Fo._currentValue = u), To(e, t), st(e, t, o, i), t.child;
      case 6:
        return e === null && _e && ((e = i = Fe) && (i = pE(
          i,
          t.pendingProps,
          dn
        ), i !== null ? (t.stateNode = i, pt = t, Fe = null, e = !0) : e = !1), e || Gi(t)), null;
      case 13:
        return Wv(e, t, i);
      case 4:
        return pr(
          t,
          t.stateNode.containerInfo
        ), o = t.pendingProps, e === null ? t.child = Pl(
          t,
          null,
          o,
          i
        ) : st(e, t, o, i), t.child;
      case 11:
        return qv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 7:
        return o = t.pendingProps, To(e, t), st(e, t, o, i), t.child;
      case 8:
        return st(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 12:
        return st(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 10:
        return nh(e, t, i);
      case 9:
        return u = t.type._context, o = t.pendingProps.children, Ml(t), u = yt(u), o = o(u), t.flags |= 1, st(e, t, o, i), t.child;
      case 14:
        return Fv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 15:
        return Yv(
          e,
          t,
          t.type,
          t.pendingProps,
          i
        );
      case 19:
        return ff(e, t, i);
      case 31:
        return hC(e, t, i);
      case 22:
        return kv(
          e,
          t,
          i,
          t.pendingProps
        );
      case 24:
        return Ml(t), o = yt(it), e === null ? (u = Oc(), u === null && (u = qe, c = Rc(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= i), u = c), t.memoizedState = { parent: o, cache: u }, Dc(t), qi(t, it, u)) : ((e.lanes & i) !== 0 && (Nc(e, t), Aa(t, null, null, i), Oa()), u = e.memoizedState, c = t.memoizedState, u.parent !== o ? (u = { parent: o, cache: o }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), qi(t, it, o)) : (o = c.cache, qi(t, it, o), o !== u.cache && _c(
          t,
          [it],
          i,
          !0
        ))), st(
          e,
          t,
          t.pendingProps.children,
          i
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), o = t.pendingProps, o.name != null && o.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && Ur(t), e !== null && e.memoizedProps.name !== o.name ? t.flags |= 4194816 : To(e, t), st(e, t, o.children, i), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function hi(e) {
    e.flags |= 4;
  }
  function gf(e, t, i, o, u) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = i === null ? My(t, o) : My(t, o) && (o.src !== i.src || o.srcSet !== i.srcSet)), c) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Uh()) e.flags |= 8192;
        else
          throw Hl = Fr, Ac;
    } else e.flags &= -16777217;
  }
  function lh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !zy(t))
      if (Uh()) e.flags |= 8192;
      else
        throw Hl = Fr, Ac;
  }
  function cu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Mp() : 536870912, e.lanes |= t, Mo |= t);
  }
  function La(e, t) {
    if (!_e)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var i = e.tail, o = null; i !== null; )
            i.alternate !== null && (o = i), i = i.sibling;
          o === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : o.sibling = null;
          break;
        default:
          for (t = e.tail, i = null; t !== null; )
            t.alternate !== null && (i = t), t = t.sibling;
          i === null ? e.tail = null : i.sibling = null;
      }
  }
  function Ye(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, i = 0, o = 0;
    if (t)
      for (var u = e.child; u !== null; )
        i |= u.lanes | u.childLanes, o |= u.subtreeFlags & 1206910976, o |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        i |= u.lanes | u.childLanes, o |= u.subtreeFlags, o |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= o, e.childLanes = i, t;
  }
  function xC(e, t, i) {
    var o = t.pendingProps;
    switch (bc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ye(t), null;
      case 1:
        return Ye(t), null;
      case 3:
        return i = t.stateNode, o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), gi(it), io(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (xo(t) ? hi(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Cc())), Ye(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (hi(t), c !== null ? (Ye(t), lh(t, c)) : (Ye(t), gf(
          t,
          u,
          null,
          o,
          i
        ))) : c ? c !== e.memoizedState ? (hi(t), Ye(t), lh(t, c)) : (Ye(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== o && hi(t), Ye(t), gf(
          t,
          u,
          e,
          o,
          i
        )), null;
      case 27:
        if (mr(t), i = Nn.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && hi(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          e = an.current, xo(t) ? Hm(t) : (e = Ey(u, o, i), t.stateNode = e, hi(t));
        }
        return Ye(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (mr(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && hi(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ye(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = an.current, xo(t))
            Hm(t);
          else {
            var m = Ya(
              Nn.current
            );
            switch (c) {
              case 1:
                c = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = m.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof o.is == "string" ? m.createElement("select", {
                      is: o.is
                    }) : m.createElement("select"), o.multiple ? c.multiple = !0 : o.size && (c.size = o.size);
                    break;
                  default:
                    c = typeof o.is == "string" ? m.createElement(u, { is: o.is }) : m.createElement(u);
                }
            }
            c[ht] = t, c[zt] = o;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                c.appendChild(m.stateNode);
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
            t.stateNode = c;
            e: switch (wt(c, u, o), u) {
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
            o && hi(t);
          }
        }
        return Ye(t), t.subtreeFlags &= -33554433, gf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          i
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== o && hi(t);
        else {
          if (typeof o != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Nn.current, xo(t)) {
            if (e = t.stateNode, i = t.memoizedProps, o = null, u = pt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  o = u.memoizedProps;
              }
            e[ht] = t, e = !!(e.nodeValue === i || o !== null && o.suppressHydrationWarning === !0 || iy(e.nodeValue, i)), e || Gi(t, !0);
          } else
            e = Ya(e).createTextNode(
              o
            ), e[ht] = t, t.stateNode = e;
        }
        return Ye(t), null;
      case 31:
        if (i = t.memoizedState, e === null || e.memoizedState !== null) {
          if (o = xo(t), i !== null) {
            if (e === null) {
              if (!o) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[ht] = t;
            } else
              Al(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), e = !1;
          } else
            i = Cc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), e = !0;
          if (!e)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ye(t), null;
      case 13:
        if (o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = xo(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[ht] = t;
            } else
              Al(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ye(t), u = !1;
          } else
            u = Cc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Xt(t), t) : (Xt(t), null);
        }
        return Xt(t), (t.flags & 128) !== 0 ? (t.lanes = i, t) : (i = o !== null, e = e !== null && e.memoizedState !== null, i && (o = t.child, u = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (u = o.alternate.memoizedState.cachePool.pool), c = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (c = o.memoizedState.cachePool.pool), c !== u && (o.flags |= 2048)), i !== e && i && (t.child.flags |= 8192), cu(t, t.updateQueue), Ye(t), null);
      case 4:
        return io(), e === null && Xf(t.stateNode.containerInfo), t.flags |= 67108864, Ye(t), null;
      case 10:
        return gi(t.type), Ye(t), null;
      case 19:
        if (Pc(t), o = t.memoizedState, o === null) return Ye(t), null;
        if (u = (t.flags & 128) !== 0, c = o.rendering, c === null)
          if (u) La(o, !1);
          else {
            if (Je !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Kr(e), c !== null) {
                  for (t.flags |= 128, La(o, !1), e = c.updateQueue, t.updateQueue = e, cu(t, e), t.subtreeFlags = 0, e = i, i = t.child; i !== null; )
                    Nm(i, e), i = i.sibling;
                  return Da(
                    t,
                    xt.current & 1 | 2
                  ), _e && fi(t, o.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null && Gt() > wu && (t.flags |= 128, u = !0, La(o, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Kr(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, cu(t, e), La(o, !0), o.tail === null && o.tailMode !== "collapsed" && o.tailMode !== "visible" && !c.alternate && !_e)
                return Ye(t), null;
            } else
              2 * Gt() - o.renderingStartTime > wu && i !== 536870912 && (t.flags |= 128, u = !0, La(o, !1), t.lanes = 4194304);
          o.isBackwards ? (c.sibling = t.child, t.child = c) : (e = o.last, e !== null ? e.sibling = c : t.child = c, o.last = c);
        }
        if (o.tail !== null) {
          e = o.tail;
          e: {
            for (i = e; i !== null; ) {
              if (i.alternate !== null) {
                i = !1;
                break e;
              }
              i = i.sibling;
            }
            i = !0;
          }
          return o.rendering = e, o.tail = e.sibling, o.renderingStartTime = Gt(), e.sibling = null, c = xt.current, c = u ? c & 1 | 2 : c & 1, o.tailMode === "visible" || o.tailMode === "collapsed" || !i || _e ? Da(t, c) : (i = c, je(St, t), je(xt, i), _t === null && (_t = t)), _e && fi(t, o.treeForkCount), e;
        }
        return Ye(t), null;
      case 22:
      case 23:
        return Xt(t), Lc(), o = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== o && (t.flags |= 8192) : o && (t.flags |= 8192), o ? (i & 536870912) !== 0 && (t.flags & 128) === 0 && (Ye(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ye(t), i = t.updateQueue, i !== null && cu(t, i.retryQueue), i = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== i && (t.flags |= 2048), e !== null && ke(jl), null;
      case 24:
        return i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), gi(it), Ye(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ye(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function bC(e, t) {
    switch (bc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return gi(it), io(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return mr(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Xt(t), t.alternate === null)
            throw Error(r(340));
          Al();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Xt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Al();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Pc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return io(), null;
      case 10:
        return gi(t.type), null;
      case 22:
      case 23:
        return Xt(t), Lc(), e !== null && ke(jl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return gi(it), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function oh(e, t) {
    switch (bc(t), t.tag) {
      case 3:
        gi(it), io();
        break;
      case 26:
      case 27:
      case 5:
        mr(t);
        break;
      case 4:
        io();
        break;
      case 31:
        t.memoizedState !== null && Xt(t);
        break;
      case 13:
        Xt(t);
        break;
      case 19:
        Pc(t);
        break;
      case 10:
        gi(t.type);
        break;
      case 22:
      case 23:
        Xt(t), Lc(), e !== null && ke(jl);
        break;
      case 24:
        gi(it);
    }
  }
  function Ha(e, t) {
    try {
      var i = t.updateQueue, o = i !== null ? i.lastEffect : null;
      if (o !== null) {
        var u = o.next;
        i = u;
        do {
          if ((i.tag & e) === e) {
            o = void 0;
            var c = i.create, m = i.inst;
            o = c(), m.destroy = o;
          }
          i = i.next;
        } while (i !== u);
      }
    } catch (w) {
      Ve(t, t.return, w);
    }
  }
  function Ji(e, t, i) {
    try {
      var o = t.updateQueue, u = o !== null ? o.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        o = c;
        do {
          if ((o.tag & e) === e) {
            var m = o.inst, w = m.destroy;
            if (w !== void 0) {
              m.destroy = void 0, u = t;
              var O = i, j = w;
              try {
                j();
              } catch (B) {
                Ve(
                  u,
                  O,
                  B
                );
              }
            }
          }
          o = o.next;
        } while (o !== c);
      }
    } catch (B) {
      Ve(t, t.return, B);
    }
  }
  function ah(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var i = e.stateNode;
      try {
        Km(t, i);
      } catch (o) {
        Ve(e, e.return, o);
      }
    }
  }
  function rh(e, t, i) {
    i.props = $l(
      e.type,
      e.memoizedProps
    ), i.state = e.memoizedState;
    try {
      i.componentWillUnmount();
    } catch (o) {
      Ve(e, t, o);
    }
  }
  function Ln(e, t) {
    try {
      var i = e.ref;
      if (i !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var o = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, c = ui(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = py(c)), o = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new Wt(e);
              y(
                e.child,
                !1,
                fE,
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
        typeof i == "function" ? e.refCleanup = i(o) : i.current = o;
      }
    } catch (w) {
      Ve(e, t, w);
    }
  }
  function bt(e, t) {
    var i = e.ref, o = e.refCleanup;
    if (i !== null)
      if (typeof o == "function")
        try {
          o();
        } catch (u) {
          Ve(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof i == "function")
        try {
          i(null);
        } catch (u) {
          Ve(e, t, u);
        }
      else i.current = null;
  }
  function fu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var i = 0; i < t.length; i++)
        xy(
          e.stateNode,
          t[i]
        );
  }
  function uh(e) {
    for (var t = e.return; t !== null && (mf(t) && xy(e.stateNode, t.stateNode), !pf(t)); )
      t = t.return;
  }
  function Pa(e) {
    for (var t = e.return; t !== null && (mf(t) && dE(e.stateNode, t.stateNode), !pf(t)); )
      t = t.return;
  }
  function pf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function mf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function vf(e) {
    var t = e.type, i = e.memoizedProps, o = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          i.autoFocus && o.focus();
          break e;
        case "img":
          i.src ? o.src = i.src : i.srcSet && (o.srcset = i.srcSet);
      }
    } catch (u) {
      Ve(e, e.return, u);
    }
  }
  function hf(e, t, i) {
    try {
      var o = e.stateNode;
      kC(o, e.type, i, t), o[zt] = t;
    } catch (u) {
      Ve(e, e.return, u);
    }
  }
  function sh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ol(e.type) || e.tag === 4;
  }
  function yf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || sh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ol(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Sf(e, t, i, o) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i).insertBefore(u, t) : (t = i.nodeType === 9 ? i.body : i.nodeName === "HTML" ? i.ownerDocument.body : i, t.appendChild(u), i = i._reactRootContainer, i != null || t.onclick !== null || (t.onclick = Mn)), fu(e, o), Le = !0;
    else if (u !== 4 && (u === 27 && (fu(e, o), o = null, ol(e.type) && (i = e.stateNode, t = null)), e = e.child, e !== null))
      for (Sf(
        e,
        t,
        i,
        o
      ), e = e.sibling; e !== null; )
        Sf(
          e,
          t,
          i,
          o
        ), e = e.sibling;
  }
  function du(e, t, i, o) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? i.insertBefore(u, t) : i.appendChild(u), fu(e, o), Le = !0;
    else if (u !== 4 && (u === 27 && (fu(e, o), o = null, ol(e.type) && (i = e.stateNode)), e = e.child, e !== null))
      for (du(
        e,
        t,
        i,
        o
      ), e = e.sibling; e !== null; )
        du(
          e,
          t,
          i,
          o
        ), e = e.sibling;
  }
  function ch(e) {
    var t = e.stateNode, i = e.memoizedProps;
    try {
      for (var o = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      wt(t, o, i), t[ht] = e, t[zt] = i;
    } catch (c) {
      Ve(e, e.return, c);
    }
  }
  var gu = !1, Kt = null;
  function fh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (gu = !0);
  }
  var Hn = null;
  function dh() {
    var e = Hn;
    return Hn = null, e;
  }
  var Lt = 0;
  function Oo(e, t, i, o, u) {
    return Lt = 0, gh(
      e.child,
      t,
      i,
      o,
      u
    );
  }
  function gh(e, t, i, o, u) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (o !== null) {
          var w = nd(m);
          o.push(w), w.view && (c = !0);
        } else
          c || nd(m).view && (c = !0);
        gu = !0, dy(
          m,
          Lt === 0 ? t : t + "_" + Lt,
          i
        ), Lt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || gh(
        e.child,
        t,
        i,
        o,
        u
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Pn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? gy(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Pn(
        e.child,
        t
      )), e = e.sibling;
  }
  function pu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (pu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var i = t.name;
          t = si(t.default, t.share), t !== "none" && (Oo(
            e,
            i,
            t,
            null,
            !1
          ) || Pn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function xf(e, t) {
    if (e.tag === 30) {
      var i = e.stateNode, o = e.memoizedProps, u = ui(o, i), c = si(
        o.default,
        i.paired ? o.share : o.enter
      );
      c !== "none" ? Oo(e, u, c, null, !1) ? (pu(e), i.paired || t || Ho(e, o.onEnter)) : Pn(e.child, !1) : pu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        xf(e, t), e = e.sibling;
    else pu(e);
  }
  function bf(e) {
    if (Kt !== null && Kt.size !== 0) {
      var t = Kt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var i = e.memoizedProps, o = i.name;
              if (o != null && o !== "auto") {
                var u = t.get(o);
                if (u !== void 0) {
                  var c = si(
                    i.default,
                    i.share
                  );
                  if (c !== "none" && (Oo(
                    e,
                    o,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, u.paired = c, c.paired = u, Ho(e, i.onShare)) : Pn(e.child, !1)), t.delete(o), t.size === 0) break;
                }
              }
            }
            bf(e);
          }
          e = e.sibling;
        }
    }
  }
  function wf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, i = ui(t, e.stateNode), o = Kt !== null ? Kt.get(i) : void 0, u = si(
        t.default,
        o !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Oo(e, i, u, null, !1) ? o !== void 0 ? (u = e.stateNode, o.paired = u, u.paired = o, Kt.delete(i), Ho(e, t.onShare)) : Ho(e, t.onExit) : Pn(e.child, !1)), Kt !== null && bf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        wf(e), e = e.sibling;
    else
      Kt !== null && bf(e);
  }
  function ph(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, i = ui(t, e.stateNode);
        t = si(t.default, t.update), e.flags &= -5, t !== "none" && Oo(
          e,
          i,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && ph(e);
      e = e.sibling;
    }
  }
  function Cf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Pn(e.child, !1));
          }
          Cf(e);
        }
        e = e.sibling;
      }
  }
  function mu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Pn(e.child, !1), Cf(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        mu(e), e = e.sibling;
    else Cf(e);
  }
  function mh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Pn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && mh(e), e = e.sibling;
  }
  function Ef(e, t, i, o, u, c, m) {
    for (var w = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (c !== null && Lt < c.length) {
          var j = c[Lt], B = nd(O);
          (j.view || B.view) && (w = !0);
          var Y;
          if (Y = (e.flags & 4) === 0)
            if (B.clip) Y = !0;
            else {
              Y = j.rect;
              var M = B.rect;
              Y = Y.y !== M.y || Y.x !== M.x || Y.height !== M.height || Y.width !== M.width;
            }
          Y && (e.flags |= 4), B.abs ? B = !j.abs : (j = j.rect, B = B.rect, B = j.height !== B.height || j.width !== B.width), B && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && dy(
          O,
          Lt === 0 ? i : i + "_" + Lt,
          u
        ), w && (e.flags & 4) !== 0 || (Hn === null && (Hn = []), Hn.push(
          O,
          Lt === 0 ? o : o + "_" + Lt,
          t.memoizedProps
        )), Lt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : Ef(
        e,
        t.child,
        i,
        o,
        u,
        c,
        m
      ) && (w = !0));
      t = t.sibling;
    }
    return w;
  }
  function vh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var i = e.memoizedProps, o = e.stateNode, u = ui(i, o), c = si(i.default, i.update), m;
        m = e.memoizedState, e.memoizedState = null, o = e;
        var w = e.child;
        Lt = 0, u = Ef(
          o,
          w,
          u,
          u,
          c,
          m,
          !1
        ), (e.flags & 4) !== 0 && u && Ho(e, i.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && vh(e);
      e = e.sibling;
    }
  }
  var mt = !1, Pe = !1, Un = !1, _f = !1, hh = typeof WeakSet == "function" ? WeakSet : Set, vt = null, $n = !1, Ua = !1, vu = !1, Rf = !1;
  function wC(e, t, i) {
    if (e = e.containerInfo, Zf = Yo, e = bm(e), fc(e)) {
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
            var c = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              o.nodeType, m.nodeType;
            } catch {
              o = null;
              break e;
            }
            var w = 0, O = -1, j = -1, B = 0, Y = 0, M = e, I = null;
            t: for (; ; ) {
              for (var ee; M !== o || c !== 0 && M.nodeType !== 3 || (O = w + c), M !== m || u !== 0 && M.nodeType !== 3 || (j = w + u), M.nodeType === 3 && (w += M.nodeValue.length), (ee = M.firstChild) !== null; )
                I = M, M = ee;
              for (; ; ) {
                if (M === e) break t;
                if (I === o && ++B === c && (O = w), I === m && ++Y === u && (j = w), (ee = M.nextSibling) !== null) break;
                M = I, I = M.parentNode;
              }
              M = ee;
            }
            o = O === -1 || j === -1 ? null : { start: O, end: j };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Jf = { focusedElem: e, selectionRange: o }, Yo = !1, i = (i & 335544064) === i, vt = t, t = i ? 9270 : 1024; vt !== null; ) {
      if (e = vt, i && (o = e.deletions, o !== null))
        for (c = 0; c < o.length; c++)
          i && wf(o[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        i && fh(e), hu(i);
      else {
        if (e.tag === 22) {
          if (o = e.alternate, e.memoizedState !== null) {
            o !== null && o.memoizedState === null && i && wf(o), hu(i);
            continue;
          } else if (o !== null && o.memoizedState !== null) {
            i && fh(e), hu(i);
            continue;
          }
        }
        o = e.child, (e.subtreeFlags & t) !== 0 && o !== null ? (o.return = e, vt = o) : (i && ph(e), hu(i));
      }
    }
    Kt = null;
  }
  function hu(e) {
    for (; vt !== null; ) {
      var t = vt, i = e, o = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && o !== null) {
            i = void 0, u = o.memoizedProps, o = o.memoizedState;
            var c = t.stateNode;
            try {
              var m = $l(
                t.type,
                u
              );
              i = c.getSnapshotBeforeUpdate(
                m,
                o
              ), c.__reactInternalSnapshotBeforeUpdate = i;
            } catch (w) {
              Ve(t, t.return, w);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (o = t.stateNode.containerInfo, i = o.nodeType, i === 9)
              od(o);
            else if (i === 1)
              switch (o.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  od(o);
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
          i && o !== null && (i = ui(
            o.memoizedProps,
            o.stateNode
          ), u = t.memoizedProps, u = si(u.default, u.update), u !== "none" && Oo(
            o,
            i,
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
  function yh(e, t, i) {
    var o = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 15:
        Vn(e, i), o & 4 && Ha(5, i);
        break;
      case 1:
        if (Vn(e, i), o & 4)
          if (e = i.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              Ve(i, i.return, m);
            }
          else {
            var u = $l(
              i.type,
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
                i,
                i.return,
                m
              );
            }
          }
        o & 64 && ah(i), o & 512 && Ln(i, i.return);
        break;
      case 3:
        if (Vn(e, i), o & 64 && (e = i.updateQueue, e !== null)) {
          if (t = null, i.child !== null)
            switch (i.child.tag) {
              case 27:
              case 5:
                t = i.child.stateNode;
                break;
              case 1:
                t = i.child.stateNode;
            }
          try {
            Km(e, t);
          } catch (m) {
            Ve(i, i.return, m);
          }
        }
        break;
      case 27:
        t === null && o & 4 && ch(i);
      case 26:
      case 5:
        Vn(e, i), t === null && o & 4 && vf(i), o & 512 && Ln(i, i.return);
        break;
      case 12:
        Vn(e, i);
        break;
      case 31:
        Vn(e, i), o & 4 && wh(e, i);
        break;
      case 13:
        Vn(e, i), o & 4 && Ch(e, i), o & 64 && (e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null && (i = jC.bind(
          null,
          i
        ), mE(e, i))));
        break;
      case 22:
        if (o = i.memoizedState !== null || mt, !o) {
          var c = t !== null && t.memoizedState !== null || Pe;
          t = mt, u = Pe, mt = o, (Pe = c) && !u ? (o = 2, (i.subtreeFlags & 8772) !== 0 && (o |= 1), Cn(
            e,
            i,
            o
          )) : Vn(e, i), mt = t, Pe = u;
        }
        break;
      case 30:
        Vn(e, i), o & 512 && Ln(i, i.return);
        break;
      case 7:
        o & 512 && Ln(i, i.return);
      default:
        Vn(e, i);
    }
  }
  function Tf(e, t) {
    for (e = e.child; e !== null; )
      Sh(e, t), e = e.sibling;
  }
  function Sh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var i = e.stateNode;
          if (t) {
            var o = i.style;
            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
          } else {
            var u = e.stateNode, c = e.memoizedProps.style, m = c != null && c.hasOwnProperty("display") ? c.display : null;
            u.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (O) {
          Ve(e, e.return, O);
        }
        Of(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Le = !0;
        } catch (O) {
          Ve(e, e.return, O);
        }
        break;
      case 18:
        try {
          var w = e.stateNode;
          t ? fy(w, !0) : fy(e.stateNode, !1);
        } catch (O) {
          Ve(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Tf(e, t);
        break;
      default:
        Tf(e, t);
    }
  }
  function Of(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var i = e, o = t;
          switch (i.tag) {
            case 4:
              Sh(i, o);
              break e;
            case 22:
              i.memoizedState === null && Of(i, o);
              break e;
            default:
              Of(i, o);
          }
        }
        e = e.sibling;
      }
  }
  function xh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, xh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && wr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, Ht = !1;
  function bn(e, t, i) {
    for (i = i.child; i !== null; )
      bh(e, t, i), i = i.sibling;
  }
  function bh(e, t, i) {
    if (qt && typeof qt.onCommitFiberUnmount == "function")
      try {
        qt.onCommitFiberUnmount(ra, i);
      } catch {
      }
    switch (i.tag) {
      case 26:
        Pe || bt(i, t), bn(
          e,
          t,
          i
        ), i.memoizedState ? i.memoizedState.count-- : i.stateNode && !Pe && (i = i.stateNode, i.parentNode.removeChild(i));
        break;
      case 27:
        Pe || bt(i, t), Pa(i);
        var o = Xe, u = Ht;
        ol(i.type) && (Xe = i.stateNode, Ht = !1), bn(
          e,
          t,
          i
        ), _y(
          i.stateNode,
          i.type,
          i.memoizedProps
        ), Xe = o, Ht = u;
        break;
      case 5:
        Pe || bt(i, t), Pa(i);
      case 6:
        if (i.tag === 6 && Pa(i), o = Xe, u = Ht, Xe = null, bn(
          e,
          t,
          i
        ), Xe = o, Ht = u, Xe !== null)
          if (Ht)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(i.stateNode), Le = !0;
            } catch (c) {
              Ve(
                i,
                t,
                c
              );
            }
          else
            try {
              Xe.removeChild(i.stateNode), Le = !0;
            } catch (c) {
              Ve(
                i,
                t,
                c
              );
            }
        break;
      case 18:
        Xe !== null && (Ht ? (e = Xe, cy(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          i.stateNode
        ), ko(e)) : cy(Xe, i.stateNode));
        break;
      case 4:
        o = Xe, u = Ht, Xe = i.stateNode.containerInfo, Ht = !0, bn(
          e,
          t,
          i
        ), Xe = o, Ht = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ji(2, i, t), Pe || Ji(4, i, t), bn(
          e,
          t,
          i
        );
        break;
      case 1:
        Pe || (bt(i, t), o = i.stateNode, typeof o.componentWillUnmount == "function" && rh(
          i,
          t,
          o
        )), bn(
          e,
          t,
          i
        );
        break;
      case 21:
        bn(
          e,
          t,
          i
        );
        break;
      case 22:
        Pe = (o = Pe) || i.memoizedState !== null, bn(
          e,
          t,
          i
        ), Pe = o;
        break;
      case 30:
        bt(i, t), bn(
          e,
          t,
          i
        );
        break;
      case 7:
        Pe || bt(i, t), bn(
          e,
          t,
          i
        );
        break;
      default:
        bn(
          e,
          t,
          i
        );
    }
  }
  function wh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        ko(e);
      } catch (i) {
        Ve(t, t.return, i);
      }
    }
  }
  function Ch(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        ko(e);
      } catch (i) {
        Ve(t, t.return, i);
      }
  }
  function CC(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new hh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new hh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function yu(e, t) {
    var i = CC(e);
    t.forEach(function(o) {
      if (!i.has(o)) {
        i.add(o);
        var u = LC.bind(null, e, o);
        o.then(u, u);
      }
    });
  }
  function At(e, t, i) {
    var o = t.deletions;
    if (o !== null)
      for (var u = 0; u < o.length; u++) {
        var c = o[u], m = e, w = t, O = w;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (ol(O.type)) {
                Xe = O.stateNode, Ht = !1;
                break e;
              }
              break;
            case 5:
              Xe = O.stateNode, Ht = !1;
              break e;
            case 3:
            case 4:
              Xe = O.stateNode.containerInfo, Ht = !0;
              break e;
          }
          O = O.return;
        }
        if (Xe === null) throw Error(r(160));
        bh(m, w, c), Xe = null, Ht = !1, m = c.alternate, m !== null && (m.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Eh(t, e, i), t = t.sibling;
  }
  var wn = null;
  function Eh(e, t, i) {
    var o = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (o = e.updateQueue, o = o !== null ? o.events : null, o !== null))
          for (var c = 0; c < o.length; c++) {
            var m = o[c];
            m.ref.impl = m.nextImpl;
          }
        At(t, e, i), Dt(e), u & 4 && (Ji(3, e, e.return), Ha(3, e), Ji(5, e, e.return));
        break;
      case 1:
        At(t, e, i), Dt(e), u & 512 && (Pe || o === null || bt(o, o.return)), u & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (i = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = i === null ? t : i.concat(t))));
        break;
      case 26:
        if (c = wn, At(t, e, i), Dt(e), u & 512 && (Pe || o === null || bt(o, o.return)), u & 4)
          if (u = o !== null ? o.memoizedState : null, i = e.memoizedState, o === null)
            if (i === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = ry(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, i = e.memoizedProps, u = c.ownerDocument || c;
                    t: switch (t) {
                      case "title":
                        o = u.getElementsByTagName("title")[0], (!o || o[ca] || o[ht] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = u.createElement(t), u.head.insertBefore(
                          o,
                          u.querySelector("head > title")
                        )), wt(o, t, i), o[ht] = e, gt(o), t = o;
                        break e;
                      case "link":
                        if (c = Ny(
                          "link",
                          "href",
                          u
                        ).get(t + (i.href || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (o = c[m], o.getAttribute("href") === (i.href == null || i.href === "" ? null : i.href) && o.getAttribute("rel") === (i.rel == null ? null : i.rel) && o.getAttribute("title") === (i.title == null ? null : i.title) && o.getAttribute("crossorigin") === (i.crossOrigin == null ? null : i.crossOrigin)) {
                              c.splice(m, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), wt(o, t, i), u.head.appendChild(o);
                        break;
                      case "meta":
                        if (c = Ny(
                          "meta",
                          "content",
                          u
                        ).get(t + (i.content || ""))) {
                          for (m = 0; m < c.length; m++)
                            if (o = c[m], o.getAttribute("content") === (i.content == null ? null : "" + i.content) && o.getAttribute("name") === (i.name == null ? null : i.name) && o.getAttribute("property") === (i.property == null ? null : i.property) && o.getAttribute("http-equiv") === (i.httpEquiv == null ? null : i.httpEquiv) && o.getAttribute("charset") === (i.charSet == null ? null : i.charSet)) {
                              c.splice(m, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), wt(o, t, i), u.head.appendChild(o);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    o[ht] = e, gt(o), t = o;
                  }
                  e.stateNode = t;
                }
              else
                mt || dd(c, e.type, e.stateNode);
            else
              e.stateNode = Dy(
                c,
                i,
                e.memoizedProps
              );
          else
            u !== i ? (u === null ? (t = o.stateNode, t === null || Pe || t.parentNode.removeChild(t)) : u.count--, i === null ? mt || dd(c, e.type, e.stateNode) : Dy(c, i, e.memoizedProps)) : i === null && e.stateNode !== null && hf(
              e,
              e.memoizedProps,
              o.memoizedProps
            );
        break;
      case 27:
        At(t, e, i), Dt(e), u & 512 && (Pe || o === null || bt(o, o.return)), o !== null && u & 4 && hf(
          e,
          e.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (c = Un, Un = !1, At(t, e, i), Un = c, Dt(e), u & 512 && (Pe || o === null || bt(o, o.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            so(t, ""), Le = !0;
          } catch (B) {
            Ve(e, e.return, B);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, hf(
          e,
          t,
          o !== null ? o.memoizedProps : t
        )), u & 1024 && (_f = !0);
        break;
      case 6:
        if (At(t, e, i), Dt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, i = e.stateNode;
          try {
            i.nodeValue = t, Le = !0;
          } catch (B) {
            Ve(e, e.return, B);
          }
        }
        break;
      case 3:
        if (Le = !1, zu = null, c = wn, wn = ka(t.containerInfo), At(t, e, i), wn = c, Dt(e), u & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            ko(t.containerInfo);
          } catch (B) {
            Ve(e, e.return, B);
          }
        _f && (_f = !1, _h(e)), Le = !1;
        break;
      case 4:
        u = Un, Un = mt, o = Fp(), c = wn, wn = ka(
          e.stateNode.containerInfo
        ), At(t, e, i), Dt(e), wn = c, Le && Ua && (vu = !0), Le = o, Un = u;
        break;
      case 12:
        At(t, e, i), Dt(e);
        break;
      case 31:
        At(t, e, i), Dt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yu(e, t)));
        break;
      case 13:
        At(t, e, i), Dt(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (bu = Gt()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yu(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, m = o !== null && o.memoizedState !== null;
        var w = mt, O = Pe, j = Un;
        mt = w || c, Un = j || c, Pe = O || m, At(t, e, i), Pe = O, Un = j, mt = w, Dt(e), u & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || o === null || m || mt || Pe || (t = m || Pe, i = mt, o = Pe, mt = c || mt, Pe = t, Wi(e, 2), mt = i, Pe = o), !c && Un || Tf(e, c)), u & 4 && (t = e.updateQueue, t !== null && (i = t.retryQueue, i !== null && (t.retryQueue = null, yu(e, i))));
        break;
      case 19:
        At(t, e, i), Dt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yu(e, t)));
        break;
      case 30:
        u & 512 && (Pe || o === null || bt(o, o.return)), u = Fp(), c = Ua, m = (i & 335544064) === i, w = e.memoizedProps, Ua = m && si(
          w.default,
          w.update
        ) !== "none", At(t, e, i), Dt(e), m && o !== null && Le && (e.flags |= 4), Ua = c, Le = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Pe || o === null || bt(o, o.return)), o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
      default:
        At(t, e, i), Dt(e);
    }
  }
  function Dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var i, o = e.return; o !== null; ) {
          if (sh(o)) {
            i = o;
            break;
          }
          o = o.return;
        }
        o = null;
        for (var u = e.return; u !== null; ) {
          if (mf(u)) {
            var c = u.stateNode;
            o === null ? o = [c] : o.push(c);
          }
          if (pf(u)) break;
          u = u.return;
        }
        var m = o;
        if (i == null) throw Error(r(160));
        switch (i.tag) {
          case 27:
            var w = i.stateNode, O = yf(e);
            du(
              e,
              O,
              w,
              m
            );
            break;
          case 5:
            var j = i.stateNode;
            i.flags & 32 && (so(j, ""), i.flags &= -33);
            var B = yf(e);
            du(
              e,
              B,
              j,
              m
            );
            break;
          case 3:
          case 4:
            var Y = i.stateNode.containerInfo, M = yf(e);
            Sf(
              e,
              M,
              Y,
              m
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (I) {
        Ve(e, e.return, I);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function _h(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        _h(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Yo = !0, t.reset(), Yo = !1), e = e.sibling;
      }
  }
  function Ao(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Rh(t, e), t = t.sibling;
    else vh(t);
  }
  function Rh(e, t) {
    var i = e.alternate;
    if (i === null) xf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Rf = $n = !1, dh(), Ao(t, e), !$n && !vu) {
            if (e = Hn, e !== null)
              for (var o = 0; o < e.length; o += 3) {
                i = e[o];
                var u = e[o + 1];
                gy(i, e[o + 2]), i = i.ownerDocument.documentElement, i !== null && i.animate(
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
            )), Rf = !0;
          }
          Hn = null;
          break;
        case 5:
          Ao(t, e);
          break;
        case 4:
          o = $n, $n = !1, Ao(t, e), $n && (vu = !0), $n = o;
          break;
        case 22:
          e.memoizedState === null && (i.memoizedState !== null ? xf(e, !1) : Ao(t, e));
          break;
        case 30:
          o = $n, u = dh(), $n = !1, Ao(t, e), $n && (e.flags |= 4);
          var c = e.memoizedProps, m = e.stateNode;
          t = ui(c, m), m = ui(i.memoizedProps, m);
          var w = si(c.default, c.update);
          w === "none" ? t = !1 : (c = i.memoizedState, i.memoizedState = null, i = e.child, Lt = 0, t = Ef(
            e,
            i,
            t,
            m,
            w,
            c,
            !0
          ), Lt !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ho(
            e,
            e.memoizedProps.onUpdate
          ), Hn = u) : u !== null && (u.push.apply(u, Hn), Hn = u), $n = (e.flags & 32) !== 0 ? !0 : o;
          break;
        default:
          Ao(t, e);
      }
  }
  function Vn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        yh(e, t.alternate, t), t = t.sibling;
  }
  function Wi(e, t) {
    for (e = e.child; e !== null; ) {
      var i = e, o = t;
      switch (i.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ji(4, i, i.return), Wi(
            i,
            o
          );
          break;
        case 1:
          bt(i, i.return);
          var u = i.stateNode;
          typeof u.componentWillUnmount == "function" && rh(
            i,
            i.return,
            u
          ), Wi(
            i,
            o
          );
          break;
        case 27:
          (o & 2) !== 0 && _y(
            i.stateNode,
            i.type,
            i.memoizedProps
          );
        case 5:
          bt(i, i.return), i.tag !== 5 && i.tag !== 27 || Pa(i), Wi(
            i,
            o
          );
          break;
        case 6:
          Pa(i);
          break;
        case 26:
          bt(i, i.return), u = i.stateNode, i.memoizedState !== null || u === null || Pe || u.parentNode.removeChild(u), Wi(
            i,
            o
          );
          break;
        case 22:
          i.memoizedState === null && Wi(
            i,
            o
          );
          break;
        case 30:
          bt(i, i.return), Wi(
            i,
            o
          );
          break;
        case 7:
          bt(i, i.return);
        default:
          Wi(
            i,
            o
          );
      }
      e = e.sibling;
    }
  }
  function Cn(e, t, i) {
    for (i = (t.subtreeFlags & 8772) !== 0 ? i : i & -2, t = t.child; t !== null; ) {
      var o = t.alternate, u = e, c = t, m = c.flags, w = (i & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Cn(
            u,
            c,
            i
          ), Ha(4, c);
          break;
        case 1:
          if (Cn(
            u,
            c,
            i
          ), o = c, u = o.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (B) {
              Ve(o, o.return, B);
            }
          if (o = c, u = o.updateQueue, u !== null) {
            var O = o.stateNode;
            try {
              var j = u.shared.hiddenCallbacks;
              if (j !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < j.length; u++)
                  Xm(j[u], O);
            } catch (B) {
              Ve(o, o.return, B);
            }
          }
          w && m & 64 && ah(c), Ln(c, c.return);
          break;
        case 27:
          (i & 2) !== 0 && ch(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || uh(c), Cn(
            u,
            c,
            i
          ), w && o === null && m & 4 && vf(c), Ln(c, c.return);
          break;
        case 6:
          uh(c);
          break;
        case 26:
          O = c.stateNode, c.memoizedState !== null || O === null || mt || dd(
            ka(O.ownerDocument),
            c.type,
            O
          ), Cn(
            u,
            c,
            i
          ), w && o === null && m & 4 && vf(c), Ln(c, c.return);
          break;
        case 12:
          Cn(
            u,
            c,
            i
          );
          break;
        case 31:
          Cn(
            u,
            c,
            i
          ), w && m & 4 && wh(u, c);
          break;
        case 13:
          Cn(
            u,
            c,
            i
          ), w && m & 4 && Ch(u, c);
          break;
        case 22:
          c.memoizedState === null && Cn(
            u,
            c,
            i
          ), Ln(c, c.return);
          break;
        case 30:
          Cn(
            u,
            c,
            i
          ), Ln(c, c.return);
          break;
        case 7:
          Ln(c, c.return);
        default:
          Cn(
            u,
            c,
            i
          );
      }
      t = t.sibling;
    }
  }
  function Af(e, t) {
    var i = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (i = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== i && (e != null && e.refCount++, i != null && Ca(i));
  }
  function Df(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ca(e));
  }
  function gn(e, t, i, o) {
    var u = (i & 335544064) === i;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Th(
          e,
          t,
          i,
          o
        ), t = t.sibling;
    else u && mh(t);
  }
  function Th(e, t, i, o) {
    var u = (i & 335544064) === i;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && mu(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        gn(
          e,
          t,
          i,
          o
        ), c & 2048 && Ha(9, t);
        break;
      case 1:
        gn(
          e,
          t,
          i,
          o
        );
        break;
      case 3:
        gn(
          e,
          t,
          i,
          o
        ), u && Rf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && Ca(c)));
        break;
      case 12:
        if (c & 2048) {
          gn(
            e,
            t,
            i,
            o
          ), c = t.stateNode;
          try {
            var m = t.memoizedProps, w = m.id, O = m.onPostCommit;
            typeof O == "function" && O(
              w,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (j) {
            Ve(t, t.return, j);
          }
        } else
          gn(
            e,
            t,
            i,
            o
          );
        break;
      case 31:
        gn(
          e,
          t,
          i,
          o
        );
        break;
      case 13:
        gn(
          e,
          t,
          i,
          o
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, w = t.alternate, t.memoizedState !== null ? (u && w !== null && w.memoizedState === null && mu(w), m._visibility & 2 ? gn(
          e,
          t,
          i,
          o
        ) : $a(
          e,
          t
        )) : (u && w !== null && w.memoizedState !== null && mu(t), m._visibility & 2 ? gn(
          e,
          t,
          i,
          o
        ) : (m._visibility |= 2, Do(
          e,
          t,
          i,
          o,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && Af(w, t);
        break;
      case 24:
        gn(
          e,
          t,
          i,
          o
        ), c & 2048 && Df(t.alternate, t);
        break;
      case 30:
        u && (c = t.alternate, c !== null && (Pn(c.child, !0), Pn(t.child, !0))), gn(
          e,
          t,
          i,
          o
        );
        break;
      default:
        gn(
          e,
          t,
          i,
          o
        );
    }
  }
  function Do(e, t, i, o, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, m = t, w = i, O = o, j = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Do(
            c,
            m,
            w,
            O,
            u
          ), Ha(8, m);
          break;
        case 23:
          break;
        case 22:
          var B = m.stateNode;
          m.memoizedState !== null ? B._visibility & 2 ? Do(
            c,
            m,
            w,
            O,
            u
          ) : $a(
            c,
            m
          ) : (B._visibility |= 2, Do(
            c,
            m,
            w,
            O,
            u
          )), u && j & 2048 && Af(
            m.alternate,
            m
          );
          break;
        case 24:
          Do(
            c,
            m,
            w,
            O,
            u
          ), u && j & 2048 && Df(m.alternate, m);
          break;
        default:
          Do(
            c,
            m,
            w,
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
        var i = e, o = t, u = o.flags;
        switch (o.tag) {
          case 22:
            $a(i, o), u & 2048 && Af(
              o.alternate,
              o
            );
            break;
          case 24:
            $a(i, o), u & 2048 && Df(o.alternate, o);
            break;
          default:
            $a(i, o);
        }
        t = t.sibling;
      }
  }
  var Vl = 8192;
  function Il(e, t, i) {
    if (e.subtreeFlags & Vl)
      for (e = e.child; e !== null; )
        Oh(
          e,
          t,
          i
        ), e = e.sibling;
  }
  function Oh(e, t, i) {
    switch (e.tag) {
      case 26:
        Il(
          e,
          t,
          i
        ), e.flags & Vl && (e.memoizedState !== null ? AE(
          i,
          wn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Ly(i, e)));
        break;
      case 5:
        Il(
          e,
          t,
          i
        ), e.flags & Vl && (e = e.stateNode, (t & 335544128) === t && Ly(i, e));
        break;
      case 3:
      case 4:
        var o = wn;
        wn = ka(e.stateNode.containerInfo), Il(
          e,
          t,
          i
        ), wn = o;
        break;
      case 22:
        e.memoizedState === null && (o = e.alternate, o !== null && o.memoizedState !== null ? (o = Vl, Vl = 16777216, Il(
          e,
          t,
          i
        ), Vl = o) : Il(
          e,
          t,
          i
        ));
        break;
      case 30:
        if ((e.flags & Vl) !== 0 && (o = e.memoizedProps.name, o != null && o !== "auto")) {
          var u = e.stateNode;
          u.paired = null, Kt === null && (Kt = /* @__PURE__ */ new Map()), Kt.set(o, u);
        }
        Il(
          e,
          t,
          i
        );
        break;
      default:
        Il(
          e,
          t,
          i
        );
    }
  }
  function Ah(e) {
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
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          vt = o, Nh(
            o,
            e
          );
        }
      Ah(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Dh(e), e = e.sibling;
  }
  function Dh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Va(e), e.flags & 2048 && Ji(9, e, e.return);
        break;
      case 3:
        Va(e);
        break;
      case 12:
        Va(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Su(e)) : Va(e);
        break;
      default:
        Va(e);
    }
  }
  function Su(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var i = 0; i < t.length; i++) {
          var o = t[i];
          vt = o, Nh(
            o,
            e
          );
        }
      Ah(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ji(8, t, t.return), Su(t);
          break;
        case 22:
          i = t.stateNode, i._visibility & 2 && (i._visibility &= -3, Su(t));
          break;
        default:
          Su(t);
      }
      e = e.sibling;
    }
  }
  function Nh(e, t) {
    for (; vt !== null; ) {
      var i = vt;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ji(8, i, t);
          break;
        case 23:
        case 22:
          if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
            var o = i.memoizedState.cachePool.pool;
            o != null && o.refCount++;
          }
          break;
        case 24:
          Ca(i.memoizedState.cache);
      }
      if (o = i.child, o !== null) o.return = i, vt = o;
      else
        e: for (i = e; vt !== null; ) {
          o = vt;
          var u = o.sibling, c = o.return;
          if (xh(o), o === i) {
            vt = null;
            break e;
          }
          if (u !== null) {
            u.return = c, vt = u;
            break e;
          }
          vt = c;
        }
    }
  }
  var EC = {
    getCacheForType: function(e) {
      var t = yt(it), i = t.data.get(e);
      return i === void 0 && (i = e(), t.data.set(e, i)), i;
    },
    cacheSignal: function() {
      return yt(it).controller.signal;
    }
  }, _C = typeof WeakMap == "function" ? WeakMap : Map, He = 0, qe = null, Te = null, De = 0, $e = 0, Qt = null, el = !1, No = !1, Nf = !1, yi = 0, Je = 0, tl = 0, Bl = 0, xu = 0, Zt = 0, Mo = 0, Ia = null, Pt = null, Mf = !1, bu = 0, Mh = 0, wu = 1 / 0, Cu = null, nl = null, Ke = 0, En = null, Gl = null, In = 0, zf = 0, jf = null, zh = null, zo = null, jo = null, Lo = null, Ba = 0, Eu = null;
  function Jt() {
    return (He & 2) !== 0 && De !== 0 ? De & -De : Z.T !== null ? qf() : Hp();
  }
  function jh() {
    if (Zt === 0)
      if ((De & 536870912) === 0 || _e) {
        var e = yr;
        yr <<= 1, (yr & 3932160) === 0 && (yr = 262144), Zt = e;
      } else Zt = 536870912;
    return e = St.current, e !== null && (e.flags |= 32), Zt;
  }
  function Ho(e, t) {
    if (t != null) {
      var i = e.stateNode, o = i.ref;
      o === null && (o = i.ref = py(
        ui(e.memoizedProps, i)
      )), jo === null && (jo = []), jo.push(t.bind(null, o));
    }
  }
  function Ut(e, t, i) {
    (e === qe && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null) && (Po(e, 0), il(
      e,
      De,
      Zt,
      !1
    )), sa(e, i), ((He & 2) === 0 || e !== qe) && (e === qe && ((He & 2) === 0 && (Bl |= i), Je === 4 && il(
      e,
      De,
      Zt,
      !1
    )), Bn(e));
  }
  function Lh(e, t, i) {
    if ((He & 6) !== 0) throw Error(r(327));
    var o = !i && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ua(e, t), u = o ? OC(e, t) : Hf(e, t, !0), c = o;
    do {
      if (u === 0) {
        No && !o && il(e, t, 0, !1);
        break;
      } else {
        if (i = e.current.alternate, c && !RC(i)) {
          u = Hf(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var w = e;
              u = Ia;
              var O = w.current.memoizedState.isDehydrated;
              if (O && (Po(w, m).flags |= 256), m = Hf(
                w,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Nf && !O) {
                  w.errorRecoveryDisabledLanes |= c, Bl |= c, u = 4;
                  break e;
                }
                c = Pt, Pt = u, c !== null && (Pt === null ? Pt = c : Pt.push.apply(
                  Pt,
                  c
                ));
              }
              u = m;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Po(e, 0), il(e, t, 0, !0);
          break;
        }
        e: {
          switch (o = e, c = u, c) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              il(
                o,
                t,
                Zt,
                !el
              );
              break e;
            case 2:
              Pt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = bu + 300 - Gt(), 10 < u)) {
            if (il(
              o,
              t,
              Zt,
              !el
            ), xr(o, 0, !0) !== 0) break e;
            In = t, o.timeoutHandle = td(
              Hh.bind(
                null,
                o,
                i,
                Pt,
                Cu,
                Mf,
                t,
                Zt,
                Bl,
                Mo,
                el,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          Hh(
            o,
            i,
            Pt,
            Cu,
            Mf,
            t,
            Zt,
            Bl,
            Mo,
            el,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Bn(e);
  }
  function Hh(e, t, i, o, u, c, m, w, O, j, B, Y, M, I) {
    e.timeoutHandle = -1;
    var ee = t.subtreeFlags, ce = (c & 335544064) === c;
    if (Y = null, (ce || ee & 8192 || (ee & 16785408) === 16785408) && (Y = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Mn
    }, Kt = null, Oh(
      t,
      c,
      Y
    ), ce && (ee = Y, ce = e.containerInfo, ce = (ce.nodeType === 9 ? ce : ce.ownerDocument).__reactViewTransition, ce != null && (ee.count++, ee.waitingForViewTransition = !0, ee = Qa.bind(ee), ce.finished.then(ee, ee))), ee = (c & 62914560) === c ? bu - Gt() : (c & 4194048) === c ? Mh - Gt() : 0, ee = DE(
      Y,
      ee
    ), ee !== null)) {
      In = c, e.cancelPendingCommit = ee(
        qh.bind(
          null,
          e,
          t,
          c,
          i,
          o,
          u,
          m,
          w,
          O,
          j,
          B,
          Y,
          null,
          M,
          I
        )
      ), il(e, c, m, !j);
      return;
    }
    qh(
      e,
      t,
      c,
      i,
      o,
      u,
      m,
      w,
      O,
      j,
      B,
      Y
    );
  }
  function RC(e) {
    for (var t = e; ; ) {
      var i = t.tag;
      if ((i === 0 || i === 11 || i === 15) && t.flags & 16384 && (i = t.updateQueue, i !== null && (i = i.stores, i !== null)))
        for (var o = 0; o < i.length; o++) {
          var u = i[o], c = u.getSnapshot;
          u = u.value;
          try {
            if (!kt(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (i = t.child, t.subtreeFlags & 16384 && i !== null)
        i.return = t, t = i;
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
  function il(e, t, i, o) {
    t = Np(e, t), t &= ~xu, t &= ~Bl, e.suspendedLanes |= t, e.pingedLanes &= ~t, o && (e.warmLanes |= t), o = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - Ft(u), m = 1 << c;
      o[c] = -1, u &= ~m;
    }
    i !== 0 && zp(e, i, t);
  }
  function _u() {
    return (He & 6) === 0 ? (Ga(0), !1) : !0;
  }
  function Lf() {
    if (Te !== null) {
      if ($e === 0)
        var e = Te.return;
      else
        e = Te, di = Dl = null, Bc(e), Co = null, Ra = 0, e = Te;
      for (; e !== null; )
        oh(e.alternate, e), e = e.return;
      Te = null;
    }
  }
  function Po(e, t) {
    var i = e.timeoutHandle;
    return i !== -1 && (e.timeoutHandle = -1, QC(i)), i = e.cancelPendingCommit, i !== null && (e.cancelPendingCommit = null, i()), In = 0, Lf(), qe = e, Te = i = ci(e.current, null), De = t, $e = 0, Qt = null, el = !1, No = ua(e, t), Nf = !1, Mo = Zt = xu = Bl = tl = Je = 0, Pt = Ia = null, Mf = !1, yi = Np(e, t), zr(), i;
  }
  function Ph(e, t) {
    Ce = null, Z.H = lu, t === wo || t === qr ? (t = qm(), $e = 3) : t === Ac ? (t = qm(), $e = 4) : $e = t === lf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Qt = t, Te === null && (Je = 1, ou(
      e,
      sn(t, e.current)
    ));
  }
  function Uh() {
    var e = St.current;
    return e === null ? !0 : (De & 4194048) === De ? _t === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === _t : !1;
  }
  function $h() {
    var e = Z.H;
    return Z.H = lu, e === null ? lu : e;
  }
  function Vh() {
    var e = Z.A;
    return Z.A = EC, e;
  }
  function Ru() {
    Je = 4, el || (De & 4194048) !== De && St.current !== null || (No = !0), (tl & 134217727) === 0 && (Bl & 134217727) === 0 || qe === null || il(
      qe,
      De,
      Zt,
      !1
    );
  }
  function Hf(e, t, i) {
    var o = He;
    He |= 2;
    var u = $h(), c = Vh();
    (qe !== e || De !== t) && (Cu = null, Po(e, t)), t = !1;
    var m = Je;
    e: do
      try {
        if ($e !== 0 && Te !== null) {
          var w = Te, O = Qt;
          switch ($e) {
            case 8:
              Lf(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              St.current === null && (t = !0);
              var j = $e;
              if ($e = 0, Qt = null, Uo(e, w, O, j), i && No) {
                m = 0;
                break e;
              }
              break;
            default:
              j = $e, $e = 0, Qt = null, Uo(e, w, O, j);
          }
        }
        TC(), m = Je;
        break;
      } catch (B) {
        Ph(e, B);
      }
    while (!0);
    return t && e.shellSuspendCounter++, di = Dl = null, He = o, Z.H = u, Z.A = c, Te === null && (qe = null, De = 0, zr()), m;
  }
  function TC() {
    for (; Te !== null; ) Ih(Te);
  }
  function OC(e, t) {
    var i = He;
    He |= 2;
    var o = $h(), u = Vh();
    qe !== e || De !== t ? (Cu = null, wu = Gt() + 500, Po(e, t)) : No = ua(
      e,
      t
    );
    e: do
      try {
        if ($e !== 0 && Te !== null) {
          t = Te;
          var c = Qt;
          t: switch ($e) {
            case 1:
              $e = 0, Qt = null, Uo(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Bm(c)) {
                $e = 0, Qt = null, Bh(t);
                break;
              }
              t = function() {
                $e !== 2 && $e !== 9 || qe !== e || ($e = 7), Bn(e);
              }, c.then(t, t);
              break e;
            case 3:
              $e = 7;
              break e;
            case 4:
              $e = 5;
              break e;
            case 7:
              Bm(c) ? ($e = 0, Qt = null, Bh(t)) : ($e = 0, Qt = null, Uo(e, t, c, 7));
              break;
            case 5:
              var m = null;
              switch (Te.tag) {
                case 26:
                  m = Te.memoizedState;
                case 5:
                case 27:
                  var w = Te;
                  if (m ? zy(m) : w.stateNode.complete) {
                    $e = 0, Qt = null;
                    var O = w.sibling;
                    if (O !== null) Te = O;
                    else {
                      var j = w.return;
                      j !== null ? (Te = j, Tu(j)) : Te = null;
                    }
                    break t;
                  }
              }
              $e = 0, Qt = null, Uo(e, t, c, 5);
              break;
            case 6:
              $e = 0, Qt = null, Uo(e, t, c, 6);
              break;
            case 8:
              Lf(), Je = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        AC();
        break;
      } catch (B) {
        Ph(e, B);
      }
    while (!0);
    return di = Dl = null, Z.H = o, Z.A = u, He = i, Te !== null ? 0 : (qe = null, De = 0, zr(), Je);
  }
  function AC() {
    for (; Te !== null && !Yw(); )
      Ih(Te);
  }
  function Ih(e) {
    var t = ih(e.alternate, e, yi);
    e.memoizedProps = e.pendingProps, t === null ? Tu(e) : Te = t;
  }
  function Bh(e) {
    var t = e, i = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Qv(
          i,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = Qv(
          i,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        Bc(t);
        var o = t;
        o === pt && (_e ? ($r(o), o.tag === 5 && o.stateNode != null && (Fe = o.stateNode)) : ($r(o), _e = !0));
      default:
        oh(i, t), t = Te = Nm(t, yi), t = ih(i, t, yi);
    }
    e.memoizedProps = e.pendingProps, t === null ? Tu(e) : Te = t;
  }
  function Uo(e, t, i, o) {
    di = Dl = null, Bc(t), Co = null, Ra = 0;
    var u = t.return;
    try {
      if (vC(
        e,
        u,
        t,
        i,
        De
      )) {
        Je = 1, ou(
          e,
          sn(i, e.current)
        ), Te = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Te = u, c;
      Je = 1, ou(
        e,
        sn(i, e.current)
      ), Te = null;
      return;
    }
    t.flags & 32768 ? (_e || o === 1 ? e = !0 : No || (De & 536870912) !== 0 ? e = !1 : (el = e = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = St.current, o !== null && o.tag === 13 && (o.flags |= 16384))), Gh(t, e)) : Tu(t);
  }
  function Tu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Gh(
          t,
          el
        );
        return;
      }
      e = t.return;
      var i = xC(
        t.alternate,
        t,
        yi
      );
      if (i !== null) {
        Te = i;
        return;
      }
      if (t = t.sibling, t !== null) {
        Te = t;
        return;
      }
      Te = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function Gh(e, t) {
    do {
      var i = bC(e.alternate, e);
      if (i !== null) {
        i.flags &= 32767, Te = i;
        return;
      }
      if (i = e.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !t && (e = e.sibling, e !== null)) {
        Te = e;
        return;
      }
      Te = e = i;
    } while (e !== null);
    Je = 6, Te = null;
  }
  function qh(e, t, i, o, u, c, m, w, O, j, B, Y) {
    e.cancelPendingCommit = null;
    do
      Ou();
    while (Ke !== 0);
    if ((He & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === qe && (Te = qe = null, De = 0), Gl = t, En = e, In = i, jf = u, zh = o, DC(
        e,
        t,
        i,
        m,
        w,
        O,
        Y
      );
    }
  }
  function DC(e, t, i, o, u, c, m) {
    var w = t.lanes | t.childLanes;
    if (zf = w, w |= vc, n1(
      e,
      i,
      w,
      o,
      u,
      c
    ), jo = null, (i & 335544064) === i ? (Lo = lC(e), o = 10262) : (Lo = null, o = 10256), (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, HC(vr, function() {
      return Vf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), gu = !1, o = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || o) {
      o = Z.T, Z.T = null, u = re.p, re.p = 2, c = He, He |= 4;
      try {
        wC(e, t, i);
      } finally {
        He = c, re.p = u, Z.T = o;
      }
    }
    Ke = 1, gu ? zo = nE(
      m,
      e.containerInfo,
      Lo,
      Pf,
      Uf,
      MC,
      $f,
      Vf,
      NC
    ) : (Pf(), Uf(), $f());
  }
  function NC(e) {
    if (Ke !== 0) {
      var t = En.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function MC() {
    Ke === 3 && (Ke = 0, Rh(Gl, En), Ke = 4);
  }
  function Pf() {
    if (Ke === 1) {
      Ke = 0;
      var e = En, t = Gl, i = In, o = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || o) {
        o = Z.T, Z.T = null;
        var u = re.p;
        re.p = 2;
        var c = He;
        He |= 4;
        try {
          Ua = vu = !1, Eh(t, e, i), i = Jf;
          var m = bm(e.containerInfo), w = i.focusedElem, O = i.selectionRange;
          if (m !== w && w && w.ownerDocument && xm(
            w.ownerDocument.documentElement,
            w
          )) {
            if (O !== null && fc(w)) {
              var j = O.start, B = O.end;
              if (B === void 0 && (B = j), "selectionStart" in w)
                w.selectionStart = j, w.selectionEnd = Math.min(
                  B,
                  w.value.length
                );
              else {
                var Y = w.ownerDocument || document, M = Y && Y.defaultView || window;
                if (M.getSelection) {
                  var I = M.getSelection(), ee = w.textContent.length, ce = Math.min(O.start, ee), Ee = O.end === void 0 ? ce : Math.min(O.end, ee);
                  !I.extend && ce > Ee && (m = Ee, Ee = ce, ce = m);
                  var z = Sm(
                    w,
                    ce
                  ), D = Sm(
                    w,
                    Ee
                  );
                  if (z && D && (I.rangeCount !== 1 || I.anchorNode !== z.node || I.anchorOffset !== z.offset || I.focusNode !== D.node || I.focusOffset !== D.offset)) {
                    var $ = Y.createRange();
                    $.setStart(z.node, z.offset), I.removeAllRanges(), ce > Ee ? (I.addRange($), I.extend(D.node, D.offset)) : ($.setEnd(D.node, D.offset), I.addRange($));
                  }
                }
              }
            }
            for (Y = [], I = w; I = I.parentNode; )
              I.nodeType === 1 && Y.push({
                element: I,
                left: I.scrollLeft,
                top: I.scrollTop
              });
            for (typeof w.focus == "function" && w.focus(), w = 0; w < Y.length; w++) {
              var F = Y[w];
              F.element.scrollLeft = F.left, F.element.scrollTop = F.top;
            }
          }
          Yo = !!Zf, Jf = Zf = null;
        } finally {
          He = c, re.p = u, Z.T = o;
        }
      }
      e.current = t, Ke = 2;
    }
  }
  function Uf() {
    if (Ke === 2) {
      Ke = 0;
      var e = En, t = Gl, i = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || i) {
        i = Z.T, Z.T = null;
        var o = re.p;
        re.p = 2;
        var u = He;
        He |= 4;
        try {
          yh(e, t.alternate, t);
        } finally {
          He = u, re.p = o, Z.T = i;
        }
      }
      Ke = 3;
    }
  }
  function $f() {
    if (Ke === 4 || Ke === 3) {
      Ke = 0;
      var e = zo;
      zo = null, kw();
      var t = En, i = Gl, o = In, u = zh, c = (o & 335544064) === o ? 10262 : 10256;
      if ((i.subtreeFlags & c) !== 0 || (i.flags & c) !== 0 ? Ke = 5 : (Ke = 0, Gl = En = null, Fh(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (nl = null), ks(o), i = i.stateNode, qt && typeof qt.onCommitFiberRoot == "function")
        try {
          qt.onCommitFiberRoot(
            ra,
            i,
            void 0,
            (i.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        i = Z.T, c = re.p, re.p = 2, Z.T = null;
        try {
          for (var m = t.onRecoverableError, w = 0; w < u.length; w++) {
            var O = u[w];
            m(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          Z.T = i, re.p = c;
        }
      }
      if (u = jo, m = Lo, Lo = null, u !== null && (jo = null, m === null && (m = []), e !== null))
        for (O = 0; O < u.length; O++)
          i = (0, u[O])(
            m
          ), i !== void 0 && e.finished.finally(i);
      (In & 3) !== 0 && Ou(), Bn(t), c = t.pendingLanes, (o & 261930) !== 0 && (c & 42) !== 0 ? t === Eu ? Ba++ : (Ba = 0, Eu = t) : (Ba = 0, Eu = null), Ga(0);
    }
  }
  function Fh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ca(t)));
  }
  function Ou() {
    return zo !== null && (zo.skipTransition(), zo = null), Pf(), Uf(), $f(), Vf();
  }
  function Vf() {
    if (Ke !== 5) return !1;
    var e = En, t = zf;
    zf = 0;
    var i = ks(In), o = Z.T, u = re.p;
    try {
      re.p = 32 > i ? 32 : i, Z.T = null, i = jf, jf = null;
      var c = En, m = In;
      if (Ke = 0, Gl = En = null, In = 0, (He & 6) !== 0) throw Error(r(331));
      var w = He;
      if (He |= 4, Dh(c.current), Th(
        c,
        c.current,
        m,
        i
      ), He = w, Ga(0, !1), qt && typeof qt.onPostCommitFiberRoot == "function")
        try {
          qt.onPostCommitFiberRoot(ra, c);
        } catch {
        }
      return !0;
    } finally {
      re.p = u, Z.T = o, Fh(e, t);
    }
  }
  function Yh(e, t, i) {
    t = sn(i, t), t = nf(e.stateNode, t, 2), e = Xi(e, t, 2), e !== null && (sa(e, 2), Bn(e));
  }
  function Ve(e, t, i) {
    if (e.tag === 3)
      Yh(e, e, i);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Yh(
            t,
            e,
            i
          );
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (nl === null || !nl.has(o))) {
            e = sn(i, e), i = Bv(2), o = Xi(t, i, 2), o !== null && (Gv(
              i,
              o,
              t,
              e
            ), sa(o, 2), Bn(o));
            break;
          }
        }
        t = t.return;
      }
  }
  function If(e, t, i) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new _C();
      var u = /* @__PURE__ */ new Set();
      o.set(t, u);
    } else
      u = o.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), o.set(t, u));
    u.has(i) || (Nf = !0, u.add(i), e = zC.bind(null, e, t, i), t.then(e, e));
  }
  function zC(e, t, i) {
    var o = e.pingCache;
    o !== null && o.delete(t), e.pingedLanes |= e.suspendedLanes & i, e.warmLanes &= ~i, qe === e && (De & i) === i && ((Je === 4 || Je === 3 && (De & 62914560) === De && 300 > Gt() - bu) && (He & 2) === 0 ? Po(e, 0) : xu |= i, Mo === De && (Mo = 0)), Bn(e);
  }
  function kh(e, t) {
    t === 0 && (t = Mp()), e = Tl(e, t), e !== null && (sa(e, t), Bn(e));
  }
  function jC(e) {
    var t = e.memoizedState, i = 0;
    t !== null && (i = t.retryLane), kh(e, i);
  }
  function LC(e, t) {
    var i = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var o = e.stateNode, u = e.memoizedState;
        u !== null && (i = u.retryLane);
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
    o !== null && o.delete(t), kh(e, i);
  }
  function HC(e, t) {
    return Gs(e, t);
  }
  var $o = null, Vo = null, Bf = !1, Au = !1, Gf = !1, ll = 0;
  function Bn(e) {
    e !== Vo && e.next === null && (Vo === null ? $o = Vo = e : Vo = Vo.next = e), Au = !0, Bf || (Bf = !0, UC());
  }
  function Ga(e, t) {
    if (!Gf && Au) {
      Gf = !0;
      do
        for (var i = !1, o = $o; o !== null; ) {
          if (e !== 0) {
            var u = o.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var m = o.suspendedLanes, w = o.pingedLanes;
              c = (1 << 31 - Ft(42 | e) + 1) - 1, c &= u & ~(m & ~w), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (i = !0, Zh(o, c));
          } else
            c = De, c = xr(
              o,
              o === qe ? c : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (c & 3) === 0 || ua(o, c) || (i = !0, Zh(o, c));
          o = o.next;
        }
      while (i);
      Gf = !1;
    }
  }
  function PC() {
    Xh();
  }
  function Xh() {
    Au = Bf = !1;
    var e = 0;
    ll !== 0 && KC() && (e = ll);
    for (var t = Gt(), i = null, o = $o; o !== null; ) {
      var u = o.next, c = Kh(o, t);
      c === 0 ? (o.next = null, i === null ? $o = u : i.next = u, u === null && (Vo = i)) : (i = o, (e !== 0 || (c & 3) !== 0) && (Au = !0)), o = u;
    }
    Ke !== 0 && Ke !== 5 || Ga(e), ll !== 0 && (ll = 0);
  }
  function Kh(e, t) {
    for (var i = e.suspendedLanes, o = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var m = 31 - Ft(c), w = 1 << m, O = u[m];
      O === -1 ? ((w & i) === 0 || (w & o) !== 0) && (u[m] = t1(w, t)) : O <= t && (e.expiredLanes |= w), c &= ~w;
    }
    if (t = qe, i = De, i = xr(
      e,
      e === t ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o = e.callbackNode, i === 0 || e === t && ($e === 2 || $e === 9) || e.cancelPendingCommit !== null)
      return o !== null && o !== null && qs(o), e.callbackNode = null, e.callbackPriority = 0;
    if ((i & 3) === 0 || ua(e, i)) {
      if (t = i & -i, t === e.callbackPriority) return t;
      switch (o !== null && qs(o), ks(i)) {
        case 2:
        case 8:
          i = Ap;
          break;
        case 32:
          i = vr;
          break;
        case 268435456:
          i = Dp;
          break;
        default:
          i = vr;
      }
      return o = Qh.bind(null, e), i = Gs(i, o), e.callbackPriority = t, e.callbackNode = i, t;
    }
    return o !== null && o !== null && qs(o), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Qh(e, t) {
    if (Ke !== 0 && Ke !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var i = e.callbackNode;
    if (Ou() && e.callbackNode !== i)
      return null;
    var o = De;
    return o = xr(
      e,
      e === qe ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o === 0 ? null : (Lh(e, o, t), Kh(e, Gt()), e.callbackNode != null && e.callbackNode === i ? Qh.bind(null, e) : null);
  }
  function Zh(e, t) {
    if (Ou()) return null;
    Lh(e, t, !0);
  }
  function UC() {
    ZC(function() {
      (He & 6) !== 0 ? Gs(
        Op,
        PC
      ) : Xh();
    });
  }
  function qf() {
    if (ll === 0) {
      var e = zl;
      e === 0 && (e = hr, hr <<= 1, (hr & 261888) === 0 && (hr = 256)), ll = e;
    }
    return ll;
  }
  function Jh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : _r(e);
  }
  function $C(e, t, i, o, u) {
    if (t === "submit" && i && i.stateNode === u) {
      var c = Jh(
        (u[zt] || null).action
      ), m = o.submitter;
      m && (t = (t = m[zt] || null) ? Jh(t.formAction) : m.getAttribute("formAction"), t !== null && (c = t, m = null));
      var w = new Ar(
        "action",
        "action",
        null,
        o,
        u
      );
      e.push({
        event: w,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (o.defaultPrevented) {
                if (ll !== 0) {
                  var O = new FormData(u, m);
                  Zc(
                    i,
                    {
                      pending: !0,
                      data: O,
                      method: u.method,
                      action: c
                    },
                    null,
                    O
                  );
                }
              } else
                typeof c == "function" && (w.preventDefault(), O = new FormData(u, m), Zc(
                  i,
                  {
                    pending: !0,
                    data: O,
                    method: u.method,
                    action: c
                  },
                  c,
                  O
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Ff = 0; Ff < mc.length; Ff++) {
    var Yf = mc[Ff], VC = Yf.toLowerCase(), IC = Yf[0].toUpperCase() + Yf.slice(1);
    xn(
      VC,
      "on" + IC
    );
  }
  xn(Em, "onAnimationEnd"), xn(_m, "onAnimationIteration"), xn(Rm, "onAnimationStart"), xn("dblclick", "onDoubleClick"), xn("focusin", "onFocus"), xn("focusout", "onBlur"), xn(Q1, "onTransitionRun"), xn(Z1, "onTransitionStart"), xn(J1, "onTransitionCancel"), xn(Tm, "onTransitionEnd"), ro("onMouseEnter", ["mouseout", "mouseover"]), ro("onMouseLeave", ["mouseout", "mouseover"]), ro("onPointerEnter", ["pointerout", "pointerover"]), ro("onPointerLeave", ["pointerout", "pointerover"]), El(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), El(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), El("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), El(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), El(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), El(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var qa = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), BC = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qa)
  );
  function Wh(e, t) {
    t = (t & 4) !== 0;
    for (var i = 0; i < e.length; i++) {
      var o = e[i], u = o.event;
      o = o.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var m = o.length - 1; 0 <= m; m--) {
            var w = o[m], O = w.instance, j = w.currentTarget;
            if (w = w.listener, O !== c && u.isPropagationStopped())
              break e;
            c = w, u.currentTarget = j;
            try {
              c(u);
            } catch (B) {
              Mr(B);
            }
            u.currentTarget = null, c = O;
          }
        else
          for (m = 0; m < o.length; m++) {
            if (w = o[m], O = w.instance, j = w.currentTarget, w = w.listener, O !== c && u.isPropagationStopped())
              break e;
            c = w, u.currentTarget = j;
            try {
              c(u);
            } catch (B) {
              Mr(B);
            }
            u.currentTarget = null, c = O;
          }
      }
    }
  }
  function Oe(e, t) {
    var i = t[Up];
    i === void 0 && (i = t[Up] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    i.has(o) || (ey(t, e, 2, !1), i.add(o));
  }
  function kf(e, t, i) {
    var o = 0;
    t && (o |= 4), ey(
      i,
      e,
      o,
      t
    );
  }
  var Du = "_reactListening" + Math.random().toString(36).slice(2);
  function Xf(e) {
    if (!e[Du]) {
      e[Du] = !0, Ip.forEach(function(i) {
        i !== "selectionchange" && (BC.has(i) || kf(i, !1, e), kf(i, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Du] || (t[Du] = !0, kf("selectionchange", !1, t));
    }
  }
  function ey(e, t, i, o) {
    switch (Gy(t)) {
      case 2:
        var u = jE;
        break;
      case 8:
        u = LE;
        break;
      default:
        u = pd;
    }
    i = u.bind(
      null,
      t,
      i,
      e
    ), u = void 0, !tc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), o ? u !== void 0 ? e.addEventListener(t, i, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, i, !0) : u !== void 0 ? e.addEventListener(t, i, {
      passive: u
    }) : e.addEventListener(t, i, !1);
  }
  function Kf(e, t, i, o, u) {
    var c = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (; ; ) {
        if (o === null) return;
        var m = o.tag;
        if (m === 3 || m === 4) {
          var w = o.stateNode.containerInfo;
          if (w === u) break;
          if (m === 4)
            for (m = o.return; m !== null; ) {
              var O = m.tag;
              if ((O === 3 || O === 4) && m.stateNode.containerInfo === u)
                return;
              m = m.return;
            }
          for (; w !== null; ) {
            if (m = Cl(w), m === null) return;
            if (O = m.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              o = c = m;
              continue e;
            }
            w = w.parentNode;
          }
        }
        o = o.return;
      }
    em(function() {
      var j = c, B = Ws(i), Y = [];
      e: {
        var M = Om.get(e);
        if (M !== void 0) {
          var I = Ar, ee = e;
          switch (e) {
            case "keypress":
              if (Tr(i) === 0) break e;
            case "keydown":
            case "keyup":
              I = R1;
              break;
            case "focusin":
              ee = "focus", I = oc;
              break;
            case "focusout":
              ee = "blur", I = oc;
              break;
            case "beforeblur":
            case "afterblur":
              I = oc;
              break;
            case "click":
              if (i.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              I = im;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              I = p1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              I = N1;
              break;
            case Em:
            case _m:
            case Rm:
              I = h1;
              break;
            case Tm:
              I = z1;
              break;
            case "scroll":
            case "scrollend":
              I = d1;
              break;
            case "wheel":
              I = L1;
              break;
            case "copy":
            case "cut":
            case "paste":
              I = S1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              I = om;
              break;
            case "submit":
              I = A1;
              break;
            case "toggle":
            case "beforetoggle":
              I = P1;
          }
          var ce = (t & 4) !== 0, Ee = !ce && (e === "scroll" || e === "scrollend"), z = ce ? M !== null ? M + "Capture" : null : M;
          ce = [];
          for (var D = j, $; D !== null; ) {
            var F = D;
            if ($ = F.stateNode, F = F.tag, F !== 5 && F !== 26 && F !== 27 || $ === null || z === null || (F = da(D, z), F != null && ce.push(
              Fa(D, F, $)
            )), Ee) break;
            D = D.return;
          }
          0 < ce.length && (M = new I(
            M,
            ee,
            null,
            i,
            B
          ), Y.push({ event: M, listeners: ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", I && i !== Js && (ee = i.relatedTarget || i.fromElement) && (Cl(ee) || ee[lo]))
            break e;
          (M || I) && (ee = B.window === B ? B : (I = B.ownerDocument) ? I.defaultView || I.parentWindow : window, M ? (I = i.relatedTarget || i.toElement, M = j, I = I ? Cl(I) : null, I !== null && (Ee = f(I), ce = I.tag, I !== Ee || ce !== 5 && ce !== 27 && ce !== 6) && (I = null)) : (M = null, I = j), M !== I && (ce = im, F = "onMouseLeave", z = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (ce = om, F = "onPointerLeave", z = "onPointerEnter", D = "pointer"), Ee = M == null ? ee : fa(M), $ = I == null ? ee : fa(I), ee = new ce(
            F,
            D + "leave",
            M,
            i,
            B
          ), ee.target = Ee, ee.relatedTarget = $, F = null, Cl(B) === j && (ce = new ce(
            z,
            D + "enter",
            I,
            i,
            B
          ), ce.target = $, ce.relatedTarget = Ee, F = ce), Ee = F, ce = M && I ? U(
            M,
            I,
            GC
          ) : null, M !== null && ty(
            Y,
            ee,
            M,
            ce,
            !1
          ), I !== null && Ee !== null && ty(
            Y,
            Ee,
            I,
            ce,
            !0
          )));
        }
        e: {
          if (M = j ? fa(j) : window, I = M.nodeName && M.nodeName.toLowerCase(), I === "select" || I === "input" && M.type === "file")
            var ue = gm;
          else if (fm(M))
            if (pm)
              ue = k1;
            else {
              ue = F1;
              var Ne = q1;
            }
          else
            I = M.nodeName, !I || I.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? j && Zs(j.elementType) && (ue = gm) : ue = Y1;
          if (ue && (ue = ue(e, j))) {
            dm(
              Y,
              ue,
              i,
              B
            );
            break e;
          }
          Ne && Ne(e, M, j);
        }
        switch (Ne = j ? fa(j) : window, e) {
          case "focusin":
            (fm(Ne) || Ne.contentEditable === "true") && (po = Ne, dc = j, xa = null);
            break;
          case "focusout":
            xa = dc = po = null;
            break;
          case "mousedown":
            gc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            gc = !1, wm(Y, i, B);
            break;
          case "selectionchange":
            if (K1) break;
          case "keydown":
          case "keyup":
            wm(Y, i, B);
        }
        var de;
        if (rc)
          e: {
            switch (e) {
              case "compositionstart":
                var me = "onCompositionStart";
                break e;
              case "compositionend":
                me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                me = "onCompositionUpdate";
                break e;
            }
            me = void 0;
          }
        else
          go ? sm(e, i) && (me = "onCompositionEnd") : e === "keydown" && i.keyCode === 229 && (me = "onCompositionStart");
        me && (am && i.locale !== "ko" && (go || me !== "onCompositionStart" ? me === "onCompositionEnd" && go && (de = tm()) : ($i = B, nc = "value" in $i ? $i.value : $i.textContent, go = !0)), Ne = Nu(j, me), 0 < Ne.length && (me = new lm(
          me,
          e,
          null,
          i,
          B
        ), Y.push({ event: me, listeners: Ne }), de ? me.data = de : (de = cm(i), de !== null && (me.data = de)))), (de = $1 ? V1(e, i) : I1(e, i)) && (me = Nu(j, "onBeforeInput"), 0 < me.length && (Ne = new lm(
          "onBeforeInput",
          "beforeinput",
          null,
          i,
          B
        ), Y.push({
          event: Ne,
          listeners: me
        }), Ne.data = de)), $C(
          Y,
          e,
          j,
          i,
          B
        );
      }
      Wh(Y, t);
    });
  }
  function Fa(e, t, i) {
    return {
      instance: e,
      listener: t,
      currentTarget: i
    };
  }
  function Nu(e, t) {
    for (var i = t + "Capture", o = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = da(e, i), u != null && o.unshift(
        Fa(e, u, c)
      ), u = da(e, t), u != null && o.push(
        Fa(e, u, c)
      )), e.tag === 3) return o;
      e = e.return;
    }
    return [];
  }
  function GC(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function ty(e, t, i, o, u) {
    for (var c = t._reactName, m = []; i !== null && i !== o; ) {
      var w = i, O = w.alternate, j = w.stateNode;
      if (w = w.tag, O !== null && O === o) break;
      w !== 5 && w !== 26 && w !== 27 || j === null || (O = j, u ? (j = da(i, c), j != null && m.unshift(
        Fa(i, j, O)
      )) : u || (j = da(i, c), j != null && m.push(
        Fa(i, j, O)
      ))), i = i.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var qC = /\r\n?/g, FC = /\u0000|\uFFFD/g;
  function ny(e) {
    return (typeof e == "string" ? e : "" + e).replace(qC, `
`).replace(FC, "");
  }
  function iy(e, t) {
    return t = ny(t), ny(e) === t;
  }
  function Ie(e, t, i, o, u, c) {
    switch (i) {
      case "children":
        if (typeof o == "string")
          t === "body" || t === "textarea" && o === "" || so(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          t !== "body" && so(e, "" + o);
        else return;
        break;
      case "className":
        Er(e, "class", o);
        break;
      case "tabIndex":
        Er(e, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Er(e, i, o);
        break;
      case "style":
        Jp(e, o, c);
        return;
      case "data":
        if (t !== "object") {
          Er(e, "data", o);
          break;
        }
      case "src":
      case "href":
        if (o === "" && (t !== "a" || i !== "href")) {
          e.removeAttribute(i);
          break;
        }
        if (o == null || typeof o == "function" || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(i);
          break;
        }
        o = _r(o), e.setAttribute(i, o);
        break;
      case "action":
      case "formAction":
        if (typeof o == "function") {
          e.setAttribute(
            i,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (i === "formAction" ? (t !== "input" && Ie(e, t, "name", u.name, u, null), Ie(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ie(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ie(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ie(e, t, "encType", u.encType, u, null), Ie(e, t, "method", u.method, u, null), Ie(e, t, "target", u.target, u, null)));
        if (o == null || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(i);
          break;
        }
        o = _r(o), e.setAttribute(i, o);
        break;
      case "onClick":
        o != null && (e.onclick = Mn);
        return;
      case "onScroll":
        o != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Oe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(r(61));
          if (i = o.__html, i != null) {
            if (u.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== i && (e.innerHTML = i);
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
        i = _r(o), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          i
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
        o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(i, o) : e.removeAttribute(i);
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
        o && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(i, "") : e.removeAttribute(i);
        break;
      case "capture":
      case "download":
        o === !0 ? e.setAttribute(i, "") : o !== !1 && o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(i, o) : e.removeAttribute(i);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        o != null && typeof o != "function" && typeof o != "symbol" && !isNaN(o) && 1 <= o ? e.setAttribute(i, o) : e.removeAttribute(i);
        break;
      case "rowSpan":
      case "start":
        o == null || typeof o == "function" || typeof o == "symbol" || isNaN(o) ? e.removeAttribute(i) : e.setAttribute(i, o);
        break;
      case "popover":
        Oe("beforetoggle", e), Oe("toggle", e), Cr(e, "popover", o);
        break;
      case "xlinkActuate":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          o
        );
        break;
      case "xlinkArcrole":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          o
        );
        break;
      case "xlinkRole":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          o
        );
        break;
      case "xlinkShow":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          o
        );
        break;
      case "xlinkTitle":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          o
        );
        break;
      case "xlinkType":
        ai(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          o
        );
        break;
      case "xmlBase":
        ai(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          o
        );
        break;
      case "xmlLang":
        ai(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          o
        );
        break;
      case "xmlSpace":
        ai(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          o
        );
        break;
      case "is":
        Cr(e, "is", o);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N")
          i = c1.get(i) || i, Cr(e, i, o);
        else return;
    }
    Le = !0;
  }
  function Qf(e, t, i, o, u, c) {
    switch (i) {
      case "style":
        Jp(e, o, c);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(r(61));
          if (i = o.__html, i != null) {
            if (u.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== i && (e.innerHTML = i);
          }
        }
        break;
      case "children":
        if (typeof o == "string") so(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          so(e, "" + o);
        else return;
        break;
      case "onScroll":
        o != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Oe("scrollend", e);
        return;
      case "onClick":
        o != null && (e.onclick = Mn);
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
        if (!Bp.hasOwnProperty(i))
          e: {
            if (i[0] === "o" && i[1] === "n" && (u = i.endsWith("Capture"), c = i.slice(2, u ? i.length - 7 : void 0), t = e[zt] || null, t = t != null ? t[i] : null, typeof t == "function" && e.removeEventListener(c, t, u), typeof o == "function")) {
              typeof t != "function" && t !== null && (i in e ? e[i] = null : e.hasAttribute(i) && e.removeAttribute(i)), e.addEventListener(c, o, u);
              break e;
            }
            Le = !0, i in e ? e[i] = o : o === !0 ? e.setAttribute(i, "") : Cr(e, i, o);
          }
        return;
    }
    Le = !0;
  }
  function wt(e, t, i) {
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
        Oe("error", e), Oe("load", e);
        var o = !1, u = !1, c;
        for (c in i)
          if (i.hasOwnProperty(c)) {
            var m = i[c];
            if (m != null)
              switch (c) {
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
                  Ie(e, t, c, m, i, null);
              }
          }
        u && Ie(e, t, "srcSet", i.srcSet, i, null), o && Ie(e, t, "src", i.src, i, null);
        return;
      case "input":
        Oe("invalid", e);
        var w = c = m = u = null, O = null, j = null;
        for (o in i)
          if (i.hasOwnProperty(o)) {
            var B = i[o];
            if (B != null)
              switch (o) {
                case "name":
                  u = B;
                  break;
                case "type":
                  m = B;
                  break;
                case "checked":
                  O = B;
                  break;
                case "defaultChecked":
                  j = B;
                  break;
                case "value":
                  c = B;
                  break;
                case "defaultValue":
                  w = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Ie(e, t, o, B, i, null);
              }
          }
        Xp(
          e,
          c,
          w,
          O,
          j,
          m,
          u,
          !1
        );
        return;
      case "select":
        Oe("invalid", e), o = m = c = null;
        for (u in i)
          if (i.hasOwnProperty(u) && (w = i[u], w != null))
            switch (u) {
              case "value":
                c = w;
                break;
              case "defaultValue":
                m = w;
                break;
              case "multiple":
                o = w;
              default:
                Ie(e, t, u, w, i, null);
            }
        t = c, i = m, e.multiple = !!o, t != null ? uo(e, !!o, t, !1) : i != null && uo(e, !!o, i, !0);
        return;
      case "textarea":
        Oe("invalid", e), c = u = o = null;
        for (m in i)
          if (i.hasOwnProperty(m) && (w = i[m], w != null))
            switch (m) {
              case "value":
                o = w;
                break;
              case "defaultValue":
                u = w;
                break;
              case "children":
                c = w;
                break;
              case "dangerouslySetInnerHTML":
                if (w != null) throw Error(r(91));
                break;
              default:
                Ie(e, t, m, w, i, null);
            }
        Qp(e, o, u, c);
        return;
      case "option":
        for (O in i)
          if (i.hasOwnProperty(O) && (o = i[O], o != null))
            switch (O) {
              case "selected":
                e.selected = o && typeof o != "function" && typeof o != "symbol";
                break;
              default:
                Ie(e, t, O, o, i, null);
            }
        return;
      case "dialog":
        Oe("beforetoggle", e), Oe("toggle", e), Oe("cancel", e), Oe("close", e);
        break;
      case "iframe":
      case "object":
        Oe("load", e);
        break;
      case "video":
      case "audio":
        for (o = 0; o < qa.length; o++)
          Oe(qa[o], e);
        break;
      case "image":
        Oe("error", e), Oe("load", e);
        break;
      case "details":
        Oe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Oe("error", e), Oe("load", e);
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
        for (j in i)
          if (i.hasOwnProperty(j) && (o = i[j], o != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Ie(e, t, j, o, i, null);
            }
        return;
      default:
        if (Zs(t)) {
          for (B in i)
            i.hasOwnProperty(B) && (o = i[B], o !== void 0 && Qf(
              e,
              t,
              B,
              o,
              i,
              void 0
            ));
          return;
        }
    }
    for (w in i)
      i.hasOwnProperty(w) && (o = i[w], o != null && Ie(e, t, w, o, i, null));
  }
  var YC = {};
  function kC(e, t, i, o) {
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
        var u = null, c = null, m = null, w = null, O = null, j = null, B = null;
        for (I in i) {
          var Y = i[I];
          if (i.hasOwnProperty(I) && Y != null)
            switch (I) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = Y;
              default:
                o.hasOwnProperty(I) || Ie(e, t, I, null, o, Y);
            }
        }
        for (var M in o) {
          var I = o[M];
          if (Y = i[M], o.hasOwnProperty(M) && (I != null || Y != null))
            switch (M) {
              case "type":
                I !== Y && (Le = !0), c = I;
                break;
              case "name":
                I !== Y && (Le = !0), u = I;
                break;
              case "checked":
                I !== Y && (Le = !0), j = I;
                break;
              case "defaultChecked":
                I !== Y && (Le = !0), B = I;
                break;
              case "value":
                I !== Y && (Le = !0), m = I;
                break;
              case "defaultValue":
                I !== Y && (Le = !0), w = I;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (I != null)
                  throw Error(r(137, t));
                break;
              default:
                I !== Y && Ie(
                  e,
                  t,
                  M,
                  I,
                  o,
                  Y
                );
            }
        }
        Ks(
          e,
          m,
          w,
          O,
          j,
          B,
          c,
          u
        );
        return;
      case "select":
        I = m = w = M = null;
        for (c in i)
          if (O = i[c], i.hasOwnProperty(c) && O != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                I = O;
              default:
                o.hasOwnProperty(c) || Ie(
                  e,
                  t,
                  c,
                  null,
                  o,
                  O
                );
            }
        for (u in o)
          if (c = o[u], O = i[u], o.hasOwnProperty(u) && (c != null || O != null))
            switch (u) {
              case "value":
                c !== O && (Le = !0), M = c;
                break;
              case "defaultValue":
                c !== O && (Le = !0), w = c;
                break;
              case "multiple":
                c !== O && (Le = !0), m = c;
              default:
                c !== O && Ie(
                  e,
                  t,
                  u,
                  c,
                  o,
                  O
                );
            }
        t = w, i = m, o = I, M != null ? uo(e, !!i, M, !1) : !!o != !!i && (t != null ? uo(e, !!i, t, !0) : uo(e, !!i, i ? [] : "", !1));
        return;
      case "textarea":
        I = M = null;
        for (w in i)
          if (u = i[w], i.hasOwnProperty(w) && u != null && !o.hasOwnProperty(w))
            switch (w) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ie(e, t, w, null, o, u);
            }
        for (m in o)
          if (u = o[m], c = i[m], o.hasOwnProperty(m) && (u != null || c != null))
            switch (m) {
              case "value":
                u !== c && (Le = !0), M = u;
                break;
              case "defaultValue":
                u !== c && (Le = !0), I = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== c && Ie(e, t, m, u, o, c);
            }
        Kp(e, M, I);
        return;
      case "option":
        for (var ee in i)
          if (M = i[ee], i.hasOwnProperty(ee) && M != null && !o.hasOwnProperty(ee))
            switch (ee) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ie(
                  e,
                  t,
                  ee,
                  null,
                  o,
                  M
                );
            }
        for (O in o)
          if (M = o[O], I = i[O], o.hasOwnProperty(O) && M !== I && (M != null || I != null))
            switch (O) {
              case "selected":
                M !== I && (Le = !0), e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Ie(
                  e,
                  t,
                  O,
                  M,
                  o,
                  I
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
        for (var ce in i)
          M = i[ce], i.hasOwnProperty(ce) && M != null && !o.hasOwnProperty(ce) && Ie(e, t, ce, null, o, M);
        for (j in o)
          if (M = o[j], I = i[j], o.hasOwnProperty(j) && M !== I && (M != null || I != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(r(137, t));
                break;
              default:
                Ie(
                  e,
                  t,
                  j,
                  M,
                  o,
                  I
                );
            }
        return;
      default:
        if (Zs(t)) {
          for (var Ee in i)
            M = i[Ee], i.hasOwnProperty(Ee) && M !== void 0 && !o.hasOwnProperty(Ee) && Qf(
              e,
              t,
              Ee,
              void 0,
              o,
              M
            );
          for (B in o)
            M = o[B], I = i[B], !o.hasOwnProperty(B) || M === I || M === void 0 && I === void 0 || Qf(
              e,
              t,
              B,
              M,
              o,
              I
            );
          return;
        }
    }
    for (var z in i)
      M = i[z], i.hasOwnProperty(z) && M != null && !o.hasOwnProperty(z) && Ie(e, t, z, null, o, M);
    for (Y in o)
      M = o[Y], I = i[Y], !o.hasOwnProperty(Y) || M === I || M == null && I == null || Ie(e, t, Y, M, o, I);
  }
  function ly(e) {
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
  function XC() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, i = performance.getEntriesByType("resource"), o = 0; o < i.length; o++) {
        var u = i[o], c = u.transferSize, m = u.initiatorType, w = u.duration;
        if (c && w && ly(m)) {
          for (m = 0, w = u.responseEnd, o += 1; o < i.length; o++) {
            var O = i[o], j = O.startTime;
            if (j > w) break;
            var B = O.transferSize, Y = O.initiatorType;
            B && ly(Y) && (O = O.responseEnd, m += B * (O < w ? 1 : (w - j) / (O - j)));
          }
          if (--o, t += 8 * (c + m) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Zf = null, Jf = null;
  function Ya(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function oy(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ay(e, t) {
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
  function ry(e, t, i, o) {
    return i = Ya(
      i
    ).createElement(e), i[ht] = o, i[zt] = t, wt(i, e, t), gt(i), i;
  }
  function Wf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var ed = null;
  function KC() {
    var e = window.event;
    return e && e.type === "popstate" ? e === ed ? !1 : (ed = e, !0) : (ed = null, !1);
  }
  var td = typeof setTimeout == "function" ? setTimeout : void 0, QC = typeof clearTimeout == "function" ? clearTimeout : void 0, uy = typeof Promise == "function" ? Promise : void 0, sy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : td, ZC = typeof queueMicrotask == "function" ? queueMicrotask : typeof uy < "u" ? function(e) {
    return uy.resolve(null).then(e).catch(JC);
  } : td;
  function JC(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ol(e) {
    return e === "head";
  }
  function cy(e, t) {
    var i = t, o = 0;
    do {
      var u = i.nextSibling;
      if (e.removeChild(i), u && u.nodeType === 8)
        if (i = u.data, i === "/$" || i === "/&") {
          if (o === 0) {
            e.removeChild(u), ko(t);
            return;
          }
          o--;
        } else if (i === "$" || i === "$?" || i === "$~" || i === "$!" || i === "&")
          o++;
        else if (i === "html")
          sd(
            e.ownerDocument.documentElement
          );
        else if (i === "head") {
          i = e.ownerDocument.head, sd(i);
          for (var c = i.firstChild; c; ) {
            var m = c.nextSibling, w = c.nodeName;
            c[ca] || w === "SCRIPT" || w === "STYLE" || w === "LINK" && c.rel.toLowerCase() === "stylesheet" || i.removeChild(c), c = m;
          }
        } else
          i === "body" && sd(e.ownerDocument.body);
      i = u;
    } while (i);
    ko(t);
  }
  function fy(e, t) {
    var i = e;
    e = 0;
    do {
      var o = i.nextSibling;
      if (i.nodeType === 1 ? t ? (i._stashedDisplay = i.style.display, i.style.display = "none") : (i.style.display = i._stashedDisplay || "", i.getAttribute("style") === "" && i.removeAttribute("style")) : i.nodeType === 3 && (t ? (i._stashedText = i.nodeValue, i.nodeValue = "") : i.nodeValue = i._stashedText || ""), o && o.nodeType === 8)
        if (i = o.data, i === "/$") {
          if (e === 0) break;
          e--;
        } else
          i !== "$" && i !== "$?" && i !== "$~" && i !== "$!" || e++;
      i = o;
    } while (i);
  }
  function dy(e, t, i) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, i != null && (e.style.viewTransitionClass = i), i = getComputedStyle(e), i.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var o = 1;
      else
        for (var u = o = 0; u < t.length; u++) {
          var c = t[u];
          0 < c.width && 0 < c.height && o++;
        }
      o === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + i.paddingTop, e.marginBottom = "-" + i.paddingBottom);
    }
  }
  function gy(e, t) {
    e = e.style, t = t.style;
    var i = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), i = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = i == null || typeof i == "boolean" ? "" : ("" + i).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (i = t.display, e.display = i == null || typeof i == "boolean" ? "" : i, i = t.margin, i != null ? e.margin = i : (i = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = i == null || typeof i == "boolean" ? "" : i, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function WC(e, t, i) {
    return i = i.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= i.innerHeight && e.left <= i.innerWidth
    };
  }
  function nd(e) {
    var t = e.getBoundingClientRect(), i = getComputedStyle(e);
    return WC(t, i, e);
  }
  function eE(e) {
    return e.documentElement.clientHeight;
  }
  function tE(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function nE(e, t, i, o, u, c, m, w, O) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var B = j.startViewTransition({
        update: function() {
          var M = j.defaultView, I = M.navigation && M.navigation.transition, ee = j.fonts.status;
          o();
          var ce = [];
          if (ee === "loaded" && (eE(j), j.fonts.status === "loading" && ce.push(j.fonts.ready)), ee = ce.length, e !== null)
            for (var Ee = e.suspenseyImages, z = 0, D = 0; D < Ee.length; D++) {
              var $ = Ee[D];
              if (!$.complete) {
                var F = $.getBoundingClientRect();
                if (0 < F.bottom && 0 < F.right && F.top < M.innerHeight && F.left < M.innerWidth) {
                  if (z += jy($), z > ju) {
                    ce.length = ee;
                    break;
                  }
                  $ = new Promise(
                    tE.bind($)
                  ), ce.push($);
                }
              }
            }
          if (0 < ce.length)
            return M = Promise.race([
              Promise.all(ce),
              new Promise(function(ue) {
                return setTimeout(ue, 500);
              })
            ]).then(u, u), (I ? Promise.allSettled([I.finished, M]) : M).then(c, c);
          if (u(), I)
            return I.finished.then(
              c,
              c
            );
          c();
        },
        types: i
      });
      j.__reactViewTransition = B;
      var Y = [];
      return B.ready.then(
        function() {
          for (var M = j.documentElement.getAnimations({
            subtree: !0
          }), I = 0; I < M.length; I++) {
            var ee = M[I], ce = ee.effect, Ee = ce.pseudoElement;
            if (Ee != null && Ee.startsWith("::view-transition")) {
              Y.push(ee), ee = ce.getKeyframes();
              for (var z = Ee = void 0, D = !0, $ = 0; $ < ee.length; $++) {
                var F = ee[$], ue = F.width;
                if (Ee === void 0) Ee = ue;
                else if (Ee !== ue) {
                  D = !1;
                  break;
                }
                if (ue = F.height, z === void 0) z = ue;
                else if (z !== ue) {
                  D = !1;
                  break;
                }
                delete F.width, delete F.height, F.transform === "none" && delete F.transform;
              }
              D && Ee !== void 0 && z !== void 0 && (ce.setKeyframes(ee), D = getComputedStyle(
                ce.target,
                ce.pseudoElement
              ), D.width !== Ee || D.height !== z) && (D = ee[0], D.width = Ee, D.height = z, D = ee[ee.length - 1], D.width = Ee, D.height = z, ce.setKeyframes(ee));
            }
          }
          m();
        },
        function(M) {
          j.__reactViewTransition === B && (j.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && O(M);
          } finally {
            o(), u(), m();
          }
        }
      ), B.finished.finally(function() {
        for (var M = 0; M < Y.length; M++)
          Y[M].cancel();
        j.__reactViewTransition === B && (j.__reactViewTransition = null), w();
      }), B;
    } catch {
      return o(), u(), m(), null;
    }
  }
  function ql(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ql.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : P({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ql.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, i = e.getAnimations({ subtree: !0 }), o = [], u = 0; u < i.length; u++) {
      var c = i[u].effect;
      c !== null && c.target === e && c.pseudoElement === t && o.push(i[u]);
    }
    return o;
  }, ql.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function py(e) {
    return {
      name: e,
      group: new ql("group", e),
      imagePair: new ql("image-pair", e),
      old: new ql("old", e),
      new: new ql("new", e)
    };
  }
  function Wt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Wt.prototype.addEventListener = function(e, t, i) {
    var o = null, u = null;
    if (!(i != null && typeof i != "boolean" && (o = i.signal || null, o !== null && o.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (vy(c, e, t, i) === -1) {
        var m = this, w = t;
        i != null && typeof i != "boolean" && i.once === !0 && (w = function(O) {
          m.removeEventListener(
            e,
            t,
            i
          ), typeof t == "function" ? t.call(this, O) : t.handleEvent(O);
        }), o !== null && (u = m.removeEventListener.bind(
          m,
          e,
          t,
          i
        ), o.addEventListener("abort", u, { once: !0 }), u = o.removeEventListener.bind(o, "abort", u)), o = Io(i), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: i,
          attachedListener: w,
          cleanup: u
        }), y(
          this._fragmentFiber.child,
          !1,
          iE,
          e,
          w,
          o
        );
      }
      this._eventListeners = c;
    }
  };
  function iE(e, t, i, o) {
    return R(e).addEventListener(
      t,
      i,
      o
    ), !1;
  }
  Wt.prototype.removeEventListener = function(e, t, i) {
    var o = this._eventListeners;
    if (o !== null && (t = vy(
      o,
      e,
      t,
      i
    ), t !== -1)) {
      var u = o[t];
      i = u.attachedListener;
      var c = u.cleanup;
      u = Io(u.optionsOrUseCapture), y(
        this._fragmentFiber.child,
        !1,
        lE,
        e,
        i,
        u
      ), o.splice(t, 1), c !== null && c();
    }
  };
  function lE(e, t, i, o) {
    return R(e).removeEventListener(
      t,
      i,
      o
    ), !1;
  }
  function Io(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function my(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function vy(e, t, i, o) {
    if (e.length === 0) return -1;
    o = my(o);
    for (var u = 0; u < e.length; u++) {
      var c = e[u];
      if (c.type === t && c.listener === i && my(c.optionsOrUseCapture) === o)
        return u;
    }
    return -1;
  }
  Wt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = R(t);
    var i = this._eventListeners;
    if (i !== null && 0 < i.length || !e.bubbles) {
      var o = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (i)
        for (var u = 0; u < i.length; u++) {
          var c = i[u];
          o.addEventListener(
            c.type,
            c.attachedListener,
            Io(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(o), e = o.dispatchEvent(e), i)
        for (u = 0; u < i.length; u++)
          c = i[u], o.removeEventListener(
            c.type,
            c.attachedListener,
            Io(c.optionsOrUseCapture)
          );
      return t.removeChild(o), e;
    }
    return t.dispatchEvent(e);
  }, Wt.prototype.focus = function(e) {
    y(
      this._fragmentFiber.child,
      !0,
      hy,
      e,
      void 0,
      void 0
    );
  };
  function hy(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), vE(e, t));
  }
  Wt.prototype.focusLast = function(e) {
    var t = [];
    y(
      this._fragmentFiber.child,
      !0,
      id,
      t,
      void 0,
      void 0
    );
    for (var i = t.length - 1; 0 <= i && !hy(t[i], e); i--) ;
  };
  function id(e, t) {
    return t.push(e), !1;
  }
  Wt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = Ya(e).activeElement, e !== null && y(
      this._fragmentFiber.child,
      !1,
      oE,
      e,
      void 0,
      void 0
    ));
  };
  function oE(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Wt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), y(
      this._fragmentFiber.child,
      !1,
      aE,
      e,
      void 0,
      void 0
    );
  };
  function aE(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  Wt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), y(
        this._fragmentFiber.child,
        !1,
        rE,
        e,
        void 0,
        void 0
      );
      for (var i = t = 0; i < _n.length; i++) {
        var o = _n[i];
        o.fragmentInstance === this && o.observer === e ? e.unobserve(o.instance) : _n[t++] = o;
      }
      _n.length = t;
    }
  };
  function rE(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var _n = [], ld = !1;
  function uE(e, t, i) {
    _n.push({
      fragmentInstance: e,
      observer: t,
      instance: i
    }), ld || (ld = !0, hE(function() {
      ld = !1;
      var o = _n;
      _n = [];
      for (var u = 0; u < o.length; u++) {
        var c = o[u];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  Wt.prototype.getClientRects = function() {
    var e = [];
    return y(
      this._fragmentFiber.child,
      !1,
      sE,
      e,
      void 0,
      void 0
    ), e;
  };
  function sE(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var i = e.ownerDocument.createRange();
      i.selectNodeContents(e), t.push.apply(t, i.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Wt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, Wt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var i = [];
    y(
      this._fragmentFiber.child,
      !1,
      id,
      i,
      void 0,
      void 0
    );
    var o = R(t);
    if (i.length === 0) {
      if (i = o, E(this._fragmentFiber)) {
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
        t != null && (i = t);
      }
      t = this._fragmentFiber;
      var u = o = i.compareDocumentPosition(e);
      return i === e ? u = Node.DOCUMENT_POSITION_CONTAINS : o & Node.DOCUMENT_POSITION_CONTAINED_BY && (i = _(t)[1], i === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = R(i).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = R(i[0]), u = R(i[i.length - 1]);
    var c = E(this._fragmentFiber) ? t.parentElement : o;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    o = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), w = u.compareDocumentPosition(e), O = m & Node.DOCUMENT_POSITION_CONTAINED_BY || w & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return w = o && c && m & Node.DOCUMENT_POSITION_FOLLOWING && w & Node.DOCUMENT_POSITION_PRECEDING, t = o && t === e || c && u === e || O || w ? Node.DOCUMENT_POSITION_CONTAINED_BY : !o && t === e || !c && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || cE(
      t,
      this._fragmentFiber,
      i[0],
      i[i.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function cE(e, t, i, o, u) {
    var c = Cl(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (i = !!c)
        e: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === t || c.alternate === t)) {
              i = !0;
              break e;
            }
            c = c.return;
          }
          i = !1;
        }
      return i;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = u.ownerDocument, u === c || u === c.documentElement || u === c.body;
      e: {
        for (c = t, t = S(t); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== t && c.alternate !== t)) {
            c = !0;
            break e;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === i) && (t = U(
      i,
      c,
      N
    ), t === null ? t = !1 : (y(
      t,
      !0,
      L,
      c,
      i
    ), c = T, T = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === o) && (t = U(
      o,
      c,
      N
    ), t === null ? t = !1 : (y(
      t,
      !0,
      H,
      c,
      o
    ), c = T, V = T = null, t = c !== null)), t) : !1;
  }
  function yy(e, t) {
    var i = e.ownerDocument.createRange();
    i.selectNodeContents(e), e = i.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Wt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    y(
      this._fragmentFiber.child,
      !1,
      id,
      t,
      void 0,
      void 0
    );
    var i = e !== !1;
    if (t.length === 0) {
      var o = _(
        this._fragmentFiber
      );
      if (o = i ? o[1] || o[0] || S(this._fragmentFiber) : o[0] || o[1], o === null) return;
      if (o.tag === 6) {
        e = R(o), yy(e, i);
        return;
      }
      if (o = R(o), o.nodeType !== 9) {
        if (o.nodeType === 11) {
          i = "host" in o ? o.host : null, i !== null && i.scrollIntoView(e);
          return;
        }
        o.scrollIntoView(e);
      }
    }
    for (o = i ? t.length - 1 : 0; o !== (i ? -1 : t.length); ) {
      var u = t[o];
      u.tag === 6 ? (u = R(u), yy(u, i)) : R(u).scrollIntoView(e), o += i ? -1 : 1;
    }
  };
  function fE(e, t) {
    return e = R(e), Sy(e, t), !1;
  }
  function Sy(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function xy(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var u = i[o];
        e.addEventListener(
          u.type,
          u.attachedListener,
          Io(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(c) {
      for (var m = 0, w = 0; w < _n.length; w++) {
        var O = _n[w];
        (O.fragmentInstance !== t || O.observer !== c || O.instance !== e) && (_n[m++] = O);
      }
      _n.length = m, c.observe(e);
    }), Sy(e, t));
  }
  function dE(e, t) {
    var i = t._eventListeners;
    if (i !== null)
      for (var o = 0; o < i.length; o++) {
        var u = i[o];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          Io(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (i = t._observers, i !== null && i.forEach(function(c) {
      typeof c.rootMargin == "string" ? uE(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function od(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var i = t;
      switch (t = t.nextSibling, i.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          od(i), wr(i);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (i.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(i);
    }
  }
  function gE(e, t, i, o) {
    for (; e.nodeType === 1; ) {
      var u = i;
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
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = pn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function pE(e, t, i) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !i || (e = pn(e.nextSibling), e === null)) return null;
    return e;
  }
  function by(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = pn(e.nextSibling), e === null)) return null;
    return e;
  }
  function ad(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function rd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function mE(e, t) {
    var i = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || i.readyState !== "loading")
      t();
    else {
      var o = function() {
        t(), i.removeEventListener("DOMContentLoaded", o);
      };
      i.addEventListener("DOMContentLoaded", o), e._reactRetry = o;
    }
  }
  function pn(e) {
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
  var ud = null;
  function wy(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "/$" || i === "/&") {
          if (t === 0)
            return pn(e.nextSibling);
          t--;
        } else
          i !== "$" && i !== "$!" && i !== "$?" && i !== "$~" && i !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Cy(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var i = e.data;
        if (i === "$" || i === "$!" || i === "$?" || i === "$~" || i === "&") {
          if (t === 0) return e;
          t--;
        } else i !== "/$" && i !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function vE(e, t) {
    function i() {
      o = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var o = !1;
    try {
      e.ownerDocument.addEventListener("focus", i, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", i, !0);
    }
    return o;
  }
  function hE(e) {
    sy(function() {
      sy(function(t) {
        return e(t);
      });
    });
  }
  function Ey(e, t, i) {
    switch (t = Ya(i), e) {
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
  function _y(e, t, i) {
    for (var o in i) {
      var u = i[o];
      i.hasOwnProperty(o) && u != null && Ie(e, t, o, null, YC, u);
    }
    i.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Mn && (e.onclick = null), wr(e);
  }
  function sd(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    wr(e);
  }
  var mn = /* @__PURE__ */ new Map(), Ry = /* @__PURE__ */ new Set();
  function ka(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Si = re.d;
  re.d = {
    f: yE,
    r: SE,
    D: xE,
    C: bE,
    L: wE,
    m: CE,
    X: _E,
    S: EE,
    M: RE
  };
  function yE() {
    var e = Si.f(), t = _u();
    return e || t;
  }
  function SE(e) {
    var t = oo(e);
    t !== null && t.tag === 5 && t.type === "form" ? Ov(t) : Si.r(e);
  }
  var Bo = typeof document > "u" ? null : document;
  function Ty(e, t, i) {
    var o = Bo;
    if (o && typeof t == "string" && t) {
      var u = rn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof i == "string" && (u += '[crossorigin="' + i + '"]'), Ry.has(u) || (Ry.add(u), e = { rel: e, crossOrigin: i, href: t }, o.querySelector(u) === null && (t = o.createElement("link"), wt(t, "link", e), gt(t), o.head.appendChild(t)));
    }
  }
  function xE(e) {
    Si.D(e), Ty("dns-prefetch", e, null);
  }
  function bE(e, t) {
    Si.C(e, t), Ty("preconnect", e, t);
  }
  function wE(e, t, i) {
    Si.L(e, t, i);
    var o = Bo;
    if (o && e && t) {
      var u = 'link[rel="preload"][as="' + rn(t) + '"]';
      t === "image" && i && i.imageSrcSet ? (u += '[imagesrcset="' + rn(
        i.imageSrcSet
      ) + '"]', typeof i.imageSizes == "string" && (u += '[imagesizes="' + rn(
        i.imageSizes
      ) + '"]')) : u += '[href="' + rn(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = Go(e);
          break;
        case "script":
          c = qo(e);
      }
      if (!(mn.has(c) || (e = P(
        {
          rel: "preload",
          href: t === "image" && i && i.imageSrcSet ? void 0 : e,
          as: t
        },
        i
      ), mn.set(c, e), o.querySelector(u) !== null || t === "style" && o.querySelector(Xa(c)) || t === "script" && o.querySelector(Ka(c))))) {
        var m = o.createElement("link");
        wt(m, "link", e), t === "style" && (m[br] = !0, m.onload = m.onerror = function() {
          Vp(m);
        }), gt(m), o.head.appendChild(m);
      }
    }
  }
  function CE(e, t) {
    Si.m(e, t);
    var i = Bo;
    if (i && e) {
      var o = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + rn(o) + '"][href="' + rn(e) + '"]', c = u;
      switch (o) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = qo(e);
      }
      if (!mn.has(c) && (e = P({ rel: "modulepreload", href: e }, t), mn.set(c, e), i.querySelector(u) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (i.querySelector(Ka(c)))
              return;
        }
        o = i.createElement("link"), wt(o, "link", e), gt(o), i.head.appendChild(o);
      }
    }
  }
  function EE(e, t, i) {
    Si.S(e, t, i);
    var o = Bo;
    if (o && e) {
      var u = ao(o).hoistableStyles, c = Go(e);
      t = t || "default";
      var m = u.get(c);
      if (!m) {
        var w = { loading: 0, preload: null };
        if (m = o.querySelector(
          Xa(c)
        ))
          w.loading = 5;
        else {
          e = P(
            { rel: "stylesheet", href: e, "data-precedence": t },
            i
          ), (i = mn.get(c)) && cd(e, i);
          var O = m = o.createElement("link");
          gt(O), wt(O, "link", e), O._p = new Promise(function(j, B) {
            O.onload = j, O.onerror = B;
          }), O.addEventListener("load", function() {
            w.loading |= 1;
          }), O.addEventListener("error", function() {
            w.loading |= 2;
          }), w.loading |= 4, Mu(m, t, o);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: w
        }, u.set(c, m);
      }
    }
  }
  function _E(e, t) {
    Si.X(e, t);
    var i = Bo;
    if (i && e) {
      var o = ao(i).hoistableScripts, u = qo(e), c = o.get(u);
      c || (c = i.querySelector(Ka(u)), c || (e = P({ src: e, async: !0 }, t), (t = mn.get(u)) && fd(e, t), c = i.createElement("script"), gt(c), wt(c, "link", e), i.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, o.set(u, c));
    }
  }
  function RE(e, t) {
    Si.M(e, t);
    var i = Bo;
    if (i && e) {
      var o = ao(i).hoistableScripts, u = qo(e), c = o.get(u);
      c || (c = i.querySelector(Ka(u)), c || (e = P({ src: e, async: !0, type: "module" }, t), (t = mn.get(u)) && fd(e, t), c = i.createElement("script"), gt(c), wt(c, "link", e), i.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, o.set(u, c));
    }
  }
  function Oy(e, t, i, o) {
    var u = (u = Nn.current) ? ka(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof i.precedence == "string" && typeof i.href == "string" ? (i = Go(i.href), t = ao(
          u
        ).hoistableStyles, o = t.get(i), o || (o = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, o)), o) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (i.rel === "stylesheet" && typeof i.href == "string" && typeof i.precedence == "string") {
          e = Go(i.href);
          var c = ao(
            u
          ).hoistableStyles, m = c.get(e);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, m), (c = u.querySelector(
            Xa(e)
          )) ? c._p || (m.instance = c, m.state.loading = 5) : (c = mn.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: i.href,
            crossOrigin: i.crossOrigin,
            integrity: i.integrity,
            media: i.media,
            hrefLang: i.hrefLang,
            referrerPolicy: i.referrerPolicy
          }, mn.set(e, c)), TE(
            u,
            e,
            c,
            m.state
          ))), t && o === null)
            throw Error(r(528, ""));
          return m;
        }
        if (t && o !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = i.async, i = i.src, typeof i == "string" && t && typeof t != "function" && typeof t != "symbol" ? (i = qo(i), t = ao(
          u
        ).hoistableScripts, o = t.get(i), o || (o = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(i, o)), o) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function Go(e) {
    return 'href="' + rn(e) + '"';
  }
  function Xa(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ay(e) {
    return P({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function TE(e, t, i, o) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[br] !== !0) {
        o.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[br] = !0, t.onload = t.onerror = Vp.bind(null, t), wt(t, "link", i), gt(t), e.head.appendChild(t);
    o.preload = t, t.addEventListener("load", function() {
      return o.loading |= 1;
    }), t.addEventListener("error", function() {
      return o.loading |= 2;
    });
  }
  function qo(e) {
    return '[src="' + rn(e) + '"]';
  }
  function Ka(e) {
    return "script[async]" + e;
  }
  function Dy(e, t, i) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var o = e.querySelector(
            'style[data-href~="' + rn(i.href) + '"]'
          );
          if (o)
            return t.instance = o, gt(o), o;
          var u = P({}, i, {
            "data-href": i.href,
            "data-precedence": i.precedence,
            href: null,
            precedence: null
          });
          return o = (e.ownerDocument || e).createElement(
            "style"
          ), gt(o), wt(o, "style", u), Mu(o, i.precedence, e), t.instance = o;
        case "stylesheet":
          u = Go(i.href);
          var c = e.querySelector(
            Xa(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, gt(c), c;
          o = Ay(i), (u = mn.get(u)) && cd(o, u), c = (e.ownerDocument || e).createElement("link"), gt(c);
          var m = c;
          return m._p = new Promise(function(w, O) {
            m.onload = w, m.onerror = O;
          }), wt(c, "link", o), t.state.loading |= 4, Mu(c, i.precedence, e), t.instance = c;
        case "script":
          return c = qo(i.src), (u = e.querySelector(
            Ka(c)
          )) ? (t.instance = u, gt(u), u) : (o = i, (u = mn.get(c)) && (o = P({}, i), fd(o, u)), e = e.ownerDocument || e, u = e.createElement("script"), gt(u), wt(u, "link", o), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (o = t.instance, t.state.loading |= 4, Mu(o, i.precedence, e));
    return t.instance;
  }
  function Mu(e, t, i) {
    for (var o = i.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = o.length ? o[o.length - 1] : null, c = u, m = 0; m < o.length; m++) {
      var w = o[m];
      if (w.dataset.precedence === t) c = w;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = i.nodeType === 9 ? i.head : i, t.insertBefore(e, t.firstChild));
  }
  function cd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function fd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var zu = null;
  function Ny(e, t, i) {
    if (zu === null) {
      var o = /* @__PURE__ */ new Map(), u = zu = /* @__PURE__ */ new Map();
      u.set(i, o);
    } else
      u = zu, o = u.get(i), o || (o = /* @__PURE__ */ new Map(), u.set(i, o));
    if (o.has(e)) return o;
    for (o.set(e, null), i = i.getElementsByTagName(e), u = 0; u < i.length; u++) {
      var c = i[u];
      if (!(c[ca] || c[ht] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = c.getAttribute(t) || "";
        m = e + m;
        var w = o.get(m);
        w ? w.push(c) : o.set(m, [c]);
      }
    }
    return o;
  }
  function dd(e, t, i) {
    e = e.ownerDocument || e, e.head.insertBefore(
      i,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function OE(e, t, i) {
    if (i === 1 || t.itemProp != null) return !1;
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
  function My(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function zy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function jy(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Ly(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += jy(t), e.suspenseyImages.push(t)), e = NE.bind(e), t.decode().then(e, e));
  }
  function AE(e, t, i, o) {
    if (i.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (i.state.loading & 4) === 0) {
      if (i.instance === null) {
        var u = Go(o.href), c = t.querySelector(
          Xa(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Qa.bind(e), t.then(e, e)), i.state.loading |= 4, i.instance = c, gt(c);
          return;
        }
        c = t.ownerDocument || t, o = Ay(o), (u = mn.get(u)) && cd(o, u), c = c.createElement("link"), gt(c);
        var m = c;
        m._p = new Promise(function(w, O) {
          m.onload = w, m.onerror = O;
        }), wt(c, "link", o), i.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(i, t), (t = i.state.preload) && (i.state.loading & 3) === 0 && (e.count++, i = Qa.bind(e), t.addEventListener("load", i), t.addEventListener("error", i));
    }
  }
  var ju = 0;
  function DE(e, t) {
    return e.stylesheets && e.count === 0 && Hu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(i) {
      var o = setTimeout(function() {
        if (e.stylesheets && Hu(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && ju === 0 && (ju = 62500 * XC());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Hu(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > ju ? 50 : 800) + t
      );
      return e.unsuspend = i, function() {
        e.unsuspend = null, clearTimeout(o), clearTimeout(u);
      };
    } : null;
  }
  function Hy(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Hu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Qa() {
    this.count--, Hy(this);
  }
  function NE() {
    this.imgCount--, Hy(this);
  }
  var Lu = null;
  function Hu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Lu = /* @__PURE__ */ new Map(), t.forEach(ME, e), Lu = null, Qa.call(e));
  }
  function ME(e, t) {
    if (!(t.state.loading & 4)) {
      var i = Lu.get(e);
      if (i) var o = i.get(null);
      else {
        i = /* @__PURE__ */ new Map(), Lu.set(e, i);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var m = u[c];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (i.set(m.dataset.precedence, m), o = m);
        }
        o && i.set(null, o);
      }
      u = t.instance, m = u.getAttribute("data-precedence"), c = i.get(m) || o, c === o && i.set(null, u), i.set(m, u), this.count++, o = Qa.bind(this), u.addEventListener("load", o), u.addEventListener("error", o), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Fo = {
    $$typeof: pe,
    Provider: null,
    Consumer: null,
    _currentValue: xe,
    _currentValue2: xe,
    _threadCount: 0
  };
  function zE(e, t, i, o, u, c, m, w, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Fs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fs(0), this.hiddenUpdates = Fs(null), this.identifierPrefix = o, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Py(e, t, i, o, u, c, m, w, O, j, B, Y) {
    return e = new zE(
      e,
      t,
      i,
      m,
      O,
      j,
      B,
      Y,
      w
    ), t = 1, c === !0 && (t |= 24), c = jt(3, null, null, t), e.current = c, c.stateNode = e, t = Rc(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: o,
      isDehydrated: i,
      cache: t
    }, Dc(c), e;
  }
  function Uy(e) {
    return e ? (e = ho, e) : ho;
  }
  function $y(e, t, i, o, u, c) {
    u = Uy(u), o.context === null ? o.context = u : o.pendingContext = u, o = ki(t), o.payload = { element: i }, c = c === void 0 ? null : c, c !== null && (o.callback = c), i = Xi(e, o, t), i !== null && (Ut(i, e, t), Ta(i, e, t));
  }
  function Vy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var i = e.retryLane;
      e.retryLane = i !== 0 && i < t ? i : t;
    }
  }
  function gd(e, t) {
    Vy(e, t), (e = e.alternate) && Vy(e, t);
  }
  function Iy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Tl(e, 67108864);
      t !== null && Ut(t, e, 67108864), gd(e, 67108864);
    }
  }
  function By(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Jt();
      t = Ys(t);
      var i = Tl(e, t);
      i !== null && Ut(i, e, t), gd(e, t);
    }
  }
  var Yo = !0;
  function jE(e, t, i, o) {
    var u = Z.T;
    Z.T = null;
    var c = re.p;
    try {
      re.p = 2, pd(e, t, i, o);
    } finally {
      re.p = c, Z.T = u;
    }
  }
  function LE(e, t, i, o) {
    var u = Z.T;
    Z.T = null;
    var c = re.p;
    try {
      re.p = 8, pd(e, t, i, o);
    } finally {
      re.p = c, Z.T = u;
    }
  }
  function pd(e, t, i, o) {
    if (Yo) {
      var u = md(o);
      if (u === null)
        Kf(
          e,
          t,
          o,
          Pu,
          i
        ), qy(e, o);
      else if (PE(
        u,
        e,
        t,
        i,
        o
      ))
        o.stopPropagation();
      else if (qy(e, o), t & 4 && -1 < HE.indexOf(e)) {
        for (; u !== null; ) {
          var c = oo(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var m = wl(c.pendingLanes);
                  if (m !== 0) {
                    var w = c;
                    for (w.pendingLanes |= 2, w.entangledLanes |= 2; m; ) {
                      var O = 1 << 31 - Ft(m);
                      w.entanglements[1] |= O, m &= ~O;
                    }
                    Bn(c), (He & 6) === 0 && (wu = Gt() + 500, Ga(0));
                  }
                }
                break;
              case 31:
              case 13:
                w = Tl(c, 2), w !== null && Ut(w, c, 2), _u(), gd(c, 2);
            }
          if (c = md(o), c === null && Kf(
            e,
            t,
            o,
            Pu,
            i
          ), c === u) break;
          u = c;
        }
        u !== null && o.stopPropagation();
      } else
        Kf(
          e,
          t,
          o,
          null,
          i
        );
    }
  }
  function md(e) {
    return e = Ws(e), vd(e);
  }
  var Pu = null;
  function vd(e) {
    if (Pu = null, e = Cl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var i = t.tag;
        if (i === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (i === 31) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (i === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Pu = e, null;
  }
  function Gy(e) {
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
        switch (Xw()) {
          case Op:
            return 2;
          case Ap:
            return 8;
          case vr:
          case Kw:
            return 32;
          case Dp:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var hd = !1, al = null, rl = null, ul = null, Za = /* @__PURE__ */ new Map(), Ja = /* @__PURE__ */ new Map(), sl = [], HE = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function qy(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        al = null;
        break;
      case "dragenter":
      case "dragleave":
        rl = null;
        break;
      case "mouseover":
      case "mouseout":
        ul = null;
        break;
      case "pointerover":
      case "pointerout":
        Za.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ja.delete(t.pointerId);
    }
  }
  function Wa(e, t, i, o, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: i,
      eventSystemFlags: o,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = oo(t), t !== null && Iy(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function PE(e, t, i, o, u) {
    switch (t) {
      case "focusin":
        return al = Wa(
          al,
          e,
          t,
          i,
          o,
          u
        ), !0;
      case "dragenter":
        return rl = Wa(
          rl,
          e,
          t,
          i,
          o,
          u
        ), !0;
      case "mouseover":
        return ul = Wa(
          ul,
          e,
          t,
          i,
          o,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Za.set(
          c,
          Wa(
            Za.get(c) || null,
            e,
            t,
            i,
            o,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, Ja.set(
          c,
          Wa(
            Ja.get(c) || null,
            e,
            t,
            i,
            o,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Fy(e) {
    var t = Cl(e.target);
    if (t !== null) {
      var i = f(t);
      if (i !== null) {
        if (t = i.tag, t === 13) {
          if (t = d(i), t !== null) {
            e.blockedOn = t, Pp(e.priority, function() {
              By(i);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(i), t !== null) {
            e.blockedOn = t, Pp(e.priority, function() {
              By(i);
            });
            return;
          }
        } else if (t === 3 && i.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = i.tag === 3 ? i.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Uu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var i = md(e.nativeEvent);
      if (i === null) {
        i = e.nativeEvent;
        var o = new i.constructor(
          i.type,
          i
        );
        Js = o, i.target.dispatchEvent(o), Js = null;
      } else
        return t = oo(i), t !== null && Iy(t), e.blockedOn = i, !1;
      t.shift();
    }
    return !0;
  }
  function Yy(e, t, i) {
    Uu(e) && i.delete(t);
  }
  function UE() {
    hd = !1, al !== null && Uu(al) && (al = null), rl !== null && Uu(rl) && (rl = null), ul !== null && Uu(ul) && (ul = null), Za.forEach(Yy), Ja.forEach(Yy);
  }
  function $u(e, t) {
    e.blockedOn === t && (e.blockedOn = null, hd || (hd = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      UE
    )));
  }
  var Vu = null;
  function ky(e) {
    Vu !== e && (Vu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Vu === e && (Vu = null);
        for (var t = 0; t < e.length; t += 3) {
          var i = e[t], o = e[t + 1], u = e[t + 2];
          if (typeof o != "function") {
            if (vd(o || i) === null)
              continue;
            break;
          }
          var c = oo(i);
          c !== null && (e.splice(t, 3), t -= 3, Zc(
            c,
            {
              pending: !0,
              data: u,
              method: i.method,
              action: o
            },
            o,
            u
          ));
        }
      }
    ));
  }
  function ko(e) {
    function t(O) {
      return $u(O, e);
    }
    al !== null && $u(al, e), rl !== null && $u(rl, e), ul !== null && $u(ul, e), Za.forEach(t), Ja.forEach(t);
    for (var i = 0; i < sl.length; i++) {
      var o = sl[i];
      o.blockedOn === e && (o.blockedOn = null);
    }
    for (; 0 < sl.length && (i = sl[0], i.blockedOn === null); )
      Fy(i), i.blockedOn === null && sl.shift();
    if (i = (e.ownerDocument || e).$$reactFormReplay, i != null)
      for (o = 0; o < i.length; o += 3) {
        var u = i[o], c = i[o + 1], m = u[zt] || null;
        if (typeof c == "function")
          m || ky(i);
        else if (m) {
          var w = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, m = c[zt] || null)
              w = m.formAction;
            else if (vd(u) !== null) continue;
          } else w = m.action;
          typeof w == "function" ? i[o + 1] = w : (i.splice(o, 3), o -= 3), ky(i);
        }
      }
  }
  function Xy() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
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
      u !== null && (u(), u = null), o || setTimeout(i, 20);
    }
    function i() {
      if (!o && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var o = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(i, 100), function() {
        o = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function yd(e) {
    this._internalRoot = e;
  }
  Iu.prototype.render = yd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var i = t.current, o = Jt();
    $y(i, o, e, t, null, null);
  }, Iu.prototype.unmount = yd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      $y(e.current, 2, null, e, null, null), _u(), t[lo] = null;
    }
  };
  function Iu(e) {
    this._internalRoot = e;
  }
  Iu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Hp();
      e = { blockedOn: null, target: e, priority: t };
      for (var i = 0; i < sl.length && t !== 0 && t < sl[i].priority; i++) ;
      sl.splice(i, 0, e), i === 0 && Fy(e);
    }
  };
  var Ky = l.version;
  if (Ky !== "19.3.1")
    throw Error(
      r(
        527,
        Ky,
        "19.3.1"
      )
    );
  re.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = h(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var $E = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Z,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Bu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Bu.isDisabled && Bu.supportsFiber)
      try {
        ra = Bu.inject(
          $E
        ), qt = Bu;
      } catch {
      }
  }
  return tr.createRoot = function(e, t) {
    if (!s(e)) throw Error(r(299));
    var i = !1, o = "", u = Uv, c = $v, m = Vv;
    return t != null && (t.unstable_strictMode === !0 && (i = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = Py(
      e,
      1,
      !1,
      null,
      null,
      i,
      o,
      null,
      u,
      c,
      m,
      Xy
    ), e[lo] = t.current, Xf(e), new yd(t);
  }, tr.hydrateRoot = function(e, t, i) {
    if (!s(e)) throw Error(r(299));
    var o = !1, u = "", c = Uv, m = $v, w = Vv, O = null;
    return i != null && (i.unstable_strictMode === !0 && (o = !0), i.identifierPrefix !== void 0 && (u = i.identifierPrefix), i.onUncaughtError !== void 0 && (c = i.onUncaughtError), i.onCaughtError !== void 0 && (m = i.onCaughtError), i.onRecoverableError !== void 0 && (w = i.onRecoverableError), i.formState !== void 0 && (O = i.formState)), t = Py(
      e,
      1,
      !0,
      t,
      i ?? null,
      o,
      u,
      O,
      c,
      m,
      w,
      Xy
    ), t.context = Uy(null), i = t.current, o = Jt(), o = Ys(o), u = ki(o), u.callback = null, Xi(i, u, o), i = o, t.current.lanes = i, sa(t, i), Bn(t), e[lo] = t.current, Xf(e), new Iu(t);
  }, tr.version = "19.3.1", tr;
}
var u0;
function KE() {
  if (u0) return bd.exports;
  u0 = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (l) {
        console.error(l);
      }
  }
  return n(), bd.exports = XE(), bd.exports;
}
var QE = KE(), v = _g();
const is = /* @__PURE__ */ cS(v), It = /* @__PURE__ */ IE({
  __proto__: null,
  default: is
}, [v]);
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
function gl(n, l) {
  return typeof n == "function" ? n(l) : n;
}
function ln(n, l) {
  return (a) => {
    l.setState((r) => ({
      ...r,
      [n]: gl(a, r[n])
    }));
  };
}
function hs(n) {
  return n instanceof Function;
}
function ZE(n) {
  return Array.isArray(n) && n.every((l) => typeof l == "number");
}
function JE(n, l) {
  const a = [], r = (s) => {
    s.forEach((f) => {
      a.push(f);
      const d = l(f);
      d != null && d.length && r(d);
    });
  };
  return r(n), a;
}
function ve(n, l, a) {
  let r = [], s;
  return (f) => {
    let d;
    a.key && a.debug && (d = Date.now());
    const g = n(f);
    if (!(g.length !== r.length || g.some((b, y) => r[y] !== b)))
      return s;
    r = g;
    let h;
    if (a.key && a.debug && (h = Date.now()), s = l(...g), a == null || a.onChange == null || a.onChange(s), a.key && a.debug && a != null && a.debug()) {
      const b = Math.round((Date.now() - d) * 100) / 100, y = Math.round((Date.now() - h) * 100) / 100, S = y / 16, E = (_, C) => {
        for (_ = String(_); _.length < C; )
          _ = " " + _;
        return _;
      };
      console.info(`%c⏱ ${E(y, 5)} /${E(b, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, a == null ? void 0 : a.key);
    }
    return s;
  };
}
function he(n, l, a, r) {
  return {
    debug: () => {
      var s;
      return (s = n == null ? void 0 : n.debugAll) != null ? s : n[l];
    },
    key: !1,
    onChange: r
  };
}
function WE(n, l, a, r) {
  const s = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${l.id}_${a.id}`,
    row: l,
    column: a,
    getValue: () => l.getValue(r),
    renderValue: s,
    getContext: ve(() => [n, a, l, f], (d, g, p, h) => ({
      table: d,
      column: g,
      row: p,
      cell: h,
      getValue: h.getValue,
      renderValue: h.renderValue
    }), he(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, a, l, n);
  }, {}), f;
}
function e_(n, l, a, r) {
  var s, f;
  const g = {
    ...n._getDefaultColumnDef(),
    ...l
  }, p = g.accessorKey;
  let h = (s = (f = g.id) != null ? f : p ? typeof String.prototype.replaceAll == "function" ? p.replaceAll(".", "_") : p.replace(/\./g, "_") : void 0) != null ? s : typeof g.header == "string" ? g.header : void 0, b;
  if (g.accessorFn ? b = g.accessorFn : p && (p.includes(".") ? b = (S) => {
    let E = S;
    for (const C of p.split(".")) {
      var _;
      E = (_ = E) == null ? void 0 : _[C];
    }
    return E;
  } : b = (S) => S[g.accessorKey]), !h)
    throw new Error();
  let y = {
    id: `${String(h)}`,
    accessorFn: b,
    parent: r,
    depth: a,
    columnDef: g,
    columns: [],
    getFlatColumns: ve(() => [!0], () => {
      var S;
      return [y, ...(S = y.columns) == null ? void 0 : S.flatMap((E) => E.getFlatColumns())];
    }, he(n.options, "debugColumns")),
    getLeafColumns: ve(() => [n._getOrderColumnsFn()], (S) => {
      var E;
      if ((E = y.columns) != null && E.length) {
        let _ = y.columns.flatMap((C) => C.getLeafColumns());
        return S(_);
      }
      return [y];
    }, he(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(y, n);
  return y;
}
const Rt = "debugHeaders";
function s0(n, l, a) {
  var r;
  let f = {
    id: (r = a.id) != null ? r : l.id,
    column: l,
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
      column: l
    })
  };
  return n._features.forEach((d) => {
    d.createHeader == null || d.createHeader(f, n);
  }), f;
}
const t_ = {
  createTable: (n) => {
    n.getHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, a, r, s) => {
      var f, d;
      const g = (f = r == null ? void 0 : r.map((y) => a.find((S) => S.id === y)).filter(Boolean)) != null ? f : [], p = (d = s == null ? void 0 : s.map((y) => a.find((S) => S.id === y)).filter(Boolean)) != null ? d : [], h = a.filter((y) => !(r != null && r.includes(y.id)) && !(s != null && s.includes(y.id)));
      return Gu(l, [...g, ...h, ...p], n);
    }, he(n.options, Rt)), n.getCenterHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, a, r, s) => (a = a.filter((f) => !(r != null && r.includes(f.id)) && !(s != null && s.includes(f.id))), Gu(l, a, n, "center")), he(n.options, Rt)), n.getLeftHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (l, a, r) => {
      var s;
      const f = (s = r == null ? void 0 : r.map((d) => a.find((g) => g.id === d)).filter(Boolean)) != null ? s : [];
      return Gu(l, f, n, "left");
    }, he(n.options, Rt)), n.getRightHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (l, a, r) => {
      var s;
      const f = (s = r == null ? void 0 : r.map((d) => a.find((g) => g.id === d)).filter(Boolean)) != null ? s : [];
      return Gu(l, f, n, "right");
    }, he(n.options, Rt)), n.getFooterGroups = ve(() => [n.getHeaderGroups()], (l) => [...l].reverse(), he(n.options, Rt)), n.getLeftFooterGroups = ve(() => [n.getLeftHeaderGroups()], (l) => [...l].reverse(), he(n.options, Rt)), n.getCenterFooterGroups = ve(() => [n.getCenterHeaderGroups()], (l) => [...l].reverse(), he(n.options, Rt)), n.getRightFooterGroups = ve(() => [n.getRightHeaderGroups()], (l) => [...l].reverse(), he(n.options, Rt)), n.getFlatHeaders = ve(() => [n.getHeaderGroups()], (l) => l.map((a) => a.headers).flat(), he(n.options, Rt)), n.getLeftFlatHeaders = ve(() => [n.getLeftHeaderGroups()], (l) => l.map((a) => a.headers).flat(), he(n.options, Rt)), n.getCenterFlatHeaders = ve(() => [n.getCenterHeaderGroups()], (l) => l.map((a) => a.headers).flat(), he(n.options, Rt)), n.getRightFlatHeaders = ve(() => [n.getRightHeaderGroups()], (l) => l.map((a) => a.headers).flat(), he(n.options, Rt)), n.getCenterLeafHeaders = ve(() => [n.getCenterFlatHeaders()], (l) => l.filter((a) => {
      var r;
      return !((r = a.subHeaders) != null && r.length);
    }), he(n.options, Rt)), n.getLeftLeafHeaders = ve(() => [n.getLeftFlatHeaders()], (l) => l.filter((a) => {
      var r;
      return !((r = a.subHeaders) != null && r.length);
    }), he(n.options, Rt)), n.getRightLeafHeaders = ve(() => [n.getRightFlatHeaders()], (l) => l.filter((a) => {
      var r;
      return !((r = a.subHeaders) != null && r.length);
    }), he(n.options, Rt)), n.getLeafHeaders = ve(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (l, a, r) => {
      var s, f, d, g, p, h;
      return [...(s = (f = l[0]) == null ? void 0 : f.headers) != null ? s : [], ...(d = (g = a[0]) == null ? void 0 : g.headers) != null ? d : [], ...(p = (h = r[0]) == null ? void 0 : h.headers) != null ? p : []].map((b) => b.getLeafHeaders()).flat();
    }, he(n.options, Rt));
  }
};
function Gu(n, l, a, r) {
  var s, f;
  let d = 0;
  const g = function(S, E) {
    E === void 0 && (E = 1), d = Math.max(d, E), S.filter((_) => _.getIsVisible()).forEach((_) => {
      var C;
      (C = _.columns) != null && C.length && g(_.columns, E + 1);
    }, 0);
  };
  g(n);
  let p = [];
  const h = (S, E) => {
    const _ = {
      depth: E,
      id: [r, `${E}`].filter(Boolean).join("_"),
      headers: []
    }, C = [];
    S.forEach((R) => {
      const T = [...C].reverse()[0], V = R.column.depth === _.depth;
      let L, H = !1;
      if (V && R.column.parent ? L = R.column.parent : (L = R.column, H = !0), T && (T == null ? void 0 : T.column) === L)
        T.subHeaders.push(R);
      else {
        const N = s0(a, L, {
          id: [r, E, L.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: H,
          placeholderId: H ? `${C.filter((U) => U.column === L).length}` : void 0,
          depth: E,
          index: C.length
        });
        N.subHeaders.push(R), C.push(N);
      }
      _.headers.push(R), R.headerGroup = _;
    }), p.push(_), E > 0 && h(C, E - 1);
  }, b = l.map((S, E) => s0(a, S, {
    depth: d,
    index: E
  }));
  h(b, d - 1), p.reverse();
  const y = (S) => S.filter((_) => _.column.getIsVisible()).map((_) => {
    let C = 0, R = 0, T = [0];
    _.subHeaders && _.subHeaders.length ? (T = [], y(_.subHeaders).forEach((L) => {
      let {
        colSpan: H,
        rowSpan: N
      } = L;
      C += H, T.push(N);
    })) : C = 1;
    const V = Math.min(...T);
    return R = R + V, _.colSpan = C, _.rowSpan = R, {
      colSpan: C,
      rowSpan: R
    };
  });
  return y((s = (f = p[0]) == null ? void 0 : f.headers) != null ? s : []), p;
}
const n_ = (n, l, a, r, s, f, d) => {
  let g = {
    id: l,
    index: r,
    original: a,
    depth: s,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (p) => {
      if (g._valuesCache.hasOwnProperty(p))
        return g._valuesCache[p];
      const h = n.getColumn(p);
      if (h != null && h.accessorFn)
        return g._valuesCache[p] = h.accessorFn(g.original, r), g._valuesCache[p];
    },
    getUniqueValues: (p) => {
      if (g._uniqueValuesCache.hasOwnProperty(p))
        return g._uniqueValuesCache[p];
      const h = n.getColumn(p);
      if (h != null && h.accessorFn)
        return h.columnDef.getUniqueValues ? (g._uniqueValuesCache[p] = h.columnDef.getUniqueValues(g.original, r), g._uniqueValuesCache[p]) : (g._uniqueValuesCache[p] = [g.getValue(p)], g._uniqueValuesCache[p]);
    },
    renderValue: (p) => {
      var h;
      return (h = g.getValue(p)) != null ? h : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => JE(g.subRows, (p) => p.subRows),
    getParentRow: () => g.parentId ? n.getRow(g.parentId, !0) : void 0,
    getParentRows: () => {
      let p = [], h = g;
      for (; ; ) {
        const b = h.getParentRow();
        if (!b) break;
        p.push(b), h = b;
      }
      return p.reverse();
    },
    getAllCells: ve(() => [n.getAllLeafColumns()], (p) => p.map((h) => WE(n, g, h, h.id)), he(n.options, "debugRows")),
    _getAllCellsByColumnId: ve(() => [g.getAllCells()], (p) => p.reduce((h, b) => (h[b.column.id] = b, h), {}), he(n.options, "debugRows"))
  };
  for (let p = 0; p < n._features.length; p++) {
    const h = n._features[p];
    h == null || h.createRow == null || h.createRow(g, n);
  }
  return g;
}, i_ = {
  createColumn: (n, l) => {
    n._getFacetedRowModel = l.options.getFacetedRowModel && l.options.getFacetedRowModel(l, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : l.getPreFilteredRowModel(), n._getFacetedUniqueValues = l.options.getFacetedUniqueValues && l.options.getFacetedUniqueValues(l, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = l.options.getFacetedMinMaxValues && l.options.getFacetedMinMaxValues(l, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, dS = (n, l, a) => {
  var r, s;
  const f = a == null || (r = a.toString()) == null ? void 0 : r.toLowerCase();
  return !!(!((s = n.getValue(l)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(f));
};
dS.autoRemove = (n) => Tn(n);
const gS = (n, l, a) => {
  var r;
  return !!(!((r = n.getValue(l)) == null || (r = r.toString()) == null) && r.includes(a));
};
gS.autoRemove = (n) => Tn(n);
const pS = (n, l, a) => {
  var r;
  return ((r = n.getValue(l)) == null || (r = r.toString()) == null ? void 0 : r.toLowerCase()) === (a == null ? void 0 : a.toLowerCase());
};
pS.autoRemove = (n) => Tn(n);
const mS = (n, l, a) => {
  var r;
  return (r = n.getValue(l)) == null ? void 0 : r.includes(a);
};
mS.autoRemove = (n) => Tn(n);
const vS = (n, l, a) => !a.some((r) => {
  var s;
  return !((s = n.getValue(l)) != null && s.includes(r));
});
vS.autoRemove = (n) => Tn(n) || !(n != null && n.length);
const hS = (n, l, a) => a.some((r) => {
  var s;
  return (s = n.getValue(l)) == null ? void 0 : s.includes(r);
});
hS.autoRemove = (n) => Tn(n) || !(n != null && n.length);
const yS = (n, l, a) => n.getValue(l) === a;
yS.autoRemove = (n) => Tn(n);
const SS = (n, l, a) => n.getValue(l) == a;
SS.autoRemove = (n) => Tn(n);
const Rg = (n, l, a) => {
  let [r, s] = a;
  const f = n.getValue(l);
  return f >= r && f <= s;
};
Rg.resolveFilterValue = (n) => {
  let [l, a] = n, r = typeof l != "number" ? parseFloat(l) : l, s = typeof a != "number" ? parseFloat(a) : a, f = l === null || Number.isNaN(r) ? -1 / 0 : r, d = a === null || Number.isNaN(s) ? 1 / 0 : s;
  if (f > d) {
    const g = f;
    f = d, d = g;
  }
  return [f, d];
};
Rg.autoRemove = (n) => Tn(n) || Tn(n[0]) && Tn(n[1]);
const xi = {
  includesString: dS,
  includesStringSensitive: gS,
  equalsString: pS,
  arrIncludes: mS,
  arrIncludesAll: vS,
  arrIncludesSome: hS,
  equals: yS,
  weakEquals: SS,
  inNumberRange: Rg
};
function Tn(n) {
  return n == null || n === "";
}
const l_ = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: ln("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, l) => {
    n.getAutoFilterFn = () => {
      const a = l.getCoreRowModel().flatRows[0], r = a == null ? void 0 : a.getValue(n.id);
      return typeof r == "string" ? xi.includesString : typeof r == "number" ? xi.inNumberRange : typeof r == "boolean" || r !== null && typeof r == "object" ? xi.equals : Array.isArray(r) ? xi.arrIncludes : xi.weakEquals;
    }, n.getFilterFn = () => {
      var a, r;
      return hs(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (a = (r = l.options.filterFns) == null ? void 0 : r[n.columnDef.filterFn]) != null ? a : xi[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var a, r, s;
      return ((a = n.columnDef.enableColumnFilter) != null ? a : !0) && ((r = l.options.enableColumnFilters) != null ? r : !0) && ((s = l.options.enableFilters) != null ? s : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var a;
      return (a = l.getState().columnFilters) == null || (a = a.find((r) => r.id === n.id)) == null ? void 0 : a.value;
    }, n.getFilterIndex = () => {
      var a, r;
      return (a = (r = l.getState().columnFilters) == null ? void 0 : r.findIndex((s) => s.id === n.id)) != null ? a : -1;
    }, n.setFilterValue = (a) => {
      l.setColumnFilters((r) => {
        const s = n.getFilterFn(), f = r == null ? void 0 : r.find((b) => b.id === n.id), d = gl(a, f ? f.value : void 0);
        if (c0(s, d, n)) {
          var g;
          return (g = r == null ? void 0 : r.filter((b) => b.id !== n.id)) != null ? g : [];
        }
        const p = {
          id: n.id,
          value: d
        };
        if (f) {
          var h;
          return (h = r == null ? void 0 : r.map((b) => b.id === n.id ? p : b)) != null ? h : [];
        }
        return r != null && r.length ? [...r, p] : [p];
      });
    };
  },
  createRow: (n, l) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (l) => {
      const a = n.getAllLeafColumns(), r = (s) => {
        var f;
        return (f = gl(l, s)) == null ? void 0 : f.filter((d) => {
          const g = a.find((p) => p.id === d.id);
          if (g) {
            const p = g.getFilterFn();
            if (c0(p, d.value, g))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(r);
    }, n.resetColumnFilters = (l) => {
      var a, r;
      n.setColumnFilters(l ? [] : (a = (r = n.initialState) == null ? void 0 : r.columnFilters) != null ? a : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function c0(n, l, a) {
  return (n && n.autoRemove ? n.autoRemove(l, a) : !1) || typeof l > "u" || typeof l == "string" && !l;
}
const o_ = (n, l, a) => a.reduce((r, s) => {
  const f = s.getValue(n);
  return r + (typeof f == "number" ? f : 0);
}, 0), a_ = (n, l, a) => {
  let r;
  return a.forEach((s) => {
    const f = s.getValue(n);
    f != null && (r > f || r === void 0 && f >= f) && (r = f);
  }), r;
}, r_ = (n, l, a) => {
  let r;
  return a.forEach((s) => {
    const f = s.getValue(n);
    f != null && (r < f || r === void 0 && f >= f) && (r = f);
  }), r;
}, u_ = (n, l, a) => {
  let r, s;
  return a.forEach((f) => {
    const d = f.getValue(n);
    d != null && (r === void 0 ? d >= d && (r = s = d) : (r > d && (r = d), s < d && (s = d)));
  }), [r, s];
}, s_ = (n, l) => {
  let a = 0, r = 0;
  if (l.forEach((s) => {
    let f = s.getValue(n);
    f != null && (f = +f) >= f && (++a, r += f);
  }), a) return r / a;
}, c_ = (n, l) => {
  if (!l.length)
    return;
  const a = l.map((f) => f.getValue(n));
  if (!ZE(a))
    return;
  if (a.length === 1)
    return a[0];
  const r = Math.floor(a.length / 2), s = a.sort((f, d) => f - d);
  return a.length % 2 !== 0 ? s[r] : (s[r - 1] + s[r]) / 2;
}, f_ = (n, l) => Array.from(new Set(l.map((a) => a.getValue(n))).values()), d_ = (n, l) => new Set(l.map((a) => a.getValue(n))).size, g_ = (n, l) => l.length, Rd = {
  sum: o_,
  min: a_,
  max: r_,
  extent: u_,
  mean: s_,
  median: c_,
  unique: f_,
  uniqueCount: d_,
  count: g_
}, p_ = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var l, a;
      return (l = (a = n.getValue()) == null || a.toString == null ? void 0 : a.toString()) != null ? l : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: ln("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, l) => {
    n.toggleGrouping = () => {
      l.setGrouping((a) => a != null && a.includes(n.id) ? a.filter((r) => r !== n.id) : [...a ?? [], n.id]);
    }, n.getCanGroup = () => {
      var a, r;
      return ((a = n.columnDef.enableGrouping) != null ? a : !0) && ((r = l.options.enableGrouping) != null ? r : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var a;
      return (a = l.getState().grouping) == null ? void 0 : a.includes(n.id);
    }, n.getGroupedIndex = () => {
      var a;
      return (a = l.getState().grouping) == null ? void 0 : a.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const a = n.getCanGroup();
      return () => {
        a && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const a = l.getCoreRowModel().flatRows[0], r = a == null ? void 0 : a.getValue(n.id);
      if (typeof r == "number")
        return Rd.sum;
      if (Object.prototype.toString.call(r) === "[object Date]")
        return Rd.extent;
    }, n.getAggregationFn = () => {
      var a, r;
      if (!n)
        throw new Error();
      return hs(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (a = (r = l.options.aggregationFns) == null ? void 0 : r[n.columnDef.aggregationFn]) != null ? a : Rd[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (l) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(l), n.resetGrouping = (l) => {
      var a, r;
      n.setGrouping(l ? [] : (a = (r = n.initialState) == null ? void 0 : r.grouping) != null ? a : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, l) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (a) => {
      if (n._groupingValuesCache.hasOwnProperty(a))
        return n._groupingValuesCache[a];
      const r = l.getColumn(a);
      return r != null && r.columnDef.getGroupingValue ? (n._groupingValuesCache[a] = r.columnDef.getGroupingValue(n.original), n._groupingValuesCache[a]) : n.getValue(a);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, l, a, r) => {
    n.getIsGrouped = () => l.getIsGrouped() && l.id === a.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && l.getIsGrouped(), n.getIsAggregated = () => {
      var s;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((s = a.subRows) != null && s.length);
    };
  }
};
function m_(n, l, a) {
  if (!(l != null && l.length) || !a)
    return n;
  const r = n.filter((f) => !l.includes(f.id));
  return a === "remove" ? r : [...l.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...r];
}
const v_ = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: ln("columnOrder", n)
  }),
  createColumn: (n, l) => {
    n.getIndex = ve((a) => [lr(l, a)], (a) => a.findIndex((r) => r.id === n.id), he(l.options, "debugColumns")), n.getIsFirstColumn = (a) => {
      var r;
      return ((r = lr(l, a)[0]) == null ? void 0 : r.id) === n.id;
    }, n.getIsLastColumn = (a) => {
      var r;
      const s = lr(l, a);
      return ((r = s[s.length - 1]) == null ? void 0 : r.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (l) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(l), n.resetColumnOrder = (l) => {
      var a;
      n.setColumnOrder(l ? [] : (a = n.initialState.columnOrder) != null ? a : []);
    }, n._getOrderColumnsFn = ve(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (l, a, r) => (s) => {
      let f = [];
      if (!(l != null && l.length))
        f = s;
      else {
        const d = [...l], g = [...s];
        for (; g.length && d.length; ) {
          const p = d.shift(), h = g.findIndex((b) => b.id === p);
          h > -1 && f.push(g.splice(h, 1)[0]);
        }
        f = [...f, ...g];
      }
      return m_(f, a, r);
    }, he(n.options, "debugTable"));
  }
}, Td = () => ({
  left: [],
  right: []
}), h_ = {
  getInitialState: (n) => ({
    columnPinning: Td(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: ln("columnPinning", n)
  }),
  createColumn: (n, l) => {
    n.pin = (a) => {
      const r = n.getLeafColumns().map((s) => s.id).filter(Boolean);
      l.setColumnPinning((s) => {
        var f, d;
        if (a === "right") {
          var g, p;
          return {
            left: ((g = s == null ? void 0 : s.left) != null ? g : []).filter((y) => !(r != null && r.includes(y))),
            right: [...((p = s == null ? void 0 : s.right) != null ? p : []).filter((y) => !(r != null && r.includes(y))), ...r]
          };
        }
        if (a === "left") {
          var h, b;
          return {
            left: [...((h = s == null ? void 0 : s.left) != null ? h : []).filter((y) => !(r != null && r.includes(y))), ...r],
            right: ((b = s == null ? void 0 : s.right) != null ? b : []).filter((y) => !(r != null && r.includes(y)))
          };
        }
        return {
          left: ((f = s == null ? void 0 : s.left) != null ? f : []).filter((y) => !(r != null && r.includes(y))),
          right: ((d = s == null ? void 0 : s.right) != null ? d : []).filter((y) => !(r != null && r.includes(y)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((r) => {
      var s, f, d;
      return ((s = r.columnDef.enablePinning) != null ? s : !0) && ((f = (d = l.options.enableColumnPinning) != null ? d : l.options.enablePinning) != null ? f : !0);
    }), n.getIsPinned = () => {
      const a = n.getLeafColumns().map((g) => g.id), {
        left: r,
        right: s
      } = l.getState().columnPinning, f = a.some((g) => r == null ? void 0 : r.includes(g)), d = a.some((g) => s == null ? void 0 : s.includes(g));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var a, r;
      const s = n.getIsPinned();
      return s ? (a = (r = l.getState().columnPinning) == null || (r = r[s]) == null ? void 0 : r.indexOf(n.id)) != null ? a : -1 : 0;
    };
  },
  createRow: (n, l) => {
    n.getCenterVisibleCells = ve(() => [n._getAllVisibleCells(), l.getState().columnPinning.left, l.getState().columnPinning.right], (a, r, s) => {
      const f = [...r ?? [], ...s ?? []];
      return a.filter((d) => !f.includes(d.column.id));
    }, he(l.options, "debugRows")), n.getLeftVisibleCells = ve(() => [n._getAllVisibleCells(), l.getState().columnPinning.left], (a, r) => (r ?? []).map((f) => a.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), he(l.options, "debugRows")), n.getRightVisibleCells = ve(() => [n._getAllVisibleCells(), l.getState().columnPinning.right], (a, r) => (r ?? []).map((f) => a.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), he(l.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (l) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(l), n.resetColumnPinning = (l) => {
      var a, r;
      return n.setColumnPinning(l ? Td() : (a = (r = n.initialState) == null ? void 0 : r.columnPinning) != null ? a : Td());
    }, n.getIsSomeColumnsPinned = (l) => {
      var a;
      const r = n.getState().columnPinning;
      if (!l) {
        var s, f;
        return !!((s = r.left) != null && s.length || (f = r.right) != null && f.length);
      }
      return !!((a = r[l]) != null && a.length);
    }, n.getLeftLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (l, a) => (a ?? []).map((r) => l.find((s) => s.id === r)).filter(Boolean), he(n.options, "debugColumns")), n.getRightLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (l, a) => (a ?? []).map((r) => l.find((s) => s.id === r)).filter(Boolean), he(n.options, "debugColumns")), n.getCenterLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (l, a, r) => {
      const s = [...a ?? [], ...r ?? []];
      return l.filter((f) => !s.includes(f.id));
    }, he(n.options, "debugColumns"));
  }
};
function y_(n) {
  return n || (typeof document < "u" ? document : null);
}
const qu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Od = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), S_ = {
  getDefaultColumnDef: () => qu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: Od(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: ln("columnSizing", n),
    onColumnSizingInfoChange: ln("columnSizingInfo", n)
  }),
  createColumn: (n, l) => {
    n.getSize = () => {
      var a, r, s;
      const f = l.getState().columnSizing[n.id];
      return Math.min(Math.max((a = n.columnDef.minSize) != null ? a : qu.minSize, (r = f ?? n.columnDef.size) != null ? r : qu.size), (s = n.columnDef.maxSize) != null ? s : qu.maxSize);
    }, n.getStart = ve((a) => [a, lr(l, a), l.getState().columnSizing], (a, r) => r.slice(0, n.getIndex(a)).reduce((s, f) => s + f.getSize(), 0), he(l.options, "debugColumns")), n.getAfter = ve((a) => [a, lr(l, a), l.getState().columnSizing], (a, r) => r.slice(n.getIndex(a) + 1).reduce((s, f) => s + f.getSize(), 0), he(l.options, "debugColumns")), n.resetSize = () => {
      l.setColumnSizing((a) => {
        let {
          [n.id]: r,
          ...s
        } = a;
        return s;
      });
    }, n.getCanResize = () => {
      var a, r;
      return ((a = n.columnDef.enableResizing) != null ? a : !0) && ((r = l.options.enableColumnResizing) != null ? r : !0);
    }, n.getIsResizing = () => l.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, l) => {
    n.getSize = () => {
      let a = 0;
      const r = (s) => {
        if (s.subHeaders.length)
          s.subHeaders.forEach(r);
        else {
          var f;
          a += (f = s.column.getSize()) != null ? f : 0;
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
      const r = l.getColumn(n.column.id), s = r == null ? void 0 : r.getCanResize();
      return (f) => {
        if (!r || !s || (f.persist == null || f.persist(), Ad(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), g = n ? n.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[r.id, r.getSize()]], p = Ad(f) ? Math.round(f.touches[0].clientX) : f.clientX, h = {}, b = (T, V) => {
          typeof V == "number" && (l.setColumnSizingInfo((L) => {
            var H, N;
            const U = l.options.columnResizeDirection === "rtl" ? -1 : 1, P = (V - ((H = L == null ? void 0 : L.startOffset) != null ? H : 0)) * U, G = Math.max(P / ((N = L == null ? void 0 : L.startSize) != null ? N : 0), -0.999999);
            return L.columnSizingStart.forEach((Q) => {
              let [J, oe] = Q;
              h[J] = Math.round(Math.max(oe + oe * G, 0) * 100) / 100;
            }), {
              ...L,
              deltaOffset: P,
              deltaPercentage: G
            };
          }), (l.options.columnResizeMode === "onChange" || T === "end") && l.setColumnSizing((L) => ({
            ...L,
            ...h
          })));
        }, y = (T) => b("move", T), S = (T) => {
          b("end", T), l.setColumnSizingInfo((V) => ({
            ...V,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, E = y_(a), _ = {
          moveHandler: (T) => y(T.clientX),
          upHandler: (T) => {
            E == null || E.removeEventListener("mousemove", _.moveHandler), E == null || E.removeEventListener("mouseup", _.upHandler), S(T.clientX);
          }
        }, C = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), y(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var V;
            E == null || E.removeEventListener("touchmove", C.moveHandler), E == null || E.removeEventListener("touchend", C.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), S((V = T.touches[0]) == null ? void 0 : V.clientX);
          }
        }, R = x_() ? {
          passive: !1
        } : !1;
        Ad(f) ? (E == null || E.addEventListener("touchmove", C.moveHandler, R), E == null || E.addEventListener("touchend", C.upHandler, R)) : (E == null || E.addEventListener("mousemove", _.moveHandler, R), E == null || E.addEventListener("mouseup", _.upHandler, R)), l.setColumnSizingInfo((T) => ({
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
    n.setColumnSizing = (l) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(l), n.setColumnSizingInfo = (l) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(l), n.resetColumnSizing = (l) => {
      var a;
      n.setColumnSizing(l ? {} : (a = n.initialState.columnSizing) != null ? a : {});
    }, n.resetHeaderSizeInfo = (l) => {
      var a;
      n.setColumnSizingInfo(l ? Od() : (a = n.initialState.columnSizingInfo) != null ? a : Od());
    }, n.getTotalSize = () => {
      var l, a;
      return (l = (a = n.getHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? l : 0;
    }, n.getLeftTotalSize = () => {
      var l, a;
      return (l = (a = n.getLeftHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? l : 0;
    }, n.getCenterTotalSize = () => {
      var l, a;
      return (l = (a = n.getCenterHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? l : 0;
    }, n.getRightTotalSize = () => {
      var l, a;
      return (l = (a = n.getRightHeaderGroups()[0]) == null ? void 0 : a.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? l : 0;
    };
  }
};
let Fu = null;
function x_() {
  if (typeof Fu == "boolean") return Fu;
  let n = !1;
  try {
    const l = {
      get passive() {
        return n = !0, !1;
      }
    }, a = () => {
    };
    window.addEventListener("test", a, l), window.removeEventListener("test", a);
  } catch {
    n = !1;
  }
  return Fu = n, Fu;
}
function Ad(n) {
  return n.type === "touchstart";
}
const b_ = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: ln("columnVisibility", n)
  }),
  createColumn: (n, l) => {
    n.toggleVisibility = (a) => {
      n.getCanHide() && l.setColumnVisibility((r) => ({
        ...r,
        [n.id]: a ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var a, r;
      const s = n.columns;
      return (a = s.length ? s.some((f) => f.getIsVisible()) : (r = l.getState().columnVisibility) == null ? void 0 : r[n.id]) != null ? a : !0;
    }, n.getCanHide = () => {
      var a, r;
      return ((a = n.columnDef.enableHiding) != null ? a : !0) && ((r = l.options.enableHiding) != null ? r : !0);
    }, n.getToggleVisibilityHandler = () => (a) => {
      n.toggleVisibility == null || n.toggleVisibility(a.target.checked);
    };
  },
  createRow: (n, l) => {
    n._getAllVisibleCells = ve(() => [n.getAllCells(), l.getState().columnVisibility], (a) => a.filter((r) => r.column.getIsVisible()), he(l.options, "debugRows")), n.getVisibleCells = ve(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (a, r, s) => [...a, ...r, ...s], he(l.options, "debugRows"));
  },
  createTable: (n) => {
    const l = (a, r) => ve(() => [r(), r().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), he(n.options, "debugColumns"));
    n.getVisibleFlatColumns = l("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = l("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = l("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = l("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = l("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (a) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(a), n.resetColumnVisibility = (a) => {
      var r;
      n.setColumnVisibility(a ? {} : (r = n.initialState.columnVisibility) != null ? r : {});
    }, n.toggleAllColumnsVisible = (a) => {
      var r;
      a = (r = a) != null ? r : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((s, f) => ({
        ...s,
        [f.id]: a || !(f.getCanHide != null && f.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((a) => !(a.getIsVisible != null && a.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((a) => a.getIsVisible == null ? void 0 : a.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (a) => {
      var r;
      n.toggleAllColumnsVisible((r = a.target) == null ? void 0 : r.checked);
    };
  }
};
function lr(n, l) {
  return l ? l === "center" ? n.getCenterVisibleLeafColumns() : l === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const w_ = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, C_ = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: ln("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (l) => {
      var a;
      const r = (a = n.getCoreRowModel().flatRows[0]) == null || (a = a._getAllCellsByColumnId()[l.id]) == null ? void 0 : a.getValue();
      return typeof r == "string" || typeof r == "number";
    }
  }),
  createColumn: (n, l) => {
    n.getCanGlobalFilter = () => {
      var a, r, s, f;
      return ((a = n.columnDef.enableGlobalFilter) != null ? a : !0) && ((r = l.options.enableGlobalFilter) != null ? r : !0) && ((s = l.options.enableFilters) != null ? s : !0) && ((f = l.options.getColumnCanGlobalFilter == null ? void 0 : l.options.getColumnCanGlobalFilter(n)) != null ? f : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => xi.includesString, n.getGlobalFilterFn = () => {
      var l, a;
      const {
        globalFilterFn: r
      } = n.options;
      return hs(r) ? r : r === "auto" ? n.getGlobalAutoFilterFn() : (l = (a = n.options.filterFns) == null ? void 0 : a[r]) != null ? l : xi[r];
    }, n.setGlobalFilter = (l) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(l);
    }, n.resetGlobalFilter = (l) => {
      n.setGlobalFilter(l ? void 0 : n.initialState.globalFilter);
    };
  }
}, E_ = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: ln("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let l = !1, a = !1;
    n._autoResetExpanded = () => {
      var r, s;
      if (!l) {
        n._queue(() => {
          l = !0;
        });
        return;
      }
      if ((r = (s = n.options.autoResetAll) != null ? s : n.options.autoResetExpanded) != null ? r : !n.options.manualExpanding) {
        if (a) return;
        a = !0, n._queue(() => {
          n.resetExpanded(), a = !1;
        });
      }
    }, n.setExpanded = (r) => n.options.onExpandedChange == null ? void 0 : n.options.onExpandedChange(r), n.toggleAllRowsExpanded = (r) => {
      r ?? !n.getIsAllRowsExpanded() ? n.setExpanded(!0) : n.setExpanded({});
    }, n.resetExpanded = (r) => {
      var s, f;
      n.setExpanded(r ? {} : (s = (f = n.initialState) == null ? void 0 : f.expanded) != null ? s : {});
    }, n.getCanSomeRowsExpand = () => n.getPrePaginationRowModel().flatRows.some((r) => r.getCanExpand()), n.getToggleAllRowsExpandedHandler = () => (r) => {
      r.persist == null || r.persist(), n.toggleAllRowsExpanded();
    }, n.getIsSomeRowsExpanded = () => {
      const r = n.getState().expanded;
      return r === !0 || Object.values(r).some(Boolean);
    }, n.getIsAllRowsExpanded = () => {
      const r = n.getState().expanded;
      return typeof r == "boolean" ? r === !0 : !(!Object.keys(r).length || n.getRowModel().flatRows.some((s) => !s.getIsExpanded()));
    }, n.getExpandedDepth = () => {
      let r = 0;
      return (n.getState().expanded === !0 ? Object.keys(n.getRowModel().rowsById) : Object.keys(n.getState().expanded)).forEach((f) => {
        const d = f.split(".");
        r = Math.max(r, d.length);
      }), r;
    }, n.getPreExpandedRowModel = () => n.getSortedRowModel(), n.getExpandedRowModel = () => (!n._getExpandedRowModel && n.options.getExpandedRowModel && (n._getExpandedRowModel = n.options.getExpandedRowModel(n)), n.options.manualExpanding || !n._getExpandedRowModel ? n.getPreExpandedRowModel() : n._getExpandedRowModel());
  },
  createRow: (n, l) => {
    n.toggleExpanded = (a) => {
      l.setExpanded((r) => {
        var s;
        const f = r === !0 ? !0 : !!(r != null && r[n.id]);
        let d = {};
        if (r === !0 ? Object.keys(l.getRowModel().rowsById).forEach((g) => {
          d[g] = !0;
        }) : d = r, a = (s = a) != null ? s : !f, !f && a)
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
      const r = l.getState().expanded;
      return !!((a = l.options.getIsRowExpanded == null ? void 0 : l.options.getIsRowExpanded(n)) != null ? a : r === !0 || r != null && r[n.id]);
    }, n.getCanExpand = () => {
      var a, r, s;
      return (a = l.options.getRowCanExpand == null ? void 0 : l.options.getRowCanExpand(n)) != null ? a : ((r = l.options.enableExpanding) != null ? r : !0) && !!((s = n.subRows) != null && s.length);
    }, n.getIsAllParentsExpanded = () => {
      let a = !0, r = n;
      for (; a && r.parentId; )
        r = l.getRow(r.parentId, !0), a = r.getIsExpanded();
      return a;
    }, n.getToggleExpandedHandler = () => {
      const a = n.getCanExpand();
      return () => {
        a && n.toggleExpanded();
      };
    };
  }
}, Qd = 0, Zd = 10, Dd = () => ({
  pageIndex: Qd,
  pageSize: Zd
}), __ = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...Dd(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: ln("pagination", n)
  }),
  createTable: (n) => {
    let l = !1, a = !1;
    n._autoResetPageIndex = () => {
      var r, s;
      if (!l) {
        n._queue(() => {
          l = !0;
        });
        return;
      }
      if ((r = (s = n.options.autoResetAll) != null ? s : n.options.autoResetPageIndex) != null ? r : !n.options.manualPagination) {
        if (a) return;
        a = !0, n._queue(() => {
          n.resetPageIndex(), a = !1;
        });
      }
    }, n.setPagination = (r) => {
      const s = (f) => gl(r, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(s);
    }, n.resetPagination = (r) => {
      var s;
      n.setPagination(r ? Dd() : (s = n.initialState.pagination) != null ? s : Dd());
    }, n.setPageIndex = (r) => {
      n.setPagination((s) => {
        let f = gl(r, s.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...s,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (r) => {
      var s, f;
      n.setPageIndex(r ? Qd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? s : Qd);
    }, n.resetPageSize = (r) => {
      var s, f;
      n.setPageSize(r ? Zd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? s : Zd);
    }, n.setPageSize = (r) => {
      n.setPagination((s) => {
        const f = Math.max(1, gl(r, s.pageSize)), d = s.pageSize * s.pageIndex, g = Math.floor(d / f);
        return {
          ...s,
          pageIndex: g,
          pageSize: f
        };
      });
    }, n.setPageCount = (r) => n.setPagination((s) => {
      var f;
      let d = gl(r, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...s,
        pageCount: d
      };
    }), n.getPageOptions = ve(() => [n.getPageCount()], (r) => {
      let s = [];
      return r && r > 0 && (s = [...new Array(r)].fill(null).map((f, d) => d)), s;
    }, he(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
      const {
        pageIndex: r
      } = n.getState().pagination, s = n.getPageCount();
      return s === -1 ? !0 : s === 0 ? !1 : r < s - 1;
    }, n.previousPage = () => n.setPageIndex((r) => r - 1), n.nextPage = () => n.setPageIndex((r) => r + 1), n.firstPage = () => n.setPageIndex(0), n.lastPage = () => n.setPageIndex(n.getPageCount() - 1), n.getPrePaginationRowModel = () => n.getExpandedRowModel(), n.getPaginationRowModel = () => (!n._getPaginationRowModel && n.options.getPaginationRowModel && (n._getPaginationRowModel = n.options.getPaginationRowModel(n)), n.options.manualPagination || !n._getPaginationRowModel ? n.getPrePaginationRowModel() : n._getPaginationRowModel()), n.getPageCount = () => {
      var r;
      return (r = n.options.pageCount) != null ? r : Math.ceil(n.getRowCount() / n.getState().pagination.pageSize);
    }, n.getRowCount = () => {
      var r;
      return (r = n.options.rowCount) != null ? r : n.getPrePaginationRowModel().rows.length;
    };
  }
}, Nd = () => ({
  top: [],
  bottom: []
}), R_ = {
  getInitialState: (n) => ({
    rowPinning: Nd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: ln("rowPinning", n)
  }),
  createRow: (n, l) => {
    n.pin = (a, r, s) => {
      const f = r ? n.getLeafRows().map((p) => {
        let {
          id: h
        } = p;
        return h;
      }) : [], d = s ? n.getParentRows().map((p) => {
        let {
          id: h
        } = p;
        return h;
      }) : [], g = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      l.setRowPinning((p) => {
        var h, b;
        if (a === "bottom") {
          var y, S;
          return {
            top: ((y = p == null ? void 0 : p.top) != null ? y : []).filter((C) => !(g != null && g.has(C))),
            bottom: [...((S = p == null ? void 0 : p.bottom) != null ? S : []).filter((C) => !(g != null && g.has(C))), ...Array.from(g)]
          };
        }
        if (a === "top") {
          var E, _;
          return {
            top: [...((E = p == null ? void 0 : p.top) != null ? E : []).filter((C) => !(g != null && g.has(C))), ...Array.from(g)],
            bottom: ((_ = p == null ? void 0 : p.bottom) != null ? _ : []).filter((C) => !(g != null && g.has(C)))
          };
        }
        return {
          top: ((h = p == null ? void 0 : p.top) != null ? h : []).filter((C) => !(g != null && g.has(C))),
          bottom: ((b = p == null ? void 0 : p.bottom) != null ? b : []).filter((C) => !(g != null && g.has(C)))
        };
      });
    }, n.getCanPin = () => {
      var a;
      const {
        enableRowPinning: r,
        enablePinning: s
      } = l.options;
      return typeof r == "function" ? r(n) : (a = r ?? s) != null ? a : !0;
    }, n.getIsPinned = () => {
      const a = [n.id], {
        top: r,
        bottom: s
      } = l.getState().rowPinning, f = a.some((g) => r == null ? void 0 : r.includes(g)), d = a.some((g) => s == null ? void 0 : s.includes(g));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var a, r;
      const s = n.getIsPinned();
      if (!s) return -1;
      const f = (a = s === "top" ? l.getTopRows() : l.getBottomRows()) == null ? void 0 : a.map((d) => {
        let {
          id: g
        } = d;
        return g;
      });
      return (r = f == null ? void 0 : f.indexOf(n.id)) != null ? r : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (l) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(l), n.resetRowPinning = (l) => {
      var a, r;
      return n.setRowPinning(l ? Nd() : (a = (r = n.initialState) == null ? void 0 : r.rowPinning) != null ? a : Nd());
    }, n.getIsSomeRowsPinned = (l) => {
      var a;
      const r = n.getState().rowPinning;
      if (!l) {
        var s, f;
        return !!((s = r.top) != null && s.length || (f = r.bottom) != null && f.length);
      }
      return !!((a = r[l]) != null && a.length);
    }, n._getPinnedRows = (l, a, r) => {
      var s;
      return ((s = n.options.keepPinnedRows) == null || s ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (a ?? []).map((d) => {
          const g = n.getRow(d, !0);
          return g.getIsAllParentsExpanded() ? g : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (a ?? []).map((d) => l.find((g) => g.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: r
      }));
    }, n.getTopRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.top], (l, a) => n._getPinnedRows(l, a, "top"), he(n.options, "debugRows")), n.getBottomRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (l, a) => n._getPinnedRows(l, a, "bottom"), he(n.options, "debugRows")), n.getCenterRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (l, a, r) => {
      const s = /* @__PURE__ */ new Set([...a ?? [], ...r ?? []]);
      return l.filter((f) => !s.has(f.id));
    }, he(n.options, "debugRows"));
  }
}, T_ = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: ln("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (l) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(l), n.resetRowSelection = (l) => {
      var a;
      return n.setRowSelection(l ? {} : (a = n.initialState.rowSelection) != null ? a : {});
    }, n.toggleAllRowsSelected = (l) => {
      n.setRowSelection((a) => {
        l = typeof l < "u" ? l : !n.getIsAllRowsSelected();
        const r = {
          ...a
        }, s = n.getPreGroupedRowModel().flatRows;
        return l ? s.forEach((f) => {
          f.getCanSelect() && (r[f.id] = !0);
        }) : s.forEach((f) => {
          delete r[f.id];
        }), r;
      });
    }, n.toggleAllPageRowsSelected = (l) => n.setRowSelection((a) => {
      const r = typeof l < "u" ? l : !n.getIsAllPageRowsSelected(), s = {
        ...a
      };
      return n.getRowModel().rows.forEach((f) => {
        Jd(s, f.id, r, !0, n);
      }), s;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = ve(() => [n.getState().rowSelection, n.getCoreRowModel()], (l, a) => Object.keys(l).length ? Md(n, a) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getFilteredSelectedRowModel = ve(() => [n.getState().rowSelection, n.getFilteredRowModel()], (l, a) => Object.keys(l).length ? Md(n, a) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getGroupedSelectedRowModel = ve(() => [n.getState().rowSelection, n.getSortedRowModel()], (l, a) => Object.keys(l).length ? Md(n, a) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const l = n.getFilteredRowModel().flatRows, {
        rowSelection: a
      } = n.getState();
      let r = !!(l.length && Object.keys(a).length);
      return r && l.some((s) => s.getCanSelect() && !a[s.id]) && (r = !1), r;
    }, n.getIsAllPageRowsSelected = () => {
      const l = n.getPaginationRowModel().flatRows.filter((s) => s.getCanSelect()), {
        rowSelection: a
      } = n.getState();
      let r = !!l.length;
      return r && l.some((s) => !a[s.id]) && (r = !1), r;
    }, n.getIsSomeRowsSelected = () => {
      var l;
      const a = Object.keys((l = n.getState().rowSelection) != null ? l : {}).length;
      return a > 0 && a < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const l = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : l.filter((a) => a.getCanSelect()).some((a) => a.getIsSelected() || a.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (l) => {
      n.toggleAllRowsSelected(l.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (l) => {
      n.toggleAllPageRowsSelected(l.target.checked);
    };
  },
  createRow: (n, l) => {
    n.toggleSelected = (a, r) => {
      const s = n.getIsSelected();
      l.setRowSelection((f) => {
        var d;
        if (a = typeof a < "u" ? a : !s, n.getCanSelect() && s === a)
          return f;
        const g = {
          ...f
        };
        return Jd(g, n.id, a, (d = r == null ? void 0 : r.selectChildren) != null ? d : !0, l), g;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: a
      } = l.getState();
      return Tg(n, a);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: a
      } = l.getState();
      return Wd(n, a) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: a
      } = l.getState();
      return Wd(n, a) === "all";
    }, n.getCanSelect = () => {
      var a;
      return typeof l.options.enableRowSelection == "function" ? l.options.enableRowSelection(n) : (a = l.options.enableRowSelection) != null ? a : !0;
    }, n.getCanSelectSubRows = () => {
      var a;
      return typeof l.options.enableSubRowSelection == "function" ? l.options.enableSubRowSelection(n) : (a = l.options.enableSubRowSelection) != null ? a : !0;
    }, n.getCanMultiSelect = () => {
      var a;
      return typeof l.options.enableMultiRowSelection == "function" ? l.options.enableMultiRowSelection(n) : (a = l.options.enableMultiRowSelection) != null ? a : !0;
    }, n.getToggleSelectedHandler = () => {
      const a = n.getCanSelect();
      return (r) => {
        var s;
        a && n.toggleSelected((s = r.target) == null ? void 0 : s.checked);
      };
    };
  }
}, Jd = (n, l, a, r, s) => {
  var f;
  const d = s.getRow(l, !0);
  a ? (d.getCanMultiSelect() || Object.keys(n).forEach((g) => delete n[g]), d.getCanSelect() && (n[l] = !0)) : delete n[l], r && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((g) => Jd(n, g.id, a, r, s));
};
function Md(n, l) {
  const a = n.getState().rowSelection, r = [], s = {}, f = function(d, g) {
    return d.map((p) => {
      var h;
      const b = Tg(p, a);
      if (b && (r.push(p), s[p.id] = p), (h = p.subRows) != null && h.length && (p = {
        ...p,
        subRows: f(p.subRows)
      }), b)
        return p;
    }).filter(Boolean);
  };
  return {
    rows: f(l.rows),
    flatRows: r,
    rowsById: s
  };
}
function Tg(n, l) {
  var a;
  return (a = l[n.id]) != null ? a : !1;
}
function Wd(n, l, a) {
  var r;
  if (!((r = n.subRows) != null && r.length)) return !1;
  let s = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !s) && (d.getCanSelect() && (Tg(d, l) ? f = !0 : s = !1), d.subRows && d.subRows.length)) {
      const g = Wd(d, l);
      g === "all" ? f = !0 : (g === "some" && (f = !0), s = !1);
    }
  }), s ? "all" : f ? "some" : !1;
}
const eg = /([0-9]+)/gm, O_ = (n, l, a) => xS(ml(n.getValue(a)).toLowerCase(), ml(l.getValue(a)).toLowerCase()), A_ = (n, l, a) => xS(ml(n.getValue(a)), ml(l.getValue(a))), D_ = (n, l, a) => Og(ml(n.getValue(a)).toLowerCase(), ml(l.getValue(a)).toLowerCase()), N_ = (n, l, a) => Og(ml(n.getValue(a)), ml(l.getValue(a))), M_ = (n, l, a) => {
  const r = n.getValue(a), s = l.getValue(a);
  return r > s ? 1 : r < s ? -1 : 0;
}, z_ = (n, l, a) => Og(n.getValue(a), l.getValue(a));
function Og(n, l) {
  return n === l ? 0 : n > l ? 1 : -1;
}
function ml(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function xS(n, l) {
  const a = n.split(eg).filter(Boolean), r = l.split(eg).filter(Boolean);
  for (; a.length && r.length; ) {
    const s = a.shift(), f = r.shift(), d = parseInt(s, 10), g = parseInt(f, 10), p = [d, g].sort();
    if (isNaN(p[0])) {
      if (s > f)
        return 1;
      if (f > s)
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
const nr = {
  alphanumeric: O_,
  alphanumericCaseSensitive: A_,
  text: D_,
  textCaseSensitive: N_,
  datetime: M_,
  basic: z_
}, j_ = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: ln("sorting", n),
    isMultiSortEvent: (l) => l.shiftKey
  }),
  createColumn: (n, l) => {
    n.getAutoSortingFn = () => {
      const a = l.getFilteredRowModel().flatRows.slice(10);
      let r = !1;
      for (const s of a) {
        const f = s == null ? void 0 : s.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return nr.datetime;
        if (typeof f == "string" && (r = !0, f.split(eg).length > 1))
          return nr.alphanumeric;
      }
      return r ? nr.text : nr.basic;
    }, n.getAutoSortDir = () => {
      const a = l.getFilteredRowModel().flatRows[0];
      return typeof (a == null ? void 0 : a.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var a, r;
      if (!n)
        throw new Error();
      return hs(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (a = (r = l.options.sortingFns) == null ? void 0 : r[n.columnDef.sortingFn]) != null ? a : nr[n.columnDef.sortingFn];
    }, n.toggleSorting = (a, r) => {
      const s = n.getNextSortingOrder(), f = typeof a < "u" && a !== null;
      l.setSorting((d) => {
        const g = d == null ? void 0 : d.find((E) => E.id === n.id), p = d == null ? void 0 : d.findIndex((E) => E.id === n.id);
        let h = [], b, y = f ? a : s === "desc";
        if (d != null && d.length && n.getCanMultiSort() && r ? g ? b = "toggle" : b = "add" : d != null && d.length && p !== d.length - 1 ? b = "replace" : g ? b = "toggle" : b = "replace", b === "toggle" && (f || s || (b = "remove")), b === "add") {
          var S;
          h = [...d, {
            id: n.id,
            desc: y
          }], h.splice(0, h.length - ((S = l.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else b === "toggle" ? h = d.map((E) => E.id === n.id ? {
          ...E,
          desc: y
        } : E) : b === "remove" ? h = d.filter((E) => E.id !== n.id) : h = [{
          id: n.id,
          desc: y
        }];
        return h;
      });
    }, n.getFirstSortDir = () => {
      var a, r;
      return ((a = (r = n.columnDef.sortDescFirst) != null ? r : l.options.sortDescFirst) != null ? a : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (a) => {
      var r, s;
      const f = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== f && ((r = l.options.enableSortingRemoval) == null || r) && // If enableSortRemove, enable in general
      (!(a && (s = l.options.enableMultiRemove) != null) || s) ? !1 : d === "desc" ? "asc" : "desc" : f;
    }, n.getCanSort = () => {
      var a, r;
      return ((a = n.columnDef.enableSorting) != null ? a : !0) && ((r = l.options.enableSorting) != null ? r : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var a, r;
      return (a = (r = n.columnDef.enableMultiSort) != null ? r : l.options.enableMultiSort) != null ? a : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var a;
      const r = (a = l.getState().sorting) == null ? void 0 : a.find((s) => s.id === n.id);
      return r ? r.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var a, r;
      return (a = (r = l.getState().sorting) == null ? void 0 : r.findIndex((s) => s.id === n.id)) != null ? a : -1;
    }, n.clearSorting = () => {
      l.setSorting((a) => a != null && a.length ? a.filter((r) => r.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const a = n.getCanSort();
      return (r) => {
        a && (r.persist == null || r.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? l.options.isMultiSortEvent == null ? void 0 : l.options.isMultiSortEvent(r) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (l) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(l), n.resetSorting = (l) => {
      var a, r;
      n.setSorting(l ? [] : (a = (r = n.initialState) == null ? void 0 : r.sorting) != null ? a : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, L_ = [
  t_,
  b_,
  v_,
  h_,
  i_,
  l_,
  w_,
  //depends on ColumnFaceting
  C_,
  //depends on ColumnFiltering
  j_,
  p_,
  //depends on RowSorting
  E_,
  __,
  R_,
  T_,
  S_
];
function H_(n) {
  var l, a;
  const r = [...L_, ...(l = n._features) != null ? l : []];
  let s = {
    _features: r
  };
  const f = s._features.reduce((S, E) => Object.assign(S, E.getDefaultOptions == null ? void 0 : E.getDefaultOptions(s)), {}), d = (S) => s.options.mergeOptions ? s.options.mergeOptions(f, S) : {
    ...f,
    ...S
  };
  let p = {
    ...{},
    ...(a = n.initialState) != null ? a : {}
  };
  s._features.forEach((S) => {
    var E;
    p = (E = S.getInitialState == null ? void 0 : S.getInitialState(p)) != null ? E : p;
  });
  const h = [];
  let b = !1;
  const y = {
    _features: r,
    options: {
      ...f,
      ...n
    },
    initialState: p,
    _queue: (S) => {
      h.push(S), b || (b = !0, Promise.resolve().then(() => {
        for (; h.length; )
          h.shift()();
        b = !1;
      }).catch((E) => setTimeout(() => {
        throw E;
      })));
    },
    reset: () => {
      s.setState(s.initialState);
    },
    setOptions: (S) => {
      const E = gl(S, s.options);
      s.options = d(E);
    },
    getState: () => s.options.state,
    setState: (S) => {
      s.options.onStateChange == null || s.options.onStateChange(S);
    },
    _getRowId: (S, E, _) => {
      var C;
      return (C = s.options.getRowId == null ? void 0 : s.options.getRowId(S, E, _)) != null ? C : `${_ ? [_.id, E].join(".") : E}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, E) => {
      let _ = (E ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[S];
      if (!_ && (_ = s.getCoreRowModel().rowsById[S], !_))
        throw new Error();
      return _;
    },
    _getDefaultColumnDef: ve(() => [s.options.defaultColumn], (S) => {
      var E;
      return S = (E = S) != null ? E : {}, {
        header: (_) => {
          const C = _.header.column.columnDef;
          return C.accessorKey ? C.accessorKey : C.accessorFn ? C.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (_) => {
          var C, R;
          return (C = (R = _.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? C : null;
        },
        ...s._features.reduce((_, C) => Object.assign(_, C.getDefaultColumnDef == null ? void 0 : C.getDefaultColumnDef()), {}),
        ...S
      };
    }, he(n, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: ve(() => [s._getColumnDefs()], (S) => {
      const E = function(_, C, R) {
        return R === void 0 && (R = 0), _.map((T) => {
          const V = e_(s, T, R, C), L = T;
          return V.columns = L.columns ? E(L.columns, V, R + 1) : [], V;
        });
      };
      return E(S);
    }, he(n, "debugColumns")),
    getAllFlatColumns: ve(() => [s.getAllColumns()], (S) => S.flatMap((E) => E.getFlatColumns()), he(n, "debugColumns")),
    _getAllFlatColumnsById: ve(() => [s.getAllFlatColumns()], (S) => S.reduce((E, _) => (E[_.id] = _, E), {}), he(n, "debugColumns")),
    getAllLeafColumns: ve(() => [s.getAllColumns(), s._getOrderColumnsFn()], (S, E) => {
      let _ = S.flatMap((C) => C.getLeafColumns());
      return E(_);
    }, he(n, "debugColumns")),
    getColumn: (S) => s._getAllFlatColumnsById()[S]
  };
  Object.assign(s, y);
  for (let S = 0; S < s._features.length; S++) {
    const E = s._features[S];
    E == null || E.createTable == null || E.createTable(s);
  }
  return s;
}
function P_() {
  return (n) => ve(() => [n.options.data], (l) => {
    const a = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, r = function(s, f, d) {
      f === void 0 && (f = 0);
      const g = [];
      for (let h = 0; h < s.length; h++) {
        const b = n_(n, n._getRowId(s[h], h, d), s[h], h, f, void 0, d == null ? void 0 : d.id);
        if (a.flatRows.push(b), a.rowsById[b.id] = b, g.push(b), n.options.getSubRows) {
          var p;
          b.originalSubRows = n.options.getSubRows(s[h], h), (p = b.originalSubRows) != null && p.length && (b.subRows = r(b.originalSubRows, f + 1, b));
        }
      }
      return g;
    };
    return a.rows = r(l), a;
  }, he(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
function f0(n, l) {
  return n ? U_(n) ? /* @__PURE__ */ v.createElement(n, l) : n : null;
}
function U_(n) {
  return $_(n) || typeof n == "function" || V_(n);
}
function $_(n) {
  return typeof n == "function" && (() => {
    const l = Object.getPrototypeOf(n);
    return l.prototype && l.prototype.isReactComponent;
  })();
}
function V_(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function I_(n) {
  const l = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [a] = v.useState(() => ({
    current: H_(l)
  })), [r, s] = v.useState(() => a.current.initialState);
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
      s(d), n.onStateChange == null || n.onStateChange(d);
    }
  })), a.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B_ = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), bS = (...n) => n.filter((l, a, r) => !!l && l.trim() !== "" && r.indexOf(l) === a).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var G_ = {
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
const q_ = v.forwardRef(
  ({
    color: n = "currentColor",
    size: l = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: r,
    className: s = "",
    children: f,
    iconNode: d,
    ...g
  }, p) => v.createElement(
    "svg",
    {
      ref: p,
      ...G_,
      width: l,
      height: l,
      stroke: n,
      strokeWidth: r ? Number(a) * 24 / Number(l) : a,
      className: bS("lucide", s),
      ...g
    },
    [
      ...d.map(([h, b]) => v.createElement(h, b)),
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
const An = (n, l) => {
  const a = v.forwardRef(
    ({ className: r, ...s }, f) => v.createElement(q_, {
      ref: f,
      iconNode: l,
      className: bS(`lucide-${B_(n)}`, r),
      ...s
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
const F_ = An("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y_ = An("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k_ = An("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X_ = An("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K_ = An("PanelRightClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
  ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wS = An("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q_ = An("RefreshCw", [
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
const Z_ = An("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const J_ = An("ShieldCheck", [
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
const W_ = An("TriangleAlert", [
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
const eR = An("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
function tR(n, l) {
  const a = v.createContext(l), r = (f) => {
    const { children: d, ...g } = f, p = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  };
  r.displayName = n + "Provider";
  function s(f) {
    const d = v.useContext(a);
    if (d) return d;
    if (l !== void 0) return l;
    throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return [r, s];
}
function CS(n, l = []) {
  let a = [];
  function r(f, d) {
    const g = v.createContext(d), p = a.length;
    a = [...a, d];
    const h = (y) => {
      var T;
      const { scope: S, children: E, ..._ } = y, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(C.Provider, { value: R, children: E });
    };
    h.displayName = f + "Provider";
    function b(y, S) {
      var C;
      const E = ((C = S == null ? void 0 : S[n]) == null ? void 0 : C[p]) || g, _ = v.useContext(E);
      if (_) return _;
      if (d !== void 0) return d;
      throw new Error(`\`${y}\` must be used within \`${f}\``);
    }
    return [h, b];
  }
  const s = () => {
    const f = a.map((d) => v.createContext(d));
    return function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    };
  };
  return s.scopeName = n, [r, nR(s, ...l)];
}
function nR(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const a = () => {
    const r = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: h }) => {
        const y = p(f)[`__scope${h}`];
        return { ...g, ...y };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    };
  };
  return a.scopeName = l.scopeName, a;
}
function d0(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
function ES(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = d0(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : d0(n[s], null);
        }
      };
  };
}
function Di(...n) {
  return v.useCallback(ES(...n), n);
}
function wi(n, l, { checkForDefaultPrevented: a = !0 } = {}) {
  return function(s) {
    if (n == null || n(s), a === !1 || !s.defaultPrevented)
      return l == null ? void 0 : l(s);
  };
}
var cs = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, iR = It[" useId ".trim().toString()] || (() => {
}), lR = 0;
function zd(n) {
  const [l, a] = v.useState(iR());
  return cs(() => {
    a((r) => r ?? String(lR++));
  }, [n]), n || (l ? `radix-${l}` : "");
}
function ta(n) {
  const l = v.useRef(n);
  return v.useEffect(() => {
    l.current = n;
  }), v.useMemo(() => (...a) => {
    var r;
    return (r = l.current) == null ? void 0 : r.call(l, ...a);
  }, []);
}
function oR({
  prop: n,
  defaultProp: l,
  onChange: a = () => {
  }
}) {
  const [r, s] = aR({ defaultProp: l, onChange: a }), f = n !== void 0, d = f ? n : r, g = ta(a), p = v.useCallback(
    (h) => {
      if (f) {
        const y = typeof h == "function" ? h(n) : h;
        y !== n && g(y);
      } else
        s(h);
    },
    [f, n, s, g]
  );
  return [d, p];
}
function aR({
  defaultProp: n,
  onChange: l
}) {
  const a = v.useState(n), [r] = a, s = v.useRef(r), f = ta(l);
  return v.useEffect(() => {
    s.current !== r && (f(r), s.current = r);
  }, [r, s, f]), a;
}
var on = fS();
const rR = /* @__PURE__ */ cS(on);
// @__NO_SIDE_EFFECTS__
function _S(n) {
  const l = /* @__PURE__ */ uR(n), a = v.forwardRef((r, s) => {
    const { children: f, ...d } = r, g = v.Children.toArray(f), p = g.find(cR);
    if (p) {
      const h = p.props.children, b = g.map((y) => y === p ? v.Children.count(h) > 1 ? v.Children.only(null) : v.isValidElement(h) ? h.props.children : null : y);
      return /* @__PURE__ */ x.jsx(l, { ...d, ref: s, children: v.isValidElement(h) ? v.cloneElement(h, void 0, b) : null });
    }
    return /* @__PURE__ */ x.jsx(l, { ...d, ref: s, children: f });
  });
  return a.displayName = `${n}.Slot`, a;
}
// @__NO_SIDE_EFFECTS__
function uR(n) {
  const l = v.forwardRef((a, r) => {
    const { children: s, ...f } = a;
    if (v.isValidElement(s)) {
      const d = dR(s), g = fR(f, s.props);
      return s.type !== v.Fragment && (g.ref = r ? ES(r, d) : d), v.cloneElement(s, g);
    }
    return v.Children.count(s) > 1 ? v.Children.only(null) : null;
  });
  return l.displayName = `${n}.SlotClone`, l;
}
var RS = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function sR(n) {
  const l = ({ children: a }) => /* @__PURE__ */ x.jsx(x.Fragment, { children: a });
  return l.displayName = `${n}.Slottable`, l.__radixId = RS, l;
}
function cR(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === RS;
}
function fR(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      f(...g), s(...g);
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" && (a[r] = [s, f].filter(Boolean).join(" "));
  }
  return { ...n, ...a };
}
function dR(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
var gR = [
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
], Ni = gR.reduce((n, l) => {
  const a = /* @__PURE__ */ _S(`Primitive.${l}`), r = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, p = d ? a : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${l}`, { ...n, [l]: r };
}, {});
function pR(n, l) {
  n && on.flushSync(() => n.dispatchEvent(l));
}
function mR(n) {
  const l = v.useRef(n);
  return v.useEffect(() => {
    l.current = n;
  }), v.useMemo(() => (...a) => {
    var r;
    return (r = l.current) == null ? void 0 : r.call(l, ...a);
  }, []);
}
function vR(n, l = globalThis == null ? void 0 : globalThis.document) {
  const a = mR(n);
  v.useEffect(() => {
    const r = (s) => {
      s.key === "Escape" && a(s);
    };
    return l.addEventListener("keydown", r, { capture: !0 }), () => l.removeEventListener("keydown", r, { capture: !0 });
  }, [a, l]);
}
var hR = "DismissableLayer", tg = "dismissableLayer.update", yR = "dismissableLayer.pointerDownOutside", SR = "dismissableLayer.focusOutside", g0, TS = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), OS = v.forwardRef(
  (n, l) => {
    const {
      disableOutsidePointerEvents: a = !1,
      onEscapeKeyDown: r,
      onPointerDownOutside: s,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: g,
      ...p
    } = n, h = v.useContext(TS), [b, y] = v.useState(null), S = (b == null ? void 0 : b.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, E] = v.useState({}), _ = Di(l, (P) => y(P)), C = Array.from(h.layers), [R] = [...h.layersWithOutsidePointerEventsDisabled].slice(-1), T = C.indexOf(R), V = b ? C.indexOf(b) : -1, L = h.layersWithOutsidePointerEventsDisabled.size > 0, H = V >= T, N = wR((P) => {
      const G = P.target, Q = [...h.branches].some((J) => J.contains(G));
      !H || Q || (s == null || s(P), d == null || d(P), P.defaultPrevented || g == null || g());
    }, S), U = CR((P) => {
      const G = P.target;
      [...h.branches].some((J) => J.contains(G)) || (f == null || f(P), d == null || d(P), P.defaultPrevented || g == null || g());
    }, S);
    return vR((P) => {
      V === h.layers.size - 1 && (r == null || r(P), !P.defaultPrevented && g && (P.preventDefault(), g()));
    }, S), v.useEffect(() => {
      if (b)
        return a && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (g0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(b)), h.layers.add(b), p0(), () => {
          a && h.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = g0);
        };
    }, [b, S, a, h]), v.useEffect(() => () => {
      b && (h.layers.delete(b), h.layersWithOutsidePointerEventsDisabled.delete(b), p0());
    }, [b, h]), v.useEffect(() => {
      const P = () => E({});
      return document.addEventListener(tg, P), () => document.removeEventListener(tg, P);
    }, []), /* @__PURE__ */ x.jsx(
      Ni.div,
      {
        ...p,
        ref: _,
        style: {
          pointerEvents: L ? H ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: wi(n.onFocusCapture, U.onFocusCapture),
        onBlurCapture: wi(n.onBlurCapture, U.onBlurCapture),
        onPointerDownCapture: wi(
          n.onPointerDownCapture,
          N.onPointerDownCapture
        )
      }
    );
  }
);
OS.displayName = hR;
var xR = "DismissableLayerBranch", bR = v.forwardRef((n, l) => {
  const a = v.useContext(TS), r = v.useRef(null), s = Di(l, r);
  return v.useEffect(() => {
    const f = r.current;
    if (f)
      return a.branches.add(f), () => {
        a.branches.delete(f);
      };
  }, [a.branches]), /* @__PURE__ */ x.jsx(Ni.div, { ...n, ref: s });
});
bR.displayName = xR;
function wR(n, l = globalThis == null ? void 0 : globalThis.document) {
  const a = ta(n), r = v.useRef(!1), s = v.useRef(() => {
  });
  return v.useEffect(() => {
    const f = (g) => {
      if (g.target && !r.current) {
        let p = function() {
          AS(
            yR,
            a,
            h,
            { discrete: !0 }
          );
        };
        const h = { originalEvent: g };
        g.pointerType === "touch" ? (l.removeEventListener("click", s.current), s.current = p, l.addEventListener("click", s.current, { once: !0 })) : p();
      } else
        l.removeEventListener("click", s.current);
      r.current = !1;
    }, d = window.setTimeout(() => {
      l.addEventListener("pointerdown", f);
    }, 0);
    return () => {
      window.clearTimeout(d), l.removeEventListener("pointerdown", f), l.removeEventListener("click", s.current);
    };
  }, [l, a]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => r.current = !0
  };
}
function CR(n, l = globalThis == null ? void 0 : globalThis.document) {
  const a = ta(n), r = v.useRef(!1);
  return v.useEffect(() => {
    const s = (f) => {
      f.target && !r.current && AS(SR, a, { originalEvent: f }, {
        discrete: !1
      });
    };
    return l.addEventListener("focusin", s), () => l.removeEventListener("focusin", s);
  }, [l, a]), {
    onFocusCapture: () => r.current = !0,
    onBlurCapture: () => r.current = !1
  };
}
function p0() {
  const n = new CustomEvent(tg);
  document.dispatchEvent(n);
}
function AS(n, l, a, { discrete: r }) {
  const s = a.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: a });
  l && s.addEventListener(n, l, { once: !0 }), r ? pR(s, f) : s.dispatchEvent(f);
}
var jd = "focusScope.autoFocusOnMount", Ld = "focusScope.autoFocusOnUnmount", m0 = { bubbles: !1, cancelable: !0 }, ER = "FocusScope", DS = v.forwardRef((n, l) => {
  const {
    loop: a = !1,
    trapped: r = !1,
    onMountAutoFocus: s,
    onUnmountAutoFocus: f,
    ...d
  } = n, [g, p] = v.useState(null), h = ta(s), b = ta(f), y = v.useRef(null), S = Di(l, (C) => p(C)), E = v.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  v.useEffect(() => {
    if (r) {
      let C = function(L) {
        if (E.paused || !g) return;
        const H = L.target;
        g.contains(H) ? y.current = H : fl(y.current, { select: !0 });
      }, R = function(L) {
        if (E.paused || !g) return;
        const H = L.relatedTarget;
        H !== null && (g.contains(H) || fl(y.current, { select: !0 }));
      }, T = function(L) {
        if (document.activeElement === document.body)
          for (const N of L)
            N.removedNodes.length > 0 && fl(g);
      };
      document.addEventListener("focusin", C), document.addEventListener("focusout", R);
      const V = new MutationObserver(T);
      return g && V.observe(g, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", C), document.removeEventListener("focusout", R), V.disconnect();
      };
    }
  }, [r, g, E.paused]), v.useEffect(() => {
    if (g) {
      h0.add(E);
      const C = document.activeElement;
      if (!g.contains(C)) {
        const T = new CustomEvent(jd, m0);
        g.addEventListener(jd, h), g.dispatchEvent(T), T.defaultPrevented || (_R(DR(NS(g)), { select: !0 }), document.activeElement === C && fl(g));
      }
      return () => {
        g.removeEventListener(jd, h), setTimeout(() => {
          const T = new CustomEvent(Ld, m0);
          g.addEventListener(Ld, b), g.dispatchEvent(T), T.defaultPrevented || fl(C ?? document.body, { select: !0 }), g.removeEventListener(Ld, b), h0.remove(E);
        }, 0);
      };
    }
  }, [g, h, b, E]);
  const _ = v.useCallback(
    (C) => {
      if (!a && !r || E.paused) return;
      const R = C.key === "Tab" && !C.altKey && !C.ctrlKey && !C.metaKey, T = document.activeElement;
      if (R && T) {
        const V = C.currentTarget, [L, H] = RR(V);
        L && H ? !C.shiftKey && T === H ? (C.preventDefault(), a && fl(L, { select: !0 })) : C.shiftKey && T === L && (C.preventDefault(), a && fl(H, { select: !0 })) : T === V && C.preventDefault();
      }
    },
    [a, r, E.paused]
  );
  return /* @__PURE__ */ x.jsx(Ni.div, { tabIndex: -1, ...d, ref: S, onKeyDown: _ });
});
DS.displayName = ER;
function _R(n, { select: l = !1 } = {}) {
  const a = document.activeElement;
  for (const r of n)
    if (fl(r, { select: l }), document.activeElement !== a) return;
}
function RR(n) {
  const l = NS(n), a = v0(l, n), r = v0(l.reverse(), n);
  return [a, r];
}
function NS(n) {
  const l = [], a = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (r) => {
      const s = r.tagName === "INPUT" && r.type === "hidden";
      return r.disabled || r.hidden || s ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; a.nextNode(); ) l.push(a.currentNode);
  return l;
}
function v0(n, l) {
  for (const a of n)
    if (!TR(a, { upTo: l })) return a;
}
function TR(n, { upTo: l }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (l !== void 0 && n === l) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function OR(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function fl(n, { select: l = !1 } = {}) {
  if (n && n.focus) {
    const a = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== a && OR(n) && l && n.select();
  }
}
var h0 = AR();
function AR() {
  let n = [];
  return {
    add(l) {
      const a = n[0];
      l !== a && (a == null || a.pause()), n = y0(n, l), n.unshift(l);
    },
    remove(l) {
      var a;
      n = y0(n, l), (a = n[0]) == null || a.resume();
    }
  };
}
function y0(n, l) {
  const a = [...n], r = a.indexOf(l);
  return r !== -1 && a.splice(r, 1), a;
}
function DR(n) {
  return n.filter((l) => l.tagName !== "A");
}
var NR = "Portal", MS = v.forwardRef((n, l) => {
  var g;
  const { container: a, ...r } = n, [s, f] = v.useState(!1);
  cs(() => f(!0), []);
  const d = a || s && ((g = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : g.body);
  return d ? rR.createPortal(/* @__PURE__ */ x.jsx(Ni.div, { ...r, ref: l }), d) : null;
});
MS.displayName = NR;
function MR(n, l) {
  return v.useReducer((a, r) => l[a][r] ?? a, n);
}
var ys = (n) => {
  const { present: l, children: a } = n, r = zR(l), s = typeof a == "function" ? a({ present: r.isPresent }) : v.Children.only(a), f = Di(r.ref, jR(s));
  return typeof a == "function" || r.isPresent ? v.cloneElement(s, { ref: f }) : null;
};
ys.displayName = "Presence";
function zR(n) {
  const [l, a] = v.useState(), r = v.useRef({}), s = v.useRef(n), f = v.useRef("none"), d = n ? "mounted" : "unmounted", [g, p] = MR(d, {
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
  return v.useEffect(() => {
    const h = Yu(r.current);
    f.current = g === "mounted" ? h : "none";
  }, [g]), cs(() => {
    const h = r.current, b = s.current;
    if (b !== n) {
      const S = f.current, E = Yu(h);
      n ? p("MOUNT") : E === "none" || (h == null ? void 0 : h.display) === "none" ? p("UNMOUNT") : p(b && S !== E ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, p]), cs(() => {
    if (l) {
      let h;
      const b = l.ownerDocument.defaultView ?? window, y = (E) => {
        const C = Yu(r.current).includes(E.animationName);
        if (E.target === l && C && (p("ANIMATION_END"), !s.current)) {
          const R = l.style.animationFillMode;
          l.style.animationFillMode = "forwards", h = b.setTimeout(() => {
            l.style.animationFillMode === "forwards" && (l.style.animationFillMode = R);
          });
        }
      }, S = (E) => {
        E.target === l && (f.current = Yu(r.current));
      };
      return l.addEventListener("animationstart", S), l.addEventListener("animationcancel", y), l.addEventListener("animationend", y), () => {
        b.clearTimeout(h), l.removeEventListener("animationstart", S), l.removeEventListener("animationcancel", y), l.removeEventListener("animationend", y);
      };
    } else
      p("ANIMATION_END");
  }, [l, p]), {
    isPresent: ["mounted", "unmountSuspended"].includes(g),
    ref: v.useCallback((h) => {
      h && (r.current = getComputedStyle(h)), a(h);
    }, [])
  };
}
function Yu(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function jR(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
var Hd = 0;
function LR() {
  v.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? S0()), document.body.insertAdjacentElement("beforeend", n[1] ?? S0()), Hd++, () => {
      Hd === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((l) => l.remove()), Hd--;
    };
  }, []);
}
function S0() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
var qn = function() {
  return qn = Object.assign || function(l) {
    for (var a, r = 1, s = arguments.length; r < s; r++) {
      a = arguments[r];
      for (var f in a) Object.prototype.hasOwnProperty.call(a, f) && (l[f] = a[f]);
    }
    return l;
  }, qn.apply(this, arguments);
};
function zS(n, l) {
  var a = {};
  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && l.indexOf(r) < 0 && (a[r] = n[r]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, r = Object.getOwnPropertySymbols(n); s < r.length; s++)
      l.indexOf(r[s]) < 0 && Object.prototype.propertyIsEnumerable.call(n, r[s]) && (a[r[s]] = n[r[s]]);
  return a;
}
function HR(n, l, a) {
  if (a || arguments.length === 2) for (var r = 0, s = l.length, f; r < s; r++)
    (f || !(r in l)) && (f || (f = Array.prototype.slice.call(l, 0, r)), f[r] = l[r]);
  return n.concat(f || Array.prototype.slice.call(l));
}
var ls = "right-scroll-bar-position", os = "width-before-scroll-bar", PR = "with-scroll-bars-hidden", UR = "--removed-body-scroll-bar-size";
function Pd(n, l) {
  return typeof n == "function" ? n(l) : n && (n.current = l), n;
}
function $R(n, l) {
  var a = v.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: l,
      // "memoized" public interface
      facade: {
        get current() {
          return a.value;
        },
        set current(r) {
          var s = a.value;
          s !== r && (a.value = r, a.callback(r, s));
        }
      }
    };
  })[0];
  return a.callback = l, a.facade;
}
var VR = typeof window < "u" ? v.useLayoutEffect : v.useEffect, x0 = /* @__PURE__ */ new WeakMap();
function IR(n, l) {
  var a = $R(null, function(r) {
    return n.forEach(function(s) {
      return Pd(s, r);
    });
  });
  return VR(function() {
    var r = x0.get(a);
    if (r) {
      var s = new Set(r), f = new Set(n), d = a.current;
      s.forEach(function(g) {
        f.has(g) || Pd(g, null);
      }), f.forEach(function(g) {
        s.has(g) || Pd(g, d);
      });
    }
    x0.set(a, n);
  }, [n]), a;
}
function BR(n) {
  return n;
}
function GR(n, l) {
  l === void 0 && (l = BR);
  var a = [], r = !1, s = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return a.length ? a[a.length - 1] : n;
    },
    useMedium: function(f) {
      var d = l(f, r);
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
      }, h = function() {
        return Promise.resolve().then(p);
      };
      h(), a = {
        push: function(b) {
          d.push(b), h();
        },
        filter: function(b) {
          return d = d.filter(b), a;
        }
      };
    }
  };
  return s;
}
function qR(n) {
  n === void 0 && (n = {});
  var l = GR(null);
  return l.options = qn({ async: !0, ssr: !1 }, n), l;
}
var jS = function(n) {
  var l = n.sideCar, a = zS(n, ["sideCar"]);
  if (!l)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = l.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return v.createElement(r, qn({}, a));
};
jS.isSideCarExport = !0;
function FR(n, l) {
  return n.useMedium(l), jS;
}
var LS = qR(), Ud = function() {
}, Ss = v.forwardRef(function(n, l) {
  var a = v.useRef(null), r = v.useState({
    onScrollCapture: Ud,
    onWheelCapture: Ud,
    onTouchMoveCapture: Ud
  }), s = r[0], f = r[1], d = n.forwardProps, g = n.children, p = n.className, h = n.removeScrollBar, b = n.enabled, y = n.shards, S = n.sideCar, E = n.noRelative, _ = n.noIsolation, C = n.inert, R = n.allowPinchZoom, T = n.as, V = T === void 0 ? "div" : T, L = n.gapMode, H = zS(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = S, U = IR([a, l]), P = qn(qn({}, H), s);
  return v.createElement(
    v.Fragment,
    null,
    b && v.createElement(N, { sideCar: LS, removeScrollBar: h, shards: y, noRelative: E, noIsolation: _, inert: C, setCallbacks: f, allowPinchZoom: !!R, lockRef: a, gapMode: L }),
    d ? v.cloneElement(v.Children.only(g), qn(qn({}, P), { ref: U })) : v.createElement(V, qn({}, P, { className: p, ref: U }), g)
  );
});
Ss.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ss.classNames = {
  fullWidth: os,
  zeroRight: ls
};
var YR = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function kR() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var l = YR();
  return l && n.setAttribute("nonce", l), n;
}
function XR(n, l) {
  n.styleSheet ? n.styleSheet.cssText = l : n.appendChild(document.createTextNode(l));
}
function KR(n) {
  var l = document.head || document.getElementsByTagName("head")[0];
  l.appendChild(n);
}
var QR = function() {
  var n = 0, l = null;
  return {
    add: function(a) {
      n == 0 && (l = kR()) && (XR(l, a), KR(l)), n++;
    },
    remove: function() {
      n--, !n && l && (l.parentNode && l.parentNode.removeChild(l), l = null);
    }
  };
}, ZR = function() {
  var n = QR();
  return function(l, a) {
    v.useEffect(function() {
      return n.add(l), function() {
        n.remove();
      };
    }, [l && a]);
  };
}, HS = function() {
  var n = ZR(), l = function(a) {
    var r = a.styles, s = a.dynamic;
    return n(r, s), null;
  };
  return l;
}, JR = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, $d = function(n) {
  return parseInt(n || "", 10) || 0;
}, WR = function(n) {
  var l = window.getComputedStyle(document.body), a = l[n === "padding" ? "paddingLeft" : "marginLeft"], r = l[n === "padding" ? "paddingTop" : "marginTop"], s = l[n === "padding" ? "paddingRight" : "marginRight"];
  return [$d(a), $d(r), $d(s)];
}, eT = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return JR;
  var l = WR(n), a = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: l[0],
    top: l[1],
    right: l[2],
    gap: Math.max(0, r - a + l[2] - l[0])
  };
}, tT = HS(), Jo = "data-scroll-locked", nT = function(n, l, a, r) {
  var s = n.left, f = n.top, d = n.right, g = n.gap;
  return a === void 0 && (a = "margin"), `
  .`.concat(PR, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(g, "px ").concat(r, `;
  }
  body[`).concat(Jo, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    l && "position: relative ".concat(r, ";"),
    a === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(f, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(g, "px ").concat(r, `;
    `),
    a === "padding" && "padding-right: ".concat(g, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(ls, ` {
    right: `).concat(g, "px ").concat(r, `;
  }
  
  .`).concat(os, ` {
    margin-right: `).concat(g, "px ").concat(r, `;
  }
  
  .`).concat(ls, " .").concat(ls, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(os, " .").concat(os, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Jo, `] {
    `).concat(UR, ": ").concat(g, `px;
  }
`);
}, b0 = function() {
  var n = parseInt(document.body.getAttribute(Jo) || "0", 10);
  return isFinite(n) ? n : 0;
}, iT = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Jo, (b0() + 1).toString()), function() {
      var n = b0() - 1;
      n <= 0 ? document.body.removeAttribute(Jo) : document.body.setAttribute(Jo, n.toString());
    };
  }, []);
}, lT = function(n) {
  var l = n.noRelative, a = n.noImportant, r = n.gapMode, s = r === void 0 ? "margin" : r;
  iT();
  var f = v.useMemo(function() {
    return eT(s);
  }, [s]);
  return v.createElement(tT, { styles: nT(f, !l, s, a ? "" : "!important") });
}, ng = !1;
if (typeof window < "u")
  try {
    var ku = Object.defineProperty({}, "passive", {
      get: function() {
        return ng = !0, !0;
      }
    });
    window.addEventListener("test", ku, ku), window.removeEventListener("test", ku, ku);
  } catch {
    ng = !1;
  }
var Xo = ng ? { passive: !1 } : !1, oT = function(n) {
  return n.tagName === "TEXTAREA";
}, PS = function(n, l) {
  if (!(n instanceof Element))
    return !1;
  var a = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    a[l] !== "hidden" && // contains scroll inside self
    !(a.overflowY === a.overflowX && !oT(n) && a[l] === "visible")
  );
}, aT = function(n) {
  return PS(n, "overflowY");
}, rT = function(n) {
  return PS(n, "overflowX");
}, w0 = function(n, l) {
  var a = l.ownerDocument, r = l;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var s = US(n, r);
    if (s) {
      var f = $S(n, r), d = f[1], g = f[2];
      if (d > g)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== a.body);
  return !1;
}, uT = function(n) {
  var l = n.scrollTop, a = n.scrollHeight, r = n.clientHeight;
  return [
    l,
    a,
    r
  ];
}, sT = function(n) {
  var l = n.scrollLeft, a = n.scrollWidth, r = n.clientWidth;
  return [
    l,
    a,
    r
  ];
}, US = function(n, l) {
  return n === "v" ? aT(l) : rT(l);
}, $S = function(n, l) {
  return n === "v" ? uT(l) : sT(l);
}, cT = function(n, l) {
  return n === "h" && l === "rtl" ? -1 : 1;
}, fT = function(n, l, a, r, s) {
  var f = cT(n, window.getComputedStyle(l).direction), d = f * r, g = a.target, p = l.contains(g), h = !1, b = d > 0, y = 0, S = 0;
  do {
    if (!g)
      break;
    var E = $S(n, g), _ = E[0], C = E[1], R = E[2], T = C - R - f * _;
    (_ || T) && US(n, g) && (y += T, S += _);
    var V = g.parentNode;
    g = V && V.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? V.host : V;
  } while (
    // portaled content
    !p && g !== document.body || // self content
    p && (l.contains(g) || l === g)
  );
  return (b && Math.abs(y) < 1 || !b && Math.abs(S) < 1) && (h = !0), h;
}, Xu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, C0 = function(n) {
  return [n.deltaX, n.deltaY];
}, E0 = function(n) {
  return n && "current" in n ? n.current : n;
}, dT = function(n, l) {
  return n[0] === l[0] && n[1] === l[1];
}, gT = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, pT = 0, Ko = [];
function mT(n) {
  var l = v.useRef([]), a = v.useRef([0, 0]), r = v.useRef(), s = v.useState(pT++)[0], f = v.useState(HS)[0], d = v.useRef(n);
  v.useEffect(function() {
    d.current = n;
  }, [n]), v.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var C = HR([n.lockRef.current], (n.shards || []).map(E0), !0).filter(Boolean);
      return C.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), C.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var g = v.useCallback(function(C, R) {
    if ("touches" in C && C.touches.length === 2 || C.type === "wheel" && C.ctrlKey)
      return !d.current.allowPinchZoom;
    var T = Xu(C), V = a.current, L = "deltaX" in C ? C.deltaX : V[0] - T[0], H = "deltaY" in C ? C.deltaY : V[1] - T[1], N, U = C.target, P = Math.abs(L) > Math.abs(H) ? "h" : "v";
    if ("touches" in C && P === "h" && U.type === "range")
      return !1;
    var G = window.getSelection(), Q = G && G.anchorNode, J = Q ? Q === U || Q.contains(U) : !1;
    if (J)
      return !1;
    var oe = w0(P, U);
    if (!oe)
      return !0;
    if (oe ? N = P : (N = P === "v" ? "h" : "v", oe = w0(P, U)), !oe)
      return !1;
    if (!r.current && "changedTouches" in C && (L || H) && (r.current = N), !N)
      return !0;
    var ie = r.current || N;
    return fT(ie, R, C, ie === "h" ? L : H);
  }, []), p = v.useCallback(function(C) {
    var R = C;
    if (!(!Ko.length || Ko[Ko.length - 1] !== f)) {
      var T = "deltaY" in R ? C0(R) : Xu(R), V = l.current.filter(function(N) {
        return N.name === R.type && (N.target === R.target || R.target === N.shadowParent) && dT(N.delta, T);
      })[0];
      if (V && V.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!V) {
        var L = (d.current.shards || []).map(E0).filter(Boolean).filter(function(N) {
          return N.contains(R.target);
        }), H = L.length > 0 ? g(R, L[0]) : !d.current.noIsolation;
        H && R.cancelable && R.preventDefault();
      }
    }
  }, []), h = v.useCallback(function(C, R, T, V) {
    var L = { name: C, delta: R, target: T, should: V, shadowParent: vT(T) };
    l.current.push(L), setTimeout(function() {
      l.current = l.current.filter(function(H) {
        return H !== L;
      });
    }, 1);
  }, []), b = v.useCallback(function(C) {
    a.current = Xu(C), r.current = void 0;
  }, []), y = v.useCallback(function(C) {
    h(C.type, C0(C), C.target, g(C, n.lockRef.current));
  }, []), S = v.useCallback(function(C) {
    h(C.type, Xu(C), C.target, g(C, n.lockRef.current));
  }, []);
  v.useEffect(function() {
    return Ko.push(f), n.setCallbacks({
      onScrollCapture: y,
      onWheelCapture: y,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", p, Xo), document.addEventListener("touchmove", p, Xo), document.addEventListener("touchstart", b, Xo), function() {
      Ko = Ko.filter(function(C) {
        return C !== f;
      }), document.removeEventListener("wheel", p, Xo), document.removeEventListener("touchmove", p, Xo), document.removeEventListener("touchstart", b, Xo);
    };
  }, []);
  var E = n.removeScrollBar, _ = n.inert;
  return v.createElement(
    v.Fragment,
    null,
    _ ? v.createElement(f, { styles: gT(s) }) : null,
    E ? v.createElement(lT, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function vT(n) {
  for (var l = null; n !== null; )
    n instanceof ShadowRoot && (l = n.host, n = n.host), n = n.parentNode;
  return l;
}
const hT = FR(LS, mT);
var xs = v.forwardRef(function(n, l) {
  return v.createElement(Ss, qn({}, n, { ref: l, sideCar: hT }));
});
xs.classNames = Ss.classNames;
var yT = function(n) {
  if (typeof document > "u")
    return null;
  var l = Array.isArray(n) ? n[0] : n;
  return l.ownerDocument.body;
}, Qo = /* @__PURE__ */ new WeakMap(), Ku = /* @__PURE__ */ new WeakMap(), Qu = {}, Vd = 0, VS = function(n) {
  return n && (n.host || VS(n.parentNode));
}, ST = function(n, l) {
  return l.map(function(a) {
    if (n.contains(a))
      return a;
    var r = VS(a);
    return r && n.contains(r) ? r : (console.error("aria-hidden", a, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(a) {
    return !!a;
  });
}, xT = function(n, l, a, r) {
  var s = ST(l, Array.isArray(n) ? n : [n]);
  Qu[a] || (Qu[a] = /* @__PURE__ */ new WeakMap());
  var f = Qu[a], d = [], g = /* @__PURE__ */ new Set(), p = new Set(s), h = function(y) {
    !y || g.has(y) || (g.add(y), h(y.parentNode));
  };
  s.forEach(h);
  var b = function(y) {
    !y || p.has(y) || Array.prototype.forEach.call(y.children, function(S) {
      if (g.has(S))
        b(S);
      else
        try {
          var E = S.getAttribute(r), _ = E !== null && E !== "false", C = (Qo.get(S) || 0) + 1, R = (f.get(S) || 0) + 1;
          Qo.set(S, C), f.set(S, R), d.push(S), C === 1 && _ && Ku.set(S, !0), R === 1 && S.setAttribute(a, "true"), _ || S.setAttribute(r, "true");
        } catch (T) {
          console.error("aria-hidden: cannot operate on ", S, T);
        }
    });
  };
  return b(l), g.clear(), Vd++, function() {
    d.forEach(function(y) {
      var S = Qo.get(y) - 1, E = f.get(y) - 1;
      Qo.set(y, S), f.set(y, E), S || (Ku.has(y) || y.removeAttribute(r), Ku.delete(y)), E || y.removeAttribute(a);
    }), Vd--, Vd || (Qo = /* @__PURE__ */ new WeakMap(), Qo = /* @__PURE__ */ new WeakMap(), Ku = /* @__PURE__ */ new WeakMap(), Qu = {});
  };
}, bT = function(n, l, a) {
  a === void 0 && (a = "data-aria-hidden");
  var r = Array.from(Array.isArray(n) ? n : [n]), s = yT(n);
  return s ? (r.push.apply(r, Array.from(s.querySelectorAll("[aria-live], script"))), xT(r, s, a, "aria-hidden")) : function() {
    return null;
  };
}, Ag = "Dialog", [IS, BS] = CS(Ag), [wT, Dn] = IS(Ag), GS = (n) => {
  const {
    __scopeDialog: l,
    children: a,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, g = v.useRef(null), p = v.useRef(null), [h = !1, b] = oR({
    prop: r,
    defaultProp: s,
    onChange: f
  });
  return /* @__PURE__ */ x.jsx(
    wT,
    {
      scope: l,
      triggerRef: g,
      contentRef: p,
      contentId: zd(),
      titleId: zd(),
      descriptionId: zd(),
      open: h,
      onOpenChange: b,
      onOpenToggle: v.useCallback(() => b((y) => !y), [b]),
      modal: d,
      children: a
    }
  );
};
GS.displayName = Ag;
var qS = "DialogTrigger", FS = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: a, ...r } = n, s = Dn(qS, a), f = Di(l, s.triggerRef);
    return /* @__PURE__ */ x.jsx(
      Ni.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.contentId,
        "data-state": Mg(s.open),
        ...r,
        ref: f,
        onClick: wi(n.onClick, s.onOpenToggle)
      }
    );
  }
);
FS.displayName = qS;
var Dg = "DialogPortal", [CT, YS] = IS(Dg, {
  forceMount: void 0
}), kS = (n) => {
  const { __scopeDialog: l, forceMount: a, children: r, container: s } = n, f = Dn(Dg, l);
  return /* @__PURE__ */ x.jsx(CT, { scope: l, forceMount: a, children: v.Children.map(r, (d) => /* @__PURE__ */ x.jsx(ys, { present: a || f.open, children: /* @__PURE__ */ x.jsx(MS, { asChild: !0, container: s, children: d }) })) });
};
kS.displayName = Dg;
var fs = "DialogOverlay", XS = v.forwardRef(
  (n, l) => {
    const a = YS(fs, n.__scopeDialog), { forceMount: r = a.forceMount, ...s } = n, f = Dn(fs, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ x.jsx(ys, { present: r || f.open, children: /* @__PURE__ */ x.jsx(_T, { ...s, ref: l }) }) : null;
  }
);
XS.displayName = fs;
var ET = /* @__PURE__ */ _S("DialogOverlay.RemoveScroll"), _T = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: a, ...r } = n, s = Dn(fs, a);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ x.jsx(xs, { as: ET, allowPinchZoom: !0, shards: [s.contentRef], children: /* @__PURE__ */ x.jsx(
        Ni.div,
        {
          "data-state": Mg(s.open),
          ...r,
          ref: l,
          style: { pointerEvents: "auto", ...r.style }
        }
      ) })
    );
  }
), kl = "DialogContent", KS = v.forwardRef(
  (n, l) => {
    const a = YS(kl, n.__scopeDialog), { forceMount: r = a.forceMount, ...s } = n, f = Dn(kl, n.__scopeDialog);
    return /* @__PURE__ */ x.jsx(ys, { present: r || f.open, children: f.modal ? /* @__PURE__ */ x.jsx(RT, { ...s, ref: l }) : /* @__PURE__ */ x.jsx(TT, { ...s, ref: l }) });
  }
);
KS.displayName = kl;
var RT = v.forwardRef(
  (n, l) => {
    const a = Dn(kl, n.__scopeDialog), r = v.useRef(null), s = Di(l, a.contentRef, r);
    return v.useEffect(() => {
      const f = r.current;
      if (f) return bT(f);
    }, []), /* @__PURE__ */ x.jsx(
      QS,
      {
        ...n,
        ref: s,
        trapFocus: a.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: wi(n.onCloseAutoFocus, (f) => {
          var d;
          f.preventDefault(), (d = a.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: wi(n.onPointerDownOutside, (f) => {
          const d = f.detail.originalEvent, g = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || g) && f.preventDefault();
        }),
        onFocusOutside: wi(
          n.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), TT = v.forwardRef(
  (n, l) => {
    const a = Dn(kl, n.__scopeDialog), r = v.useRef(!1), s = v.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      QS,
      {
        ...n,
        ref: l,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var d, g;
          (d = n.onCloseAutoFocus) == null || d.call(n, f), f.defaultPrevented || (r.current || (g = a.triggerRef.current) == null || g.focus(), f.preventDefault()), r.current = !1, s.current = !1;
        },
        onInteractOutside: (f) => {
          var p, h;
          (p = n.onInteractOutside) == null || p.call(n, f), f.defaultPrevented || (r.current = !0, f.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const d = f.target;
          ((h = a.triggerRef.current) == null ? void 0 : h.contains(d)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && s.current && f.preventDefault();
        }
      }
    );
  }
), QS = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: a, trapFocus: r, onOpenAutoFocus: s, onCloseAutoFocus: f, ...d } = n, g = Dn(kl, a), p = v.useRef(null), h = Di(l, p);
    return LR(), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        DS,
        {
          asChild: !0,
          loop: !0,
          trapped: r,
          onMountAutoFocus: s,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ x.jsx(
            OS,
            {
              role: "dialog",
              id: g.contentId,
              "aria-describedby": g.descriptionId,
              "aria-labelledby": g.titleId,
              "data-state": Mg(g.open),
              ...d,
              ref: h,
              onDismiss: () => g.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx(AT, { titleId: g.titleId }),
        /* @__PURE__ */ x.jsx(NT, { contentRef: p, descriptionId: g.descriptionId })
      ] })
    ] });
  }
), Ng = "DialogTitle", ZS = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: a, ...r } = n, s = Dn(Ng, a);
    return /* @__PURE__ */ x.jsx(Ni.h2, { id: s.titleId, ...r, ref: l });
  }
);
ZS.displayName = Ng;
var JS = "DialogDescription", WS = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: a, ...r } = n, s = Dn(JS, a);
    return /* @__PURE__ */ x.jsx(Ni.p, { id: s.descriptionId, ...r, ref: l });
  }
);
WS.displayName = JS;
var ex = "DialogClose", tx = v.forwardRef(
  (n, l) => {
    const { __scopeDialog: a, ...r } = n, s = Dn(ex, a);
    return /* @__PURE__ */ x.jsx(
      Ni.button,
      {
        type: "button",
        ...r,
        ref: l,
        onClick: wi(n.onClick, () => s.onOpenChange(!1))
      }
    );
  }
);
tx.displayName = ex;
function Mg(n) {
  return n ? "open" : "closed";
}
var nx = "DialogTitleWarning", [OT, ix] = tR(nx, {
  contentName: kl,
  titleName: Ng,
  docsSlug: "dialog"
}), AT = ({ titleId: n }) => {
  const l = ix(nx), a = `\`${l.contentName}\` requires a \`${l.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${l.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${l.docsSlug}`;
  return v.useEffect(() => {
    n && (document.getElementById(n) || console.error(a));
  }, [a, n]), null;
}, DT = "DialogDescriptionWarning", NT = ({ contentRef: n, descriptionId: l }) => {
  const r = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${ix(DT).contentName}}.`;
  return v.useEffect(() => {
    var f;
    const s = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    l && s && (document.getElementById(l) || console.warn(r));
  }, [r, n, l]), null;
}, MT = GS, zT = FS, jT = kS, LT = XS, HT = KS, PT = ZS, UT = WS, lx = tx, ox = "AlertDialog", [$T] = CS(ox, [
  BS
]), Mi = BS(), ax = (n) => {
  const { __scopeAlertDialog: l, ...a } = n, r = Mi(l);
  return /* @__PURE__ */ x.jsx(MT, { ...r, ...a, modal: !0 });
};
ax.displayName = ox;
var VT = "AlertDialogTrigger", IT = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: a, ...r } = n, s = Mi(a);
    return /* @__PURE__ */ x.jsx(zT, { ...s, ...r, ref: l });
  }
);
IT.displayName = VT;
var BT = "AlertDialogPortal", rx = (n) => {
  const { __scopeAlertDialog: l, ...a } = n, r = Mi(l);
  return /* @__PURE__ */ x.jsx(jT, { ...r, ...a });
};
rx.displayName = BT;
var GT = "AlertDialogOverlay", ux = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: a, ...r } = n, s = Mi(a);
    return /* @__PURE__ */ x.jsx(LT, { ...s, ...r, ref: l });
  }
);
ux.displayName = GT;
var Wo = "AlertDialogContent", [qT, FT] = $T(Wo), YT = /* @__PURE__ */ sR("AlertDialogContent"), sx = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: a, children: r, ...s } = n, f = Mi(a), d = v.useRef(null), g = Di(l, d), p = v.useRef(null);
    return /* @__PURE__ */ x.jsx(
      OT,
      {
        contentName: Wo,
        titleName: cx,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ x.jsx(qT, { scope: a, cancelRef: p, children: /* @__PURE__ */ x.jsxs(
          HT,
          {
            role: "alertdialog",
            ...f,
            ...s,
            ref: g,
            onOpenAutoFocus: wi(s.onOpenAutoFocus, (h) => {
              var b;
              h.preventDefault(), (b = p.current) == null || b.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (h) => h.preventDefault(),
            onInteractOutside: (h) => h.preventDefault(),
            children: [
              /* @__PURE__ */ x.jsx(YT, { children: r }),
              /* @__PURE__ */ x.jsx(KT, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
sx.displayName = Wo;
var cx = "AlertDialogTitle", fx = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: a, ...r } = n, s = Mi(a);
    return /* @__PURE__ */ x.jsx(PT, { ...s, ...r, ref: l });
  }
);
fx.displayName = cx;
var dx = "AlertDialogDescription", gx = v.forwardRef((n, l) => {
  const { __scopeAlertDialog: a, ...r } = n, s = Mi(a);
  return /* @__PURE__ */ x.jsx(UT, { ...s, ...r, ref: l });
});
gx.displayName = dx;
var kT = "AlertDialogAction", XT = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: a, ...r } = n, s = Mi(a);
    return /* @__PURE__ */ x.jsx(lx, { ...s, ...r, ref: l });
  }
);
XT.displayName = kT;
var px = "AlertDialogCancel", mx = v.forwardRef(
  (n, l) => {
    const { __scopeAlertDialog: a, ...r } = n, { cancelRef: s } = FT(px, a), f = Mi(a), d = Di(l, s);
    return /* @__PURE__ */ x.jsx(lx, { ...f, ...r, ref: d });
  }
);
mx.displayName = px;
var KT = ({ contentRef: n }) => {
  const l = `\`${Wo}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${Wo}\` by passing a \`${dx}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${Wo}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return v.useEffect(() => {
    var r;
    document.getElementById(
      (r = n.current) == null ? void 0 : r.getAttribute("aria-describedby")
    ) || console.warn(l);
  }, [l, n]), null;
}, QT = ax, ZT = rx, JT = ux, WT = sx, eO = mx, tO = fx, nO = gx, vx = !!(typeof window < "u" && window.document && window.document.createElement), iO = Object.defineProperty, la = (n, l) => iO(n, "name", { value: l, configurable: !0 });
function We(n, l, { checkForDefaultPrevented: a = !0 } = {}) {
  return /* @__PURE__ */ la(function(s) {
    if (n == null || n(s), a === !1 || !s || !s.defaultPrevented)
      return l == null ? void 0 : l(s);
  }, "handleEvent");
}
la(We, "composeEventHandlers");
function lO(n) {
  var l;
  if (!vx)
    throw new Error("Cannot access window outside of the DOM");
  return ((l = n == null ? void 0 : n.ownerDocument) == null ? void 0 : l.defaultView) ?? window;
}
la(lO, "getOwnerWindow");
function ig(n) {
  if (!vx)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
la(ig, "getOwnerDocument");
function hx(n, l = !1) {
  const { activeElement: a } = ig(n);
  if (!(a != null && a.nodeName))
    return null;
  if (yx(a) && a.contentDocument)
    return hx(a.contentDocument.body, l);
  if (l) {
    const r = a.getAttribute("aria-activedescendant");
    if (r) {
      const s = ig(a).getElementById(r);
      if (s)
        return s;
    }
  }
  return a;
}
la(hx, "getActiveElement");
function yx(n) {
  return n.tagName === "IFRAME";
}
la(yx, "isFrame");
var oO = Object.defineProperty, zg = (n, l) => oO(n, "name", { value: l, configurable: !0 });
function lg(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
zg(lg, "setRef");
function Sx(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = lg(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : lg(n[s], null);
        }
      };
  };
}
zg(Sx, "composeRefs");
function bs(...n) {
  return v.useCallback(Sx(...n), n);
}
zg(bs, "useComposedRefs");
var aO = Object.defineProperty, vn = (n, l) => aO(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function rO(n, l) {
  const a = v.createContext(l);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ vn((f) => {
    const { children: d, ...g } = f, p = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, p = v.useContext(a);
    if (p) return p;
    if (l !== void 0) return l;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return vn(s, "useContext"), [r, s];
}
vn(rO, "createContext");
// @__NO_SIDE_EFFECTS__
function xx(n, l = []) {
  let a = [];
  function r(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const h = /* @__PURE__ */ vn((y) => {
      var T;
      const { scope: S, children: E, ..._ } = y, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(C.Provider, { value: R, children: E });
    }, "Provider");
    h.displayName = f + "Provider";
    function b(y, S, E = {}) {
      var T;
      const { optional: _ = !1 } = E, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useContext(C);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${y}\` must be used within \`${f}\``);
    }
    return vn(b, "useContext"), [h, b];
  }
  vn(r, "createContext");
  const s = /* @__PURE__ */ vn(() => {
    const f = a.map((d) => v.createContext(d));
    return /* @__PURE__ */ vn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [r, bx(s, ...l)];
}
vn(xx, "createContextScope");
function bx(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const a = /* @__PURE__ */ vn(() => {
    const r = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ vn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: h }) => {
        const y = p(f)[`__scope${h}`];
        return { ...g, ...y };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = l.scopeName, a;
}
vn(bx, "composeContextScopes");
var nt = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, uO = Object.defineProperty, sO = (n, l) => uO(n, "name", { value: l, configurable: !0 }), cO = It[" useId ".trim().toString()] || (() => {
}), fO = 0;
function na(n) {
  const [l, a] = v.useState(cO());
  return nt(() => {
    n || a((r) => r ?? String(fO++));
  }, [n]), n || (l ? `radix-${l}` : "");
}
sO(na, "useId");
var dO = Object.defineProperty, gO = (n, l) => dO(n, "name", { value: l, configurable: !0 }), _0 = It[" useEffectEvent ".trim().toString()], R0 = It[" useInsertionEffect ".trim().toString()];
function wx(n) {
  if (typeof _0 == "function")
    return _0(n);
  const l = v.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof R0 == "function" ? R0(() => {
    l.current = n;
  }) : nt(() => {
    l.current = n;
  }), v.useMemo(() => ((...a) => {
    var r;
    return (r = l.current) == null ? void 0 : r.call(l, ...a);
  }), []);
}
gO(wx, "useEffectEvent");
var pO = Object.defineProperty, cr = (n, l) => pO(n, "name", { value: l, configurable: !0 }), mO = It[" useInsertionEffect ".trim().toString()] || nt;
function ds({
  prop: n,
  defaultProp: l,
  onChange: a = /* @__PURE__ */ cr(() => {
  }, "onChange"),
  caller: r
}) {
  const [s, f, d] = Cx({
    defaultProp: l,
    onChange: a
  }), g = n !== void 0, p = g ? n : s, h = v.useCallback(
    (b) => {
      var y;
      if (g) {
        const S = Ex(b) ? b(n) : b;
        S !== n && ((y = d.current) == null || y.call(d, S));
      } else
        f(b);
    },
    [g, n, f, d]
  );
  return [p, h];
}
cr(ds, "useControllableState");
function Cx({
  defaultProp: n,
  onChange: l
}) {
  const [a, r] = v.useState(n), s = v.useRef(a), f = v.useRef(l);
  return mO(() => {
    f.current = l;
  }, [l]), v.useEffect(() => {
    var d;
    s.current !== a && ((d = f.current) == null || d.call(f, a), s.current = a);
  }, [a, s]), [a, r, f];
}
cr(Cx, "useUncontrolledState");
function Ex(n) {
  return typeof n == "function";
}
cr(Ex, "isFunction");
var T0 = Symbol("RADIX:SYNC_STATE");
function vO(n, l, a, r) {
  const { prop: s, defaultProp: f, onChange: d, caller: g } = l, p = s !== void 0, h = wx(d), b = [{ ...a, state: f }];
  r && b.push(r);
  const [y, S] = v.useReducer(
    (R, T) => {
      if (T.type === T0)
        return { ...R, state: T.state };
      const V = n(R, T);
      return p && !Object.is(V.state, R.state) && h(V.state), V;
    },
    ...b
  ), E = y.state, _ = v.useRef(E);
  v.useEffect(() => {
    _.current !== E && (_.current = E, p || h(E));
  }, [E, _, p]);
  const C = v.useMemo(() => s !== void 0 ? { ...y, state: s } : y, [y, s]);
  return v.useEffect(() => {
    p && !Object.is(s, y.state) && S({ type: T0, state: s });
  }, [s, y.state, p]), [C, S];
}
cr(vO, "useControllableStateReducer");
var hO = Object.defineProperty, jg = (n, l) => hO(n, "name", { value: l, configurable: !0 });
function og(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
jg(og, "setRef");
function _x(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = og(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : og(n[s], null);
        }
      };
  };
}
jg(_x, "composeRefs");
function Lg(...n) {
  return v.useCallback(_x(...n), n);
}
jg(Lg, "useComposedRefs");
var yO = Object.defineProperty, Rx = (n, l) => yO(n, "name", { value: l, configurable: !0 });
function SO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
Rx(SO, "isFunction");
function Tx(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
Rx(Tx, "isPromiseLike");
var xO = Object.defineProperty, Ox = (n, l) => xO(n, "name", { value: l, configurable: !0 }), O0 = It[" use ".trim().toString()], bO = Symbol.for("react.lazy");
function zi(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === bO && "_payload" in n && Tx(n._payload);
}
Ox(zi, "isLazyComponent");
function yl(n) {
  let l = n;
  for (; zi(l) && typeof O0 == "function"; )
    l = O0(l._payload);
  return l;
}
Ox(yl, "useUnwrappedLazy");
var wO = Object.defineProperty, Kn = (n, l) => wO(n, "name", { value: l, configurable: !0 }), A0 = It[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ax(n) {
  const l = v.forwardRef((a, r) => {
    let { children: s, ...f } = a, d = null, g = !1;
    const p = [];
    s = yl(s), v.Children.forEach(s, (S) => {
      var E;
      if (zx(S)) {
        g = !0;
        const _ = S;
        let C = "child" in _.props ? _.props.child : _.props.children;
        for (; zi(C) && typeof A0 == "function"; )
          C = A0(C._payload);
        d = EO(_, C), p.push((E = d == null ? void 0 : d.props) == null ? void 0 : E.children);
      } else
        p.push(S);
    }), d ? d = v.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const h = d ? Mx(d) : void 0, b = Lg(r, h);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? RO(n) : _O(n)
        );
      return s;
    }
    const y = Nx(f, d.props ?? {});
    return d.type !== v.Fragment && (y.ref = r ? b : h), v.cloneElement(d, y);
  });
  return l.displayName = `${n}.Slot`, l;
}
Kn(Ax, "createSlot");
var Dx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function CO(n) {
  const l = /* @__PURE__ */ Kn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Dx, l;
}
Kn(CO, "createSlottable");
var EO = /* @__PURE__ */ Kn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function Nx(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      const p = f(...g);
      return s(...g), p;
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" ? a[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = jx(f, s));
  }
  return { ...n, ...a };
}
Kn(Nx, "mergeProps");
function Mx(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Kn(Mx, "getElementRef");
function zx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Dx;
}
Kn(zx, "isSlottable");
function jx(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Kn(jx, "concatAriaDescribedby");
var _O = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), RO = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), TO = Object.defineProperty, OO = (n, l) => TO(n, "name", { value: l, configurable: !0 }), AO = [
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
], DO = AO.reduce((n, l) => {
  const a = /* @__PURE__ */ Ax(`Primitive.${l}`), r = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, p = d ? a : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${l}`, { ...n, [l]: r };
}, {});
function Lx(n, l) {
  n && on.flushSync(() => n.dispatchEvent(l));
}
OO(Lx, "dispatchDiscreteCustomEvent");
var NO = Object.defineProperty, MO = (n, l) => NO(n, "name", { value: l, configurable: !0 }), D0 = It[" useInsertionEffect ".trim().toString()];
function Yn(n) {
  const l = v.useRef(n);
  return typeof D0 == "function" ? D0(() => {
    l.current = n;
  }) : nt(() => {
    l.current = n;
  }), v.useMemo(() => ((...a) => {
    var r;
    return (r = l.current) == null ? void 0 : r.call(l, ...a);
  }), []);
}
MO(Yn, "useCallbackRef");
var zO = Object.defineProperty, ct = (n, l) => zO(n, "name", { value: l, configurable: !0 }), ag = "dismissableLayer.update", jO = "dismissableLayer.pointerDownOutside", LO = "dismissableLayer.focusOutside", N0, Hx = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Px = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ct(function(l, a) {
    const {
      disableOutsidePointerEvents: r = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: g,
      onInteractOutside: p,
      onDismiss: h,
      ...b
    } = l, y = v.useContext(Hx), [S, E] = v.useState(null), _ = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, C] = v.useState({}), R = Lg(a, E), T = Array.from(y.layers), [V] = [
      ...y.layersWithOutsidePointerEventsDisabled
    ].slice(-1), L = V ? T.indexOf(V) : -1, H = S ? T.indexOf(S) : -1, N = y.layersWithOutsidePointerEventsDisabled.size > 0 || r, U = H >= L, P = v.useRef(!1), G = $x(
      (ie) => {
        d == null || d(ie), p == null || p(ie), ie.defaultPrevented || h == null || h();
      },
      {
        ownerDocument: _,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: P,
        dismissableSurfaces: y.dismissableSurfaces,
        shouldHandlePointerDownOutside: v.useCallback(
          (ie) => {
            if (!(ie instanceof Node))
              return !1;
            const fe = [...y.branches].some(
              (ge) => ge.contains(ie)
            );
            return U && !fe;
          },
          [y.branches, U]
        )
      }
    ), Q = Vx((ie) => {
      if (s && P.current)
        return;
      const fe = ie.target;
      [...y.branches].some((pe) => pe.contains(fe)) || (g == null || g(ie), p == null || p(ie), ie.defaultPrevented || h == null || h());
    }, _), J = S ? H === T.length - 1 : !1, oe = Yn((ie) => {
      ie.key === "Escape" && (ie.isComposing || ie.keyCode === 229 || (f == null || f(ie), !ie.defaultPrevented && h && (ie.preventDefault(), h())));
    });
    return v.useEffect(() => {
      if (J)
        return _.addEventListener("keydown", oe, { capture: !0 }), () => _.removeEventListener("keydown", oe, { capture: !0 });
    }, [_, J, oe]), v.useEffect(() => {
      if (S)
        return r && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (N0 = _.body.style.pointerEvents, _.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(S)), y.layers.add(S), rg(), () => {
          r && (y.layersWithOutsidePointerEventsDisabled.delete(S), y.layersWithOutsidePointerEventsDisabled.size === 0 && (_.body.style.pointerEvents = N0));
        };
    }, [S, _, r, y]), v.useEffect(() => () => {
      S && (y.layers.delete(S), y.layersWithOutsidePointerEventsDisabled.delete(S), rg());
    }, [S, y]), v.useEffect(() => {
      const ie = /* @__PURE__ */ ct(() => C({}), "handleUpdate");
      return document.addEventListener(ag, ie), () => document.removeEventListener(ag, ie);
    }, []), /* @__PURE__ */ x.jsx(
      DO.div,
      {
        ...b,
        ref: R,
        style: {
          pointerEvents: N ? U ? "auto" : "none" : void 0,
          ...l.style
        },
        onFocusCapture: We(l.onFocusCapture, Q.onFocusCapture),
        onBlurCapture: We(l.onBlurCapture, Q.onBlurCapture),
        onPointerDownCapture: We(
          l.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), M0 = /* @__PURE__ */ ct(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function Ux() {
  const n = v.useContext(Hx), [l, a] = v.useState(null);
  return v.useEffect(() => {
    if (l)
      return n.dismissableSurfaces.add(l), l.addEventListener("click", M0), () => {
        n.dismissableSurfaces.delete(l), l.removeEventListener("click", M0);
      };
  }, [l, n.dismissableSurfaces]), a;
}
ct(Ux, "useDismissableLayerSurface");
var HO = /* @__PURE__ */ ct(() => !0, "IS_TRUE");
function $x(n, l) {
  const {
    ownerDocument: a = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = HO
  } = l, g = Yn(n), p = v.useRef(!1), h = v.useRef(!1), b = v.useRef(/* @__PURE__ */ new Map()), y = v.useRef((S) => {
  });
  return v.useEffect(() => {
    let S = !0;
    const E = /* @__PURE__ */ new Set();
    function _() {
      h.current = !1, s.current = !1, b.current.clear();
    }
    ct(_, "resetOutsideInteraction");
    function C() {
      return Array.from(b.current.values()).some(Boolean);
    }
    ct(C, "isOutsideInteractionIntercepted");
    function R(N) {
      if (!h.current)
        return;
      const U = N.target;
      if (U instanceof Node && [...f].some((G) => G.contains(U)) || b.current.set(N.type, !0), N.type === "click") {
        const G = window.setTimeout(() => {
          E.delete(G), h.current && y.current(N);
        }, 0);
        E.add(G);
      }
    }
    ct(R, "handleInteractionCapture");
    function T(N) {
      h.current && b.current.set(N.type, !1);
    }
    ct(T, "handleInteractionBubble");
    const V = /* @__PURE__ */ ct((N) => {
      if (N.target && !p.current) {
        let U = function() {
          a.removeEventListener("click", y.current);
          const G = C();
          _(), G || Hg(
            jO,
            g,
            P,
            { discrete: !0 }
          );
        };
        if (ct(U, "handleAndDispatchPointerDownOutsideEvent"), !d(N.target)) {
          a.removeEventListener("click", y.current), _(), p.current = !1;
          return;
        }
        const P = { originalEvent: N };
        h.current = !0, s.current = r && N.button === 0, b.current.clear(), !r || N.button !== 0 ? U() : (a.removeEventListener("click", y.current), y.current = (G) => {
          if (G.isTrusted) {
            U();
            return;
          }
          queueMicrotask(() => {
            S && h.current && U();
          });
        }, a.addEventListener("click", y.current, { once: !0 }));
      } else
        a.removeEventListener("click", y.current), _();
      p.current = !1;
    }, "handlePointerDown"), L = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const N of L)
      a.addEventListener(N, R, !0), a.addEventListener(N, T);
    const H = window.setTimeout(() => {
      E.delete(H), a.addEventListener("pointerdown", V);
    }, 0);
    return E.add(H), () => {
      S = !1, _();
      for (const N of E)
        window.clearTimeout(N);
      a.removeEventListener("pointerdown", V), a.removeEventListener("click", y.current);
      for (const N of L)
        a.removeEventListener(N, R, !0), a.removeEventListener(N, T);
    };
  }, [
    a,
    g,
    r,
    s,
    f,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ ct(() => p.current = !0, "onPointerDownCapture")
  };
}
ct($x, "usePointerDownOutside");
function Vx(n, l = globalThis == null ? void 0 : globalThis.document) {
  const a = Yn(n), r = v.useRef(!1);
  return v.useEffect(() => {
    const s = /* @__PURE__ */ ct((f) => {
      f.target && !r.current && Hg(LO, a, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return l.addEventListener("focusin", s), () => l.removeEventListener("focusin", s);
  }, [l, a]), {
    onFocusCapture: /* @__PURE__ */ ct(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ct(() => r.current = !1, "onBlurCapture")
  };
}
ct(Vx, "useFocusOutside");
function rg() {
  const n = new CustomEvent(ag);
  document.dispatchEvent(n);
}
ct(rg, "dispatchUpdate");
function Hg(n, l, a, { discrete: r }) {
  const s = a.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: a });
  l && s.addEventListener(n, l, { once: !0 }), r ? Lx(s, f) : s.dispatchEvent(f);
}
ct(Hg, "handleAndDispatchCustomEvent");
var PO = Object.defineProperty, Pg = (n, l) => PO(n, "name", { value: l, configurable: !0 });
function ug(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Pg(ug, "setRef");
function Ix(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = ug(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : ug(n[s], null);
        }
      };
  };
}
Pg(Ix, "composeRefs");
function Ug(...n) {
  return v.useCallback(Ix(...n), n);
}
Pg(Ug, "useComposedRefs");
var UO = Object.defineProperty, Qn = (n, l) => UO(n, "name", { value: l, configurable: !0 }), z0 = It[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Bx(n) {
  const l = v.forwardRef((a, r) => {
    let { children: s, ...f } = a, d = null, g = !1;
    const p = [];
    s = yl(s), v.Children.forEach(s, (S) => {
      var E;
      if (Yx(S)) {
        g = !0;
        const _ = S;
        let C = "child" in _.props ? _.props.child : _.props.children;
        for (; zi(C) && typeof z0 == "function"; )
          C = z0(C._payload);
        d = VO(_, C), p.push((E = d == null ? void 0 : d.props) == null ? void 0 : E.children);
      } else
        p.push(S);
    }), d ? d = v.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const h = d ? Fx(d) : void 0, b = Ug(r, h);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? BO(n) : IO(n)
        );
      return s;
    }
    const y = qx(f, d.props ?? {});
    return d.type !== v.Fragment && (y.ref = r ? b : h), v.cloneElement(d, y);
  });
  return l.displayName = `${n}.Slot`, l;
}
Qn(Bx, "createSlot");
var Gx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function $O(n) {
  const l = /* @__PURE__ */ Qn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Gx, l;
}
Qn($O, "createSlottable");
var VO = /* @__PURE__ */ Qn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function qx(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      const p = f(...g);
      return s(...g), p;
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" ? a[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = kx(f, s));
  }
  return { ...n, ...a };
}
Qn(qx, "mergeProps");
function Fx(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Qn(Fx, "getElementRef");
function Yx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Gx;
}
Qn(Yx, "isSlottable");
function kx(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Qn(kx, "concatAriaDescribedby");
var IO = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), BO = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), GO = Object.defineProperty, qO = (n, l) => GO(n, "name", { value: l, configurable: !0 }), FO = [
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
], YO = FO.reduce((n, l) => {
  const a = /* @__PURE__ */ Bx(`Primitive.${l}`), r = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, p = d ? a : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${l}`, { ...n, [l]: r };
}, {});
function kO(n, l) {
  n && on.flushSync(() => n.dispatchEvent(l));
}
qO(kO, "dispatchDiscreteCustomEvent");
var XO = Object.defineProperty, rt = (n, l) => XO(n, "name", { value: l, configurable: !0 }), Id = "focusScope.autoFocusOnMount", Bd = "focusScope.autoFocusOnUnmount", j0 = { bubbles: !1, cancelable: !0 }, Xx = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ rt(function(l, a) {
    const {
      loop: r = !1,
      trapped: s = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: g,
      ...p
    } = l, [h, b] = v.useState(null), y = Yn(d), S = Yn(g), E = v.useRef(null), _ = Ug(a, b), C = v.useRef(f);
    v.useEffect(() => {
      C.current = f;
    });
    const R = v.useCallback(
      (L) => {
        if (!L)
          return !1;
        if (h != null && h.contains(L))
          return !0;
        const H = C.current;
        return H ? H.some((N) => N.contains(L)) : !1;
      },
      [h]
    ), T = v.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    v.useEffect(() => {
      if (!s)
        return;
      function L(P) {
        if (T.paused || !h)
          return;
        const G = P.target;
        R(G) ? E.current = G : bi(E.current, { select: !0 });
      }
      rt(L, "handleFocusIn");
      function H(P) {
        if (T.paused || !h)
          return;
        const G = P.relatedTarget;
        G !== null && (R(G) || bi(E.current, { select: !0 }));
      }
      rt(H, "handleFocusOut");
      function N(P) {
        if (document.activeElement === document.body && !R(E.current)) {
          for (const Q of P)
            if (Q.removedNodes.length > 0) {
              bi(h);
              return;
            }
        }
      }
      rt(N, "handleMutations"), document.addEventListener("focusin", L), document.addEventListener("focusout", H);
      const U = new MutationObserver(N);
      return h && U.observe(h, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", L), document.removeEventListener("focusout", H), U.disconnect();
      };
    }, [s, h, T.paused, R]), v.useEffect(() => {
      if (h) {
        L0.add(T);
        const L = document.activeElement;
        if (!h.contains(L)) {
          const N = new CustomEvent(Id, j0);
          h.addEventListener(Id, y), h.dispatchEvent(N), N.defaultPrevented || (Jx(ib($g(h)), { select: !0 }), document.activeElement === L && bi(h));
        }
        return () => {
          h.removeEventListener(Id, y);
          const N = h.ownerDocument, U = CustomEvent;
          setTimeout(() => {
            const P = new U(Bd, j0);
            h.addEventListener(Bd, S), h.dispatchEvent(P), P.defaultPrevented || bi(L ?? N.body, { select: !0 }), h.removeEventListener(Bd, S), L0.remove(T);
          }, 0);
        };
      }
    }, [h, y, S, T]);
    const V = v.useCallback(
      (L) => {
        if (!r && !s || T.paused || L.nativeEvent.isComposing || L.keyCode === 229)
          return;
        const H = L.key === "Tab" && !L.altKey && !L.ctrlKey && !L.metaKey, N = document.activeElement;
        if (H && N) {
          const U = L.currentTarget, [P, G] = Wx(U);
          P && G ? !L.shiftKey && N === G ? (L.preventDefault(), r && bi(P, { select: !0 })) : L.shiftKey && N === P && (L.preventDefault(), r && bi(G, { select: !0 })) : N === U && L.preventDefault();
        }
      },
      [r, s, T.paused]
    );
    return /* @__PURE__ */ x.jsx(YO.div, { tabIndex: -1, ...p, ref: _, onKeyDown: V });
  }, "FocusScope")
), Kx = v.createContext(null);
function Qx({ registry: n, children: l }) {
  return n ? /* @__PURE__ */ x.jsx(Kx.Provider, { value: n, children: l }) : l;
}
rt(Qx, "FocusScopeBranchProvider");
function Zx() {
  const [n, l] = v.useState([]), a = v.useMemo(
    () => ({
      add: /* @__PURE__ */ rt((r) => l((s) => s.includes(r) ? s : [...s, r]), "add"),
      remove: /* @__PURE__ */ rt((r) => l((s) => s.filter((f) => f !== r)), "remove")
    }),
    []
  );
  return { nodes: n, registry: a };
}
rt(Zx, "useFocusScopeBranchRegistry");
function KO(n) {
  const l = v.useContext(Kx);
  v.useEffect(() => {
    if (!(!n || !l))
      return l.add(n), () => l.remove(n);
  }, [n, l]);
}
rt(KO, "useFocusScopeBranch");
function Jx(n, { select: l = !1 } = {}) {
  const a = document.activeElement;
  for (const r of n)
    if (bi(r, { select: l }), document.activeElement !== a) return;
}
rt(Jx, "focusFirst");
function Wx(n) {
  const l = $g(n), a = sg(l, n), r = sg(l.reverse(), n);
  return [a, r];
}
rt(Wx, "getTabbableEdges");
function $g(n) {
  const l = [], r = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ rt((s) => {
      const f = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || f ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; r.nextNode(); )
    l.push(r.currentNode);
  return l;
}
rt($g, "getTabbableCandidates");
function sg(n, l) {
  const a = typeof l.checkVisibility == "function" && l.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of n)
    if (!(a ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : eb(r, { upTo: l })))
      return r;
}
rt(sg, "findVisible");
function eb(n, { upTo: l }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (l !== void 0 && n === l) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
rt(eb, "isHidden");
function tb(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
rt(tb, "isSelectableInput");
function bi(n, { select: l = !1 } = {}) {
  if (n && n.focus) {
    const r = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== r && tb(n) && l && n.select();
  }
}
rt(bi, "focus");
var L0 = nb();
function nb() {
  let n = [];
  return {
    add(l) {
      const a = n[0];
      l !== a && (a == null || a.pause()), n = cg(n, l), n.unshift(l);
    },
    remove(l) {
      var a;
      n = cg(n, l), (a = n[0]) == null || a.resume();
    }
  };
}
rt(nb, "createFocusScopesStack");
function cg(n, l) {
  const a = [...n], r = a.indexOf(l);
  return r !== -1 && a.splice(r, 1), a;
}
rt(cg, "arrayRemove");
function ib(n) {
  return n.filter((l) => l.tagName !== "A");
}
rt(ib, "removeLinks");
var QO = Object.defineProperty, Vg = (n, l) => QO(n, "name", { value: l, configurable: !0 });
function fg(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Vg(fg, "setRef");
function lb(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = fg(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : fg(n[s], null);
        }
      };
  };
}
Vg(lb, "composeRefs");
function ob(...n) {
  return v.useCallback(lb(...n), n);
}
Vg(ob, "useComposedRefs");
var ZO = Object.defineProperty, Zn = (n, l) => ZO(n, "name", { value: l, configurable: !0 }), H0 = It[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ab(n) {
  const l = v.forwardRef((a, r) => {
    let { children: s, ...f } = a, d = null, g = !1;
    const p = [];
    s = yl(s), v.Children.forEach(s, (S) => {
      var E;
      if (cb(S)) {
        g = !0;
        const _ = S;
        let C = "child" in _.props ? _.props.child : _.props.children;
        for (; zi(C) && typeof H0 == "function"; )
          C = H0(C._payload);
        d = WO(_, C), p.push((E = d == null ? void 0 : d.props) == null ? void 0 : E.children);
      } else
        p.push(S);
    }), d ? d = v.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const h = d ? sb(d) : void 0, b = ob(r, h);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? tA(n) : eA(n)
        );
      return s;
    }
    const y = ub(f, d.props ?? {});
    return d.type !== v.Fragment && (y.ref = r ? b : h), v.cloneElement(d, y);
  });
  return l.displayName = `${n}.Slot`, l;
}
Zn(ab, "createSlot");
var rb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function JO(n) {
  const l = /* @__PURE__ */ Zn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = rb, l;
}
Zn(JO, "createSlottable");
var WO = /* @__PURE__ */ Zn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function ub(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      const p = f(...g);
      return s(...g), p;
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" ? a[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = fb(f, s));
  }
  return { ...n, ...a };
}
Zn(ub, "mergeProps");
function sb(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Zn(sb, "getElementRef");
function cb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === rb;
}
Zn(cb, "isSlottable");
function fb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Zn(fb, "concatAriaDescribedby");
var eA = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), tA = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), nA = Object.defineProperty, iA = (n, l) => nA(n, "name", { value: l, configurable: !0 }), lA = [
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
], oA = lA.reduce((n, l) => {
  const a = /* @__PURE__ */ ab(`Primitive.${l}`), r = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, p = d ? a : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${l}`, { ...n, [l]: r };
}, {});
function aA(n, l) {
  n && on.flushSync(() => n.dispatchEvent(l));
}
iA(aA, "dispatchDiscreteCustomEvent");
var rA = Object.defineProperty, uA = (n, l) => rA(n, "name", { value: l, configurable: !0 }), db = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ uA(function(l, a) {
    var p;
    const { container: r, ...s } = l, [f, d] = v.useState(!1);
    nt(() => d(!0), []);
    const g = r || f && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return g ? on.createPortal(/* @__PURE__ */ x.jsx(oA.div, { ...s, ref: a }), g) : null;
  }, "Portal")
), sA = Object.defineProperty, Ti = (n, l) => sA(n, "name", { value: l, configurable: !0 });
function gb(n, l) {
  return v.useReducer((a, r) => l[a][r] ?? a, n);
}
Ti(gb, "useStateMachine");
var ws = /* @__PURE__ */ Ti((n) => {
  const { present: l, children: a } = n, r = pb(l), s = typeof a == "function" ? a({ present: r.isPresent }) : v.Children.only(a), f = mb(r.ref, vb(s));
  return typeof a == "function" || r.isPresent ? v.cloneElement(s, { ref: f }) : null;
}, "Presence");
function pb(n) {
  const [l, a] = v.useState(), r = v.useRef(null), s = v.useRef(n), f = v.useRef("none"), d = v.useRef(void 0), g = n ? "mounted" : "unmounted", [p, h] = gb(g, {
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
  return v.useEffect(() => {
    p === "mounted" ? (f.current = d.current ?? Zo(r.current), d.current = void 0) : f.current = "none";
  }, [p]), nt(() => {
    const b = r.current, y = s.current;
    if (y !== n) {
      const E = f.current, _ = Zo(b);
      n ? (d.current = _, h("MOUNT")) : _ === "none" || (b == null ? void 0 : b.display) === "none" ? h("UNMOUNT") : h(y && E !== _ ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, h]), nt(() => {
    if (l) {
      let b;
      const y = l.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ Ti((_) => {
        const R = Zo(r.current).includes(CSS.escape(_.animationName));
        if (_.target === l && R && (h("ANIMATION_END"), !s.current)) {
          const T = l.style.animationFillMode;
          l.style.animationFillMode = "forwards", b = y.setTimeout(() => {
            l.style.animationFillMode === "forwards" && (l.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), E = /* @__PURE__ */ Ti((_) => {
        _.target === l && (f.current = Zo(r.current));
      }, "handleAnimationStart");
      return l.addEventListener("animationstart", E), l.addEventListener("animationcancel", S), l.addEventListener("animationend", S), () => {
        y.clearTimeout(b), l.removeEventListener("animationstart", E), l.removeEventListener("animationcancel", S), l.removeEventListener("animationend", S);
      };
    } else
      h("ANIMATION_END");
  }, [l, h]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: v.useCallback((b) => {
      if (b) {
        const y = getComputedStyle(b);
        r.current = y, d.current = Zo(y);
      } else
        r.current = null;
      a(b);
    }, [])
  };
}
Ti(pb, "usePresence");
function dg(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Ti(dg, "setRef");
function mb(...n) {
  const l = v.useRef(n);
  return l.current = n, v.useCallback((a) => {
    const r = l.current;
    let s = !1;
    const f = r.map((d) => {
      const g = dg(d, a);
      return !s && typeof g == "function" && (s = !0), g;
    });
    if (s)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const g = f[d];
          typeof g == "function" ? g() : dg(r[d], null);
        }
      };
  }, []);
}
Ti(mb, "useStableComposedRefs");
function Zo(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
Ti(Zo, "getAnimationName");
function vb(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Ti(vb, "getElementRef");
var cA = Object.defineProperty, Jn = (n, l) => cA(n, "name", { value: l, configurable: !0 }), P0 = It[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ig(n) {
  const l = v.forwardRef((a, r) => {
    let { children: s, ...f } = a, d = null, g = !1;
    const p = [];
    s = yl(s), v.Children.forEach(s, (S) => {
      var E;
      if (xb(S)) {
        g = !0;
        const _ = S;
        let C = "child" in _.props ? _.props.child : _.props.children;
        for (; zi(C) && typeof P0 == "function"; )
          C = P0(C._payload);
        d = dA(_, C), p.push((E = d == null ? void 0 : d.props) == null ? void 0 : E.children);
      } else
        p.push(S);
    }), d ? d = v.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const h = d ? Sb(d) : void 0, b = bs(r, h);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? pA(n) : gA(n)
        );
      return s;
    }
    const y = yb(f, d.props ?? {});
    return d.type !== v.Fragment && (y.ref = r ? b : h), v.cloneElement(d, y);
  });
  return l.displayName = `${n}.Slot`, l;
}
Jn(Ig, "createSlot");
var hb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function fA(n) {
  const l = /* @__PURE__ */ Jn((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = hb, l;
}
Jn(fA, "createSlottable");
var dA = /* @__PURE__ */ Jn((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function yb(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      const p = f(...g);
      return s(...g), p;
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" ? a[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = bb(f, s));
  }
  return { ...n, ...a };
}
Jn(yb, "mergeProps");
function Sb(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
Jn(Sb, "getElementRef");
function xb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === hb;
}
Jn(xb, "isSlottable");
function bb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Jn(bb, "concatAriaDescribedby");
var gA = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), pA = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), mA = Object.defineProperty, vA = (n, l) => mA(n, "name", { value: l, configurable: !0 }), hA = [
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
], Cs = hA.reduce((n, l) => {
  const a = /* @__PURE__ */ Ig(`Primitive.${l}`), r = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, p = d ? a : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${l}`, { ...n, [l]: r };
}, {});
function yA(n, l) {
  n && on.flushSync(() => n.dispatchEvent(l));
}
vA(yA, "dispatchDiscreteCustomEvent");
var SA = Object.defineProperty, Bg = (n, l) => SA(n, "name", { value: l, configurable: !0 }), Zu = 0, Gn = null;
function xA(n) {
  return Es(), n.children;
}
Bg(xA, "FocusGuards");
function Es() {
  v.useEffect(() => {
    Gn || (Gn = { start: gg(), end: gg() });
    const { start: n, end: l } = Gn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== l && document.body.insertAdjacentElement("beforeend", l), Zu++, () => {
      Zu === 1 && (Gn == null || Gn.start.remove(), Gn == null || Gn.end.remove(), Gn = null), Zu = Math.max(0, Zu - 1);
    };
  }, []);
}
Bg(Es, "useFocusGuards");
function gg() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
Bg(gg, "createFocusGuard");
var bA = Object.defineProperty, ji = (n, l) => bA(n, "name", { value: l, configurable: !0 }), ir = /* @__PURE__ */ new WeakMap(), Ju = /* @__PURE__ */ new WeakMap(), Gd = 0, qd = /* @__PURE__ */ new Map(), wA = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), CA = "[aria-live], [data-radix-aria-hidden-exclude]", pg = "radix-aria-hidden-exclude-mount", mg = "radix-aria-hidden-exclude-unmount";
function EA(n) {
  n.dispatchEvent(new Event(pg, { bubbles: !0, composed: !0 }));
}
ji(EA, "notifyExcludedElementMounted");
function _A(n) {
  n.dispatchEvent(
    new Event(mg, { bubbles: !0, composed: !0 })
  );
}
ji(_A, "notifyExcludedElementUnmounting");
function Gg(n) {
  return n && (n.host || Gg(n.parentNode));
}
ji(Gg, "unwrapHost");
function wb(n, l) {
  const a = /* @__PURE__ */ new Set();
  for (const r of l)
    if (n.contains(r))
      a.add(r);
    else {
      const s = Gg(r);
      s && n.contains(s) && a.add(s);
    }
  return a;
}
ji(wb, "correctTargets");
function qg(n, l, a, r) {
  const s = wb(l, n), f = qd.get(a) ?? /* @__PURE__ */ new WeakMap();
  qd.set(a, f);
  const d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new WeakSet(), p = new Set(s);
  for (const N of l.querySelectorAll(CA))
    p.add(N);
  let h = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), y = !1;
  return S(l, p), Gd++, l.addEventListener(pg, T), l.addEventListener(mg, V), () => {
    y = !0, l.removeEventListener(pg, T), l.removeEventListener(mg, V);
    for (const N of d)
      _(N);
    Gd--, Gd || (ir = /* @__PURE__ */ new WeakMap(), Ju = /* @__PURE__ */ new WeakMap(), qd.clear());
  };
  function S(N, U) {
    h = /* @__PURE__ */ new Set(), b = new Set(p);
    for (const P of U)
      L(P);
    H(N), h.clear(), b.clear();
  }
  function E(N) {
    const U = N.getAttribute(r), P = r === "inert" ? U !== null : U !== null && U !== "false", G = (ir.get(N) || 0) + 1, Q = (f.get(N) || 0) + 1;
    ir.set(N, G), f.set(N, Q), d.add(N), G === 1 && P && Ju.set(N, !0), Q === 1 && N.setAttribute(a, "true"), P || N.setAttribute(r, "true");
  }
  function _(N) {
    const U = ir.get(N) - 1, P = f.get(N) - 1;
    ir.set(N, U), f.set(N, P), d.delete(N), U || (Ju.has(N) || N.removeAttribute(r), Ju.delete(N)), P || N.removeAttribute(a);
  }
  function C(N) {
    for (const U of p)
      if (N.contains(U))
        return !0;
    return !1;
  }
  function R(N) {
    for (const U of p)
      if (U.contains(N))
        return !0;
    return !1;
  }
  function T(N) {
    const U = N.target;
    let P = null, G = !1, Q = U;
    for (; Q && Q !== l; ) {
      if (d.has(Q)) {
        P = Q;
        break;
      }
      g.has(Q) && (G = !0), Q = Q.parentElement;
    }
    P ? (p.add(U), _(P), S(P, [U])) : G && p.add(U);
  }
  function V(N) {
    const U = N.target;
    if (!p.has(U))
      return;
    const P = [];
    let G = U.parentElement;
    for (; G && G !== l; )
      P.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (y || U.isConnected)
        return;
      p.delete(U);
      let Q = null;
      for (const J of P)
        if (J.isConnected) {
          if (C(J) || R(J))
            break;
          g.has(J) && (Q = J);
        }
      if (Q) {
        for (const J of d)
          Q.contains(J) && _(J);
        E(Q);
      }
    });
  }
  function L(N) {
    !N || h.has(N) || (h.add(N), L(N.parentNode));
  }
  function H(N) {
    if (!(!N || b.has(N))) {
      g.add(N);
      for (const U of N.children)
        if (!wA.has(U.localName))
          if (h.has(U))
            H(U);
          else
            try {
              E(U);
            } catch {
            }
    }
  }
}
ji(qg, "applyAttributeToOthers");
function _s(n, l, a = "data-aria-hidden") {
  return qg(n, l, a, "aria-hidden");
}
ji(_s, "hideOthers");
function Cb(n, l, a = "data-inert-ed") {
  return qg(n, l, a, "inert");
}
ji(Cb, "inertOthers");
function Eb() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
ji(Eb, "supportsInert");
function RA(n, l, a = "data-suppressed") {
  return (Eb() ? Cb : _s)(n, l, a);
}
ji(RA, "suppressOthers");
var TA = Object.defineProperty, Bt = (n, l) => TA(n, "name", { value: l, configurable: !0 }), Fg = "Dialog", [_b, VM] = /* @__PURE__ */ xx(Fg), [OA, Wn] = _b(Fg), AA = /* @__PURE__ */ Bt((n) => {
  const {
    __scopeDialog: l,
    children: a,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, g = v.useRef(null), p = v.useRef(null), { nodes: h, registry: b } = Zx(), [y, S] = ds({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Fg
  }), E = na(), _ = na(), [C, R] = v.useState(E), [T, V] = v.useState(_), [L, H] = v.useState(() => /* @__PURE__ */ new Set()), [N, U] = v.useState(0);
  return /* @__PURE__ */ x.jsx(
    OA,
    {
      scope: l,
      triggerRef: g,
      contentRef: p,
      contentId: T || _,
      setContentId: V,
      titleId: C || E,
      setTitleId: R,
      descriptionIds: L,
      setDescriptionIds: H,
      titlePresent: N > 0,
      descriptionPresent: L.size > 0,
      setTitleCount: U,
      open: y,
      onOpenChange: S,
      onOpenToggle: v.useCallback(() => S((P) => !P), [S]),
      modal: d,
      branchNodes: h,
      branchRegistry: b,
      children: a
    }
  );
}, "Dialog"), Rb = "DialogPortal", [DA, Tb] = _b(Rb, {
  forceMount: void 0
}), NA = /* @__PURE__ */ Bt((n) => {
  const { __scopeDialog: l, forceMount: a, children: r, container: s } = n, f = Wn(Rb, l);
  return /* @__PURE__ */ x.jsx(DA, { scope: l, forceMount: a, children: v.Children.map(r, (d) => /* @__PURE__ */ x.jsx(ws, { present: a || f.open, children: /* @__PURE__ */ x.jsx(db, { asChild: !0, container: s, children: d }) })) });
}, "DialogPortal"), vg = "DialogOverlay", MA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Bt(function(l, a) {
    const r = Tb(vg, l.__scopeDialog), { forceMount: s = r.forceMount, ...f } = l, d = Wn(vg, l.__scopeDialog);
    return d.modal ? /* @__PURE__ */ x.jsx(ws, { present: s || d.open, children: /* @__PURE__ */ x.jsx(jA, { ...f, ref: a }) }) : null;
  }, "DialogOverlay")
), zA = /* @__PURE__ */ Ig("DialogOverlay.RemoveScroll"), jA = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, a) {
    const { __scopeDialog: r, ...s } = l, f = Wn(vg, r), d = Ux(), g = bs(a, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ x.jsx(
        xs,
        {
          as: zA,
          allowPinchZoom: !0,
          shards: v.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((p) => ({ current: p }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ x.jsx(
            Cs.div,
            {
              "data-state": Yg(f.open),
              ...s,
              ref: g,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), or = "DialogContent", LA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Bt(function(l, a) {
    const r = Tb(or, l.__scopeDialog), { forceMount: s = r.forceMount, ...f } = l, d = Wn(or, l.__scopeDialog);
    return /* @__PURE__ */ x.jsx(ws, { present: s || d.open, children: d.modal ? /* @__PURE__ */ x.jsx(HA, { ...f, ref: a }) : /* @__PURE__ */ x.jsx(PA, { ...f, ref: a }) });
  }, "DialogContent")
), HA = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, a) {
    const r = Wn(or, l.__scopeDialog), s = v.useRef(null), f = bs(a, r.contentRef, s);
    return v.useEffect(() => {
      const d = s.current;
      if (d) {
        const g = d.ownerDocument;
        return _s(/* @__PURE__ */ new Set([d]), g.body);
      }
    }, []), /* @__PURE__ */ x.jsx(
      Ob,
      {
        ...l,
        ref: f,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: We(l.onCloseAutoFocus, (d) => {
          var g;
          d.preventDefault(), (g = r.triggerRef.current) == null || g.focus();
        }),
        onPointerDownOutside: We(l.onPointerDownOutside, (d) => {
          const g = d.detail.originalEvent, p = g.button === 0 && g.ctrlKey === !0;
          (g.button === 2 || p) && d.preventDefault();
        }),
        onFocusOutside: We(
          l.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), PA = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, a) {
    const r = Wn(or, l.__scopeDialog), s = v.useRef(!1), f = v.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      Ob,
      {
        ...l,
        ref: a,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var g, p;
          (g = l.onCloseAutoFocus) == null || g.call(l, d), d.defaultPrevented || (s.current || (p = r.triggerRef.current) == null || p.focus(), d.preventDefault()), s.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var h, b;
          (h = l.onInteractOutside) == null || h.call(l, d), d.defaultPrevented || (s.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const g = d.target;
          ((b = r.triggerRef.current) == null ? void 0 : b.contains(g)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), Ob = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, a) {
    const {
      __scopeDialog: r,
      trapFocus: s,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": g,
      children: p,
      id: h,
      ...b
    } = l, y = Wn(or, r);
    Es();
    const { setContentId: S } = y;
    return nt(() => (S(Rs(h) || void 0), () => S(void 0)), [h, S]), /* @__PURE__ */ x.jsx(Qx, { registry: y.branchRegistry, children: /* @__PURE__ */ x.jsx(
      Xx,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: y.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ x.jsx(
          Px,
          {
            role: "dialog",
            id: y.contentId,
            "aria-labelledby": y.titlePresent ? y.titleId : void 0,
            "aria-describedby": y.descriptionPresent ? Ab(g, ...y.descriptionIds) : g,
            "data-state": Yg(y.open),
            ...b,
            ref: a,
            deferPointerDownOutside: !0,
            onDismiss: () => y.onOpenChange(!1),
            children: p
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), UA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Bt(function(l, a) {
    const { __scopeDialog: r, id: s, ...f } = l, d = Wn("DialogTitle", r), { setTitleCount: g, setTitleId: p } = d;
    return nt(() => (g((h) => h + 1), () => g((h) => h - 1)), [g]), nt(() => (p(Rs(s) || void 0), () => p(void 0)), [s, p]), /* @__PURE__ */ x.jsx(Cs.h2, { id: d.titleId, ...f, ref: a });
  }, "DialogTitle")
), $A = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(l, a) {
    const { __scopeDialog: r, id: s, ...f } = l, d = Wn("DialogDescription", r), { setDescriptionIds: g } = d, p = na(), h = Rs(s) || p;
    return nt(() => (g((b) => {
      if (b.has(h))
        return b;
      const y = new Set(b);
      return y.add(h), y;
    }), () => {
      g((b) => {
        const y = new Set(b);
        return y.delete(h), y.size === b.size ? b : y;
      });
    }), [g, h]), /* @__PURE__ */ x.jsx(Cs.p, { id: h, ...f, ref: a });
  }, "DialogDescription")
), VA = "DialogClose", IA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Bt(function(l, a) {
    const { __scopeDialog: r, ...s } = l, f = Wn(VA, r);
    return /* @__PURE__ */ x.jsx(
      Cs.button,
      {
        type: "button",
        ...s,
        ref: a,
        onClick: We(l.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Ab(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of a.trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
Bt(Ab, "concatAriaDescribedby");
function Yg(n) {
  return n ? "open" : "closed";
}
Bt(Yg, "getState");
function Rs(n) {
  return typeof n == "number" ? String(n) : n;
}
Bt(Rs, "toValidId");
var BA = Object.defineProperty, hn = (n, l) => BA(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function GA(n, l) {
  const a = v.createContext(l);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ hn((f) => {
    const { children: d, ...g } = f, p = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, p = v.useContext(a);
    if (p) return p;
    if (l !== void 0) return l;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return hn(s, "useContext"), [r, s];
}
hn(GA, "createContext");
// @__NO_SIDE_EFFECTS__
function kg(n, l = []) {
  let a = [];
  function r(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const h = /* @__PURE__ */ hn((y) => {
      var T;
      const { scope: S, children: E, ..._ } = y, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(C.Provider, { value: R, children: E });
    }, "Provider");
    h.displayName = f + "Provider";
    function b(y, S, E = {}) {
      var T;
      const { optional: _ = !1 } = E, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useContext(C);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${y}\` must be used within \`${f}\``);
    }
    return hn(b, "useContext"), [h, b];
  }
  hn(r, "createContext");
  const s = /* @__PURE__ */ hn(() => {
    const f = a.map((d) => v.createContext(d));
    return /* @__PURE__ */ hn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [r, Db(s, ...l)];
}
hn(kg, "createContextScope");
function Db(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const a = /* @__PURE__ */ hn(() => {
    const r = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ hn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: h }) => {
        const y = p(f)[`__scope${h}`];
        return { ...g, ...y };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = l.scopeName, a;
}
hn(Db, "composeContextScopes");
var qA = Object.defineProperty, Xg = (n, l) => qA(n, "name", { value: l, configurable: !0 });
function hg(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Xg(hg, "setRef");
function Nb(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = hg(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : hg(n[s], null);
        }
      };
  };
}
Xg(Nb, "composeRefs");
function Yl(...n) {
  return v.useCallback(Nb(...n), n);
}
Xg(Yl, "useComposedRefs");
var FA = Object.defineProperty, ei = (n, l) => FA(n, "name", { value: l, configurable: !0 }), U0 = It[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ar(n) {
  const l = v.forwardRef((a, r) => {
    let { children: s, ...f } = a, d = null, g = !1;
    const p = [];
    s = yl(s), v.Children.forEach(s, (S) => {
      var E;
      if (Lb(S)) {
        g = !0;
        const _ = S;
        let C = "child" in _.props ? _.props.child : _.props.children;
        for (; zi(C) && typeof U0 == "function"; )
          C = U0(C._payload);
        d = kA(_, C), p.push((E = d == null ? void 0 : d.props) == null ? void 0 : E.children);
      } else
        p.push(S);
    }), d ? d = v.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const h = d ? jb(d) : void 0, b = Yl(r, h);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? KA(n) : XA(n)
        );
      return s;
    }
    const y = zb(f, d.props ?? {});
    return d.type !== v.Fragment && (y.ref = r ? b : h), v.cloneElement(d, y);
  });
  return l.displayName = `${n}.Slot`, l;
}
ei(ar, "createSlot");
var Mb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function YA(n) {
  const l = /* @__PURE__ */ ei((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = Mb, l;
}
ei(YA, "createSlottable");
var kA = /* @__PURE__ */ ei((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function zb(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      const p = f(...g);
      return s(...g), p;
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" ? a[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = Hb(f, s));
  }
  return { ...n, ...a };
}
ei(zb, "mergeProps");
function jb(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
ei(jb, "getElementRef");
function Lb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Mb;
}
ei(Lb, "isSlottable");
function Hb(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
ei(Hb, "concatAriaDescribedby");
var XA = /* @__PURE__ */ ei((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), KA = /* @__PURE__ */ ei((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), QA = Object.defineProperty, ft = (n, l) => QA(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Pb(n) {
  const l = n + "CollectionProvider", [a, r] = /* @__PURE__ */ kg(l), [s, f] = a(
    l,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ ft((C) => {
    const { scope: R, children: T } = C, V = v.useRef(null), L = v.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ x.jsx(s, { scope: R, itemMap: L, collectionRef: V, children: T });
  }, "CollectionProvider");
  d.displayName = l;
  const g = n + "CollectionSlot", p = /* @__PURE__ */ ar(g), h = v.forwardRef(
    (C, R) => {
      const { scope: T, children: V } = C, L = f(g, T), H = Yl(R, L.collectionRef);
      return /* @__PURE__ */ x.jsx(p, { ref: H, children: V });
    }
  );
  h.displayName = g;
  const b = n + "CollectionItemSlot", y = "data-radix-collection-item", S = /* @__PURE__ */ ar(b), E = v.forwardRef(
    (C, R) => {
      const { scope: T, children: V, ...L } = C, H = v.useRef(null), N = Yl(R, H), U = f(b, T);
      return v.useEffect(() => (U.itemMap.set(H, { ref: H, ...L }), () => void U.itemMap.delete(H))), /* @__PURE__ */ x.jsx(S, { [y]: "", ref: N, children: V });
    }
  );
  E.displayName = b;
  function _(C) {
    const R = f(n + "CollectionConsumer", C);
    return v.useCallback(() => {
      const V = R.collectionRef.current;
      if (!V) return [];
      const L = Array.from(V.querySelectorAll(`[${y}]`));
      return Array.from(R.itemMap.values()).sort(
        (U, P) => L.indexOf(U.ref.current) - L.indexOf(P.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return ft(_, "useCollection"), [
    { Provider: d, Slot: h, ItemSlot: E },
    _,
    r
  ];
}
ft(Pb, "createCollection");
var $0 = /* @__PURE__ */ new WeakMap(), tt, en, Wu = (en = class extends Map {
  constructor(a) {
    super(a);
    Jy(this, tt);
    Sd(this, tt, [...super.keys()]), $0.set(this, !0);
  }
  set(a, r) {
    return $0.get(this) && !this.has(a) && Ct(this, tt).push(a), super.set(a, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(a, r, s) {
    const f = this.has(r), d = f ? this.size : this.size + 1, g = Kg(a), p = g >= 0 ? Math.min(g, d - 1) : Math.max(d + g, 0);
    if (f ? Ct(this, tt).indexOf(r) === p : p === this.size)
      return this.set(r, s), this;
    const h = Ct(this, tt).filter((y) => y !== r);
    h.splice(p, 0, r);
    const b = h.map((y) => [
      y,
      y === r ? s : this.get(y)
    ]);
    this.clear();
    for (const [y, S] of b)
      this.set(y, S);
    return this;
  }
  with(a, r, s) {
    const f = new en(this);
    return f.insert(a, r, s), f;
  }
  before(a) {
    const r = Ct(this, tt).indexOf(a) - 1;
    if (!(r < 0))
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(a, r, s) {
    const f = Ct(this, tt).indexOf(a);
    if (f === -1)
      return this;
    const d = Ct(this, tt).indexOf(r), g = d !== -1 && d < f ? f - 1 : f;
    return this.insert(g, r, s);
  }
  after(a) {
    let r = Ct(this, tt).indexOf(a);
    if (r = r === -1 || r === this.size - 1 ? -1 : r + 1, r !== -1)
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(a, r, s) {
    const f = Ct(this, tt).indexOf(a);
    if (f === -1)
      return this;
    const d = Ct(this, tt).indexOf(r), g = d !== -1 && d <= f ? f : f + 1;
    return this.insert(g, r, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Sd(this, tt, []), super.clear();
  }
  delete(a) {
    const r = super.delete(a);
    return r && Ct(this, tt).splice(Ct(this, tt).indexOf(a), 1), r;
  }
  deleteAt(a) {
    const r = this.keyAt(a);
    return r !== void 0 ? this.delete(r) : !1;
  }
  at(a) {
    const r = as(Ct(this, tt), a);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(a) {
    const r = as(Ct(this, tt), a);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(a) {
    return Ct(this, tt).indexOf(a);
  }
  keyAt(a) {
    return as(Ct(this, tt), a);
  }
  from(a, r) {
    const s = this.indexOf(a);
    if (s === -1)
      return;
    let f = s + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(a, r) {
    const s = this.indexOf(a);
    if (s === -1)
      return;
    let f = s + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(a, r) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(a, r, [f, s, this]))
        return f;
      s++;
    }
  }
  findIndex(a, r) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(a, r, [f, s, this]))
        return s;
      s++;
    }
    return -1;
  }
  filter(a, r) {
    const s = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(a, r, [d, f, this]) && s.push(d), f++;
    return new en(s);
  }
  map(a, r) {
    const s = [];
    let f = 0;
    for (const d of this)
      s.push([d[0], Reflect.apply(a, r, [d, f, this])]), f++;
    return new en(s);
  }
  reduce(...a) {
    const [r, s] = a, f = a.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, g = s;
    for (const p of this)
      d === 0 && !f ? g = p : g = Reflect.apply(r, this, [g, p, d, this]), d++;
    return g;
  }
  reduceRight(...a) {
    const [r, s] = a, f = a.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = s;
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
    for (const [s, f] of r)
      this.set(s, f);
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
    return new en(r);
  }
  toReversed() {
    const a = new en();
    for (let r = this.size - 1; r >= 0; r--) {
      const s = this.keyAt(r), f = this.get(s);
      a.set(s, f);
    }
    return a;
  }
  toSpliced(...a) {
    const r = [...this.entries()];
    return r.splice(...a), new en(r);
  }
  slice(a, r) {
    const s = new en();
    for (const f of Ct(this, tt).slice(a, r))
      s.set(f, this.get(f));
    return s;
  }
  every(a, r) {
    let s = 0;
    for (const f of this) {
      if (!Reflect.apply(a, r, [f, s, this]))
        return !1;
      s++;
    }
    return !0;
  }
  some(a, r) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(a, r, [f, s, this]))
        return !0;
      s++;
    }
    return !1;
  }
}, tt = new WeakMap(), ft(en, "OrderedDict"), en);
function as(n, l) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, l);
  const a = Ub(n, l);
  return a === -1 ? void 0 : n[a];
}
ft(as, "at");
function Ub(n, l) {
  const a = n.length, r = Kg(l), s = r >= 0 ? r : a + r;
  return s < 0 || s >= a ? -1 : s;
}
ft(Ub, "toSafeIndex");
function Kg(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ft(Kg, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function ZA(n) {
  const l = n + "CollectionProvider", [a, r] = /* @__PURE__ */ kg(l), [s, f] = a(l);
  s.displayName = n + "CollectionStableContextProvider";
  const [d, g] = a(l);
  d.displayName = n + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ ft(({ state: U, ...P }) => U ? /* @__PURE__ */ x.jsx(b, { ...P, state: U }) : /* @__PURE__ */ x.jsx(h, { ...P }), "CollectionProvider");
  p.displayName = l;
  const h = /* @__PURE__ */ ft((U) => {
    const P = V();
    return /* @__PURE__ */ x.jsx(b, { ...U, state: P });
  }, "CollectionInit");
  h.displayName = n + "CollectionInit";
  const b = /* @__PURE__ */ ft((U) => {
    const { scope: P, children: G, state: Q } = U, J = v.useRef(null), [oe, ie] = v.useState(
      null
    ), fe = Yl(J, ie), [ge, pe] = Q, k = v.useRef(
      new Wu()
    ), ne = v.useCallback(() => {
      const X = k.current;
      return Ib(X) || X.sort(rs), X;
    }, []);
    return v.useEffect(() => {
      if (!oe)
        return;
      const X = Bb(() => {
        pe((ae) => {
          const W = ae.toSorted(rs);
          return W.some(([Me], se) => ae.keyAt(se) !== Me) ? W : ae;
        });
      });
      return X.observe(oe, {
        childList: !0,
        subtree: !0
      }), () => {
        X.disconnect();
      };
    }, [oe, pe]), /* @__PURE__ */ x.jsx(
      s,
      {
        scope: P,
        collectionElementRef: fe,
        collectionElementRefObject: J,
        getCollection: ne,
        setCollection: pe,
        registryRef: k,
        children: /* @__PURE__ */ x.jsx(
          d,
          {
            scope: P,
            collectionElement: oe,
            collection: ge,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  b.displayName = n + "CollectionProviderImpl";
  const y = n + "CollectionSlot", S = /* @__PURE__ */ ar(y), E = v.forwardRef(
    (U, P) => {
      const { scope: G, children: Q } = U, J = f(y, G), oe = Yl(P, J.collectionElementRef);
      return /* @__PURE__ */ x.jsx(S, { ref: oe, children: Q });
    }
  );
  E.displayName = y;
  const _ = n + "CollectionItemSlot", C = "data-radix-collection-item", R = /* @__PURE__ */ ar(_), T = v.forwardRef(
    (U, P) => {
      const { scope: G, children: Q, ...J } = U, oe = v.useRef(null), ie = f(_, G), { setCollection: fe, registryRef: ge } = ie, pe = v.useRef(J);
      $b(pe.current, J) || (pe.current = J);
      const k = pe.current, ne = v.useCallback(
        (W) => {
          const ye = ge.current;
          W ? ye.set(W, {
            ...pe.current,
            element: W
          }) : oe.current && ye.delete(oe.current);
        },
        [ge]
      ), X = Yl(P, ne, oe);
      nt(() => {
        const W = oe.current, ye = ge.current;
        W && ye.has(W) && ye.set(W, { ...k, element: W });
      }, [k, ge]);
      const ae = v.useRef(null);
      return v.useEffect(() => {
        const W = oe.current, ye = ae.current;
        ((ye == null ? void 0 : ye.element) ?? null) === W && (!W || (ye == null ? void 0 : ye.itemData) === k) || (ae.current = W ? { element: W, itemData: k } : null, fe((Me) => {
          const se = new Wu(Me);
          return ye && ye.element !== W && se.delete(ye.element), W && se.set(W, { ...k, element: W }), se.sort(rs);
        }));
      }), v.useEffect(() => () => {
        const W = ae.current;
        ae.current = null, W && fe((ye) => {
          if (!ye.has(W.element))
            return ye;
          const Me = new Wu(ye);
          return Me.delete(W.element), Me;
        });
      }, [fe]), /* @__PURE__ */ x.jsx(R, { [C]: "", ref: X, children: Q });
    }
  );
  T.displayName = _;
  function V() {
    return v.useState(new Wu());
  }
  ft(V, "useInitCollection");
  function L(U) {
    const { collection: P } = g(n + "CollectionConsumer", U);
    return P;
  }
  ft(L, "useCollection");
  function H(U) {
    const { getCollection: P } = f(n + "CollectionConsumer", U);
    return P;
  }
  return ft(H, "useGetCollection"), [
    { Provider: p, Slot: E, ItemSlot: T },
    {
      createCollectionScope: r,
      useCollection: L,
      useGetCollection: H,
      useInitCollection: V
    }
  ];
}
ft(ZA, "createCollection");
function $b(n, l) {
  if (n === l) return !0;
  if (typeof n != "object" || typeof l != "object" || n == null || l == null) return !1;
  const a = Object.keys(n), r = Object.keys(l);
  if (a.length !== r.length) return !1;
  for (const s of a)
    if (!Object.prototype.hasOwnProperty.call(l, s) || n[s] !== l[s]) return !1;
  return !0;
}
ft($b, "shallowEqual");
function Vb(n, l) {
  return !!(l.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(Vb, "isElementPreceding");
function Ib(n) {
  let l;
  for (const a of n.keys()) {
    if (l) {
      const r = l.compareDocumentPosition(a);
      if (!(r & Node.DOCUMENT_POSITION_DISCONNECTED) && r & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    l = a;
  }
  return !0;
}
ft(Ib, "isInDocumentOrder");
function rs(n, l) {
  return !n[1].element || !l[1].element ? 0 : Vb(n[1].element, l[1].element) ? -1 : 1;
}
ft(rs, "sortByDocumentPosition");
function Bb(n) {
  return new MutationObserver((a) => {
    for (const r of a)
      if (r.type === "childList") {
        n();
        return;
      }
  });
}
ft(Bb, "getChildListObserver");
var JA = Object.defineProperty, Qg = (n, l) => JA(n, "name", { value: l, configurable: !0 });
function yg(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
Qg(yg, "setRef");
function Gb(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = yg(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : yg(n[s], null);
        }
      };
  };
}
Qg(Gb, "composeRefs");
function ti(...n) {
  return v.useCallback(Gb(...n), n);
}
Qg(ti, "useComposedRefs");
var WA = Object.defineProperty, yn = (n, l) => WA(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function eD(n, l) {
  const a = v.createContext(l);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ yn((f) => {
    const { children: d, ...g } = f, p = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, p = v.useContext(a);
    if (p) return p;
    if (l !== void 0) return l;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return yn(s, "useContext"), [r, s];
}
yn(eD, "createContext");
// @__NO_SIDE_EFFECTS__
function qb(n, l = []) {
  let a = [];
  function r(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const h = /* @__PURE__ */ yn((y) => {
      var T;
      const { scope: S, children: E, ..._ } = y, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(C.Provider, { value: R, children: E });
    }, "Provider");
    h.displayName = f + "Provider";
    function b(y, S, E = {}) {
      var T;
      const { optional: _ = !1 } = E, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useContext(C);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${y}\` must be used within \`${f}\``);
    }
    return yn(b, "useContext"), [h, b];
  }
  yn(r, "createContext");
  const s = /* @__PURE__ */ yn(() => {
    const f = a.map((d) => v.createContext(d));
    return /* @__PURE__ */ yn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [r, Fb(s, ...l)];
}
yn(qb, "createContextScope");
function Fb(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const a = /* @__PURE__ */ yn(() => {
    const r = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ yn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: h }) => {
        const y = p(f)[`__scope${h}`];
        return { ...g, ...y };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = l.scopeName, a;
}
yn(Fb, "composeContextScopes");
var tD = Object.defineProperty, nD = (n, l) => tD(n, "name", { value: l, configurable: !0 }), iD = {
  LTR: "ltr"
}, lD = v.createContext(void 0);
function Yb(n) {
  const l = v.useContext(lD);
  return n || l || iD.LTR;
}
nD(Yb, "useDirection");
const oD = ["top", "right", "bottom", "left"], vl = Math.min, Ci = Math.max, gs = Math.round, es = Math.floor, Ei = (n) => ({
  x: n,
  y: n
}), aD = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function kb(n, l, a) {
  return Ci(n, vl(l, a));
}
function Oi(n, l) {
  return typeof n == "function" ? n(l) : n;
}
function hl(n) {
  return n.split("-")[0];
}
function oa(n) {
  return n.split("-")[1];
}
function Zg(n) {
  return n === "x" ? "y" : "x";
}
function Jg(n) {
  return n === "y" ? "height" : "width";
}
function Fn(n) {
  const l = n[0];
  return l === "t" || l === "b" ? "y" : "x";
}
function Wg(n) {
  return Zg(Fn(n));
}
function rD(n, l, a) {
  a === void 0 && (a = !1);
  const r = oa(n), s = Wg(n), f = Jg(s);
  let d = s === "x" ? r === (a ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return l.reference[f] > l.floating[f] && (d = ps(d)), [d, ps(d)];
}
function uD(n) {
  const l = ps(n);
  return [Sg(n), l, Sg(l)];
}
function Sg(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const V0 = ["left", "right"], I0 = ["right", "left"], sD = ["top", "bottom"], cD = ["bottom", "top"];
function fD(n, l, a) {
  switch (n) {
    case "top":
    case "bottom":
      return a ? l ? I0 : V0 : l ? V0 : I0;
    case "left":
    case "right":
      return l ? sD : cD;
    default:
      return [];
  }
}
function dD(n, l, a, r) {
  const s = oa(n);
  let f = fD(hl(n), a === "start", r);
  return s && (f = f.map((d) => d + "-" + s), l && (f = f.concat(f.map(Sg)))), f;
}
function ps(n) {
  const l = hl(n);
  return aD[l] + n.slice(l.length);
}
function gD(n) {
  var l, a, r, s;
  return {
    top: (l = n.top) != null ? l : 0,
    right: (a = n.right) != null ? a : 0,
    bottom: (r = n.bottom) != null ? r : 0,
    left: (s = n.left) != null ? s : 0
  };
}
function Xb(n) {
  return typeof n != "number" ? gD(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function ms(n) {
  const {
    x: l,
    y: a,
    width: r,
    height: s
  } = n;
  return {
    width: r,
    height: s,
    top: a,
    left: l,
    right: l + r,
    bottom: a + s,
    x: l,
    y: a
  };
}
function B0(n, l, a) {
  let {
    reference: r,
    floating: s
  } = n;
  const f = Fn(l), d = Wg(l), g = Jg(d), p = hl(l), h = f === "y", b = r.x + r.width / 2 - s.width / 2, y = r.y + r.height / 2 - s.height / 2, S = r[g] / 2 - s[g] / 2;
  let E;
  switch (p) {
    case "top":
      E = {
        x: b,
        y: r.y - s.height
      };
      break;
    case "bottom":
      E = {
        x: b,
        y: r.y + r.height
      };
      break;
    case "right":
      E = {
        x: r.x + r.width,
        y
      };
      break;
    case "left":
      E = {
        x: r.x - s.width,
        y
      };
      break;
    default:
      E = {
        x: r.x,
        y: r.y
      };
  }
  const _ = oa(l);
  return _ && (E[d] += S * (_ === "end" ? 1 : -1) * (a && h ? -1 : 1)), E;
}
async function pD(n, l) {
  var a;
  l === void 0 && (l = {});
  const {
    x: r,
    y: s,
    platform: f,
    rects: d,
    elements: g,
    strategy: p
  } = n, {
    boundary: h = "clippingAncestors",
    rootBoundary: b = "viewport",
    elementContext: y = "floating",
    altBoundary: S = !1,
    padding: E = 0
  } = Oi(l, n), _ = Xb(E), R = g[S ? y === "floating" ? "reference" : "floating" : y], T = ms(await f.getClippingRect({
    element: (a = await (f.isElement == null ? void 0 : f.isElement(R))) == null || a ? R : R.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(g.floating)),
    boundary: h,
    rootBoundary: b,
    strategy: p
  })), V = y === "floating" ? {
    x: r,
    y: s,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, L = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(g.floating)), H = await (f.isElement == null ? void 0 : f.isElement(L)) && await (f.getScale == null ? void 0 : f.getScale(L)) || {
    x: 1,
    y: 1
  }, N = ms(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: g,
    rect: V,
    offsetParent: L,
    strategy: p
  }) : V);
  return {
    top: (T.top - N.top + _.top) / H.y,
    bottom: (N.bottom - T.bottom + _.bottom) / H.y,
    left: (T.left - N.left + _.left) / H.x,
    right: (N.right - T.right + _.right) / H.x
  };
}
const mD = 50, vD = async (n, l, a) => {
  const {
    placement: r = "bottom",
    strategy: s = "absolute",
    middleware: f = [],
    platform: d
  } = a, g = d.detectOverflow ? d : {
    ...d,
    detectOverflow: pD
  }, p = await (d.isRTL == null ? void 0 : d.isRTL(l));
  let h = await d.getElementRects({
    reference: n,
    floating: l,
    strategy: s
  }), {
    x: b,
    y
  } = B0(h, r, p), S = r, E = 0;
  const _ = {};
  for (let C = 0; C < f.length; C++) {
    const R = f[C];
    if (!R)
      continue;
    const {
      name: T,
      fn: V
    } = R, {
      x: L,
      y: H,
      data: N,
      reset: U
    } = await V({
      x: b,
      y,
      initialPlacement: r,
      placement: S,
      strategy: s,
      middlewareData: _,
      rects: h,
      platform: g,
      elements: {
        reference: n,
        floating: l
      }
    });
    b = L ?? b, y = H ?? y, _[T] = {
      ..._[T],
      ...N
    }, U && E < mD && (E++, typeof U == "object" && (U.placement && (S = U.placement), U.rects && (h = U.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: l,
      strategy: s
    }) : U.rects), {
      x: b,
      y
    } = B0(h, S, p)), C = -1);
  }
  return {
    x: b,
    y,
    placement: S,
    strategy: s,
    middlewareData: _
  };
}, hD = (n) => ({
  name: "arrow",
  options: n,
  async fn(l) {
    const {
      x: a,
      y: r,
      placement: s,
      rects: f,
      platform: d,
      elements: g,
      middlewareData: p
    } = l, {
      element: h,
      padding: b = 0
    } = Oi(n, l) || {};
    if (h == null)
      return {};
    const y = Xb(b), S = {
      x: a,
      y: r
    }, E = Wg(s), _ = Jg(E), C = await d.getDimensions(h), R = E === "y", T = R ? "top" : "left", V = R ? "bottom" : "right", L = R ? "clientHeight" : "clientWidth", H = f.reference[_] + f.reference[E] - S[E] - f.floating[_], N = S[E] - f.reference[E], U = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(h));
    let P = U ? U[L] : 0;
    (!P || !await (d.isElement == null ? void 0 : d.isElement(U))) && (P = g.floating[L] || f.floating[_]);
    const G = H / 2 - N / 2, Q = P / 2 - C[_] / 2 - 1, J = vl(y[T], Q), oe = vl(y[V], Q), ie = P - C[_] - oe, fe = P / 2 - C[_] / 2 + G, ge = kb(J, fe, ie), pe = !p.arrow && oa(s) != null && fe !== ge && f.reference[_] / 2 - (fe < J ? J : oe) - C[_] / 2 < 0, k = pe ? fe < J ? fe - J : fe - ie : 0;
    return {
      [E]: S[E] + k,
      data: {
        [E]: ge,
        centerOffset: fe - ge - k,
        ...pe && {
          alignmentOffset: k
        }
      },
      reset: pe
    };
  }
}), yD = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(l) {
      var a, r;
      const {
        placement: s,
        middlewareData: f,
        rects: d,
        initialPlacement: g,
        platform: p,
        elements: h
      } = l, {
        mainAxis: b = !0,
        crossAxis: y = !0,
        fallbackPlacements: S,
        fallbackStrategy: E = "bestFit",
        fallbackAxisSideDirection: _ = "none",
        flipAlignment: C = !0,
        ...R
      } = Oi(n, l);
      if ((a = f.arrow) != null && a.alignmentOffset)
        return {};
      const T = hl(s), V = Fn(g), L = hl(g) === g, H = await (p.isRTL == null ? void 0 : p.isRTL(h.floating)), N = S || (L || !C ? [ps(g)] : uD(g)), U = _ !== "none";
      !S && U && N.push(...dD(g, C, _, H));
      const P = [g, ...N], G = await p.detectOverflow(l, R), Q = [];
      let J = ((r = f.flip) == null ? void 0 : r.overflows) || [];
      if (b && Q.push(G[T]), y) {
        const ge = rD(s, d, H);
        Q.push(G[ge[0]], G[ge[1]]);
      }
      if (J = [...J, {
        placement: s,
        overflows: Q
      }], !Q.every((ge) => ge <= 0)) {
        var oe, ie;
        const ge = (((oe = f.flip) == null ? void 0 : oe.index) || 0) + 1, pe = P[ge];
        if (pe && (!(y === "alignment" ? V !== Fn(pe) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        J.every((X) => Fn(X.placement) === V ? X.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ge,
              overflows: J
            },
            reset: {
              placement: pe
            }
          };
        let k = (ie = J.filter((ne) => ne.overflows[0] <= 0).sort((ne, X) => ne.overflows[1] - X.overflows[1])[0]) == null ? void 0 : ie.placement;
        if (!k)
          switch (E) {
            case "bestFit": {
              var fe;
              const ne = (fe = J.filter((X) => {
                if (U) {
                  const ae = Fn(X.placement);
                  return ae === V || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ae === "y";
                }
                return !0;
              }).map((X) => [X.placement, X.overflows.filter((ae) => ae > 0).reduce((ae, W) => ae + W, 0)]).sort((X, ae) => X[1] - ae[1])[0]) == null ? void 0 : fe[0];
              ne && (k = ne);
              break;
            }
            case "initialPlacement":
              k = g;
              break;
          }
        if (s !== k)
          return {
            reset: {
              placement: k
            }
          };
      }
      return {};
    }
  };
};
function G0(n, l) {
  return {
    top: n.top - l.height,
    right: n.right - l.width,
    bottom: n.bottom - l.height,
    left: n.left - l.width
  };
}
function q0(n) {
  return oD.some((l) => n[l] >= 0);
}
const SD = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(l) {
      const {
        rects: a,
        platform: r
      } = l, {
        strategy: s = "referenceHidden",
        ...f
      } = Oi(n, l);
      switch (s) {
        case "referenceHidden": {
          const d = await r.detectOverflow(l, {
            ...f,
            elementContext: "reference"
          }), g = G0(d, a.reference);
          return {
            data: {
              referenceHiddenOffsets: g,
              referenceHidden: q0(g)
            }
          };
        }
        case "escaped": {
          const d = await r.detectOverflow(l, {
            ...f,
            altBoundary: !0
          }), g = G0(d, a.floating);
          return {
            data: {
              escapedOffsets: g,
              escaped: q0(g)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Kb = /* @__PURE__ */ new Set(["left", "top"]);
async function xD(n, l) {
  const {
    placement: a,
    platform: r,
    elements: s
  } = n, f = await (r.isRTL == null ? void 0 : r.isRTL(s.floating)), d = hl(a), g = oa(a), p = Fn(a) === "y", h = Kb.has(d) ? -1 : 1, b = f && p ? -1 : 1, y = Oi(l, n);
  let {
    mainAxis: S,
    crossAxis: E,
    alignmentAxis: _
  } = typeof y == "number" ? {
    mainAxis: y,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: y.mainAxis || 0,
    crossAxis: y.crossAxis || 0,
    alignmentAxis: y.alignmentAxis
  };
  return g && typeof _ == "number" && (E = g === "end" ? _ * -1 : _), p ? {
    x: E * b,
    y: S * h
  } : {
    x: S * h,
    y: E * b
  };
}
const bD = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(l) {
      var a, r;
      const {
        x: s,
        y: f,
        placement: d,
        middlewareData: g
      } = l, p = await xD(l, n);
      return d === ((a = g.offset) == null ? void 0 : a.placement) && (r = g.arrow) != null && r.alignmentOffset ? {} : {
        x: s + p.x,
        y: f + p.y,
        data: {
          ...p,
          placement: d
        }
      };
    }
  };
}, wD = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(l) {
      const {
        x: a,
        y: r,
        placement: s,
        platform: f
      } = l, {
        mainAxis: d = !0,
        crossAxis: g = !1,
        limiter: p = {
          fn: (V) => {
            let {
              x: L,
              y: H
            } = V;
            return {
              x: L,
              y: H
            };
          }
        },
        ...h
      } = Oi(n, l), b = {
        x: a,
        y: r
      }, y = await f.detectOverflow(l, h), S = Fn(s), E = Zg(S);
      let _ = b[E], C = b[S];
      const R = (V, L) => kb(L + y[V === "y" ? "top" : "left"], L, L - y[V === "y" ? "bottom" : "right"]);
      d && (_ = R(E, _)), g && (C = R(S, C));
      const T = p.fn({
        ...l,
        [E]: _,
        [S]: C
      });
      return {
        ...T,
        data: {
          x: T.x - a,
          y: T.y - r,
          enabled: {
            [E]: d,
            [S]: g
          }
        }
      };
    }
  };
}, CD = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(l) {
      var a, r;
      const {
        x: s,
        y: f,
        placement: d,
        rects: g,
        middlewareData: p
      } = l, {
        offset: h = 0,
        mainAxis: b = !0,
        crossAxis: y = !0
      } = Oi(n, l), S = {
        x: s,
        y: f
      }, E = Fn(d), _ = Zg(E);
      let C = S[_], R = S[E];
      const T = Oi(h, l), V = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (a = T.mainAxis) != null ? a : 0,
        crossAxis: (r = T.crossAxis) != null ? r : 0
      };
      if (b) {
        const N = _ === "y" ? "height" : "width", U = g.reference[_] - g.floating[N] + V.mainAxis, P = g.reference[_] + g.reference[N] - V.mainAxis;
        C < U ? C = U : C > P && (C = P);
      }
      if (y) {
        var L, H;
        const N = _ === "y" ? "width" : "height", U = Kb.has(hl(d)), P = g.reference[E] - g.floating[N] + (U && ((L = p.offset) == null ? void 0 : L[E]) || 0) + (U ? 0 : V.crossAxis), G = g.reference[E] + g.reference[N] + (U ? 0 : ((H = p.offset) == null ? void 0 : H[E]) || 0) - (U ? V.crossAxis : 0);
        R < P ? R = P : R > G && (R = G);
      }
      return {
        [_]: C,
        [E]: R
      };
    }
  };
}, ED = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(l) {
      const {
        placement: a,
        rects: r,
        platform: s,
        elements: f
      } = l, {
        apply: d = () => {
        },
        ...g
      } = Oi(n, l), p = await s.detectOverflow(l, g), h = hl(a), b = oa(a), y = Fn(a) === "y", {
        width: S,
        height: E
      } = r.floating;
      let _, C;
      h === "top" || h === "bottom" ? (_ = h, C = b === (await (s.isRTL == null ? void 0 : s.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (C = h, _ = b === "end" ? "top" : "bottom");
      const R = E - p.top - p.bottom, T = S - p.left - p.right, V = vl(E - p[_], R), L = vl(S - p[C], T), H = l.middlewareData.shift, N = !H;
      let U = V, P = L;
      H != null && H.enabled.x && (P = T), H != null && H.enabled.y && (U = R), N && !b && (y ? P = S - 2 * Ci(p.left, p.right) : U = E - 2 * Ci(p.top, p.bottom)), await d({
        ...l,
        availableWidth: P,
        availableHeight: U
      });
      const G = await s.getDimensions(f.floating);
      return S !== G.width || E !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ts() {
  return typeof window < "u";
}
function aa(n) {
  return Qb(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function $t(n) {
  var l;
  return (n == null || (l = n.ownerDocument) == null ? void 0 : l.defaultView) || window;
}
function Li(n) {
  var l;
  return (l = (Qb(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : l.documentElement;
}
function Qb(n) {
  return Ts() ? n instanceof Node || n instanceof $t(n).Node : !1;
}
function kn(n) {
  return Ts() ? n instanceof Element || n instanceof $t(n).Element : !1;
}
function Sl(n) {
  return Ts() ? n instanceof HTMLElement || n instanceof $t(n).HTMLElement : !1;
}
function F0(n) {
  return !Ts() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof $t(n).ShadowRoot;
}
function Os(n) {
  const {
    overflow: l,
    overflowX: a,
    overflowY: r,
    display: s
  } = Xn(n);
  return /auto|scroll|overlay|hidden|clip/.test(l + r + a) && s !== "inline" && s !== "contents";
}
function _D(n) {
  return /^(table|td|th)$/.test(aa(n));
}
function As(n) {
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
const RD = /transform|translate|scale|rotate|perspective|filter/, TD = /paint|layout|strict|content/, Fl = (n) => !!n && n !== "none";
let Fd;
function ep(n) {
  const l = kn(n) ? Xn(n) : n;
  return Fl(l.transform) || Fl(l.translate) || Fl(l.scale) || Fl(l.rotate) || Fl(l.perspective) || !tp() && (Fl(l.backdropFilter) || Fl(l.filter)) || RD.test(l.willChange || "") || TD.test(l.contain || "");
}
function OD(n) {
  let l = Xl(n);
  for (; Sl(l) && !rr(l); ) {
    if (ep(l))
      return l;
    if (As(l))
      return null;
    l = Xl(l);
  }
  return null;
}
function tp() {
  return Fd == null && (Fd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Fd;
}
function rr(n) {
  return /^(html|body|#document)$/.test(aa(n));
}
function Xn(n) {
  return $t(n).getComputedStyle(n);
}
function Ds(n) {
  return kn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Xl(n) {
  if (aa(n) === "html")
    return n;
  const l = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    F0(n) && n.host || // Fallback.
    Li(n)
  );
  return F0(l) ? l.host : l;
}
function Zb(n) {
  const l = Xl(n);
  return rr(l) ? (n.ownerDocument || n).body : Sl(l) && Os(l) ? l : Zb(l);
}
function ur(n, l, a) {
  var r;
  l === void 0 && (l = []), a === void 0 && (a = !0);
  const s = Zb(n), f = s === ((r = n.ownerDocument) == null ? void 0 : r.body), d = $t(s);
  if (f) {
    const g = xg(d);
    return l.concat(d, d.visualViewport || [], Os(s) ? s : [], g && a ? ur(g) : []);
  } else
    return l.concat(s, ur(s, [], a));
}
function xg(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function Jb(n) {
  const l = Xn(n);
  let a = parseFloat(l.width) || 0, r = parseFloat(l.height) || 0;
  const s = Sl(n), f = s ? n.offsetWidth : a, d = s ? n.offsetHeight : r, g = gs(a) !== f || gs(r) !== d;
  return g && (a = f, r = d), {
    width: a,
    height: r,
    $: g
  };
}
function np(n) {
  return kn(n) ? n : n.contextElement;
}
function ea(n) {
  const l = np(n);
  if (!Sl(l))
    return Ei(1);
  const a = l.getBoundingClientRect(), {
    width: r,
    height: s,
    $: f
  } = Jb(l);
  let d = (f ? gs(a.width) : a.width) / r, g = (f ? gs(a.height) : a.height) / s;
  return (!d || !Number.isFinite(d)) && (d = 1), (!g || !Number.isFinite(g)) && (g = 1), {
    x: d,
    y: g
  };
}
const AD = /* @__PURE__ */ Ei(0);
function Wb(n) {
  const l = $t(n);
  return !tp() || !l.visualViewport ? AD : {
    x: l.visualViewport.offsetLeft,
    y: l.visualViewport.offsetTop
  };
}
function DD(n, l, a) {
  return l === void 0 && (l = !1), !!a && l && a === $t(n);
}
function Kl(n, l, a, r) {
  l === void 0 && (l = !1), a === void 0 && (a = !1);
  const s = n.getBoundingClientRect(), f = np(n);
  let d = Ei(1);
  l && (r ? kn(r) && (d = ea(r)) : d = ea(n));
  const g = DD(f, a, r) ? Wb(f) : Ei(0);
  let p = (s.left + g.x) / d.x, h = (s.top + g.y) / d.y, b = s.width / d.x, y = s.height / d.y;
  if (f && r) {
    const S = $t(f), E = kn(r) ? $t(r) : r;
    let _ = S, C = xg(_);
    for (; C && E !== _; ) {
      const R = ea(C), T = C.getBoundingClientRect(), V = Xn(C), L = T.left + (C.clientLeft + parseFloat(V.paddingLeft)) * R.x, H = T.top + (C.clientTop + parseFloat(V.paddingTop)) * R.y;
      p *= R.x, h *= R.y, b *= R.x, y *= R.y, p += L, h += H, _ = $t(C), C = xg(_);
    }
  }
  return ms({
    width: b,
    height: y,
    x: p,
    y: h
  });
}
function Ns(n, l) {
  const a = Ds(n).scrollLeft;
  return l ? l.left + a : Kl(Li(n)).left + a;
}
function ew(n, l) {
  const a = n.getBoundingClientRect(), r = a.left + l.scrollLeft - Ns(n, a), s = a.top + l.scrollTop;
  return {
    x: r,
    y: s
  };
}
function ND(n) {
  let {
    elements: l,
    rect: a,
    offsetParent: r,
    strategy: s
  } = n;
  const f = s === "fixed", d = Li(r), g = l ? As(l.floating) : !1;
  if (r === d || g && f)
    return a;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, h = Ei(1);
  const b = Ei(0), y = Sl(r);
  if ((y || !f) && ((aa(r) !== "body" || Os(d)) && (p = Ds(r)), y)) {
    const E = Kl(r);
    h = ea(r), b.x = E.x + r.clientLeft, b.y = E.y + r.clientTop;
  }
  const S = d && !y && !f ? ew(d, p) : Ei(0);
  return {
    width: a.width * h.x,
    height: a.height * h.y,
    x: a.x * h.x - p.scrollLeft * h.x + b.x + S.x,
    y: a.y * h.y - p.scrollTop * h.y + b.y + S.y
  };
}
function MD(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function zD(n) {
  const l = Ds(n), a = n.ownerDocument.body, r = Ci(n.scrollWidth, n.clientWidth, a.scrollWidth, a.clientWidth), s = Ci(n.scrollHeight, n.clientHeight, a.scrollHeight, a.clientHeight);
  let f = -l.scrollLeft + Ns(n);
  const d = -l.scrollTop;
  return Xn(a).direction === "rtl" && (f += Ci(n.clientWidth, a.clientWidth) - r), {
    width: r,
    height: s,
    x: f,
    y: d
  };
}
const jD = 25;
function LD(n, l, a) {
  a === void 0 && (a = "viewport");
  const r = a === "layoutViewport", s = $t(n), f = Li(n), d = s.visualViewport;
  let g = f.clientWidth, p = f.clientHeight, h = 0, b = 0;
  if (d) {
    const S = !tp() || l === "fixed";
    r ? S || (h = -d.offsetLeft, b = -d.offsetTop) : (g = d.width, p = d.height, S && (h = d.offsetLeft, b = d.offsetTop));
  }
  if (Ns(f) <= 0) {
    const S = f.ownerDocument, E = S.body, _ = getComputedStyle(E), C = S.compatMode === "CSS1Compat" && parseFloat(_.marginLeft) + parseFloat(_.marginRight) || 0, R = Math.abs(f.clientWidth - E.clientWidth - C), T = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    T <= jD && (g -= T);
  }
  return {
    width: g,
    height: p,
    x: h,
    y: b
  };
}
function HD(n, l) {
  const a = Kl(n, !0, l === "fixed"), r = a.top + n.clientTop, s = a.left + n.clientLeft, f = ea(n), d = n.clientWidth * f.x, g = n.clientHeight * f.y, p = s * f.x, h = r * f.y;
  return {
    width: d,
    height: g,
    x: p,
    y: h
  };
}
function Y0(n, l, a) {
  let r;
  if (l === "viewport" || l === "layoutViewport")
    r = LD(n, a, l);
  else if (l === "document")
    r = zD(Li(n));
  else if (kn(l))
    r = HD(l, a);
  else {
    const s = Wb(n);
    r = {
      x: l.x - s.x,
      y: l.y - s.y,
      width: l.width,
      height: l.height
    };
  }
  return ms(r);
}
function PD(n, l) {
  const a = l.get(n);
  if (a)
    return a;
  let r = ur(n, [], !1).filter((g) => kn(g) && aa(g) !== "body"), s = null;
  const f = Xn(n).position === "fixed";
  let d = f ? Xl(n) : n;
  for (; kn(d) && !rr(d); ) {
    const g = Xn(d), p = ep(d), h = s ? s.position : f ? "fixed" : "";
    !p && (h === "fixed" || h === "absolute" && g.position === "static") ? r = r.filter((y) => y !== d) : s = g, d = Xl(d);
  }
  return l.set(n, r), r;
}
function UD(n) {
  let {
    element: l,
    boundary: a,
    rootBoundary: r,
    strategy: s
  } = n;
  const d = [...a === "clippingAncestors" ? As(l) ? [] : PD(l, this._c) : [].concat(a), r], g = Y0(l, d[0], s);
  let p = g.top, h = g.right, b = g.bottom, y = g.left;
  for (let S = 1; S < d.length; S++) {
    const E = Y0(l, d[S], s);
    p = Ci(E.top, p), h = vl(E.right, h), b = vl(E.bottom, b), y = Ci(E.left, y);
  }
  return {
    width: h - y,
    height: b - p,
    x: y,
    y: p
  };
}
function $D(n) {
  const {
    width: l,
    height: a
  } = Jb(n);
  return {
    width: l,
    height: a
  };
}
function VD(n, l, a) {
  const r = Sl(l), s = Li(l), f = a === "fixed", d = Kl(n, !0, f, l);
  let g = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = Ei(0);
  if ((r || !f) && ((aa(l) !== "body" || Os(s)) && (g = Ds(l)), r)) {
    const S = Kl(l, !0, f, l);
    p.x = S.x + l.clientLeft, p.y = S.y + l.clientTop;
  }
  !r && s && (p.x = Ns(s));
  const h = s && !r && !f ? ew(s, g) : Ei(0), b = d.left + g.scrollLeft - p.x - h.x, y = d.top + g.scrollTop - p.y - h.y;
  return {
    x: b,
    y,
    width: d.width,
    height: d.height
  };
}
function Yd(n) {
  return Xn(n).position === "static";
}
function k0(n, l) {
  if (!Sl(n) || Xn(n).position === "fixed")
    return null;
  if (l)
    return l(n);
  let a = n.offsetParent;
  return Li(n) === a && (a = a.ownerDocument.body), a;
}
function tw(n, l) {
  const a = $t(n);
  if (As(n))
    return a;
  if (!Sl(n)) {
    let s = Xl(n);
    for (; s && !rr(s); ) {
      if (kn(s) && !Yd(s))
        return s;
      s = Xl(s);
    }
    return a;
  }
  let r = k0(n, l);
  for (; r && _D(r) && Yd(r); )
    r = k0(r, l);
  return r && rr(r) && Yd(r) && !ep(r) ? a : r || OD(n) || a;
}
const ID = async function(n) {
  const l = this.getOffsetParent || tw, a = this.getDimensions, r = await a(n.floating);
  return {
    reference: VD(n.reference, await l(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function BD(n) {
  return Xn(n).direction === "rtl";
}
const GD = {
  convertOffsetParentRelativeRectToViewportRelativeRect: ND,
  getDocumentElement: Li,
  getClippingRect: UD,
  getOffsetParent: tw,
  getElementRects: ID,
  getClientRects: MD,
  getDimensions: $D,
  getScale: ea,
  isElement: kn,
  isRTL: BD
};
function nw(n, l) {
  return n.x === l.x && n.y === l.y && n.width === l.width && n.height === l.height;
}
function qD(n, l, a) {
  let r = null, s;
  const f = Li(n);
  function d() {
    var b;
    clearTimeout(s), (b = r) == null || b.disconnect(), r = null;
  }
  function g(b, y) {
    b === void 0 && (b = !1), y === void 0 && (y = 1), d();
    const S = n.getBoundingClientRect(), {
      left: E,
      top: _,
      width: C,
      height: R
    } = S;
    if (b || l(), !C || !R)
      return;
    const T = es(_), V = es(f.clientWidth - (E + C)), L = es(f.clientHeight - (_ + R)), H = es(E), U = {
      rootMargin: -T + "px " + -V + "px " + -L + "px " + -H + "px",
      threshold: Ci(0, vl(1, y)) || 1
    };
    let P = !0;
    function G(Q) {
      const J = Q[0].intersectionRatio;
      if (!nw(S, n.getBoundingClientRect()))
        return g();
      if (J !== y) {
        if (!P)
          return g();
        J ? g(!1, J) : s = setTimeout(() => {
          g(!1, 1e-7);
        }, 1e3);
      }
      P = !1;
    }
    try {
      r = new IntersectionObserver(G, {
        ...U,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(G, U);
    }
    r.observe(n);
  }
  const p = $t(n), h = () => g(a);
  return p.addEventListener("resize", h), g(!0), () => {
    p.removeEventListener("resize", h), d();
  };
}
function FD(n, l, a, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: g = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = r, h = np(n), b = s || f ? [...h ? ur(h) : [], ...l ? ur(l) : []] : [];
  b.forEach((T) => {
    s && T.addEventListener("scroll", a), f && T.addEventListener("resize", a);
  });
  const y = h && g ? qD(h, a, f) : null;
  let S = -1, E = null;
  d && (E = new ResizeObserver((T) => {
    let [V] = T;
    V && V.target === h && E && l && (E.unobserve(l), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var L;
      (L = E) == null || L.observe(l);
    })), a();
  }), h && !p && E.observe(h), l && E.observe(l));
  let _, C = p ? Kl(n) : null;
  p && R();
  function R() {
    const T = Kl(n);
    C && !nw(C, T) && a(), C = T, _ = requestAnimationFrame(R);
  }
  return a(), () => {
    var T;
    b.forEach((V) => {
      s && V.removeEventListener("scroll", a), f && V.removeEventListener("resize", a);
    }), y == null || y(), (T = E) == null || T.disconnect(), E = null, p && cancelAnimationFrame(_);
  };
}
const YD = bD, kD = wD, XD = yD, KD = ED, QD = SD, X0 = hD, ZD = CD, JD = (n, l, a) => {
  const r = /* @__PURE__ */ new Map(), s = a ?? {}, f = {
    ...GD,
    ...s.platform,
    _c: r
  };
  return vD(n, l, {
    ...s,
    platform: f
  });
};
var WD = typeof document < "u", e2 = function() {
}, us = WD ? v.useLayoutEffect : e2;
function vs(n, l) {
  if (n === l)
    return !0;
  if (typeof n != typeof l)
    return !1;
  if (typeof n == "function" && n.toString() === l.toString())
    return !0;
  let a, r, s;
  if (n && l && typeof n == "object") {
    if (Array.isArray(n)) {
      if (a = n.length, a !== l.length) return !1;
      for (r = a; r-- !== 0; )
        if (!vs(n[r], l[r]))
          return !1;
      return !0;
    }
    if (s = Object.keys(n), a = s.length, a !== Object.keys(l).length)
      return !1;
    for (r = a; r-- !== 0; )
      if (!{}.hasOwnProperty.call(l, s[r]))
        return !1;
    for (r = a; r-- !== 0; ) {
      const f = s[r];
      if (!(f === "_owner" && n.$$typeof) && !vs(n[f], l[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && l !== l;
}
function iw(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function K0(n, l) {
  const a = iw(n);
  return Math.round(l * a) / a;
}
function kd(n) {
  const l = v.useRef(n);
  return us(() => {
    l.current = n;
  }), l;
}
function t2(n) {
  n === void 0 && (n = {});
  const {
    placement: l = "bottom",
    strategy: a = "absolute",
    middleware: r = [],
    platform: s,
    elements: {
      reference: f,
      floating: d
    } = {},
    transform: g = !0,
    whileElementsMounted: p,
    open: h
  } = n, [b, y] = v.useState({
    x: 0,
    y: 0,
    strategy: a,
    placement: l,
    middlewareData: {},
    isPositioned: !1
  }), [S, E] = v.useState(r);
  vs(S, r) || E(r);
  const [_, C] = v.useState(null), [R, T] = v.useState(null), V = v.useCallback((X) => {
    X !== U.current && (U.current = X, C(X));
  }, []), L = v.useCallback((X) => {
    X !== P.current && (P.current = X, T(X));
  }, []), H = f || _, N = d || R, U = v.useRef(null), P = v.useRef(null), G = v.useRef(b), Q = p != null, J = kd(p), oe = kd(s), ie = kd(h), fe = v.useCallback(() => {
    if (!U.current || !P.current)
      return;
    const X = {
      placement: l,
      strategy: a,
      middleware: S
    };
    oe.current && (X.platform = oe.current), JD(U.current, P.current, X).then((ae) => {
      const W = {
        ...ae,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ie.current !== !1
      };
      ge.current && !vs(G.current, W) && (G.current = W, on.flushSync(() => {
        y(W);
      }));
    });
  }, [S, l, a, oe, ie]);
  us(() => {
    h === !1 && G.current.isPositioned && (G.current.isPositioned = !1, y((X) => ({
      ...X,
      isPositioned: !1
    })));
  }, [h]);
  const ge = v.useRef(!1);
  us(() => (ge.current = !0, () => {
    ge.current = !1;
  }), []), us(() => {
    if (H && (U.current = H), N && (P.current = N), H && N) {
      if (J.current)
        return J.current(H, N, fe);
      fe();
    }
  }, [H, N, fe, J, Q]);
  const pe = v.useMemo(() => ({
    reference: U,
    floating: P,
    setReference: V,
    setFloating: L
  }), [V, L]), k = v.useMemo(() => ({
    reference: H,
    floating: N
  }), [H, N]), ne = v.useMemo(() => {
    const X = {
      position: a,
      left: 0,
      top: 0
    };
    if (!k.floating)
      return X;
    const ae = K0(k.floating, b.x), W = K0(k.floating, b.y);
    return g ? {
      ...X,
      transform: "translate(" + ae + "px, " + W + "px)",
      ...iw(k.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: a,
      left: ae,
      top: W
    };
  }, [a, g, k.floating, b.x, b.y]);
  return v.useMemo(() => ({
    ...b,
    update: fe,
    refs: pe,
    elements: k,
    floatingStyles: ne
  }), [b, fe, pe, k, ne]);
}
const n2 = (n) => {
  function l(a) {
    return {}.hasOwnProperty.call(a, "current");
  }
  return {
    name: "arrow",
    options: n,
    fn(a) {
      const {
        element: r,
        padding: s
      } = typeof n == "function" ? n(a) : n;
      return r && l(r) ? r.current != null ? X0({
        element: r.current,
        padding: s
      }).fn(a) : {} : r ? X0({
        element: r,
        padding: s
      }).fn(a) : {};
    }
  };
}, i2 = (n, l) => {
  const a = YD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, l]
  };
}, l2 = (n, l) => {
  const a = kD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, l]
  };
}, o2 = (n, l) => ({
  fn: ZD(n).fn,
  options: [n, l]
}), a2 = (n, l) => {
  const a = XD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, l]
  };
}, r2 = (n, l) => {
  const a = KD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, l]
  };
}, u2 = (n, l) => {
  const a = QD(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, l]
  };
}, s2 = (n, l) => {
  const a = n2(n);
  return {
    name: a.name,
    fn: a.fn,
    options: [n, l]
  };
};
var c2 = Object.defineProperty, ip = (n, l) => c2(n, "name", { value: l, configurable: !0 });
function bg(n, l) {
  if (typeof n == "function")
    return n(l);
  n != null && (n.current = l);
}
ip(bg, "setRef");
function lw(...n) {
  return (l) => {
    let a = !1;
    const r = n.map((s) => {
      const f = bg(s, l);
      return !a && typeof f == "function" && (a = !0), f;
    });
    if (a)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : bg(n[s], null);
        }
      };
  };
}
ip(lw, "composeRefs");
function Ms(...n) {
  return v.useCallback(lw(...n), n);
}
ip(Ms, "useComposedRefs");
var f2 = Object.defineProperty, Sn = (n, l) => f2(n, "name", { value: l, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function d2(n, l) {
  const a = v.createContext(l);
  a.displayName = n + "Context";
  const r = /* @__PURE__ */ Sn((f) => {
    const { children: d, ...g } = f, p = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ x.jsx(a.Provider, { value: p, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, p = v.useContext(a);
    if (p) return p;
    if (l !== void 0) return l;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return Sn(s, "useContext"), [r, s];
}
Sn(d2, "createContext");
// @__NO_SIDE_EFFECTS__
function ow(n, l = []) {
  let a = [];
  function r(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const p = a.length;
    a = [...a, d];
    const h = /* @__PURE__ */ Sn((y) => {
      var T;
      const { scope: S, children: E, ..._ } = y, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ x.jsx(C.Provider, { value: R, children: E });
    }, "Provider");
    h.displayName = f + "Provider";
    function b(y, S, E = {}) {
      var T;
      const { optional: _ = !1 } = E, C = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[p]) || g, R = v.useContext(C);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${y}\` must be used within \`${f}\``);
    }
    return Sn(b, "useContext"), [h, b];
  }
  Sn(r, "createContext");
  const s = /* @__PURE__ */ Sn(() => {
    const f = a.map((d) => v.createContext(d));
    return /* @__PURE__ */ Sn(function(g) {
      const p = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: p } }),
        [g, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [r, aw(s, ...l)];
}
Sn(ow, "createContextScope");
function aw(...n) {
  const l = n[0];
  if (n.length === 1) return l;
  const a = /* @__PURE__ */ Sn(() => {
    const r = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Sn(function(f) {
      const d = r.reduce((g, { useScope: p, scopeName: h }) => {
        const y = p(f)[`__scope${h}`];
        return { ...g, ...y };
      }, {});
      return v.useMemo(() => ({ [`__scope${l.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return a.scopeName = l.scopeName, a;
}
Sn(aw, "composeContextScopes");
var g2 = Object.defineProperty, ni = (n, l) => g2(n, "name", { value: l, configurable: !0 }), Q0 = It[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function rw(n) {
  const l = v.forwardRef((a, r) => {
    let { children: s, ...f } = a, d = null, g = !1;
    const p = [];
    s = yl(s), v.Children.forEach(s, (S) => {
      var E;
      if (fw(S)) {
        g = !0;
        const _ = S;
        let C = "child" in _.props ? _.props.child : _.props.children;
        for (; zi(C) && typeof Q0 == "function"; )
          C = Q0(C._payload);
        d = m2(_, C), p.push((E = d == null ? void 0 : d.props) == null ? void 0 : E.children);
      } else
        p.push(S);
    }), d ? d = v.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const h = d ? cw(d) : void 0, b = Ms(r, h);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? h2(n) : v2(n)
        );
      return s;
    }
    const y = sw(f, d.props ?? {});
    return d.type !== v.Fragment && (y.ref = r ? b : h), v.cloneElement(d, y);
  });
  return l.displayName = `${n}.Slot`, l;
}
ni(rw, "createSlot");
var uw = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function p2(n) {
  const l = /* @__PURE__ */ ni((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = uw, l;
}
ni(p2, "createSlottable");
var m2 = /* @__PURE__ */ ni((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function sw(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      const p = f(...g);
      return s(...g), p;
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" ? a[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = dw(f, s));
  }
  return { ...n, ...a };
}
ni(sw, "mergeProps");
function cw(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
ni(cw, "getElementRef");
function fw(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === uw;
}
ni(fw, "isSlottable");
function dw(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
ni(dw, "concatAriaDescribedby");
var v2 = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), h2 = /* @__PURE__ */ ni((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), y2 = Object.defineProperty, S2 = (n, l) => y2(n, "name", { value: l, configurable: !0 }), x2 = [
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
], gw = x2.reduce((n, l) => {
  const a = /* @__PURE__ */ rw(`Primitive.${l}`), r = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, p = d ? a : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${l}`, { ...n, [l]: r };
}, {});
function b2(n, l) {
  n && on.flushSync(() => n.dispatchEvent(l));
}
S2(b2, "dispatchDiscreteCustomEvent");
var w2 = Object.defineProperty, C2 = (n, l) => w2(n, "name", { value: l, configurable: !0 });
function pw(n) {
  const [l, a] = v.useState(void 0);
  return nt(() => {
    if (n) {
      a({ width: n.offsetWidth, height: n.offsetHeight });
      let r = 0;
      const s = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length)
          return;
        const d = f[0];
        window.cancelAnimationFrame(r), r = window.requestAnimationFrame(() => {
          let g, p;
          if ("borderBoxSize" in d) {
            const h = d.borderBoxSize, b = Array.isArray(h) ? h[0] : h;
            g = b.inlineSize, p = b.blockSize;
          } else
            g = n.offsetWidth, p = n.offsetHeight;
          a({ width: g, height: p });
        });
      });
      return s.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(r), s.unobserve(n);
      };
    } else
      a(void 0);
  }, [n]), l;
}
C2(pw, "useSize");
var E2 = Object.defineProperty, pl = (n, l) => E2(n, "name", { value: l, configurable: !0 }), Z0 = {
  Partial: "partial"
}, J0 = {
  Optimized: "optimized",
  Always: "always"
}, mw = "Popper", [vw, hw] = /* @__PURE__ */ ow(mw), [_2, yw] = vw(mw), R2 = /* @__PURE__ */ pl((n) => {
  const { __scopePopper: l, children: a } = n, [r, s] = v.useState(null), [f, d] = v.useState(void 0);
  return /* @__PURE__ */ x.jsx(
    _2,
    {
      scope: l,
      anchor: r,
      onAnchorChange: s,
      placementState: f,
      setPlacementState: d,
      children: a
    }
  );
}, "Popper"), T2 = "PopperAnchor", O2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ pl(function(l, a) {
    const { __scopePopper: r, virtualRef: s, ...f } = l, d = yw(T2, r), g = v.useRef(null), p = d.onAnchorChange, h = v.useCallback(
      (C) => {
        g.current = C, C && p(C);
      },
      [p]
    ), b = Ms(a, h), y = v.useRef(null);
    v.useEffect(() => {
      if (!s)
        return;
      const C = y.current;
      y.current = s.current, C !== y.current && p(y.current);
    });
    const S = d.placementState && zs(d.placementState), E = S == null ? void 0 : S[0], _ = S == null ? void 0 : S[1];
    return s ? null : /* @__PURE__ */ x.jsx(
      gw.div,
      {
        "data-radix-popper-side": E,
        "data-radix-popper-align": _,
        ...f,
        ref: b
      }
    );
  }, "PopperAnchor")
), Sw = "PopperContent", [A2, IM] = vw(Sw), D2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ pl(function(l, a) {
    var we, te, Z, re, xe, Re, Ae;
    const {
      __scopePopper: r,
      side: s = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: g = 0,
      arrowPadding: p = 0,
      avoidCollisions: h = !0,
      collisionBoundary: b = [],
      collisionPadding: y = 0,
      sticky: S = Z0.Partial,
      hideWhenDetached: E = !1,
      updatePositionStrategy: _ = J0.Optimized,
      onPlaced: C,
      ...R
    } = l, T = yw(Sw, r), [V, L] = v.useState(null), H = Ms(a, L), [N, U] = v.useState(null), P = pw(N), G = (P == null ? void 0 : P.width) ?? 0, Q = (P == null ? void 0 : P.height) ?? 0, J = s + (d !== "center" ? "-" + d : ""), oe = typeof y == "number" ? y : { top: 0, right: 0, bottom: 0, left: 0, ...y }, ie = Array.isArray(b) ? b : [b], fe = ie.length > 0, ge = {
      padding: oe,
      boundary: ie.filter(xw),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: fe
    }, { refs: pe, floatingStyles: k, placement: ne, isPositioned: X, middlewareData: ae } = t2({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: J,
      whileElementsMounted: /* @__PURE__ */ pl((...dt) => FD(...dt, {
        animationFrame: _ === J0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        i2({ mainAxis: f + Q, alignmentAxis: g }),
        h && l2({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === Z0.Partial ? { limiter: o2() } : {},
          ...ge
        }),
        h && a2({ ...ge }),
        r2({
          ...ge,
          apply: /* @__PURE__ */ pl(({ elements: dt, rects: ke, availableWidth: je, availableHeight: an }) => {
            const { width: bl, height: Nn } = ke.reference, li = dt.floating.style;
            li.setProperty("--radix-popper-available-width", `${je}px`), li.setProperty("--radix-popper-available-height", `${an}px`), li.setProperty("--radix-popper-anchor-width", `${bl}px`), li.setProperty("--radix-popper-anchor-height", `${Nn}px`);
          }, "apply")
        }),
        N && s2({ element: N, padding: p }),
        N2({ arrowWidth: G, arrowHeight: Q }),
        E && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        u2(
          fe ? { strategy: "referenceHidden", ...ge } : {
            strategy: "referenceHidden",
            padding: ge.padding,
            altBoundary: ge.altBoundary
          }
        )
      ]
    }), W = T.setPlacementState;
    nt(() => (W(ne), () => {
      W(void 0);
    }), [ne, W]);
    const [ye, Me] = zs(ne), se = Yn(C);
    nt(() => {
      X && (se == null || se());
    }, [X, se]);
    const A = (we = ae.arrow) == null ? void 0 : we.x, q = (te = ae.arrow) == null ? void 0 : te.y, K = ((Z = ae.arrow) == null ? void 0 : Z.centerOffset) !== 0, [le, be] = v.useState();
    return nt(() => {
      V && be(window.getComputedStyle(V).zIndex);
    }, [V]), /* @__PURE__ */ x.jsx(
      "div",
      {
        ref: pe.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...k,
          transform: X ? k.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: le,
          "--radix-popper-transform-origin": [
            (re = ae.transformOrigin) == null ? void 0 : re.x,
            (xe = ae.transformOrigin) == null ? void 0 : xe.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Re = ae.hide) == null ? void 0 : Re.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: l.dir,
        children: /* @__PURE__ */ x.jsx(
          A2,
          {
            scope: r,
            placedSide: ye,
            placedAlign: Me,
            onArrowChange: U,
            arrowX: A,
            arrowY: q,
            shouldHideArrow: K,
            children: /* @__PURE__ */ x.jsx(
              gw.div,
              {
                "data-side": ye,
                "data-align": Me,
                ...R,
                ref: H,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: X ? (Ae = R.style) == null ? void 0 : Ae.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function xw(n) {
  return n !== null;
}
pl(xw, "isNotNull");
var N2 = /* @__PURE__ */ pl((n) => ({
  name: "transformOrigin",
  options: n,
  fn(l) {
    var R, T, V;
    const { placement: a, rects: r, middlewareData: s } = l, d = ((R = s.arrow) == null ? void 0 : R.centerOffset) !== 0, g = d ? 0 : n.arrowWidth, p = d ? 0 : n.arrowHeight, [h, b] = zs(a), y = { start: "0%", center: "50%", end: "100%" }[b], S = (((T = s.arrow) == null ? void 0 : T.x) ?? 0) + g / 2, E = (((V = s.arrow) == null ? void 0 : V.y) ?? 0) + p / 2;
    let _ = "", C = "";
    return h === "bottom" ? (_ = d ? y : `${S}px`, C = `${-p}px`) : h === "top" ? (_ = d ? y : `${S}px`, C = `${r.floating.height + p}px`) : h === "right" ? (_ = `${-p}px`, C = d ? y : `${E}px`) : h === "left" && (_ = `${r.floating.width + p}px`, C = d ? y : `${E}px`), { data: { x: _, y: C } };
  }
}), "transformOrigin");
function zs(n) {
  const [l, a = "center"] = n.split("-");
  return [l, a];
}
pl(zs, "getSideAndAlignFromPlacement");
var M2 = Object.defineProperty, ii = (n, l) => M2(n, "name", { value: l, configurable: !0 }), W0 = It[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function lp(n) {
  const l = v.forwardRef((a, r) => {
    let { children: s, ...f } = a, d = null, g = !1;
    const p = [];
    s = yl(s), v.Children.forEach(s, (S) => {
      var E;
      if (Ew(S)) {
        g = !0;
        const _ = S;
        let C = "child" in _.props ? _.props.child : _.props.children;
        for (; zi(C) && typeof W0 == "function"; )
          C = W0(C._payload);
        d = j2(_, C), p.push((E = d == null ? void 0 : d.props) == null ? void 0 : E.children);
      } else
        p.push(S);
    }), d ? d = v.cloneElement(d, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const h = d ? Cw(d) : void 0, b = ti(r, h);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? H2(n) : L2(n)
        );
      return s;
    }
    const y = ww(f, d.props ?? {});
    return d.type !== v.Fragment && (y.ref = r ? b : h), v.cloneElement(d, y);
  });
  return l.displayName = `${n}.Slot`, l;
}
ii(lp, "createSlot");
var bw = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function z2(n) {
  const l = /* @__PURE__ */ ii((a) => "child" in a ? a.children(a.child) : a.children, "Slottable");
  return l.displayName = `${n}.Slottable`, l.__radixId = bw, l;
}
ii(z2, "createSlottable");
var j2 = /* @__PURE__ */ ii((n, l) => "child" in n.props ? v.isValidElement(l) ? v.cloneElement(l, void 0, n.props.children(l.props.children)) : null : v.isValidElement(l) ? l : null, "getSlottableElementFromSlottable");
function ww(n, l) {
  const a = { ...l };
  for (const r in l) {
    const s = n[r], f = l[r];
    /^on[A-Z]/.test(r) ? s && f ? a[r] = (...g) => {
      const p = f(...g);
      return s(...g), p;
    } : s && (a[r] = s) : r === "style" ? a[r] = { ...s, ...f } : r === "className" ? a[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (a[r] = _w(f, s));
  }
  return { ...n, ...a };
}
ii(ww, "mergeProps");
function Cw(n) {
  var r, s;
  let l = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, a = l && "isReactWarning" in l && l.isReactWarning;
  return a ? n.ref : (l = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, a = l && "isReactWarning" in l && l.isReactWarning, a ? n.props.ref : n.props.ref || n.ref);
}
ii(Cw, "getElementRef");
function Ew(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === bw;
}
ii(Ew, "isSlottable");
function _w(...n) {
  const l = /* @__PURE__ */ new Set();
  for (const a of n)
    if (typeof a == "string")
      for (const r of String(a).trim().split(/\s+/))
        r && l.add(r);
  return l.size > 0 ? Array.from(l).join(" ") : void 0;
}
ii(_w, "concatAriaDescribedby");
var L2 = /* @__PURE__ */ ii((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), H2 = /* @__PURE__ */ ii((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), P2 = Object.defineProperty, U2 = (n, l) => P2(n, "name", { value: l, configurable: !0 }), $2 = [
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
], Hi = $2.reduce((n, l) => {
  const a = /* @__PURE__ */ lp(`Primitive.${l}`), r = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, p = d ? a : l;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(p, { ...g, ref: f });
  });
  return r.displayName = `Primitive.${l}`, { ...n, [l]: r };
}, {});
function V2(n, l) {
  n && on.flushSync(() => n.dispatchEvent(l));
}
U2(V2, "dispatchDiscreteCustomEvent");
var I2 = Object.freeze({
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
}), B2 = Object.defineProperty, Rw = (n, l) => B2(n, "name", { value: l, configurable: !0 });
function G2(n, l) {
  return n.width === l.width && n.height === l.height && n.top === l.top && n.right === l.right && n.bottom === l.bottom && n.left === l.left;
}
Rw(G2, "rectEquals");
function wg(n, [l, a]) {
  return Math.min(a, Math.max(l, n));
}
Rw(wg, "clamp");
var q2 = Object.defineProperty, Be = (n, l) => q2(n, "name", { value: l, configurable: !0 }), eS = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, F2 = {
  RTL: "rtl"
}, Y2 = [" ", "Enter", "ArrowUp", "ArrowDown"], k2 = [" ", "Enter"], ia = "Select", [js, op, X2] = /* @__PURE__ */ Pb(ia), [Wl, BM] = /* @__PURE__ */ qb(ia, [
  X2,
  hw
]), ap = hw(), [K2, xl] = Wl(ia), [Q2, Z2] = Wl(ia);
function Tw(n) {
  const {
    __scopeSelect: l,
    children: a,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    value: d,
    defaultValue: g,
    onValueChange: p,
    dir: h,
    name: b,
    autoComplete: y,
    disabled: S,
    required: E,
    form: _,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: C
  } = n, R = ap(l), [T, V] = v.useState(null), [L, H] = v.useState(null), [N, U] = v.useState(!1), P = Yb(h), [G, Q] = ds({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: ia
  }), [J, oe] = ds({
    prop: d,
    defaultProp: g,
    onChange: p,
    caller: ia
  }), ie = v.useRef(null), fe = v.useRef(!1), [ge, pe] = v.useState(null), k = /* @__PURE__ */ Be((K) => {
    pe({
      value: K,
      hasConsumerStoppedPropagation: fe.current
    }), oe(K);
  }, "handleUserSelect"), ne = v.useRef(J);
  v.useEffect(() => {
    const K = _ ? T == null ? void 0 : T.ownerDocument.getElementById(_) : T == null ? void 0 : T.form;
    if (K instanceof HTMLFormElement) {
      const le = /* @__PURE__ */ Be(() => oe(ne.current), "reset");
      return K.addEventListener("reset", le), () => K.removeEventListener("reset", le);
    }
  }, [_, T, oe]);
  const X = T ? !!_ || !!T.closest("form") : !0, [ae, W] = v.useState(/* @__PURE__ */ new Set()), ye = na(), Me = Array.from(ae).map((K) => K.props.value).join(";"), se = v.useCallback((K) => {
    W((le) => new Set(le).add(K));
  }, []), A = v.useCallback((K) => {
    W((le) => {
      const be = new Set(le);
      return be.delete(K), be;
    });
  }, []), q = {
    required: E,
    trigger: T,
    onTriggerChange: V,
    valueNode: L,
    onValueNodeChange: H,
    valueNodeHasChildren: N,
    onValueNodeHasChildrenChange: U,
    contentId: ye,
    value: J,
    onValueChange: oe,
    hasConsumerStoppedPropagationRef: fe,
    userSelection: ge,
    onUserSelect: k,
    open: G,
    onOpenChange: Q,
    dir: P,
    triggerPointerDownPosRef: ie,
    disabled: S,
    name: b,
    autoComplete: y,
    form: _,
    nativeOptions: ae,
    nativeSelectKey: Me,
    isFormControl: X
  };
  return /* @__PURE__ */ x.jsx(R2, { ...R, children: /* @__PURE__ */ x.jsx(K2, { scope: l, ...q, children: /* @__PURE__ */ x.jsx(js.Provider, { scope: l, children: /* @__PURE__ */ x.jsx(
    Q2,
    {
      scope: l,
      onNativeOptionAdd: se,
      onNativeOptionRemove: A,
      children: Dw(C) ? C(q) : a
    }
  ) }) }) });
}
Be(Tw, "SelectProvider");
var J2 = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: l, children: a, ...r } = n;
  return /* @__PURE__ */ x.jsx(
    Tw,
    {
      __scopeSelect: l,
      ...r,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        a,
        s ? /* @__PURE__ */ x.jsx(
          CN,
          {
            __scopeSelect: l
          }
        ) : null
      ] })
    }
  );
}, "Select"), W2 = "SelectTrigger", eN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(l, a) {
    const { __scopeSelect: r, disabled: s = !1, ...f } = l, d = ap(r), g = xl(W2, r), p = g.disabled || s, h = ti(a, g.onTriggerChange), b = op(r), y = v.useRef("touch"), [S, E, _] = rp((R) => {
      const T = b().filter((H) => !H.disabled), V = T.find((H) => H.value === g.value), L = up(T, R, V);
      L !== void 0 && g.onUserSelect(L.value);
    }), C = /* @__PURE__ */ Be((R) => {
      p || (g.onOpenChange(!0), _()), R && (g.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ x.jsx(O2, { asChild: !0, ...d, children: /* @__PURE__ */ x.jsx(
      Hi.button,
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
        "data-placeholder": fr(g.value) ? "" : void 0,
        ...f,
        ref: h,
        onClick: We(f.onClick, (R) => {
          R.currentTarget.focus(), y.current !== "mouse" && C(R);
        }),
        onPointerDown: We(f.onPointerDown, (R) => {
          y.current = R.pointerType;
          const T = R.target;
          T.hasPointerCapture(R.pointerId) && T.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (C(R), R.preventDefault());
        }),
        onKeyDown: We(f.onKeyDown, (R) => {
          const T = S.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (g.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), E(R.key)), !(T && R.key === " ") && Y2.includes(R.key) && (C(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), tN = "SelectValue", nN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(l, a) {
    const { __scopeSelect: r, className: s, style: f, children: d, placeholder: g = "", ...p } = l, h = xl(tN, r), { onValueNodeHasChildrenChange: b } = h, y = d !== void 0, S = ti(a, h.onValueNodeChange);
    nt(() => {
      b(y);
    }, [b, y]);
    const E = fr(h.value);
    return /* @__PURE__ */ x.jsx(
      Hi.span,
      {
        ...p,
        asChild: E ? !1 : p.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ x.jsx(v.Fragment, { children: E ? g : d }, E ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), iN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(l, a) {
    const { __scopeSelect: r, children: s, ...f } = l;
    return /* @__PURE__ */ x.jsx(Hi.span, { "aria-hidden": !0, ...f, ref: a, children: s || "▼" });
  }, "SelectIcon")
), lN = "SelectPortal", [oN, aN] = Wl(lN, {
  forceMount: void 0
}), rN = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: l, forceMount: a, ...r } = n;
  return /* @__PURE__ */ x.jsx(oN, { scope: n.__scopeSelect, forceMount: a, children: /* @__PURE__ */ x.jsx(db, { asChild: !0, ...r }) });
}, "SelectPortal"), Ql = "SelectContent", uN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(l, a) {
    const r = aN(Ql, l.__scopeSelect), { forceMount: s = r.forceMount, ...f } = l, d = xl(Ql, l.__scopeSelect), [g, p] = v.useState();
    return nt(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ x.jsx(ws, { present: s || d.open, children: ({ present: h }) => h ? /* @__PURE__ */ x.jsx(fN, { ...f, ref: a }) : /* @__PURE__ */ x.jsx(sN, { ...f, fragment: g }) });
  }, "SelectContent")
), sN = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(l, a) {
  const { __scopeSelect: r, children: s, fragment: f } = l;
  return f ? on.createPortal(
    /* @__PURE__ */ x.jsx(Ow, { scope: r, children: /* @__PURE__ */ x.jsx(js.Slot, { scope: r, children: /* @__PURE__ */ x.jsx("div", { ref: a, children: s }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), Rn = 10, [Ow, Ls] = Wl(Ql), cN = /* @__PURE__ */ lp("SelectContent.RemoveScroll"), fN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(l, a) {
    const { __scopeSelect: r } = l, {
      position: s = eS.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: g,
      //
      // PopperContent props
      side: p,
      sideOffset: h,
      align: b,
      alignOffset: y,
      arrowPadding: S,
      collisionBoundary: E,
      collisionPadding: _,
      sticky: C,
      hideWhenDetached: R,
      avoidCollisions: T,
      //
      ...V
    } = l, L = xl(Ql, r), [H, N] = v.useState(null), [U, P] = v.useState(null), G = ti(a, N), [Q, J] = v.useState(null), [oe, ie] = v.useState(
      null
    ), fe = op(r), [ge, pe] = v.useState(!1), k = v.useRef(!1), ne = v.useRef(!1), X = v.useRef(!1);
    v.useEffect(() => {
      if (H) {
        const te = H.ownerDocument;
        return _s(/* @__PURE__ */ new Set([H]), te.body);
      }
    }, [H]), Es();
    const ae = v.useCallback(
      (te) => {
        const [Z, ...re] = fe().map((Ae) => Ae.ref.current), [xe] = re.slice(-1), Re = document.activeElement;
        for (const Ae of te)
          if (Ae === Re || (Ae == null || Ae.scrollIntoView({ block: "nearest" }), Ae === Z && U && (U.scrollTop = 0), Ae === xe && U && (U.scrollTop = U.scrollHeight), Ae == null || Ae.focus(), document.activeElement !== Re)) return;
      },
      [fe, U]
    ), W = v.useCallback(
      () => ae([Q, H]),
      [ae, Q, H]
    );
    v.useEffect(() => {
      ge && W();
    }, [ge, W]);
    const { onOpenChange: ye, triggerPointerDownPosRef: Me } = L;
    v.useEffect(() => {
      if (H) {
        let te = { x: 0, y: 0 };
        const Z = /* @__PURE__ */ Be((xe) => {
          var Re, Ae;
          te = {
            x: Math.abs(Math.round(xe.pageX) - (((Re = Me.current) == null ? void 0 : Re.x) ?? 0)),
            y: Math.abs(Math.round(xe.pageY) - (((Ae = Me.current) == null ? void 0 : Ae.y) ?? 0))
          };
        }, "handlePointerMove"), re = /* @__PURE__ */ Be((xe) => {
          te.x <= 10 && te.y <= 10 ? xe.preventDefault() : xe.composedPath().includes(H) || ye(!1), document.removeEventListener("pointermove", Z), Me.current = null;
        }, "handlePointerUp");
        return Me.current !== null && (document.addEventListener("pointermove", Z), document.addEventListener("pointerup", re, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", Z), document.removeEventListener("pointerup", re, { capture: !0 });
        };
      }
    }, [H, ye, Me]), v.useEffect(() => {
      const te = /* @__PURE__ */ Be(() => ye(!1), "close");
      return window.addEventListener("blur", te), window.addEventListener("resize", te), () => {
        window.removeEventListener("blur", te), window.removeEventListener("resize", te);
      };
    }, [ye]);
    const [se, A] = rp((te) => {
      const Z = fe().filter((Re) => !Re.disabled), re = Z.find((Re) => Re.ref.current === document.activeElement), xe = up(Z, te, re);
      xe && setTimeout(() => {
        var Re;
        return (Re = xe.ref.current) == null ? void 0 : Re.focus();
      });
    }), q = v.useCallback(
      (te, Z, re) => {
        const xe = !ne.current;
        xe && (ne.current = !0);
        const Re = !k.current && !re;
        L.value !== void 0 && L.value === Z || Re ? (J(te), Re && (k.current = !0)) : xe && J(te);
      },
      [L.value]
    ), K = v.useCallback(() => H == null ? void 0 : H.focus(), [H]), le = v.useCallback(
      (te, Z, re) => {
        if (!te) return;
        const xe = !X.current;
        xe && (X.current = !0);
        const Re = !k.current && !re;
        (L.value !== void 0 && L.value === Z || Re || xe) && ie(te);
      },
      [L.value]
    ), be = s === eS.Popper ? tS : dN, we = be === tS ? {
      side: p,
      sideOffset: h,
      align: b,
      alignOffset: y,
      arrowPadding: S,
      collisionBoundary: E,
      collisionPadding: _,
      sticky: C,
      hideWhenDetached: R,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ x.jsx(
      Ow,
      {
        scope: r,
        content: H,
        viewport: U,
        onViewportChange: P,
        itemRefCallback: q,
        selectedItem: Q,
        onItemLeave: K,
        itemTextRefCallback: le,
        focusSelectedItem: W,
        selectedItemText: oe,
        position: s,
        isPositioned: ge,
        searchRef: se,
        children: /* @__PURE__ */ x.jsx(xs, { as: cN, allowPinchZoom: !0, children: /* @__PURE__ */ x.jsx(
          Xx,
          {
            asChild: !0,
            trapped: L.open,
            onMountAutoFocus: (te) => {
              te.preventDefault();
            },
            onUnmountAutoFocus: We(f, (te) => {
              var Z;
              (Z = L.trigger) == null || Z.focus({ preventScroll: !0 }), te.preventDefault();
            }),
            children: /* @__PURE__ */ x.jsx(
              Px,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: g,
                onFocusOutside: (te) => te.preventDefault(),
                onDismiss: () => L.onOpenChange(!1),
                children: /* @__PURE__ */ x.jsx(
                  be,
                  {
                    role: "listbox",
                    id: L.contentId,
                    "data-state": L.open ? "open" : "closed",
                    dir: L.dir,
                    onContextMenu: (te) => te.preventDefault(),
                    ...V,
                    ...we,
                    onPlaced: () => pe(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...V.style
                    },
                    onKeyDown: We(V.onKeyDown, (te) => {
                      const Z = te.ctrlKey || te.altKey || te.metaKey;
                      if (te.key === "Tab" && te.preventDefault(), !Z && te.key.length === 1 && A(te.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(te.key)) {
                        let xe = fe().filter((Re) => !Re.disabled).map((Re) => Re.ref.current);
                        if (["ArrowUp", "End"].includes(te.key) && (xe = xe.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(te.key)) {
                          const Re = te.target, Ae = xe.indexOf(Re);
                          xe = xe.slice(Ae + 1);
                        }
                        setTimeout(() => ae(xe)), te.preventDefault();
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
), dN = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(l, a) {
  const { __scopeSelect: r, onPlaced: s, ...f } = l, d = xl(Ql, r), g = Ls(Ql, r), [p, h] = v.useState(null), [b, y] = v.useState(null), S = ti(a, y), E = op(r), _ = v.useRef(!1), C = v.useRef(!0), { viewport: R, selectedItem: T, selectedItemText: V, focusSelectedItem: L } = g, H = v.useCallback(() => {
    if (d.trigger && d.valueNode && p && b && R && T && V) {
      const G = d.trigger.getBoundingClientRect(), Q = b.getBoundingClientRect(), J = d.valueNode.getBoundingClientRect(), oe = V.getBoundingClientRect();
      if (d.dir !== F2.RTL) {
        const re = oe.left - Q.left, xe = J.left - re, Re = G.left - xe, Ae = G.width + Re, dt = Math.max(Ae, Q.width), ke = window.innerWidth - Rn, je = wg(xe, [
          Rn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Rn, ke - dt)
        ]);
        p.style.minWidth = Ae + "px", p.style.left = je + "px";
      } else {
        const re = Q.right - oe.right, xe = window.innerWidth - J.right - re, Re = window.innerWidth - G.right - xe, Ae = G.width + Re, dt = Math.max(Ae, Q.width), ke = window.innerWidth - Rn, je = wg(xe, [
          Rn,
          Math.max(Rn, ke - dt)
        ]);
        p.style.minWidth = Ae + "px", p.style.right = je + "px";
      }
      const ie = E(), fe = window.innerHeight - Rn * 2, ge = R.scrollHeight, pe = window.getComputedStyle(b), k = parseInt(pe.borderTopWidth, 10), ne = parseInt(pe.paddingTop, 10), X = parseInt(pe.borderBottomWidth, 10), ae = parseInt(pe.paddingBottom, 10), W = k + ne + ge + ae + X, ye = Math.min(T.offsetHeight * 5, W), Me = window.getComputedStyle(R), se = parseInt(Me.paddingTop, 10), A = parseInt(Me.paddingBottom, 10), q = G.top + G.height / 2 - Rn, K = fe - q, le = T.offsetHeight / 2, be = T.offsetTop + le, we = k + ne + be, te = W - we;
      if (we <= q) {
        const re = ie.length > 0 && T === ie[ie.length - 1].ref.current;
        p.style.bottom = "0px";
        const xe = b.clientHeight - R.offsetTop - R.offsetHeight, Re = Math.max(
          K,
          le + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (re ? A : 0) + xe + X
        ), Ae = we + Re;
        p.style.height = Ae + "px";
      } else {
        const re = ie.length > 0 && T === ie[0].ref.current;
        p.style.top = "0px";
        const Re = Math.max(
          q,
          k + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (re ? se : 0) + le
        ) + te;
        p.style.height = Re + "px", R.scrollTop = we - q + R.offsetTop;
      }
      p.style.margin = `${Rn}px 0`, p.style.minHeight = ye + "px", p.style.maxHeight = fe + "px", s == null || s(), requestAnimationFrame(() => _.current = !0);
    }
  }, [
    E,
    d.trigger,
    d.valueNode,
    p,
    b,
    R,
    T,
    V,
    d.dir,
    s
  ]);
  nt(() => H(), [H]);
  const [N, U] = v.useState();
  nt(() => {
    b && U(window.getComputedStyle(b).zIndex);
  }, [b]);
  const P = v.useCallback(
    (G) => {
      G && C.current === !0 && (H(), L == null || L(), C.current = !1);
    },
    [H, L]
  );
  return /* @__PURE__ */ x.jsx(
    gN,
    {
      scope: r,
      contentWrapper: p,
      shouldExpandOnScrollRef: _,
      onScrollButtonChange: P,
      children: /* @__PURE__ */ x.jsx(
        "div",
        {
          ref: h,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: N
          },
          children: /* @__PURE__ */ x.jsx(
            Hi.div,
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
}, "SelectItemAlignedPosition")), tS = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(l, a) {
  const {
    __scopeSelect: r,
    align: s = "start",
    collisionPadding: f = Rn,
    ...d
  } = l, g = ap(r);
  return /* @__PURE__ */ x.jsx(
    D2,
    {
      ...g,
      ...d,
      ref: a,
      align: s,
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
}, "SelectPopperPosition")), [gN, pN] = Wl(Ql, {}), nS = "SelectViewport", mN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(l, a) {
    const { __scopeSelect: r, nonce: s, ...f } = l, d = Ls(nS, r), g = pN(nS, r), p = ti(a, d.onViewportChange), h = v.useRef(0);
    return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ x.jsx(js.Slot, { scope: r, children: /* @__PURE__ */ x.jsx(
        Hi.div,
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
            const y = b.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: E } = g;
            if (E != null && E.current && S) {
              const _ = Math.abs(h.current - y.scrollTop);
              if (_ > 0) {
                const C = window.innerHeight - Rn * 2, R = parseFloat(S.style.minHeight), T = parseFloat(S.style.height), V = Math.max(R, T);
                if (V < C) {
                  const L = V + _, H = Math.min(C, L), N = L - H;
                  S.style.height = H + "px", S.style.bottom === "0px" && (y.scrollTop = N > 0 ? N : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            h.current = y.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), vN = "SelectGroup", [GM, qM] = Wl(vN), Cg = "SelectItem", [hN, Aw] = Wl(Cg), yN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(l, a) {
    const {
      __scopeSelect: r,
      value: s,
      disabled: f = !1,
      textValue: d,
      ...g
    } = l, p = xl(Cg, r), h = Ls(Cg, r), b = p.value === s, [y, S] = v.useState(d ?? ""), [E, _] = v.useState(!1), C = Yn(
      (H) => {
        var N;
        return (N = h.itemRefCallback) == null ? void 0 : N.call(h, H, s, f);
      }
    ), R = ti(a, C), T = na(), V = v.useRef("touch");
    function L(H) {
      p.hasConsumerStoppedPropagationRef.current = H.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return Be(L, "handleSelect"), /* @__PURE__ */ x.jsx(
      hN,
      {
        scope: r,
        value: s,
        disabled: f,
        textId: T,
        isSelected: b,
        onItemTextChange: v.useCallback((H) => {
          S((N) => N || ((H == null ? void 0 : H.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ x.jsx(
          js.ItemSlot,
          {
            scope: r,
            value: s,
            disabled: f,
            textValue: y,
            children: /* @__PURE__ */ x.jsx(
              Hi.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": E ? "" : void 0,
                "aria-selected": b && E,
                "data-state": b ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...g,
                ref: R,
                onFocus: We(g.onFocus, () => _(!0)),
                onBlur: We(g.onBlur, () => _(!1)),
                onClick: We(g.onClick, (H) => {
                  f || V.current !== "mouse" && L(H);
                }),
                onPointerUp: We(g.onPointerUp, (H) => {
                  f || V.current === "mouse" && L(H);
                }),
                onPointerDown: We(g.onPointerDown, (H) => {
                  V.current = H.pointerType;
                }),
                onPointerMove: We(g.onPointerMove, (H) => {
                  var N;
                  V.current = H.pointerType, f ? (N = h.onItemLeave) == null || N.call(h) : V.current === "mouse" && H.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: We(g.onPointerLeave, (H) => {
                  var N;
                  H.currentTarget === document.activeElement && ((N = h.onItemLeave) == null || N.call(h));
                }),
                onKeyDown: We(g.onKeyDown, (H) => {
                  var U;
                  f || H.target !== H.currentTarget || ((U = h.searchRef) == null ? void 0 : U.current) !== "" && H.key === " " || (k2.includes(H.key) && L(H), H.key === " " && H.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), ts = "SelectItemText", SN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(l, a) {
    const { __scopeSelect: r, className: s, style: f, ...d } = l, g = xl(ts, r), p = Ls(ts, r), h = Aw(ts, r), b = Z2(ts, r), [y, S] = v.useState(null), E = Yn(
      (L) => {
        var H;
        return (H = p.itemTextRefCallback) == null ? void 0 : H.call(p, L, h.value, h.disabled);
      }
    ), _ = ti(
      a,
      S,
      h.onItemTextChange,
      E
    ), C = y == null ? void 0 : y.textContent, R = v.useMemo(
      () => /* @__PURE__ */ x.jsx("option", { value: h.value, disabled: h.disabled, children: C }, h.value),
      [h.disabled, h.value, C]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: V } = b;
    return nt(() => (T(R), () => V(R)), [T, V, R]), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(Hi.span, { id: h.textId, ...d, ref: _ }),
      h.isSelected && g.valueNode && !g.valueNodeHasChildren && !fr(g.value) ? on.createPortal(d.children, g.valueNode) : null
    ] });
  }, "SelectItemText")
), xN = "SelectItemIndicator", bN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(l, a) {
    const { __scopeSelect: r, ...s } = l;
    return Aw(xN, r).isSelected ? /* @__PURE__ */ x.jsx(Hi.span, { "aria-hidden": !0, ...s, ref: a }) : null;
  }, "SelectItemIndicator")
), wN = "SelectBubbleInput", CN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function({ __scopeSelect: l, ...a }, r) {
    const s = xl(wN, l), { value: f, onValueChange: d, required: g, disabled: p, name: h, autoComplete: b, form: y, userSelection: S } = s, { nativeOptions: E, nativeSelectKey: _ } = s, C = v.useRef(null), R = ti(r, C), T = f ?? "", V = v.useRef(T), L = v.useRef(S), H = v.useRef(!1), N = Array.from(E).some(
      (U) => (U.props.value ?? "") === ""
    );
    return v.useEffect(() => {
      const U = C.current;
      if (!U) return;
      const P = window.HTMLSelectElement.prototype, Q = Object.getOwnPropertyDescriptor(
        P,
        "value"
      ).set, J = S !== null && S !== L.current;
      L.current = S;
      const oe = V.current !== T;
      V.current = T;
      const ie = J && oe;
      if (J && !oe && S.value !== T && !S.hasConsumerStoppedPropagation && Q) {
        H.current = !0;
        try {
          Q.call(U, S.value), U.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          H.current = !1, Q.call(U, T);
        }
        return;
      }
      const fe = ie && !S.hasConsumerStoppedPropagation;
      if (oe && Q) {
        const ge = new Event("change", { bubbles: fe });
        Q.call(U, T), U.dispatchEvent(ge);
      }
    }, [T, S]), /* @__PURE__ */ x.jsxs(
      Hi.select,
      {
        "aria-hidden": !0,
        required: g,
        tabIndex: -1,
        name: h,
        autoComplete: b,
        disabled: p,
        form: y,
        onChange: (U) => {
          H.current || d(U.target.value);
        },
        ...a,
        style: { ...I2, ...a.style },
        ref: R,
        defaultValue: T,
        children: [
          fr(f) && !N ? /* @__PURE__ */ x.jsx("option", { value: "" }) : null,
          Array.from(E)
        ]
      },
      _
    );
  }, "SelectBubbleInput")
);
function Dw(n) {
  return typeof n == "function";
}
Be(Dw, "isFunction");
function fr(n) {
  return n === "" || n === void 0;
}
Be(fr, "shouldShowPlaceholder");
function rp(n) {
  const l = Yn(n), a = v.useRef(""), r = v.useRef(0), s = v.useCallback(
    (d) => {
      const g = a.current + d;
      l(g);
      function p(h) {
        a.current = h, window.clearTimeout(r.current), h !== "" && (r.current = window.setTimeout(() => p(""), 1e3));
      }
      Be(p, "updateSearch"), p(g);
    },
    [l]
  ), f = v.useCallback(() => {
    a.current = "", window.clearTimeout(r.current);
  }, []);
  return v.useEffect(() => () => window.clearTimeout(r.current), []), [a, s, f];
}
Be(rp, "useTypeaheadSearch");
function up(n, l, a) {
  const s = l.length > 1 && Array.from(l).every((h) => h === l[0]) ? l[0] : l, f = a ? n.indexOf(a) : -1;
  let d = Nw(n, Math.max(f, 0));
  s.length === 1 && (d = d.filter((h) => h !== a));
  const p = d.find(
    (h) => h.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== a ? p : void 0;
}
Be(up, "findNextItem");
function Nw(n, l) {
  return n.map((a, r) => n[(l + r) % n.length]);
}
Be(Nw, "wrapArray");
const sp = "__praxis_empty__";
function EN(n) {
  return null;
}
function Xd(n) {
  if (n === void 0) return;
  const l = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return l === "" ? sp : l;
}
function _N(n) {
  return n === sp ? "" : n;
}
function Mw(n) {
  const l = [];
  return is.Children.forEach(n, (a) => {
    if (is.isValidElement(a)) {
      if (a.type === is.Fragment) {
        const r = a.props;
        l.push(...Mw(r.children));
        return;
      }
      if (a.type === "option" || a.type === EN) {
        const r = a.props, s = r.value !== void 0 ? String(r.value) : typeof r.children == "string" || typeof r.children == "number" ? String(r.children) : "";
        l.push({
          value: s,
          label: r.children ?? s,
          disabled: r.disabled
        });
      }
    }
  }), l;
}
function Nt({ className: n = "", variant: l = "default", ...a }) {
  return /* @__PURE__ */ x.jsx("button", { className: `pg-button pg-button-${l} ${n}`.trim(), ...a });
}
function tn({ className: n = "", ...l }) {
  return /* @__PURE__ */ x.jsx("input", { className: `pg-input ${n}`.trim(), ...l });
}
function _i({
  className: n = "",
  value: l,
  defaultValue: a,
  onChange: r,
  onValueChange: s,
  disabled: f,
  required: d,
  name: g,
  id: p,
  placeholder: h,
  children: b,
  "aria-label": y,
  "aria-labelledby": S,
  "aria-describedby": E,
  "aria-invalid": _,
  title: C,
  tabIndex: R,
  autoFocus: T
}) {
  const V = Mw(b), L = Xd(l), H = Xd(a);
  function N(U) {
    const P = _N(U);
    s == null || s(P), r && r({
      target: { value: P, name: g ?? "" },
      currentTarget: { value: P, name: g ?? "" }
    });
  }
  return /* @__PURE__ */ x.jsxs(
    J2,
    {
      value: L,
      defaultValue: H,
      onValueChange: N,
      disabled: f,
      required: d,
      name: g,
      children: [
        /* @__PURE__ */ x.jsxs(
          eN,
          {
            id: p,
            className: `pg-input pg-select ${n}`.trim(),
            "aria-label": y,
            "aria-labelledby": S,
            "aria-describedby": E,
            "aria-invalid": _,
            title: C,
            tabIndex: R,
            autoFocus: T,
            children: [
              /* @__PURE__ */ x.jsx(nN, { placeholder: h }),
              /* @__PURE__ */ x.jsx(iN, { className: "pg-select-icon", children: /* @__PURE__ */ x.jsx(Y_, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ x.jsx(rN, { children: /* @__PURE__ */ x.jsx(uN, { className: "pg-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ x.jsx(mN, { className: "pg-select-viewport", children: V.map((U, P) => {
          const G = Xd(U.value) ?? sp;
          return /* @__PURE__ */ x.jsxs(
            yN,
            {
              value: G,
              disabled: U.disabled,
              className: "pg-select-item",
              children: [
                /* @__PURE__ */ x.jsx(bN, { className: "pg-select-indicator", children: /* @__PURE__ */ x.jsx(F_, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ x.jsx(SN, { children: U.label })
              ]
            },
            `${G}-${P}`
          );
        }) }) }) })
      ]
    }
  );
}
function RN({ className: n = "", ...l }) {
  return /* @__PURE__ */ x.jsx("textarea", { className: `pg-input pg-textarea ${n}`.trim(), ...l });
}
function Qe({ label: n, hint: l, children: a }) {
  return /* @__PURE__ */ x.jsxs("label", { className: "pg-field", children: [
    /* @__PURE__ */ x.jsxs("span", { className: l ? "praxis-title" : void 0, children: [
      n,
      l ? /* @__PURE__ */ x.jsx("praxis-tip", { label: n, text: l }) : null
    ] }),
    a
  ] });
}
function cp({ open: n, onOpenChange: l, children: a }) {
  return /* @__PURE__ */ x.jsx(AA, { open: n, onOpenChange: l, children: a });
}
function fp({ title: n, description: l, closeLabel: a, kind: r = "modal", children: s }) {
  return /* @__PURE__ */ x.jsxs(NA, { children: [
    /* @__PURE__ */ x.jsx(MA, { className: "pg-overlay" }),
    /* @__PURE__ */ x.jsxs(LA, { className: `pg-dialog pg-dialog-${r}`, children: [
      /* @__PURE__ */ x.jsxs("header", { children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx(UA, { children: n }),
          /* @__PURE__ */ x.jsx($A, { children: l })
        ] }),
        /* @__PURE__ */ x.jsx(IA, { asChild: !0, children: /* @__PURE__ */ x.jsx(Nt, { variant: "ghost", "aria-label": a, children: /* @__PURE__ */ x.jsx(eR, { size: 18, "aria-hidden": "true" }) }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "pg-dialog-body", children: s })
    ] })
  ] });
}
function TN({ open: n, title: l, description: a, cancel: r, confirm: s, danger: f = !1, busy: d = !1, children: g, onOpenChange: p, onConfirm: h }) {
  return /* @__PURE__ */ x.jsx(QT, { open: n, onOpenChange: p, children: /* @__PURE__ */ x.jsxs(ZT, { children: [
    /* @__PURE__ */ x.jsx(JT, { className: "pg-overlay" }),
    /* @__PURE__ */ x.jsxs(WT, { className: "pg-alert", children: [
      /* @__PURE__ */ x.jsx(tO, { children: l }),
      /* @__PURE__ */ x.jsx(nO, { children: a }),
      g,
      /* @__PURE__ */ x.jsxs("div", { className: "pg-dialog-actions", children: [
        /* @__PURE__ */ x.jsx(eO, { asChild: !0, children: /* @__PURE__ */ x.jsx(Nt, { disabled: d, children: r }) }),
        /* @__PURE__ */ x.jsx(Nt, { variant: f ? "danger" : "primary", disabled: d, onClick: h, children: s })
      ] })
    ] })
  ] }) });
}
function Zl({ children: n }) {
  return /* @__PURE__ */ x.jsx("code", { className: "pg-code", children: n });
}
let ns = 0;
const zw = "praxis.console.inspectorWidth";
function iS() {
  try {
    const n = window.localStorage.getItem(zw);
    if (!n) return;
    const l = Number(n);
    if (Number.isFinite(l)) return Math.min(720, Math.max(340, Math.round(l)));
  } catch {
  }
}
function lS(n) {
  try {
    window.localStorage.setItem(zw, String(n));
  } catch {
  }
}
function ON({ open: n, title: l, description: a, collapseLabel: r, onClose: s, children: f }) {
  const d = v.useRef(null), [g, p] = v.useState(!1);
  v.useEffect(() => {
    if (!n) return;
    ns += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const y = iS();
    y && document.documentElement.style.setProperty("--praxis-inspector-width", `${y}px`);
    function S(E) {
      E.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || s());
    }
    return window.addEventListener("keydown", S), () => {
      window.removeEventListener("keydown", S), ns = Math.max(0, ns - 1), ns === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, s]);
  function h(y) {
    var T;
    y.preventDefault();
    const S = y.clientX, E = ((T = d.current) == null ? void 0 : T.getBoundingClientRect().width) || iS() || 460;
    let _ = E;
    p(!0);
    function C(V) {
      _ = Math.min(720, Math.max(340, Math.round(E + (S - V.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${_}px`);
    }
    function R() {
      p(!1), lS(_), window.removeEventListener("mousemove", C), window.removeEventListener("mouseup", R);
    }
    window.addEventListener("mousemove", C), window.addEventListener("mouseup", R);
  }
  function b() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), lS(460);
  }
  return !n || typeof document > "u" ? null : on.createPortal(
    /* @__PURE__ */ x.jsxs("aside", { ref: d, className: "praxis-inspector-pane pg-inspector", role: "complementary", "aria-label": l, children: [
      /* @__PURE__ */ x.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": g ? "true" : void 0,
          onMouseDown: h,
          onDoubleClick: b
        }
      ),
      /* @__PURE__ */ x.jsxs("header", { className: "pg-inspector-header", children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx("h2", { children: l }),
          a ? /* @__PURE__ */ x.jsx("p", { children: a }) : null
        ] }),
        /* @__PURE__ */ x.jsxs("button", { type: "button", className: "pg-collapse-btn", onClick: s, "aria-label": r, children: [
          /* @__PURE__ */ x.jsx(K_, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ x.jsx("span", { children: r })
        ] })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "pg-dialog-body", children: f })
    ] }),
    document.body
  );
}
function AN({ actions: n, moreLabel: l, maxInline: a = 3 }) {
  const [r, s] = v.useState(!1), [f, d] = v.useState(), g = v.useRef(null), p = v.useRef(null), h = n.slice(0, a), b = n.slice(a);
  v.useEffect(() => {
    if (!r) return;
    function S(C) {
      g.current && !g.current.contains(C.target) && s(!1);
    }
    function E(C) {
      C.key === "Escape" && s(!1);
    }
    function _() {
      s(!1);
    }
    return document.addEventListener("mousedown", S), document.addEventListener("keydown", E), window.addEventListener("scroll", _, !0), () => {
      document.removeEventListener("mousedown", S), document.removeEventListener("keydown", E), window.removeEventListener("scroll", _, !0);
    };
  }, [r]);
  function y(S) {
    var _;
    if (S.stopPropagation(), r) {
      s(!1);
      return;
    }
    const E = (_ = p.current) == null ? void 0 : _.getBoundingClientRect();
    E && (E.width > 0 || E.height > 0) ? d({ position: "fixed", top: E.bottom + 4, right: Math.max(8, window.innerWidth - E.right) }) : d(void 0), s(!0);
  }
  return /* @__PURE__ */ x.jsxs(
    "div",
    {
      ref: g,
      className: "pg-row-actions",
      onClick: (S) => S.stopPropagation(),
      onKeyDown: (S) => {
        (S.key === "Enter" || S.key === " ") && S.stopPropagation();
      },
      children: [
        h.map((S) => /* @__PURE__ */ x.jsx(
          "button",
          {
            type: "button",
            disabled: S.disabled,
            className: `pg-row-action-btn${S.variant && S.variant !== "default" ? ` pg-row-action-btn--${S.variant}` : ""}`,
            onClick: (E) => {
              E.stopPropagation(), S.onClick();
            },
            children: S.label
          },
          S.key
        )),
        b.length > 0 && /* @__PURE__ */ x.jsxs("div", { className: "pg-row-actions-more", children: [
          /* @__PURE__ */ x.jsx(
            "button",
            {
              ref: p,
              type: "button",
              className: "pg-row-action-btn pg-row-action-btn--icon",
              "aria-label": l,
              "aria-haspopup": "menu",
              "aria-expanded": r,
              onClick: y,
              children: /* @__PURE__ */ x.jsx(X_, { "aria-hidden": "true", size: 15 })
            }
          ),
          r && /* @__PURE__ */ x.jsx("div", { className: "pg-row-actions-menu", role: "menu", style: f, children: b.map((S) => /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: S.disabled,
              className: `pg-row-actions-item${S.variant === "danger" ? " pg-row-actions-item--danger" : ""}`,
              onClick: (E) => {
                E.stopPropagation(), s(!1), S.onClick();
              },
              children: S.label
            },
            S.key
          )) })
        ] })
      ]
    }
  );
}
const DN = "praxis-llm-guard", NN = {
  reviews: "guard_security_finding.read",
  policies: "guard_policy_release.read",
  detectors: "guard_detector_release.read"
};
function MN(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Guard host contract is invalid");
}
const zN = {
  directPrompt: "Direct prompt injection",
  indirectPrompt: "Indirect prompt injection",
  reviewSearch: "Search risk, reason or ID",
  versionSearch: "Search name or release ID",
  clearFilters: "Clear filters",
  noMatch: "No matches in loaded records",
  reviewsTitle: "Security reviews",
  reviewsDescription: "Review risk and reason codes using redacted evidence.",
  policiesTitle: "Policy releases",
  policiesDescription: "Check who a policy applies to and adjust the rollout.",
  detectorsTitle: "Detector releases",
  detectorsDescription: "Check rules and risk thresholds before activating a release.",
  securityBoundary: "Tenant isolation and authorization are enforced again by Guard.",
  contentBoundary: "Original content, credentials, tokens, and identity facts stay outside the browser.",
  refresh: "Refresh",
  search: "Search loaded records",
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
  loading: "Loading…",
  noPermission: "You do not have permission to view this Guard work area.",
  loadFailed: "Guard evidence could not be loaded.",
  retry: "Retry",
  emptyReviews: "No findings with this status",
  emptyPolicies: "No policy releases are available.",
  emptyDetectors: "No detector releases are available.",
  currentResult: "Showing",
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
  collapse: "Collapse",
  moreActions: "More actions",
  cancel: "Cancel",
  review: "Review finding",
  createPolicy: "Publish policy",
  createDetector: "Publish detector",
  activate: "Activate",
  deactivate: "Deactivate",
  reviewTitle: "Record a final review",
  reviewDescription: "The decision is final once submitted.",
  approve: "Approve identical retry",
  reject: "Reject",
  falsePositive: "False positive",
  businessException: "Business exception",
  confirmedThreat: "Confirmed threat",
  insufficientContext: "Insufficient context",
  finalReviewHint: "Approval does not expose an admission token. The original client must retry the identical message facts.",
  confirmReview: "Record final review",
  policyDialogTitle: "Publish policy",
  policyDialogDescription: "Create first, then activate with an explicit rollout percentage.",
  detectorDialogTitle: "Publish detector",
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
  none: "None",
  rowsPerPage: "Rows per page",
  pageSummary: "{start}–{end} of {total}",
  pageNumber: "Page {page} of {pages}",
  previous: "Previous",
  next: "Next"
}, jN = {
  directPrompt: "直接プロンプトインジェクション",
  indirectPrompt: "間接プロンプトインジェクション",
  reviewSearch: "リスク、理由、ID で検索",
  versionSearch: "名前またはリリース ID で検索",
  clearFilters: "絞り込みを解除",
  noMatch: "読み込んだデータに一致する項目がありません",
  reviewsTitle: "セキュリティレビュー",
  reviewsDescription: "リスクと理由コードに基づき、マスク済みの証跡を確認します。",
  policiesTitle: "ポリシーリリース",
  policiesDescription: "適用範囲を確認してポリシーを段階的に有効にします。",
  detectorsTitle: "検出器リリース",
  detectorsDescription: "ルールとリスクのしきい値を確認してから有効にします。",
  securityBoundary: "テナント分離と認可は Guard で再検証されます。",
  contentBoundary: "元の内容、資格情報、トークン、ID 情報はブラウザに渡りません。",
  refresh: "更新",
  search: "読み込んだデータを検索",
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
  loading: "読み込み中…",
  noPermission: "この Guard ワークエリアを表示する権限がありません。",
  loadFailed: "Guard の証拠を読み込めませんでした。",
  retry: "再試行",
  emptyReviews: "この状態の検出結果はありません",
  emptyPolicies: "ポリシーリリースはありません。",
  emptyDetectors: "検出器リリースはありません。",
  currentResult: "表示中",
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
  collapse: "折りたたむ",
  moreActions: "その他の操作",
  cancel: "キャンセル",
  review: "検出をレビュー",
  createPolicy: "ポリシーを公開",
  createDetector: "検出器を公開",
  activate: "有効化",
  deactivate: "無効化",
  reviewTitle: "最終レビューを記録",
  reviewDescription: "送信後に判断を変更することはできません。",
  approve: "同一内容の再試行を承認",
  reject: "拒否",
  falsePositive: "誤検知",
  businessException: "業務例外",
  confirmedThreat: "脅威を確認",
  insufficientContext: "コンテキスト不足",
  finalReviewHint: "承認しても Admission Token は表示されません。元のクライアントが同一のメッセージ事実で再試行する必要があります。",
  confirmReview: "最終レビューを記録",
  policyDialogTitle: "ポリシーを公開",
  policyDialogDescription: "作成後、明示的な割合で有効化します。",
  detectorDialogTitle: "検出器を公開",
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
  none: "なし",
  rowsPerPage: "1 ページの行数",
  pageSummary: "{start}～{end} / {total}",
  pageNumber: "{pages} ページ中 {page} ページ",
  previous: "前へ",
  next: "次へ"
}, LN = {
  directPrompt: "直接提示注入",
  indirectPrompt: "间接提示注入",
  reviewSearch: "搜索风险、触发原因或记录 ID",
  versionSearch: "搜索名称或版本 ID",
  clearFilters: "清除筛选",
  noMatch: "已加载的记录中没有匹配项",
  reviewsTitle: "安全复核",
  reviewsDescription: "查看触发安全规则的请求，核对系统判定后再复核。这里只显示脱敏信息。",
  policiesTitle: "风险处置策略",
  policiesDescription: "设置不同风险等级的处理方式。激活版本时，可指定生效的流量比例。",
  detectorsTitle: "风险检测规则",
  detectorsDescription: "查看每个版本采用的检测规则、风险阈值和生效比例。",
  securityBoundary: "Guard 会再次执行租户隔离和权限校验。",
  contentBoundary: "原始内容、凭据、Token 和身份事实不会进入浏览器。",
  refresh: "刷新",
  search: "搜索当前列表中的名称、编号或状态",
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
  loading: "正在加载…",
  noPermission: "当前账号没有查看此安全页面的权限。",
  loadFailed: "无法读取安全记录，请稍后重试。",
  retry: "重试",
  emptyReviews: "当前状态下没有复核记录。可切换状态查看其他记录。",
  emptyPolicies: "暂无策略版本。",
  emptyDetectors: "暂无检测规则版本。",
  currentResult: "显示",
  findings: "条记录",
  releases: "个版本",
  risk: "风险",
  verdict: "系统判定",
  source: "来源",
  reasonCodes: "触发原因",
  policyRelease: "策略版本",
  detectorRelease: "检测规则版本",
  createdAt: "创建时间",
  reviewedAt: "复核时间",
  reviewOutcome: "结论",
  reviewReason: "理由",
  releaseId: "版本 ID",
  policyId: "策略 ID",
  detectorId: "检测规则组 ID",
  revision: "修订版",
  rollout: "生效流量",
  priority: "优先级",
  scope: "作用范围",
  rules: "规则",
  details: "详情",
  close: "关闭",
  collapse: "收起",
  moreActions: "更多操作",
  cancel: "取消",
  review: "复核",
  createPolicy: "发布策略",
  createDetector: "发布检测规则",
  activate: "激活",
  deactivate: "停用",
  reviewTitle: "提交复核结论",
  reviewDescription: "复核结论提交后无法修改。",
  approve: "批准相同事实重试",
  reject: "拒绝",
  falsePositive: "误报",
  businessException: "业务例外",
  confirmedThreat: "确认威胁",
  insufficientContext: "上下文不足",
  finalReviewHint: "批准不会向管理端暴露 Admission Token；原客户端必须使用完全相同的消息事实重试。",
  confirmReview: "记录最终复核",
  policyDialogTitle: "发布策略版本",
  policyDialogDescription: "先创建，再用明确的灰度比例激活。",
  detectorDialogTitle: "发布风险检测规则",
  detectorDialogDescription: "发布前逐项检查阈值、规则模式和条件。",
  organizationId: "适用组织（可选）",
  roleKey: "适用角色（可选）",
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
  mutationFailed: "提交未成功。已保留填写的内容，请检查后重试。",
  conflict: "这条记录已被更新，请刷新后重新确认。",
  forbidden: "当前角色不能执行此操作。",
  rateLimited: "Guard 命令过于频繁，请稍后重试。",
  responseInvalid: "Guard 返回了无效的最小化响应。",
  succeeded: "Guard 命令已完成。",
  noOriginalContent: "原始内容按设计不可查看。",
  tableActions: "操作",
  none: "无",
  rowsPerPage: "每页行数",
  pageSummary: "第 {start}–{end} 条，共 {total} 条",
  pageNumber: "第 {page} 页，共 {pages} 页",
  previous: "上一页",
  next: "下一页"
};
function HN(n) {
  const l = n === "zh-CN" || n === "ja-JP" ? n : "en-US", a = l === "zh-CN" ? LN : l === "ja-JP" ? jN : zN;
  return {
    locale: l,
    text: (r, s) => {
      let f = a[r];
      if (s)
        for (const [d, g] of Object.entries(s))
          f = f.replaceAll(`{${d}}`, String(g));
      return f;
    },
    number: (r) => new Intl.NumberFormat(l).format(r),
    date: (r) => new Intl.DateTimeFormat(l, { dateStyle: "medium", timeStyle: "short" }).format(new Date(r))
  };
}
class Jl extends Error {
  constructor(l, a) {
    super(a), this.status = l, this.code = a, this.name = "ApiFailure";
  }
}
const eo = "/api/guard-management/v1", PN = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,199}$/, dp = /* @__PURE__ */ new Set(["desktop", "web", "mobile", "agent", "automation", "integration", "api"]), UN = /* @__PURE__ */ new Set(["allow", "block", "require_approval", "sanitize", "quarantine"]), $N = /* @__PURE__ */ new Set(["low", "medium", "high", "critical"]), VN = /* @__PURE__ */ new Set(["admit", "admit_sanitized", "reject", "request_approval", "quarantine"]), jw = /* @__PURE__ */ new Set(["approve", "reject"]), Lw = /* @__PURE__ */ new Set(["false_positive", "business_exception", "confirmed_threat", "insufficient_context"]);
async function IN(n, l, a = 1, r = 20, s) {
  (!Mt(a) || !nn(r, 1, 100)) && no();
  const f = new URLSearchParams({ status: l, page: String(a), limit: String(r) });
  return QN(await dr(await to(n, `${eo}/security-findings?${f}`, { method: "GET", signal: s }), 1024 * 1024));
}
async function BN(n, l, a, r, s) {
  (!Ue(l.findingId) || !jw.has(a) || !Lw.has(r)) && no();
  const f = crypto.randomUUID();
  await dr(await to(n, `${eo}/security-findings/${encodeURIComponent(l.findingId)}/review`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": f },
    body: JSON.stringify({
      contract_version: "conversation-message-security-review-v1",
      idempotency_key: f,
      finding_id: l.findingId,
      outcome: a,
      reason: r
    }),
    signal: s
  }), 64 * 1024);
}
async function GN(n, l = 1, a = 20, r) {
  (!Mt(l) || !nn(a, 1, 100)) && no();
  const s = new URLSearchParams({ page: String(l), limit: String(a) }), f = await dr(await to(n, `${eo}/policy-releases?${s}`, { method: "GET", signal: r }), 2 * 1024 * 1024);
  return (!Vt(f) || !On(f, ["total", "items"]) || !xp(f.total) || !Array.isArray(f.items) || f.items.length > 100 || f.total < f.items.length) && ut(), { total: f.total, items: f.items.map(mp) };
}
async function qN(n, l, a) {
  WN(l);
  const r = await to(n, `${eo}/policy-releases`, {
    method: "POST",
    headers: pp(),
    body: JSON.stringify({
      policy_id: l.policyId,
      ...l.organizationId ? { organization_id: l.organizationId } : {},
      ...l.roleKey ? { role_key: l.roleKey } : {},
      ...l.source ? { source: l.source } : {},
      priority: l.priority,
      dispositions: l.dispositions
    }),
    signal: a
  });
  return gp(r, mp);
}
async function FN(n, l, a, r, s) {
  return Hw(n, "policy-releases", l.definition.releaseId, l.revision, a, r, mp, s);
}
async function YN(n, l = 1, a = 20, r) {
  (!Mt(l) || !nn(a, 1, 100)) && no();
  const s = new URLSearchParams({ page: String(l), limit: String(a) }), f = await dr(await to(n, `${eo}/detector-releases?${s}`, { method: "GET", signal: r }), 4 * 1024 * 1024);
  return (!Vt(f) || !On(f, ["total", "items"]) || !xp(f.total) || !Array.isArray(f.items) || f.items.length > 100 || f.total < f.items.length) && ut(), { total: f.total, items: f.items.map(vp) };
}
async function kN(n, l, a) {
  eM(l);
  const r = await to(n, `${eo}/detector-releases`, {
    method: "POST",
    headers: pp(),
    body: JSON.stringify({
      detector_id: l.detectorId,
      ...l.organizationId ? { organization_id: l.organizationId } : {},
      ...l.roleKey ? { role_key: l.roleKey } : {},
      ...l.source ? { source: l.source } : {},
      priority: l.priority,
      aggregation: l.aggregation,
      thresholds: l.thresholds,
      rules: l.rules.map(tM)
    }),
    signal: a
  });
  return gp(r, vp);
}
async function XN(n, l, a, r, s) {
  return Hw(n, "detector-releases", l.definition.releaseId, l.revision, a, r, vp, s);
}
async function Hw(n, l, a, r, s, f, d, g) {
  (!Ue(a) || !Mt(r) || s && !nn(f, 1, 100)) && no();
  const p = await to(n, `${eo}/${l}/${encodeURIComponent(a)}/${s ? "activate" : "deactivate"}`, {
    method: "POST",
    headers: { ...pp(), "If-Match": `"${r}"` },
    body: JSON.stringify(s ? { rollout_percentage: f } : {}),
    signal: g
  });
  return gp(p, d);
}
async function gp(n, l) {
  const a = nM(n), r = l(await dr(n, 4 * 1024 * 1024));
  return (!Vt(r) || r.revision !== a) && ut(), r;
}
function to(n, l, a) {
  return n.request({
    audience: DN,
    path: l,
    init: { ...a, credentials: "omit", headers: { Accept: "application/json", ...a.headers ?? {} } }
  });
}
function pp() {
  return { "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() };
}
async function dr(n, l) {
  var s, f;
  if (!n.ok) throw await KN(n);
  ((f = (s = n.headers.get("Content-Type")) == null ? void 0 : s.split(";", 1)[0]) == null ? void 0 : f.trim().toLowerCase()) !== "application/json" && ut();
  const r = await Pw(n, l);
  try {
    return JSON.parse(r);
  } catch {
    ut();
  }
}
async function KN(n) {
  let l = "request_failed";
  try {
    const a = JSON.parse(await Pw(n, 8192));
    Vt(a) && Ri(a.code, 128) && (l = a.code);
  } catch {
  }
  return new Jl(n.status, l);
}
async function Pw(n, l) {
  const a = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(a) && a > l) throw new Jl(502, "response_too_large");
  if (!n.body) return "";
  const r = n.body.getReader(), s = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: g, value: p } = await r.read();
    if (g) break;
    if (f += p.byteLength, f > l)
      throw await r.cancel(), new Jl(502, "response_too_large");
    d += s.decode(p, { stream: !0 });
  }
  return d + s.decode();
}
function QN(n) {
  return (!Vt(n) || !On(n, ["total", "items"]) || !xp(n.total) || !Array.isArray(n.items) || n.items.length > 100 || n.total < n.items.length) && ut(), { total: n.total, items: n.items.map(ZN) };
}
function ZN(n) {
  Vt(n) || ut();
  const l = ["review_id", "review_outcome", "review_reason", "reviewed_at"].filter((s) => s in n);
  (!On(n, [...["finding_id", "decision_id", "source", "message_use", "verdict", "risk_level", "reason_codes", "allowed_actions", "policy_revision", "detector_release", "created_at", "review_status"], ...l]) || !Ue(n.finding_id) || !Ue(n.decision_id) || !sr(n.source) || n.message_use !== "prompt" && n.message_use !== "steer" || !Uw(n.verdict) || !iM(n.risk_level) || !uM(n.reason_codes, 64, 128) || !sM(n.allowed_actions, VN, 8) || !Ue(n.policy_revision) || !Ue(n.detector_release) || !Mt(n.created_at) || n.review_status !== "pending" && n.review_status !== "reviewed") && ut();
  const r = n.review_status === "reviewed";
  return (r ? l.length !== 4 : l.length !== 0) && ut(), r && (!Ue(n.review_id) || !lM(n.review_outcome) || !oM(n.review_reason) || !Mt(n.reviewed_at)) && ut(), {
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
function mp(n) {
  (!Vt(n) || !On(n, ["definition", "revision", "active", "rollout_percentage", ...n.activated_at === void 0 ? [] : ["activated_at"]]) || !Vt(n.definition)) && ut();
  const l = n.definition, a = ["organization_id", "role_key", "source"].filter((r) => r in l);
  return (!On(l, ["contract_version", "release_id", "policy_id", "priority", "dispositions", "created_at", ...a]) || !Ue(l.contract_version) || !Ue(l.release_id) || !Ue(l.policy_id) || "organization_id" in l && !Ue(l.organization_id) || "role_key" in l && !Ue(l.role_key) || "source" in l && !sr(l.source) || !Ai(l.priority) || !yp(l.dispositions) || !Mt(l.created_at) || !Mt(n.revision) || typeof n.active != "boolean" || !nn(n.rollout_percentage, 0, 100) || "activated_at" in n && !Mt(n.activated_at) || n.active !== n.rollout_percentage > 0 || n.active !== "activated_at" in n) && ut(), {
    definition: { contractVersion: l.contract_version, releaseId: l.release_id, policyId: l.policy_id, ...typeof l.organization_id == "string" ? { organizationId: l.organization_id } : {}, ...typeof l.role_key == "string" ? { roleKey: l.role_key } : {}, ...sr(l.source) ? { source: l.source } : {}, priority: l.priority, dispositions: aM(l.dispositions), createdAt: l.created_at },
    revision: n.revision,
    active: n.active,
    rolloutPercentage: n.rollout_percentage,
    ...typeof n.activated_at == "number" ? { activatedAt: n.activated_at } : {}
  };
}
function vp(n) {
  (!Vt(n) || !On(n, ["definition", "revision", "active", "rollout_percentage", ...n.activated_at === void 0 ? [] : ["activated_at"]]) || !Vt(n.definition)) && ut();
  const l = n.definition, a = ["organization_id", "role_key", "source"].filter((r) => r in l);
  return (!On(l, ["contract_version", "release_id", "detector_id", "priority", "aggregation", "thresholds", "rules", "created_at", ...a]) || !Ue(l.contract_version) || !Ue(l.release_id) || !Ue(l.detector_id) || "organization_id" in l && !Ue(l.organization_id) || "role_key" in l && !Ue(l.role_key) || "source" in l && !sr(l.source) || !Ai(l.priority) || l.aggregation !== "max" && l.aggregation !== "sum" || !Sp(l.thresholds) || !Array.isArray(l.rules) || l.rules.length < 1 || l.rules.length > 128 || !Mt(l.created_at) || !Mt(n.revision) || typeof n.active != "boolean" || !nn(n.rollout_percentage, 0, 100) || "activated_at" in n && !Mt(n.activated_at) || n.active !== n.rollout_percentage > 0 || n.active !== "activated_at" in n) && ut(), {
    definition: { contractVersion: l.contract_version, releaseId: l.release_id, detectorId: l.detector_id, ...typeof l.organization_id == "string" ? { organizationId: l.organization_id } : {}, ...typeof l.role_key == "string" ? { roleKey: l.role_key } : {}, ...sr(l.source) ? { source: l.source } : {}, priority: l.priority, aggregation: l.aggregation, thresholds: rM(l.thresholds), rules: l.rules.map(JN), createdAt: l.created_at },
    revision: n.revision,
    active: n.active,
    rolloutPercentage: n.rollout_percentage,
    ...typeof n.activated_at == "number" ? { activatedAt: n.activated_at } : {}
  };
}
function JN(n) {
  Vt(n) || ut();
  const l = ["starts_at", "ends_at"].filter((a) => a in n);
  return (!On(n, ["rule_id", "name", "category", "mode", "priority", "risk_score", "sample_percentage", "condition", ...l]) || !Ue(n.rule_id) || !Ri(n.name, 512) || !Ri(n.category, 200) || n.mode !== "enforce" && n.mode !== "shadow" && n.mode !== "disabled" || !Ai(n.priority) || !nn(n.risk_score, 0, 100) || !nn(n.sample_percentage, 0, 100) || "starts_at" in n && !Mt(n.starts_at) || "ends_at" in n && !Mt(n.ends_at) || !hp(n.condition, 0)) && ut(), { ruleId: n.rule_id, name: n.name, category: n.category, mode: n.mode, priority: n.priority, riskScore: n.risk_score, samplePercentage: n.sample_percentage, ...typeof n.starts_at == "number" ? { startsAt: n.starts_at } : {}, ...typeof n.ends_at == "number" ? { endsAt: n.ends_at } : {}, condition: n.condition };
}
function WN(n) {
  (!Ue(n.policyId) || n.organizationId !== void 0 && !Ue(n.organizationId) || n.roleKey !== void 0 && !Ue(n.roleKey) || n.source !== void 0 && !dp.has(n.source) || !Ai(n.priority) || !yp(n.dispositions)) && no();
}
function eM(n) {
  (!Ue(n.detectorId) || n.organizationId !== void 0 && !Ue(n.organizationId) || n.roleKey !== void 0 && !Ue(n.roleKey) || n.source !== void 0 && !dp.has(n.source) || !Ai(n.priority) || n.aggregation !== "max" && n.aggregation !== "sum" || !Sp(n.thresholds) || n.rules.length < 1 || n.rules.length > 128 || n.rules.some((l) => !Ue(l.ruleId) || !Ri(l.name, 512) || !Ri(l.category, 200) || !["enforce", "shadow", "disabled"].includes(l.mode) || !Ai(l.priority) || !nn(l.riskScore, 0, 100) || !nn(l.samplePercentage, 0, 100) || !hp(l.condition, 0))) && no();
}
function tM(n) {
  return { rule_id: n.ruleId, name: n.name, category: n.category, mode: n.mode, priority: n.priority, risk_score: n.riskScore, sample_percentage: n.samplePercentage, ...n.startsAt ? { starts_at: n.startsAt } : {}, ...n.endsAt ? { ends_at: n.endsAt } : {}, condition: n.condition };
}
function hp(n, l) {
  if (!Vt(n) || l > 8) return !1;
  const a = ["field", "operator", "value", "logic", "conditions"];
  if (Object.keys(n).some((r) => !a.includes(r)) || Object.keys(n).length === 0 || "field" in n && !Ri(n.field, 256) || "operator" in n && !Ri(n.operator, 64) || "logic" in n && !Ri(n.logic, 64) || "conditions" in n && (!Array.isArray(n.conditions) || n.conditions.length > 32 || !n.conditions.every((r) => hp(r, l + 1)))) return !1;
  try {
    return JSON.stringify(n).length <= 64 * 1024;
  } catch {
    return !1;
  }
}
function nM(n) {
  const l = n.headers.get("ETag");
  (!l || !/^"[1-9][0-9]{0,18}"$/.test(l)) && ut();
  const a = Number(l.slice(1, -1));
  return (!Mt(a) || String(a) !== l.slice(1, -1)) && ut(), a;
}
function Ue(n) {
  return typeof n == "string" && PN.test(n);
}
function sr(n) {
  return typeof n == "string" && dp.has(n);
}
function Uw(n) {
  return typeof n == "string" && UN.has(n);
}
function iM(n) {
  return typeof n == "string" && $N.has(n);
}
function lM(n) {
  return typeof n == "string" && jw.has(n);
}
function oM(n) {
  return typeof n == "string" && Lw.has(n);
}
function yp(n) {
  return Vt(n) && On(n, ["low", "medium", "high", "critical"]) && [n.low, n.medium, n.high, n.critical].every(Uw);
}
function aM(n) {
  return yp(n) || ut(), { low: n.low, medium: n.medium, high: n.high, critical: n.critical };
}
function Sp(n) {
  return Vt(n) && On(n, ["medium", "high", "critical"]) && nn(n.medium, 0, 100) && nn(n.high, 0, 100) && nn(n.critical, 0, 100) && n.medium <= n.high && n.high <= n.critical;
}
function rM(n) {
  return Sp(n) || ut(), n;
}
function uM(n, l, a) {
  return Array.isArray(n) && n.length <= l && n.every((r) => Ri(r, a));
}
function sM(n, l, a) {
  return Array.isArray(n) && n.length <= a && n.every((r) => typeof r == "string" && l.has(r));
}
function Ri(n, l) {
  return typeof n == "string" && n.length > 0 && n.length <= l && !/[\u0000\r\n<>]/.test(n);
}
function Ai(n) {
  return typeof n == "number" && Number.isSafeInteger(n);
}
function Mt(n) {
  return Ai(n) && n > 0;
}
function xp(n) {
  return Ai(n) && n >= 0;
}
function nn(n, l, a) {
  return Ai(n) && n >= l && n <= a;
}
function Vt(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function On(n, l) {
  const a = Object.keys(n).sort(), r = [...l].sort();
  return a.length === r.length && a.every((s, f) => s === r[f]);
}
function no() {
  throw new Jl(400, "invalid_request");
}
function ut() {
  throw new Jl(502, "invalid_response");
}
function cM({ area: n, host: l }) {
  const a = v.useMemo(() => HN(l.locale), [l.locale]), r = l.hasCapability(NN[n]), [s, f] = v.useState("pending"), [d, g] = v.useState(""), [p, h] = v.useState(1), [b, y] = v.useState(20), [S, E] = v.useState({ loading: r, items: [], total: 0 }), [_, C] = v.useState(), [R, T] = v.useState(!1), [V, L] = v.useState(), [H, N] = v.useState(), [U, P] = v.useState(""), G = v.useRef(void 0), [Q, J] = v.useState("all"), oe = v.useCallback(async () => {
    var A;
    if (!r) return;
    (A = G.current) == null || A.abort(), G.current = new AbortController();
    const { signal: se } = G.current;
    E((q) => ({ ...q, loading: !0, error: void 0 }));
    try {
      if (n === "reviews") {
        const q = await IN(l, s, p, b, se);
        if (se.aborted) return;
        E({ loading: !1, items: q.items.map((K) => ({ kind: "reviews", value: K })), total: q.total });
      } else if (n === "policies") {
        const q = await GN(l, p, b, se);
        if (se.aborted) return;
        E({ loading: !1, items: q.items.map((K) => ({ kind: "policies", value: K })), total: q.total });
      } else {
        const q = await YN(l, p, b, se);
        if (se.aborted) return;
        E({ loading: !1, items: q.items.map((K) => ({ kind: "detectors", value: K })), total: q.total });
      }
    } catch (q) {
      se.aborted || E((K) => ({ ...K, loading: !1, error: Gw(q) }));
    }
  }, [r, n, l, p, b, s]);
  v.useEffect(() => (oe(), () => {
    var se;
    return (se = G.current) == null ? void 0 : se.abort();
  }), [oe]), v.useEffect(() => {
    g(""), J("all"), h(1), C(void 0), T(!1), P("");
  }, [n]);
  const ie = v.useMemo(() => {
    const se = d.trim().toLowerCase();
    return S.items.filter((A) => A.kind !== "reviews" && Q !== "all" && A.value.active !== (Q === "active") ? !1 : !se || CM(A, a).includes(se));
  }, [d, Q, S.items, a]), fe = Math.max(1, Math.ceil(S.total / b)), ge = Math.min(p, fe);
  v.useEffect(() => {
    !S.loading && p > fe && h(fe);
  }, [p, S.loading, fe]);
  const pe = a.text(n === "reviews" ? "reviewSearch" : "versionSearch"), k = d.trim() !== "" || Q !== "all";
  function ne() {
    g(""), J("all");
  }
  const X = I_({ data: ie, columns: fM(n, a), getCoreRowModel: P_() }), ae = n === "reviews" ? a.text("reviewsTitle") : n === "policies" ? a.text("policiesTitle") : a.text("detectorsTitle"), W = n === "reviews" ? a.text("reviewsDescription") : n === "policies" ? a.text("policiesDescription") : a.text("detectorsDescription"), ye = n === "policies" ? l.hasCapability("guard_policy_release.create") : n === "detectors" && l.hasCapability("guard_detector_release.create");
  function Me() {
    P(a.text("succeeded")), T(!1), L(void 0), N(void 0), oe();
  }
  return r ? /* @__PURE__ */ x.jsxs("section", { className: "pg-root", children: [
    /* @__PURE__ */ x.jsxs("header", { className: "pg-page-header", children: [
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("h1", { children: ae }),
        /* @__PURE__ */ x.jsx("p", { children: W })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "pg-actions", children: [
        /* @__PURE__ */ x.jsxs(Nt, { onClick: () => void oe(), disabled: S.loading, children: [
          /* @__PURE__ */ x.jsx(Q_, { size: 16, "aria-hidden": "true" }),
          a.text("refresh")
        ] }),
        ye && /* @__PURE__ */ x.jsxs(Nt, { variant: "primary", onClick: () => T(!0), children: [
          /* @__PURE__ */ x.jsx(wS, { size: 16, "aria-hidden": "true" }),
          n === "policies" ? a.text("createPolicy") : a.text("createDetector")
        ] })
      ] })
    ] }),
    U ? /* @__PURE__ */ x.jsxs("div", { className: "pg-notice", role: "status", children: [
      /* @__PURE__ */ x.jsx(k_, { size: 16, "aria-hidden": "true" }),
      U
    ] }) : null,
    /* @__PURE__ */ x.jsxs("div", { className: "pg-workspace", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "pg-toolbar", children: [
        /* @__PURE__ */ x.jsxs("label", { className: "pg-search", children: [
          /* @__PURE__ */ x.jsx(Z_, { size: 16, "aria-hidden": "true" }),
          /* @__PURE__ */ x.jsx(tn, { "aria-label": pe, value: d, onChange: (se) => {
            g(se.target.value), h(1);
          }, placeholder: pe })
        ] }),
        n === "reviews" ? /* @__PURE__ */ x.jsxs(_i, { "aria-label": a.text("status"), value: s, onChange: (se) => {
          f(se.target.value), h(1);
        }, children: [
          /* @__PURE__ */ x.jsx("option", { value: "pending", children: a.text("pending") }),
          /* @__PURE__ */ x.jsx("option", { value: "reviewed", children: a.text("reviewed") }),
          /* @__PURE__ */ x.jsx("option", { value: "all", children: a.text("all") })
        ] }) : /* @__PURE__ */ x.jsxs(_i, { "aria-label": a.text("status"), value: Q, onChange: (se) => {
          J(se.target.value), h(1);
        }, children: [
          /* @__PURE__ */ x.jsx("option", { value: "all", children: a.text("all") }),
          /* @__PURE__ */ x.jsx("option", { value: "active", children: a.text("active") }),
          /* @__PURE__ */ x.jsx("option", { value: "inactive", children: a.text("inactive") })
        ] }),
        k && /* @__PURE__ */ x.jsx(Nt, { onClick: ne, children: a.text("clearFilters") }),
        !S.loading && !S.error && /* @__PURE__ */ x.jsxs("span", { className: "pg-result-count", role: "status", children: [
          a.text("currentResult"),
          " ",
          a.number(ie.length),
          ie.length !== S.total && ` / ${a.number(S.total)}`,
          " ",
          n === "reviews" ? a.text("findings") : a.text("releases")
        ] })
      ] }),
      S.loading ? /* @__PURE__ */ x.jsx("div", { className: "pg-state", children: a.text("loading") }) : S.error ? /* @__PURE__ */ x.jsx(xM, { error: S.error, t: a, retry: () => void oe() }) : ie.length === 0 ? /* @__PURE__ */ x.jsx("div", { className: "pg-state", children: k ? a.text("noMatch") : n === "reviews" ? a.text("emptyReviews") : n === "policies" ? a.text("emptyPolicies") : a.text("emptyDetectors") }) : /* @__PURE__ */ x.jsx("div", { className: "pg-table-wrap", "data-praxis-records": !0, children: /* @__PURE__ */ x.jsxs("table", { className: "pg-table", children: [
        /* @__PURE__ */ x.jsx("thead", { children: X.getHeaderGroups().map((se) => /* @__PURE__ */ x.jsxs("tr", { children: [
          se.headers.map((A) => /* @__PURE__ */ x.jsx("th", { children: f0(A.column.columnDef.header, A.getContext()) }, A.id)),
          /* @__PURE__ */ x.jsx("th", { className: "pg-actions-col", children: a.text("tableActions") })
        ] }, se.id)) }),
        /* @__PURE__ */ x.jsx("tbody", { children: X.getRowModel().rows.map((se) => {
          const A = se.original, q = [];
          return A.kind === "reviews" ? A.value.reviewStatus === "pending" && l.hasCapability("guard_security_finding.review") && q.push({ key: "review", label: a.text("review"), variant: "primary", onClick: () => L(A.value) }) : (A.kind === "policies" ? l.hasCapability(A.value.active ? "guard_policy_release.deactivate" : "guard_policy_release.activate") : l.hasCapability(A.value.active ? "guard_detector_release.deactivate" : "guard_detector_release.activate")) && q.push({
            key: A.value.active ? "deactivate" : "activate",
            label: A.value.active ? a.text("deactivate") : a.text("activate"),
            variant: A.value.active ? "danger" : "primary",
            onClick: () => N(A)
          }), /* @__PURE__ */ x.jsxs("tr", { onClick: () => C((K) => K === A ? void 0 : A), children: [
            se.getVisibleCells().map((K) => /* @__PURE__ */ x.jsx("td", { "data-label": typeof K.column.columnDef.header == "string" ? K.column.columnDef.header : void 0, children: f0(K.column.columnDef.cell, K.getContext()) }, K.id)),
            /* @__PURE__ */ x.jsx("td", { className: "pg-actions-col", "data-label": a.text("tableActions"), children: /* @__PURE__ */ x.jsx(AN, { moreLabel: a.text("moreActions"), actions: q }) })
          ] }, se.id);
        }) })
      ] }) }),
      !S.loading && !S.error && (S.total > 0 || p > 1) ? /* @__PURE__ */ x.jsxs("footer", { className: "pg-pagination", children: [
        /* @__PURE__ */ x.jsx("span", { children: a.text("pageSummary", { start: a.number(S.total === 0 ? 0 : (ge - 1) * b + 1), end: a.number(Math.min(ge * b, S.total)), total: a.number(S.total) }) }),
        /* @__PURE__ */ x.jsxs("div", { className: "pg-pagination__controls", children: [
          /* @__PURE__ */ x.jsxs("label", { children: [
            /* @__PURE__ */ x.jsx("span", { children: a.text("rowsPerPage") }),
            /* @__PURE__ */ x.jsxs(_i, { "aria-label": a.text("rowsPerPage"), value: String(b), onChange: (se) => {
              y(Number(se.target.value)), h(1);
            }, children: [
              /* @__PURE__ */ x.jsx("option", { value: "10", children: "10" }),
              /* @__PURE__ */ x.jsx("option", { value: "20", children: "20" }),
              /* @__PURE__ */ x.jsx("option", { value: "50", children: "50" }),
              /* @__PURE__ */ x.jsx("option", { value: "100", children: "100" })
            ] })
          ] }),
          /* @__PURE__ */ x.jsx(Nt, { disabled: ge <= 1 || S.loading, onClick: () => h((se) => Math.max(1, se - 1)), children: a.text("previous") }),
          /* @__PURE__ */ x.jsx("span", { children: a.text("pageNumber", { page: ge, pages: fe }) }),
          /* @__PURE__ */ x.jsx(Nt, { disabled: ge >= fe || S.loading, onClick: () => h((se) => Math.min(fe, se + 1)), children: a.text("next") })
        ] })
      ] }) : null
    ] }),
    _ ? /* @__PURE__ */ x.jsx(dM, { item: _, host: l, t: a, onOpenChange: (se) => {
      se || C(void 0);
    }, onReview: (se) => L(se), onRelease: (se) => N(se) }) : null,
    n === "policies" ? /* @__PURE__ */ x.jsx(pM, { open: R, host: l, t: a, onOpenChange: T, onComplete: Me }) : null,
    n === "detectors" ? /* @__PURE__ */ x.jsx(mM, { open: R, host: l, t: a, onOpenChange: T, onComplete: Me }) : null,
    V ? /* @__PURE__ */ x.jsx(gM, { finding: V, host: l, t: a, onOpenChange: (se) => {
      se || L(void 0);
    }, onComplete: Me }) : null,
    H ? /* @__PURE__ */ x.jsx(hM, { item: H, host: l, t: a, onOpenChange: (se) => {
      se || N(void 0);
    }, onComplete: Me }) : null
  ] }) : /* @__PURE__ */ x.jsx("section", { className: "pg-root", children: /* @__PURE__ */ x.jsx(SM, { icon: /* @__PURE__ */ x.jsx(J_, {}), title: ae, message: a.text("noPermission") }) });
}
function fM(n, l) {
  return n === "reviews" ? [
    { header: l.text("risk"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(wp, { value: a.original.value.riskLevel, t: l }) },
    { header: l.text("verdict"), cell: ({ row: a }) => dl(a.original.value.verdict, l) },
    { header: l.text("source"), cell: ({ row: a }) => gr(a.original.value.source, l) },
    { header: l.text("reasonCodes"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(Cp, { values: a.original.value.reasonCodes, t: l }) },
    { header: l.text("status"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(ss, { active: a.original.value.reviewStatus === "reviewed", activeLabel: l.text("reviewed"), inactiveLabel: l.text("pending") }) },
    { header: l.text("createdAt"), cell: ({ row: a }) => l.date(a.original.value.createdAt) }
  ] : n === "policies" ? [
    { header: l.text("policyId"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(oS, { item: a.original }) },
    { header: l.text("scope"), cell: ({ row: a }) => Ep(a.original.value.definition, l) },
    { header: l.text("status"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(ss, { active: a.original.value.active, activeLabel: l.text("active"), inactiveLabel: l.text("inactive") }) },
    { header: l.text("rollout"), cell: ({ row: a }) => `${a.original.value.rolloutPercentage}%` },
    { header: l.text("revision"), cell: ({ row: a }) => l.number(a.original.value.revision) },
    { header: l.text("createdAt"), cell: ({ row: a }) => l.date(a.original.value.definition.createdAt) }
  ] : [
    { header: l.text("detectorId"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(oS, { item: a.original }) },
    { header: l.text("rules"), cell: ({ row: a }) => l.number(a.original.value.definition.rules.length) },
    { header: l.text("status"), cell: ({ row: a }) => /* @__PURE__ */ x.jsx(ss, { active: a.original.value.active, activeLabel: l.text("active"), inactiveLabel: l.text("inactive") }) },
    { header: l.text("rollout"), cell: ({ row: a }) => `${a.original.value.rolloutPercentage}%` },
    { header: l.text("revision"), cell: ({ row: a }) => l.number(a.original.value.revision) },
    { header: l.text("createdAt"), cell: ({ row: a }) => l.date(a.original.value.definition.createdAt) }
  ];
}
function oS({ item: n }) {
  const l = n.kind === "policies" ? n.value.definition.policyId : n.value.definition.detectorId;
  return /* @__PURE__ */ x.jsxs("div", { className: "pg-release", children: [
    /* @__PURE__ */ x.jsx("strong", { children: l }),
    /* @__PURE__ */ x.jsx(Zl, { children: n.value.definition.releaseId })
  ] });
}
function dM({ item: n, host: l, t: a, onOpenChange: r, onReview: s, onRelease: f }) {
  const d = wM(n, a), g = n.kind === "reviews" && n.value.reviewStatus === "pending" && l.hasCapability("guard_security_finding.review"), p = n.kind === "policies" ? l.hasCapability(n.value.active ? "guard_policy_release.deactivate" : "guard_policy_release.activate") : n.kind === "detectors" && l.hasCapability(n.value.active ? "guard_detector_release.deactivate" : "guard_detector_release.activate");
  return /* @__PURE__ */ x.jsxs(ON, { open: !0, title: bM(n), description: n.kind === "reviews" ? a.text("noOriginalContent") : n.kind === "policies" ? a.text("policiesTitle") : a.text("detectorsTitle"), collapseLabel: a.text("collapse"), onClose: () => r(!1), children: [
    /* @__PURE__ */ x.jsx("dl", { className: "pg-detail-grid", children: d.map(([h, b]) => /* @__PURE__ */ x.jsxs("div", { children: [
      /* @__PURE__ */ x.jsx("dt", { children: h }),
      /* @__PURE__ */ x.jsx("dd", { children: b })
    ] }, h)) }),
    n.kind === "detectors" ? /* @__PURE__ */ x.jsx("div", { className: "pg-rule-list", children: n.value.definition.rules.map((h) => /* @__PURE__ */ x.jsxs("section", { children: [
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("strong", { children: h.name }),
        /* @__PURE__ */ x.jsx(ss, { active: h.mode === "enforce", activeLabel: rS(h.mode, a), inactiveLabel: rS(h.mode, a) })
      ] }),
      /* @__PURE__ */ x.jsx(Zl, { children: h.ruleId }),
      /* @__PURE__ */ x.jsx("pre", { children: JSON.stringify(h.condition, null, 2) })
    ] }, h.ruleId)) }) : null,
    /* @__PURE__ */ x.jsxs("div", { className: "pg-drawer-actions", children: [
      g && n.kind === "reviews" ? /* @__PURE__ */ x.jsx(Nt, { variant: "primary", onClick: () => s(n.value), children: a.text("review") }) : null,
      p && n.kind !== "reviews" ? /* @__PURE__ */ x.jsx(Nt, { variant: n.value.active ? "danger" : "primary", onClick: () => f(n), children: n.value.active ? a.text("deactivate") : a.text("activate") }) : null
    ] })
  ] });
}
function gM({ finding: n, host: l, t: a, onOpenChange: r, onComplete: s }) {
  const [f, d] = v.useState("reject"), [g, p] = v.useState("confirmed_threat"), h = Hs();
  async function b(y) {
    y.preventDefault(), await h.run(() => BN(l, n, f, g), s);
  }
  return /* @__PURE__ */ x.jsx(cp, { open: !0, onOpenChange: (y) => {
    h.loading || r(y);
  }, children: /* @__PURE__ */ x.jsx(fp, { title: a.text("reviewTitle"), description: a.text("reviewDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pg-form", onSubmit: b, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-review-evidence", children: [
      /* @__PURE__ */ x.jsx(wp, { value: n.riskLevel, t: a }),
      /* @__PURE__ */ x.jsx("span", { children: dl(n.verdict, a) }),
      /* @__PURE__ */ x.jsx(Cp, { values: n.reasonCodes, t: a })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "pg-form-grid", children: [
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("reviewOutcome"), hint: a.text("finalReviewHint"), children: /* @__PURE__ */ x.jsxs(_i, { value: f, onChange: (y) => {
        const S = y.target.value;
        d(S), p(S === "approve" ? "false_positive" : "confirmed_threat");
      }, children: [
        /* @__PURE__ */ x.jsx("option", { value: "reject", children: a.text("reject") }),
        /* @__PURE__ */ x.jsx("option", { value: "approve", children: a.text("approve") })
      ] }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("reviewReason"), children: /* @__PURE__ */ x.jsxs(_i, { value: g, onChange: (y) => p(y.target.value), children: [
        f === "reject" ? /* @__PURE__ */ x.jsx("option", { value: "confirmed_threat", children: a.text("confirmedThreat") }) : /* @__PURE__ */ x.jsx("option", { value: "false_positive", children: a.text("falsePositive") }),
        f === "approve" ? /* @__PURE__ */ x.jsx("option", { value: "business_exception", children: a.text("businessException") }) : /* @__PURE__ */ x.jsx("option", { value: "insufficient_context", children: a.text("insufficientContext") })
      ] }) })
    ] }),
    /* @__PURE__ */ x.jsx(Ps, { mutation: h, t: a }),
    /* @__PURE__ */ x.jsx(bp, { mutation: h, t: a, onCancel: () => r(!1), submit: a.text("confirmReview") })
  ] }) }) });
}
function pM({ open: n, host: l, t: a, onOpenChange: r, onComplete: s }) {
  var y, S, E, _;
  const f = { policyId: "", priority: 0, dispositions: { low: "allow", medium: "require_approval", high: "block", critical: "block" } }, [d, g] = v.useState(f), p = Hs();
  v.useEffect(() => {
    n || (g(f), p.reset());
  }, [n]);
  async function h(C) {
    if (C.preventDefault(), !Ue(d.policyId) || d.organizationId && !Ue(d.organizationId) || d.roleKey && !Ue(d.roleKey)) return p.markInvalid();
    await p.run(() => qN(l, d), s);
  }
  const b = (C, R) => g((T) => ({ ...T, [C]: R }));
  return /* @__PURE__ */ x.jsx(cp, { open: n, onOpenChange: (C) => {
    p.loading || r(C);
  }, children: /* @__PURE__ */ x.jsx(fp, { title: a.text("policyDialogTitle"), description: a.text("policyDialogDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pg-form", onSubmit: h, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-form-grid", children: [
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("policyId"), children: /* @__PURE__ */ x.jsx(tn, { value: d.policyId, onChange: (C) => b("policyId", C.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("priority"), children: /* @__PURE__ */ x.jsx(tn, { type: "number", value: d.priority, onChange: (C) => b("priority", Number(C.target.value)), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("organizationId"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: { label: a.text("organizationId"), value: d.organizationId ?? "", load: (y = l.choices) == null ? void 0 : y.organizations, custom: !((S = l.choices) != null && S.organizations), onPick: (C) => b("organizationId", C || void 0) } }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("roleKey"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: { label: a.text("roleKey"), value: d.roleKey ?? "", load: (E = l.choices) == null ? void 0 : E.roles, custom: !((_ = l.choices) != null && _.roles), onPick: (C) => b("roleKey", C || void 0) } }) }),
      /* @__PURE__ */ x.jsx($w, { value: d.source, t: a, onChange: (C) => b("source", C) }),
      ["low", "medium", "high", "critical"].map((C) => /* @__PURE__ */ x.jsx(Qe, { label: a.text(RM[C]), children: /* @__PURE__ */ x.jsx(yM, { value: d.dispositions[C], t: a, onChange: (R) => b("dispositions", { ...d.dispositions, [C]: R }) }) }, C))
    ] }),
    /* @__PURE__ */ x.jsx(Ps, { mutation: p, t: a }),
    /* @__PURE__ */ x.jsx(bp, { mutation: p, t: a, onCancel: () => r(!1), submit: a.text("publish") })
  ] }) }) });
}
function mM({ open: n, host: l, t: a, onOpenChange: r, onComplete: s }) {
  var y, S, E, _;
  const [f, d] = v.useState(() => uS()), g = Hs();
  v.useEffect(() => {
    n || (d(uS()), g.reset());
  }, [n]);
  const p = (C, R) => d((T) => ({ ...T, [C]: R }));
  function h(C, R) {
    d((T) => ({ ...T, rules: T.rules.map((V, L) => L === C ? R : V) }));
  }
  async function b(C) {
    if (C.preventDefault(), !Ue(f.detectorId) || f.rules.some((R) => !Ue(R.ruleId))) return g.markInvalid();
    await g.run(() => kN(l, f), s);
  }
  return /* @__PURE__ */ x.jsx(cp, { open: n, onOpenChange: (C) => {
    g.loading || r(C);
  }, children: /* @__PURE__ */ x.jsx(fp, { title: a.text("detectorDialogTitle"), description: a.text("detectorDialogDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "pg-form", onSubmit: b, children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-form-grid", children: [
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("detectorId"), children: /* @__PURE__ */ x.jsx(tn, { value: f.detectorId, onChange: (C) => p("detectorId", C.target.value), required: !0, autoFocus: !0 }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("priority"), children: /* @__PURE__ */ x.jsx(tn, { type: "number", value: f.priority, onChange: (C) => p("priority", Number(C.target.value)), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("organizationId"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: { label: a.text("organizationId"), value: f.organizationId ?? "", load: (y = l.choices) == null ? void 0 : y.organizations, custom: !((S = l.choices) != null && S.organizations), onPick: (C) => p("organizationId", C || void 0) } }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("roleKey"), children: /* @__PURE__ */ x.jsx("praxis-choice", { config: { label: a.text("roleKey"), value: f.roleKey ?? "", load: (E = l.choices) == null ? void 0 : E.roles, custom: !((_ = l.choices) != null && _.roles), onPick: (C) => p("roleKey", C || void 0) } }) }),
      /* @__PURE__ */ x.jsx($w, { value: f.source, t: a, onChange: (C) => p("source", C) }),
      /* @__PURE__ */ x.jsx(Qe, { label: a.text("aggregation"), children: /* @__PURE__ */ x.jsxs(_i, { value: f.aggregation, onChange: (C) => p("aggregation", C.target.value), children: [
        /* @__PURE__ */ x.jsx("option", { value: "max", children: a.text("maximum") }),
        /* @__PURE__ */ x.jsx("option", { value: "sum", children: a.text("sum") })
      ] }) }),
      ["medium", "high", "critical"].map((C) => /* @__PURE__ */ x.jsx(Qe, { label: a.text(TM[C]), children: /* @__PURE__ */ x.jsx(tn, { type: "number", min: 0, max: 100, value: f.thresholds[C], onChange: (R) => p("thresholds", { ...f.thresholds, [C]: Number(R.target.value) }), required: !0 }) }, C))
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "pg-rule-editor", children: [
      /* @__PURE__ */ x.jsxs("header", { children: [
        /* @__PURE__ */ x.jsx("h3", { children: a.text("rules") }),
        /* @__PURE__ */ x.jsxs(Nt, { type: "button", onClick: () => p("rules", [...f.rules, Iw(f.rules.length + 1)]), children: [
          /* @__PURE__ */ x.jsx(wS, { size: 15 }),
          a.text("addRule")
        ] })
      ] }),
      f.rules.map((C, R) => /* @__PURE__ */ x.jsx(vM, { rule: C, t: a, canRemove: f.rules.length > 1, onChange: (T) => h(R, T), onRemove: () => p("rules", f.rules.filter((T, V) => V !== R)) }, R))
    ] }),
    /* @__PURE__ */ x.jsx(Ps, { mutation: g, t: a }),
    /* @__PURE__ */ x.jsx(bp, { mutation: g, t: a, onCancel: () => r(!1), submit: a.text("publish") })
  ] }) }) });
}
function vM({ rule: n, t: l, canRemove: a, onChange: r, onRemove: s }) {
  const [f, d] = v.useState(() => JSON.stringify(n.condition, null, 2));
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
      /* @__PURE__ */ x.jsx(Qe, { label: l.text("ruleId"), children: /* @__PURE__ */ x.jsx(tn, { value: n.ruleId, onChange: (p) => r({ ...n, ruleId: p.target.value }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: l.text("ruleName"), children: /* @__PURE__ */ x.jsx(tn, { value: n.name, onChange: (p) => r({ ...n, name: p.target.value }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: l.text("category"), children: /* @__PURE__ */ x.jsx(tn, { value: n.category, onChange: (p) => r({ ...n, category: p.target.value }), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: l.text("mode"), children: /* @__PURE__ */ x.jsxs(_i, { value: n.mode, onChange: (p) => r({ ...n, mode: p.target.value }), children: [
        /* @__PURE__ */ x.jsx("option", { value: "enforce", children: l.text("enforce") }),
        /* @__PURE__ */ x.jsx("option", { value: "shadow", children: l.text("shadow") }),
        /* @__PURE__ */ x.jsx("option", { value: "disabled", children: l.text("disabled") })
      ] }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: l.text("priority"), children: /* @__PURE__ */ x.jsx(tn, { type: "number", value: n.priority, onChange: (p) => r({ ...n, priority: Number(p.target.value) }) }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: l.text("riskScore"), children: /* @__PURE__ */ x.jsx(tn, { type: "number", min: 0, max: 100, value: n.riskScore, onChange: (p) => r({ ...n, riskScore: Number(p.target.value) }) }) }),
      /* @__PURE__ */ x.jsx(Qe, { label: l.text("samplePercentage"), children: /* @__PURE__ */ x.jsx(tn, { type: "number", min: 0, max: 100, value: n.samplePercentage, onChange: (p) => r({ ...n, samplePercentage: Number(p.target.value) }) }) })
    ] }),
    /* @__PURE__ */ x.jsx(Qe, { label: l.text("condition"), children: /* @__PURE__ */ x.jsx(RN, { rows: 6, value: f, onChange: (p) => g(p.target.value), spellCheck: !1 }) }),
    a ? /* @__PURE__ */ x.jsx(Nt, { type: "button", variant: "danger", onClick: s, children: l.text("removeRule") }) : null
  ] });
}
function hM({ item: n, host: l, t: a, onOpenChange: r, onComplete: s }) {
  const f = n.value.active, [d, g] = v.useState(f ? n.value.rolloutPercentage : 100), p = Hs();
  async function h() {
    if (!f && (!Number.isInteger(d) || d < 1 || d > 100)) return p.markInvalid();
    await p.run(() => n.kind === "policies" ? FN(l, n.value, !f, d) : XN(l, n.value, !f, d), s);
  }
  return /* @__PURE__ */ x.jsxs(TN, { open: !0, title: f ? a.text("deactivateTitle") : a.text("activateTitle"), description: f ? a.text("deactivateDescription") : a.text("activateDescription"), cancel: a.text("cancel"), confirm: f ? a.text("confirmDeactivate") : a.text("confirmActivate"), danger: f, busy: p.loading, onOpenChange: r, onConfirm: () => void h(), children: [
    /* @__PURE__ */ x.jsxs("div", { className: "pg-confirm-facts", children: [
      /* @__PURE__ */ x.jsx(Zl, { children: n.value.definition.releaseId }),
      /* @__PURE__ */ x.jsxs("span", { children: [
        a.text("revision"),
        ": ",
        n.value.revision
      ] })
    ] }),
    f ? null : /* @__PURE__ */ x.jsx(Qe, { label: a.text("rolloutPercentage"), children: /* @__PURE__ */ x.jsx(tn, { type: "number", min: 1, max: 100, value: d, onChange: (b) => g(Number(b.target.value)) }) }),
    /* @__PURE__ */ x.jsx(Ps, { mutation: p, t: a })
  ] });
}
function Hs() {
  const [n, l] = v.useState({ loading: !1, invalid: !1 });
  return {
    ...n,
    async run(a, r) {
      l({ loading: !0, invalid: !1 });
      try {
        await a(), l({ loading: !1, invalid: !1 }), r();
      } catch (s) {
        l({ loading: !1, invalid: !1, error: Gw(s) });
      }
    },
    reset() {
      l({ loading: !1, invalid: !1 });
    },
    markInvalid() {
      l({ loading: !1, invalid: !0 });
    }
  };
}
function Ps({ mutation: n, t: l }) {
  const a = n.invalid ? l.text("invalidInput") : n.error ? qw(n.error, l) : "";
  return a ? /* @__PURE__ */ x.jsx("p", { className: "pg-error", role: "alert", children: a }) : null;
}
function bp({ mutation: n, t: l, onCancel: a, submit: r }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "pg-dialog-actions", children: [
    /* @__PURE__ */ x.jsx(Nt, { type: "button", onClick: a, disabled: n.loading, children: l.text("cancel") }),
    /* @__PURE__ */ x.jsx(Nt, { type: "submit", variant: "primary", disabled: n.loading, children: r })
  ] });
}
function $w({ value: n, t: l, onChange: a }) {
  return /* @__PURE__ */ x.jsx(Qe, { label: l.text("messageSource"), children: /* @__PURE__ */ x.jsxs(_i, { value: n ?? "", onChange: (r) => a(r.target.value || void 0), children: [
    /* @__PURE__ */ x.jsx("option", { value: "", children: l.text("anySource") }),
    zM.map((r) => /* @__PURE__ */ x.jsx("option", { value: r, children: gr(r, l) }, r))
  ] }) });
}
function yM({ value: n, t: l, onChange: a }) {
  return /* @__PURE__ */ x.jsxs(_i, { value: n, onChange: (r) => a(r.target.value), children: [
    /* @__PURE__ */ x.jsx("option", { value: "allow", children: l.text("allow") }),
    /* @__PURE__ */ x.jsx("option", { value: "sanitize", children: l.text("sanitize") }),
    /* @__PURE__ */ x.jsx("option", { value: "require_approval", children: l.text("requireApproval") }),
    /* @__PURE__ */ x.jsx("option", { value: "block", children: l.text("block") }),
    /* @__PURE__ */ x.jsx("option", { value: "quarantine", children: l.text("quarantine") })
  ] });
}
function SM({ icon: n, title: l, message: a }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "pg-state pg-empty", children: [
    n,
    /* @__PURE__ */ x.jsx("h2", { children: l }),
    /* @__PURE__ */ x.jsx("p", { children: a })
  ] });
}
function xM({ error: n, t: l, retry: a }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "pg-state pg-empty", children: [
    /* @__PURE__ */ x.jsx(W_, {}),
    /* @__PURE__ */ x.jsx("h2", { children: qw(n, l) }),
    /* @__PURE__ */ x.jsx(Nt, { onClick: a, children: l.text("retry") })
  ] });
}
function wp({ value: n, t: l }) {
  return /* @__PURE__ */ x.jsxs("span", { className: `pg-risk pg-risk-${n}`, children: [
    /* @__PURE__ */ x.jsx("span", { "aria-hidden": "true" }),
    l.text(Bw[n])
  ] });
}
function ss({ active: n, activeLabel: l, inactiveLabel: a }) {
  return /* @__PURE__ */ x.jsxs("span", { className: `pg-status ${n ? "pg-status-active" : ""}`, children: [
    /* @__PURE__ */ x.jsx("span", { "aria-hidden": "true" }),
    n ? l : a
  ] });
}
function Vw(n, l) {
  return n === "prompt-inj-direct" ? l.text("directPrompt") : n === "prompt-inj-indirect" ? l.text("indirectPrompt") : "";
}
function Cp({ values: n, t: l }) {
  return n.length ? /* @__PURE__ */ x.jsx("span", { className: "pg-chips", children: n.map((a) => /* @__PURE__ */ x.jsxs("span", { children: [
    Vw(a, l),
    /* @__PURE__ */ x.jsx(Zl, { children: a })
  ] }, a)) }) : /* @__PURE__ */ x.jsx("span", { children: l.text("none") });
}
function bM(n) {
  return n.kind === "reviews" ? n.value.findingId : n.value.definition.releaseId;
}
function wM(n, l) {
  if (n.kind === "reviews") return [[l.text("risk"), /* @__PURE__ */ x.jsx(wp, { value: n.value.riskLevel, t: l })], [l.text("verdict"), dl(n.value.verdict, l)], [l.text("source"), gr(n.value.source, l)], [l.text("reasonCodes"), /* @__PURE__ */ x.jsx(Cp, { values: n.value.reasonCodes, t: l })], [l.text("policyRelease"), /* @__PURE__ */ x.jsx(Zl, { children: n.value.policyRevision })], [l.text("detectorRelease"), /* @__PURE__ */ x.jsx(Zl, { children: n.value.detectorRelease })], [l.text("createdAt"), l.date(n.value.createdAt)], ...n.value.reviewedAt ? [[l.text("reviewOutcome"), EM(n.value.reviewOutcome, l)], [l.text("reviewReason"), _M(n.value.reviewReason, l)], [l.text("reviewedAt"), l.date(n.value.reviewedAt)]] : []];
  if (n.kind === "policies") {
    const r = n.value.definition;
    return [...aS(n.value, l), [l.text("lowDisposition"), dl(r.dispositions.low, l)], [l.text("mediumDisposition"), dl(r.dispositions.medium, l)], [l.text("highDisposition"), dl(r.dispositions.high, l)], [l.text("criticalDisposition"), dl(r.dispositions.critical, l)]];
  }
  const a = n.value.definition;
  return [...aS(n.value, l), [l.text("aggregation"), a.aggregation === "max" ? l.text("maximum") : l.text("sum")], [l.text("mediumThreshold"), l.number(a.thresholds.medium)], [l.text("highThreshold"), l.number(a.thresholds.high)], [l.text("criticalThreshold"), l.number(a.thresholds.critical)], [l.text("rules"), l.number(a.rules.length)]];
}
function aS(n, l) {
  const a = n.definition;
  return [[l.text("releaseId"), /* @__PURE__ */ x.jsx(Zl, { children: a.releaseId })], [l.text("revision"), l.number(n.revision)], [l.text("status"), n.active ? l.text("active") : l.text("inactive")], [l.text("rollout"), `${n.rolloutPercentage}%`], [l.text("scope"), Ep(a, l)], [l.text("priority"), l.number(a.priority)], [l.text("createdAt"), l.date(a.createdAt)]];
}
function Ep(n, l) {
  return [n.organizationId, n.roleKey, n.source ? gr(n.source, l) : void 0].filter(Boolean).join(" · ") || l.text("all");
}
function CM(n, l) {
  if (n.kind === "reviews") {
    const s = n.value;
    return [
      s.findingId,
      s.decisionId,
      s.riskLevel,
      l.text(Bw[s.riskLevel]),
      s.verdict,
      dl(s.verdict, l),
      s.source,
      gr(s.source, l),
      ...s.reasonCodes.flatMap((f) => [f, Vw(f, l)]),
      s.policyRevision,
      s.detectorRelease
    ].join(" ").toLowerCase();
  }
  const a = n.value.definition;
  return [...n.kind === "policies" ? [n.value.definition.policyId] : [n.value.definition.detectorId, ...n.value.definition.rules.flatMap((s) => [s.name, s.ruleId])], a.releaseId, Ep(a, l), a.source].join(" ").toLowerCase();
}
function dl(n, l) {
  return l.text(OM[n]);
}
function gr(n, l) {
  return l.text(AM[n]);
}
function rS(n, l) {
  return l.text(DM[n]);
}
function EM(n, l) {
  return n ? l.text(NM[n]) : l.text("none");
}
function _M(n, l) {
  return n ? l.text(MM[n]) : l.text("none");
}
function Iw(n) {
  return { ruleId: `rule-${n}`, name: "", category: "prompt_injection", mode: "shadow", priority: n, riskScore: 50, samplePercentage: 100, condition: { field: "content", operator: "contains", value: "" } };
}
function uS() {
  return { detectorId: "", priority: 0, aggregation: "max", thresholds: { medium: 30, high: 60, critical: 85 }, rules: [Iw(1)] };
}
const RM = { low: "lowDisposition", medium: "mediumDisposition", high: "highDisposition", critical: "criticalDisposition" }, TM = { medium: "mediumThreshold", high: "highThreshold", critical: "criticalThreshold" }, Bw = { low: "riskLow", medium: "riskMedium", high: "riskHigh", critical: "riskCritical" }, OM = { allow: "allow", block: "block", require_approval: "requireApproval", sanitize: "sanitize", quarantine: "quarantine" }, AM = { desktop: "sourceDesktop", web: "sourceWeb", mobile: "sourceMobile", agent: "sourceAgent", automation: "sourceAutomation", integration: "sourceIntegration", api: "sourceApi" }, DM = { enforce: "enforce", shadow: "shadow", disabled: "disabled" }, NM = { approve: "approve", reject: "reject" }, MM = { false_positive: "falsePositive", business_exception: "businessException", confirmed_threat: "confirmedThreat", insufficient_context: "insufficientContext" }, zM = ["desktop", "web", "mobile", "agent", "automation", "integration", "api"];
function Gw(n) {
  return n instanceof Jl ? n : new Jl(503, "request_failed");
}
function qw(n, l) {
  return n.status === 403 ? l.text("forbidden") : n.status === 409 || n.status === 412 ? l.text("conflict") : n.status === 429 ? l.text("rateLimited") : n.code === "invalid_response" ? l.text("responseInvalid") : l.text("mutationFailed");
}
const jM = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.collapse{visibility:collapse}.visible{visibility:visible}.fixed{position:fixed}.container{width:100%}@media(min-width:40rem){.container{max-width:40rem}}@media(min-width:48rem){.container{max-width:48rem}}@media(min-width:64rem){.container{max-width:64rem}}@media(min-width:80rem){.container{max-width:80rem}}@media(min-width:96rem){.container{max-width:96rem}}.block{display:block}.inline{display:inline}.table{display:table}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}}:where(.pg-root,.pg-dialog,.pg-inspector,.pg-alert,.pg-select-content){--pg-bg:#fff;--pg-soft:var(--praxis-subtle,#f7f9fc);--pg-muted:var(--praxis-secondary,#50617a);--pg-text:var(--praxis-ink,#17243b);--pg-border:var(--praxis-line,#dce3ed);--pg-focus:var(--praxis-focus,#3565df);--pg-brand:var(--praxis-action,#2554ce);--pg-brand-hover:var(--praxis-hover,#1b40a6);--pg-danger:var(--praxis-danger,#b52c36);--pg-warning:var(--praxis-warning,#935407);--pg-success:var(--praxis-success,#087451);color:var(--pg-text);font-family:var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1}.pg-root{min-width:0;max-width:1440px;margin:0 auto;padding:28px 32px;font-size:14px}.pg-root *,.pg-dialog *,.pg-inspector *,.pg-alert *,.pg-select-content,.pg-select-content *{box-sizing:border-box}.pg-page-header{justify-content:space-between;align-items:flex-start;gap:24px;margin-bottom:20px;display:flex}.pg-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pg-page-header p{max-width:760px;color:var(--pg-muted);margin:0;font-size:14px;line-height:22px}.pg-actions{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pg-release{overflow-wrap:anywhere;justify-items:start;gap:3px;display:grid}.pg-release code{color:var(--pg-muted);background:0 0;padding:0}.pg-notice{color:var(--pg-success);align-items:center;gap:8px;margin-bottom:12px;font-size:13px;font-weight:600;display:flex}.pg-workspace{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--pg-bg);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.pg-toolbar{border-bottom:1px solid var(--pg-border);background:#fff;flex-wrap:wrap;align-items:center;gap:10px;min-height:58px;padding:10px 14px;display:flex}.pg-search{flex:360px;align-items:center;min-width:250px;max-width:460px;display:flex;position:relative}.pg-search>svg{color:var(--pg-muted);pointer-events:none;position:absolute;left:12px}.pg-search .pg-input{width:100%;padding-left:36px}.pg-result-count{color:var(--pg-muted);white-space:nowrap;margin-left:auto;font-size:12px}.pg-button{border:1px solid var(--pg-border);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--pg-text);font:inherit;cursor:pointer;background:#fff;justify-content:center;align-items:center;gap:7px;padding:8px 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.pg-button:hover:not(:disabled){color:var(--pg-brand);background:#fff;border-color:#2457d659}.pg-button:disabled{opacity:.45;cursor:not-allowed}.pg-button-primary{border-color:var(--pg-brand);background:var(--pg-brand);color:#fff;box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pg-button-primary:hover:not(:disabled){border-color:var(--pg-brand-hover);background:var(--pg-brand-hover);color:#fff}.pg-button-danger{color:var(--pg-danger);box-shadow:none;background:#b6362e14;border-color:#b6362e3d}.pg-button-ghost{box-shadow:none;background:0 0;border-color:#0000;padding:6px}.pg-button:focus-visible,.pg-input:focus-visible,.pg-table tr:focus-visible{outline:2px solid var(--pg-focus);outline-offset:2px}.pg-input{border-radius:var(--praxis-control-radius,8px);width:100%;min-height:42px;color:var(--pg-text);font:inherit;background:#fff;border:1px solid #b9c5d6;padding:8px 14px;font-size:14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.pg-select{text-align:left;cursor:pointer;justify-content:space-between;align-items:center;gap:8px;min-width:130px;display:inline-flex}.pg-select[data-disabled],.pg-select:disabled{background:var(--pg-soft);color:var(--pg-muted);cursor:not-allowed;opacity:.72}.pg-toolbar .pg-select{flex:none;width:auto;min-width:140px}.pg-select-icon{color:var(--pg-muted);flex:none;align-items:center;display:inline-flex}.pg-select-content{z-index:950;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));background:var(--pg-bg);border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pg-select-viewport{padding:4px}.pg-select-item{min-height:34px;color:var(--pg-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;border-radius:8px;outline:none;align-items:center;padding:6px 10px 6px 28px;font-size:13px;display:flex;position:relative}.pg-select-item[data-highlighted]{color:var(--pg-brand);background:#e9efff}.pg-select-item[data-disabled]{color:var(--pg-muted);opacity:.55;pointer-events:none}.pg-select-indicator{color:var(--pg-brand);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pg-textarea{resize:vertical;min-height:112px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;line-height:1.45}.pg-table-wrap{max-height:min(66vh,720px);overflow:auto}.pg-table{border-collapse:collapse;table-layout:auto;width:100%;font-size:13px}.pg-table th{z-index:1;background:var(--praxis-subtle,#f7f9fc);color:var(--pg-muted);text-align:left;letter-spacing:normal;font-size:13px;font-weight:600;position:sticky;top:0}.pg-table th,.pg-table td{vertical-align:middle;border-bottom:1px solid #eceef1;padding:10px 12px}.pg-table tbody tr{cursor:pointer}.pg-table tbody tr:hover{background:#f7f9fc}.pg-table tbody tr:last-child td{border-bottom:0}.pg-pagination{border-top:1px solid var(--pg-border);min-height:55px;color:var(--pg-muted);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:8px 14px;font-size:12px;display:flex}.pg-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pg-pagination label{align-items:center;gap:7px;display:flex}.pg-pagination .pg-select{width:74px;min-width:74px;min-height:34px}.pg-state{min-height:220px;color:var(--pg-muted);place-items:center;padding:36px;display:grid}.pg-empty{text-align:center;align-content:center;gap:10px}.pg-empty h2,.pg-empty p{margin:0}.pg-code{text-overflow:ellipsis;white-space:normal;overflow-wrap:anywhere;color:#344054;background:#f0f2f5;border-radius:5px;max-width:280px;padding:2px 6px;font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;display:inline-block;overflow:hidden}.pg-chips{flex-wrap:wrap;gap:4px;max-width:360px;display:flex}.pg-risk,.pg-status{color:var(--pg-muted);white-space:nowrap;background:#f7f9fc;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.pg-risk>span,.pg-status>span{opacity:.75;background:currentColor;border-radius:9999px;width:6px;height:6px}.pg-risk-medium{color:var(--pg-warning);background:#f59e0b1a;border-color:#a15c0838}.pg-risk-high,.pg-risk-critical{color:var(--pg-danger);background:#b6362e14;border-color:#b6362e38}.pg-risk-low,.pg-status-active{color:var(--pg-success);background:#137a5014;border-color:#137a5033}.pg-overlay{z-index:70;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;animation:.15s ease-out pg-fade;position:fixed;top:0;right:0;bottom:0;left:0}.pg-dialog,.pg-alert{z-index:71;color:var(--pg-text);background:#fff;border:1px solid #17191c1f;position:fixed;box-shadow:0 28px 90px #17191c3d}.pg-dialog-modal{border-radius:18px;width:min(760px,100vw - 32px);max-height:min(86vh,900px);top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%)}.pg-dialog-drawer{border-left:1px solid var(--pg-border);width:min(560px,100vw);height:100vh;top:0;right:0}.pg-dialog>header{border-bottom:1px solid var(--pg-border);background:#f8f9fb99;justify-content:space-between;align-items:flex-start;gap:16px;min-height:72px;padding:20px 24px 16px;display:flex}.pg-dialog>header h2,.pg-alert h2{letter-spacing:-.03em;margin:0;font-size:20px;font-weight:600}.pg-dialog>header p,.pg-alert p{color:var(--pg-muted);margin:5px 0 0;font-size:13px;line-height:1.5}.pg-dialog{overflow-wrap:anywhere;flex-direction:column;display:flex}.pg-dialog-drawer{height:100dvh}.pg-dialog>header{flex-shrink:0;max-height:35dvh;overflow:auto}.pg-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 24px;scroll-padding-bottom:90px;overflow:auto}.pg-dialog-body :is(.pg-dialog-actions,.pg-drawer-actions){z-index:1;border-top:1px solid var(--pg-border);background:#fff;margin-bottom:-20px;padding:12px 0 16px;position:sticky;bottom:-20px}.pg-drawer-actions:empty{display:none}.pg-form *,.pg-detail-grid *,.pg-rule-list *{min-width:0}.pg-rule-list pre{white-space:pre-wrap}.pg-alert{overflow-wrap:anywhere;border-radius:18px;width:min(480px,100vw - 32px);max-height:90dvh;padding:24px;top:50%;left:50%;overflow:auto;transform:translate(-50%,-50%)}.pg-form{gap:16px;display:grid}.pg-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px;display:grid}.pg-field{color:#344054;align-content:start;gap:6px;font-size:12px;font-weight:650;display:grid}.pg-field small{color:var(--pg-muted);font-weight:400}.pg-dialog-actions,.pg-drawer-actions{flex-wrap:wrap;justify-content:flex-end;gap:9px;padding-top:4px;display:flex}.pg-drawer-actions{border-top:1px solid var(--pg-border);margin-top:18px;padding-top:14px}.pg-error,.pg-warning{border-radius:8px;align-items:flex-start;gap:8px;margin:0;padding:10px 12px;font-size:13px;line-height:1.45;display:flex}.pg-error{color:var(--pg-danger);background:#fff5f4;border:1px solid #f5c5c0}.pg-warning{color:#854a0e;background:#fffaeb;border:1px solid #f8d8a6}.pg-review-evidence{border:1px solid var(--pg-border);background:var(--pg-soft);border-radius:9px;flex-wrap:wrap;align-items:center;gap:10px;padding:12px;display:flex}.pg-detail-grid{border:1px solid var(--pg-border);border-radius:10px;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin:0;display:grid;overflow:hidden}.pg-detail-grid>div{border-bottom:1px solid var(--pg-border);min-width:0;padding:11px 12px}.pg-detail-grid>div:nth-child(odd){border-right:1px solid var(--pg-border)}.pg-detail-grid dt{color:var(--pg-muted);text-transform:uppercase;letter-spacing:.04em;font-size:12px}.pg-detail-grid dd{overflow-wrap:anywhere;margin:5px 0 0;font-size:13px}.pg-rule-editor{gap:10px;display:grid}.pg-rule-editor>header{justify-content:space-between;align-items:center;display:flex}.pg-rule-editor h3{margin:0;font-size:15px}.pg-rule-card,.pg-rule-list section{border:1px solid var(--pg-border);background:#fafbfc;border-radius:10px;gap:12px;padding:14px;display:grid}.pg-rule-list{gap:10px;margin-top:14px;display:grid}.pg-rule-list section>div{justify-content:space-between;align-items:center;gap:12px;display:flex}.pg-rule-list pre{background:#fff;border-radius:7px;max-height:220px;margin:0;padding:10px;font-size:12px;overflow:auto}.pg-confirm-facts{border:1px solid var(--pg-border);border-radius:8px;justify-content:space-between;align-items:center;gap:12px;margin:14px 0;padding:10px;display:flex}@keyframes pg-fade{0%{opacity:0}to{opacity:1}}.pg-rule-list section>div,.pg-rule-editor>header,.pg-confirm-facts,.pg-dialog-actions{flex-wrap:wrap}.pg-chips code,.pg-detail-grid code{max-width:100%}@media(max-width:899px){.pg-root{padding:18px 16px}.pg-page-header{flex-wrap:wrap;gap:14px;margin-bottom:16px}.pg-actions{gap:8px}.pg-search{flex-basis:100%;min-width:0;max-width:none}.pg-result-count{white-space:normal}.pg-toolbar .pg-select{min-width:110px}.pg-input,.pg-button{min-height:44px}}@media(max-width:600px){.pg-dialog-modal{border-radius:14px 14px 0 0;width:100%;max-height:calc(100dvh - 12px);inset:auto 0 0;transform:none}.pg-dialog>header{padding:16px}.pg-dialog-body{padding-inline:16px}.pg-form-grid,.pg-detail-grid{grid-template-columns:minmax(0,1fr)}.pg-detail-grid>div:nth-child(odd){border-right:0}.pg-rule-card{padding:12px}}@media(prefers-reduced-motion:reduce){.pg-overlay{animation:none}}.pg-table tbody tr:is(:hover,:focus-within){background:var(--pg-soft)}.pg-table td{min-height:50px;line-height:20px}.pg-table .pg-open{color:var(--pg-brand);white-space:nowrap;gap:3px;font-size:13px}.pg-table .pg-open:hover{background:var(--praxis-selection,#e9efff)}.pg-chips>span{overflow-wrap:anywhere;justify-items:start;gap:2px;display:grid}.pg-chips .pg-code{color:var(--pg-muted);font-size:12px;font-weight:400}.pg-detail-grid dt{text-transform:none;letter-spacing:normal;font-size:13px}.pg-release{line-height:20px}.pg-release strong{font-size:14px}.pg-release code{font-size:12px;font-weight:400}.pg-search{min-width:min(250px,100%)}.pg-table th.pg-actions-col,.pg-table td.pg-actions-col{text-align:right;white-space:nowrap}.pg-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pg-row-action-btn{border:1px solid var(--pg-border);min-width:0;min-height:28px;color:var(--pg-text);background:var(--pg-bg);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pg-row-action-btn:hover:not(:disabled){background:var(--pg-soft);color:var(--pg-brand);border-color:#2457d659}.pg-row-action-btn:focus-visible{outline:2px solid var(--pg-focus);outline-offset:2px}.pg-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pg-row-action-btn--primary{color:var(--pg-brand);background:var(--praxis-selection,#e9efff);border-color:#2554ce4d}.pg-row-action-btn--danger{color:var(--pg-danger);background:#b6362e14;border-color:#b6362e3d}.pg-row-action-btn--danger:hover:not(:disabled){color:var(--pg-danger);background:#b6362e24;border-color:#b6362e73}.pg-row-action-btn--icon{min-width:28px;padding:0 6px}.pg-row-actions-more{display:inline-flex;position:relative}.pg-row-actions-menu{z-index:160;background:var(--pg-bg);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;position:absolute;top:calc(100% + 4px);right:0;box-shadow:0 10px 28px #17191c24}.pg-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pg-text);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pg-row-actions-item:hover:not(:disabled){background:var(--pg-soft);color:var(--pg-brand)}.pg-row-actions-item:disabled{opacity:.45;cursor:not-allowed}.pg-row-actions-item--danger{color:var(--pg-danger)}.pg-row-actions-item--danger:hover:not(:disabled){color:var(--pg-danger);background:#b6362e14}.praxis-inspector-pane.pg-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pg-border);background:var(--pg-bg);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pg-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pg-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pg-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pg-inspector-header{border-bottom:1px solid var(--pg-border);background:#f8f9fb99;flex-shrink:0;justify-content:space-between;align-items:flex-start;gap:16px;min-height:72px;padding:20px 24px 16px;display:flex}.pg-inspector-header h2{letter-spacing:-.03em;margin:0;font-size:20px;font-weight:600}.pg-inspector-header p{color:var(--pg-muted);margin:5px 0 0;font-size:13px;line-height:1.5}.pg-collapse-btn{border:1px solid var(--pg-border);min-height:30px;color:var(--pg-muted);background:var(--pg-bg);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pg-collapse-btn:hover{background:var(--pg-soft);color:var(--pg-brand);border-color:#2457d659}.pg-collapse-btn:focus-visible{outline:2px solid var(--pg-focus);outline-offset:2px}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}', Eg = "praxis-llm-guard-module-v0.4.7";
let Kd = 0;
function _p(n, l, a) {
  if (!(l instanceof HTMLElement)) throw new TypeError("Praxis Guard mount container is invalid");
  MN(a), UM(), Kd += 1;
  const r = QE.createRoot(l);
  r.render(/* @__PURE__ */ x.jsx(cM, { area: n, host: a }));
  let s = !0;
  return {
    unmount() {
      var f;
      s && (s = !1, r.unmount(), Kd -= 1, Kd === 0 && ((f = document.querySelector(`style[data-praxis-module="${Eg}"]`)) == null || f.remove()));
    }
  };
}
function LM(n, l) {
  return _p("reviews", n, l);
}
function HM(n, l) {
  return _p("policies", n, l);
}
function PM(n, l) {
  return _p("detectors", n, l);
}
function UM() {
  if (document.querySelector(`style[data-praxis-module="${Eg}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Eg, n.textContent = jM, document.head.append(n);
}
var sS;
(sS = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || sS.register({
  moduleKey: "praxis-llm-guard",
  ownerService: "praxis-llm-guard",
  version: "0.4.7",
  exports: { mountPraxisGuardReviewsModule: LM, mountPraxisGuardPoliciesModule: HM, mountPraxisGuardDetectorsModule: PM }
});
export {
  PM as mountPraxisGuardDetectorsModule,
  HM as mountPraxisGuardPoliciesModule,
  LM as mountPraxisGuardReviewsModule
};
