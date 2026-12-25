import { a as T, c as D, d as te, f as ne, g as i, h as a, i as o, l as s, m as c, o as l, p as u, s as d, t as f, u as p } from "./pointer-Bvc_HRXV.js";
import { C as m, S as h, T as g, _, a as v, b as y, c as b, d as x, f as S, g as C, h as w, i as e, l as E, m as t, n as O, p as k, r as A, s as j, t as M, u as N, v as P, w as F, x as I, y as L } from "./engine-DWcCIXK-.js";
// \0rolldown/runtime.js
var R = Object.create, z = Object.defineProperty, B = Object.getOwnPropertyDescriptor, V = Object.getOwnPropertyNames, H = Object.getPrototypeOf, ee = Object.prototype.hasOwnProperty, n = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), r = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) z(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || z(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, U = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of V(t)) !ee.call(e, i) && i !== n && (r = B(t, i), z(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, 
// node_modules/react/cjs/react.production.js
re = /* @__PURE__ */ n(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator, m = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, h = Object.assign, g = {};
	function _(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	function v() {}
	_.prototype.isReactComponent = {}, _.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, _.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	}, v.prototype = _.prototype;
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	var b = y.prototype = new v();
	b.constructor = y, h(b, _.prototype), b.isPureReactComponent = !0;
	var x = Array.isArray;
	function S() {}
	var C = {
		H: null,
		A: null,
		T: null,
		S: null
	}, w = Object.prototype.hasOwnProperty;
	function T(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function E(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	var D = /\/+/g;
	function O(e, t) {
		return typeof e == "object" && e && e.key != null ? function(e) {
			var t = {
				"=": "=0",
				":": "=2"
			};
			return "$" + e.replace(/[=:]/g, function(e) {
				return t[e];
			});
		}("" + e.key) : t.toString(36);
	}
	function k(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, k(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + O(e, 0) : a, x(o) ? (i = "", c != null && (i = c.replace(D, "$&/") + "/"), k(o, r, i, "", function(e) {
			return e;
		})) : o != null && (E(o) && (o = function(e, t) {
			return T(e.type, t, e.props);
		}(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(D, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (x(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + O(a, u), c += k(a, r, i, s, o);
		else if (typeof (u = function(e) {
			return typeof e != "object" || !e ? null : typeof (e = p && e[p] || e["@@iterator"]) == "function" ? e : null;
		}(e)) == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + O(a, u++), c += k(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return k(function(e) {
				switch (e.status) {
					case "fulfilled": return e.value;
					case "rejected": throw e.reason;
					default: switch (typeof e.status == "string" ? e.then(S, S) : (e.status = "pending", e.then(function(t) {
						e.status === "pending" && (e.status = "fulfilled", e.value = t);
					}, function(t) {
						e.status === "pending" && (e.status = "rejected", e.reason = t);
					})), e.status) {
						case "fulfilled": return e.value;
						case "rejected": throw e.reason;
					}
				}
				throw e;
			}(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function A(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return k(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function j(e) {
		if (e._status === -1) {
			var t = e._result;
			(t = t()).then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var M = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, N = {
		map: A,
		forEach: function(e, t, n) {
			A(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return A(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return A(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!E(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = N, e.Component = _, e.Fragment = r, e.Profiler = a, e.PureComponent = y, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return C.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = h({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !w.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return T(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) w.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps) i[r] === void 0 && (i[r] = o[r]);
		return T(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = E, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: j
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = C.T, n = {};
		C.T = n;
		try {
			var r = e(), i = C.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(S, M);
		} catch (e) {
			M(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), C.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return C.H.useCacheRefresh();
	}, e.use = function(e) {
		return C.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return C.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return C.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return C.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return C.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return C.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return C.H.useEffectEvent(e);
	}, e.useId = function() {
		return C.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return C.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return C.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return C.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return C.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return C.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return C.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return C.H.useRef(e);
	}, e.useState = function(e) {
		return C.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return C.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return C.H.useTransition();
	}, e.version = "19.2.8";
})), 
// node_modules/react/index.js
ie = /* @__PURE__ */ n(((e, t) => {
	t.exports = re();
})), 
// node_modules/scheduler/cjs/scheduler.production.js
ae = /* @__PURE__ */ n(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && j(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				e: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						t: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break t;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break e;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), 
// node_modules/scheduler/index.js
oe = /* @__PURE__ */ n(((e, t) => {
	t.exports = ae();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
W = /* @__PURE__ */ n(((e) => {
	var t = ie();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function s(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return function(e, t, n) {
			var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
			return {
				$$typeof: a,
				key: r == null ? null : "" + r,
				children: e,
				containerInfo: t,
				implementation: n
			};
		}(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = o.T, n = i.p;
		try {
			if (o.T = null, i.p = 2, e) return e();
		} finally {
			o.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = s(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = s(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = s(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = s(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return o.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return o.H.useHostTransitionStatus();
	}, e.version = "19.2.8";
})), 
// node_modules/react-dom/index.js
G = /* @__PURE__ */ n(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = W();
})), 
// node_modules/react-dom/cjs/react-dom-client.production.js
se = /* @__PURE__ */ n(((e) => {
	var t = oe(), n = ie(), r = G();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				(t = e).flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function o(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function s(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate) !== null && (t = e.memoizedState), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (a(e) !== e) throw Error(i(188));
	}
	function l(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if ((t = l(e)) !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var u = Object.assign, d = Symbol.for("react.element"), f = Symbol.for("react.transitional.element"), p = Symbol.for("react.portal"), m = Symbol.for("react.fragment"), h = Symbol.for("react.strict_mode"), g = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), v = Symbol.for("react.context"), y = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), x = Symbol.for("react.suspense_list"), S = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), w = Symbol.for("react.activity"), T = Symbol.for("react.memo_cache_sentinel"), E = Symbol.iterator;
	function D(e) {
		return typeof e != "object" || !e ? null : typeof (e = E && e[E] || e["@@iterator"]) == "function" ? e : null;
	}
	var O = Symbol.for("react.client.reference");
	function k(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === O ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case m: return "Fragment";
			case g: return "Profiler";
			case h: return "StrictMode";
			case b: return "Suspense";
			case x: return "SuspenseList";
			case w: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case p: return "Portal";
			case v: return e.displayName || "Context";
			case _: return (e._context.displayName || "Context") + ".Consumer";
			case y:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
			case S: return (t = e.displayName || null) === null ? k(e.type) || "Memo" : t;
			case C:
				t = e._payload, e = e._init;
				try {
					return k(e(t));
				} catch {}
		}
		return null;
	}
	var A = Array.isArray, j = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, N = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, P = [], F = -1;
	function I(e) {
		return { current: e };
	}
	function L(e) {
		0 > F || (e.current = P[F], P[F] = null, F--);
	}
	function R(e, t) {
		F++, P[F] = e.current, e.current = t;
	}
	var z = I(null), B = I(null), V = I(null), H = I(null);
	function ee(e, t) {
		switch (R(V, t), R(B, e), R(z, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? w2(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = w2(t), e = T2(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		L(z), R(z, e);
	}
	function te() {
		L(z), L(B), L(V);
	}
	function ne(e) {
		e.memoizedState !== null && R(H, e);
		var t = z.current, n = T2(t, e.type);
		t !== n && (R(B, e), R(z, n));
	}
	function U(e) {
		B.current === e && (L(z), L(B)), H.current === e && (L(H), S3._currentValue = N);
	}
	var re, ae;
	function W(e) {
		if (re === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			re = t && t[1] || "", ae = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + re + e + ae;
	}
	var se = !1;
	function ce(e, t) {
		if (!e || se) return "";
		se = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			se = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? W(n) : "";
	}
	function K(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return W(e.type);
			case 16: return W("Lazy");
			case 13: return e.child !== t && t !== null ? W("Suspense Fallback") : W("Suspense");
			case 19: return W("SuspenseList");
			case 0:
			case 15: return ce(e.type, !1);
			case 11: return ce(e.type.render, !1);
			case 1: return ce(e.type, !0);
			case 31: return W("Activity");
			default: return "";
		}
	}
	function le(e) {
		try {
			var t = "", n = null;
			do
				t += K(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ue = Object.prototype.hasOwnProperty, q = t.unstable_scheduleCallback, de = t.unstable_cancelCallback, fe = t.unstable_shouldYield, pe = t.unstable_requestPaint, me = t.unstable_now, he = t.unstable_getCurrentPriorityLevel, ge = t.unstable_ImmediatePriority, _e = t.unstable_UserBlockingPriority, ve = t.unstable_NormalPriority, ye = t.unstable_LowPriority, J = t.unstable_IdlePriority, be = t.log, xe = t.unstable_setDisableYieldValue, Y = null, Se = null;
	function Ce(e) {
		if (typeof be == "function" && xe(e), Se && typeof Se.setStrictMode == "function") try {
			Se.setStrictMode(Y, e);
		} catch {}
	}
	var we = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (Te(e) / Ee | 0) | 0;
	}, Te = Math.log, Ee = Math.LN2, et = 256, X = 262144, tt = 4194304;
	function nt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0;
			default: return e;
		}
	}
	function rt(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = nt(n)) : i = nt(o) : i = nt(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = nt(n)) : i = nt(o) : i = nt(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function it(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function at(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function ot() {
		var e = tt;
		return !((tt <<= 1) & 62914560) && (tt = 4194304), e;
	}
	function st(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ct(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function lt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - we(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function ut(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - we(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function dt(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : ft(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ft(e) {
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
				e = 0x8000000;
				break;
			default: e = 0;
		}
		return e;
	}
	function pt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function mt() {
		var e = M.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : l6(e.type) : e;
	}
	function ht(e, t) {
		var n = M.p;
		try {
			return M.p = e, t();
		} finally {
			M.p = n;
		}
	}
	var gt = Math.random().toString(36).slice(2), _t = "__reactFiber$" + gt, vt = "__reactProps$" + gt, yt = "__reactContainer$" + gt, bt = "__reactEvents$" + gt, xt = "__reactListeners$" + gt, St = "__reactHandles$" + gt, Ct = "__reactResources$" + gt, wt = "__reactMarker$" + gt;
	function Tt(e) {
		delete e[_t], delete e[vt], delete e[bt], delete e[xt], delete e[St];
	}
	function Et(e) {
		var t = e[_t];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[yt] || n[_t]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = y4(e); e !== null;) {
					if (n = e[_t]) return n;
					e = y4(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function en(e) {
		if (e = e[_t] || e[yt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Z(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function tn(e) {
		var t = e[Ct];
		return t ||= e[Ct] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function nn(e) {
		e[wt] = !0;
	}
	var rn = /* @__PURE__ */ new Set(), an = {};
	function on(e, t) {
		sn(e, t), sn(e + "Capture", t);
	}
	function sn(e, t) {
		for (an[e] = t, e = 0; e < t.length; e++) rn.add(t[e]);
	}
	var cn = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), ln = {}, un = {};
	function dn(e, t, n) {
		if (ue.call(un, t) || !ue.call(ln, t) && (cn.test(t) ? un[t] = !0 : (ln[t] = !0, 0))) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, "" + n);
			}
		}
	}
	function fn(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function pn(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function mn(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function hn(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function gn(e) {
		if (!e._valueTracker) {
			var t = hn(e) ? "checked" : "value";
			e._valueTracker = function(e, t, n) {
				var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
				if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
					var i = r.get, a = r.set;
					return Object.defineProperty(e, t, {
						configurable: !0,
						get: function() {
							return i.call(this);
						},
						set: function(e) {
							n = "" + e, a.call(this, e);
						}
					}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
						getValue: function() {
							return n;
						},
						setValue: function(e) {
							n = "" + e;
						},
						stopTracking: function() {
							e._valueTracker = null, delete e[t];
						}
					};
				}
			}(e, t, "" + e[t]);
		}
	}
	function _n(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = hn(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	function vn(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var yn = /[\n"\\]/g;
	function bn(e) {
		return e.replace(yn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function xn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + mn(t)) : e.value !== "" + mn(t) && (e.value = "" + mn(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Cn(e, o, mn(n)) : Cn(e, o, mn(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + mn(s) : e.removeAttribute("name");
	}
	function Sn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				gn(e);
				return;
			}
			n = n == null ? "" : "" + mn(n), t = t == null ? n : "" + mn(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), gn(e);
	}
	function Cn(e, t, n) {
		t === "number" && vn(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function wn(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + mn(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Tn(e, t, n) {
		t != null && ((t = "" + mn(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + mn(n);
	}
	function En(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (A(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			t = n ??= "";
		}
		n = mn(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), gn(e);
	}
	function er(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var tr = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function nr(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || tr.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function rr(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && nr(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && nr(e, o, t[o]);
	}
	function ir(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var ar = /* @__PURE__ */ new Map([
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
	]), or = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sr(e) {
		return or.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function cr() {}
	var lr = null;
	function ur(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var dr = null, fr = null;
	function pr(e) {
		var t = en(e);
		if (t && (e = t.stateNode)) {
			var n = e[vt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (xn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + bn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[vt] || null;
								if (!a) throw Error(i(90));
								xn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && _n(r);
					}
					break;
				case "textarea":
					Tn(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && wn(e, !!n.multiple, t, !1);
			}
		}
	}
	var mr = !1;
	function hr(e, t, n) {
		if (mr) return e(t, n);
		mr = !0;
		try {
			return e(t);
		} finally {
			if (mr = !1, (dr !== null || fr !== null) && (av(), dr && (t = dr, e = fr, fr = dr = null, pr(t), e))) for (t = 0; t < e.length; t++) pr(e[t]);
		}
	}
	function gr(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[vt] || null;
		if (r === null) return null;
		switch (n = r[t], t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var _r = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, vr = !1;
	if (_r) try {
		var yr = {};
		Object.defineProperty(yr, "passive", { get: function() {
			vr = !0;
		} }), window.addEventListener("test", yr, yr), window.removeEventListener("test", yr, yr);
	} catch {
		vr = !1;
	}
	var br = null, xr = null, Sr = null;
	function Cr() {
		if (Sr) return Sr;
		var e, t = xr, n = t.length, r, i = "value" in br ? br.value : br.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Sr = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function wr(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Tr() {
		return !0;
	}
	function Er() {
		return !1;
	}
	function ei(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Tr : Er, this.isPropagationStopped = Er, this;
		}
		return u(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Tr);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Tr);
			},
			persist: function() {},
			isPersistent: Tr
		}), t;
	}
	var ti = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ni = ei(ti), ri = u({}, ti, {
		view: 0,
		detail: 0
	}), ii = ei(ri), ai, oi, si, ci = u({}, ri, {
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
		getModifierState: yi,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== si && (si && e.type === "mousemove" ? (ai = e.screenX - si.screenX, oi = e.screenY - si.screenY) : oi = ai = 0, si = e), ai);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : oi;
		}
	}), li = ei(ci), ui = ei(u({}, ci, { dataTransfer: 0 })), di = ei(u({}, ri, { relatedTarget: 0 })), fi = ei(u({}, ti, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), pi = ei(u({}, ti, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), mi = ei(u({}, ti, { data: 0 })), hi = {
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
	}, gi = {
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
	}, _i = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function vi(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = _i[e]) ? !!t[e] : !1;
	}
	function yi() {
		return vi;
	}
	var bi = ei(u({}, ri, {
		key: function(e) {
			if (e.key) {
				var t = hi[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = wr(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? gi[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: yi,
		charCode: function(e) {
			return e.type === "keypress" ? wr(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? wr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), xi = ei(u({}, ci, {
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
	})), Si = ei(u({}, ri, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: yi
	})), Ci = ei(u({}, ti, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), wi = ei(u({}, ci, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Ti = ei(u({}, ti, {
		newState: 0,
		oldState: 0
	})), Ei = [
		9,
		13,
		27,
		32
	], ea = _r && "CompositionEvent" in window, ta = null;
	_r && "documentMode" in document && (ta = document.documentMode);
	var na = _r && "TextEvent" in window && !ta, ra = _r && (!ea || ta && 8 < ta && 11 >= ta), ia = " ", aa = !1;
	function oa(e, t) {
		switch (e) {
			case "keyup": return Ei.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function sa(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var ca = !1, la = {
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
	function ua(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!la[e.type] : t === "textarea";
	}
	function da(e, t, n, r) {
		dr ? fr ? fr.push(r) : fr = [r] : dr = r, t = l2(t, "onChange"), 0 < t.length && (n = new ni("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var fa = null, pa = null;
	function ma(e) {
		t2(e, 0);
	}
	function ha(e) {
		if (_n(Z(e))) return e;
	}
	function ga(e, t) {
		if (e === "change") return t;
	}
	var _a = !1;
	if (_r) {
		var va;
		if (_r) {
			var ya = "oninput" in document;
			if (!ya) {
				var ba = document.createElement("div");
				ba.setAttribute("oninput", "return;"), ya = typeof ba.oninput == "function";
			}
			va = ya;
		} else va = !1;
		_a = va && (!document.documentMode || 9 < document.documentMode);
	}
	function xa() {
		fa && (fa.detachEvent("onpropertychange", Sa), pa = fa = null);
	}
	function Sa(e) {
		if (e.propertyName === "value" && ha(pa)) {
			var t = [];
			da(t, pa, e, ur(e)), hr(ma, t);
		}
	}
	function Ca(e, t, n) {
		e === "focusin" ? (xa(), fa = t, pa = n, fa.attachEvent("onpropertychange", Sa)) : e === "focusout" && xa();
	}
	function wa(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ha(pa);
	}
	function Ta(e, t) {
		if (e === "click") return ha(t);
	}
	function Ea(e, t) {
		if (e === "input" || e === "change") return ha(t);
	}
	var eo = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function to(e, t) {
		if (eo(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!ue.call(t, i) || !eo(e[i], t[i])) return !1;
		}
		return !0;
	}
	function no(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ro(e, t) {
		var n = no(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = no(n);
		}
	}
	function io(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? io(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ao(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = vn(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = vn(e.document);
		}
		return t;
	}
	function oo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var so = _r && "documentMode" in document && 11 >= document.documentMode, co = null, lo = null, uo = null, fo = !1;
	function po(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		fo || co == null || co !== vn(r) || (r = co, "selectionStart" in r && oo(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), uo && to(uo, r) || (uo = r, r = l2(lo, "onSelect"), 0 < r.length && (t = new ni("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = co)));
	}
	function mo(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var ho = {
		animationend: mo("Animation", "AnimationEnd"),
		animationiteration: mo("Animation", "AnimationIteration"),
		animationstart: mo("Animation", "AnimationStart"),
		transitionrun: mo("Transition", "TransitionRun"),
		transitionstart: mo("Transition", "TransitionStart"),
		transitioncancel: mo("Transition", "TransitionCancel"),
		transitionend: mo("Transition", "TransitionEnd")
	}, go = {}, _o = {};
	_r && (_o = document.createElement("div").style, "AnimationEvent" in window || (delete ho.animationend.animation, delete ho.animationiteration.animation, delete ho.animationstart.animation), "TransitionEvent" in window || delete ho.transitionend.transition);
	function vo(e) {
		if (go[e]) return go[e];
		if (!ho[e]) return e;
		var t = ho[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in _o) return go[e] = t[n];
		return e;
	}
	var yo = vo("animationend"), bo = vo("animationiteration"), xo = vo("animationstart"), So = vo("transitionrun"), Co = vo("transitionstart"), wo = vo("transitioncancel"), To = vo("transitionend"), Eo = /* @__PURE__ */ new Map(), es = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	es.push("scrollEnd");
	function ts(e, t) {
		Eo.set(e, t), on(t, [e]);
	}
	var ns = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, rs = [], is = 0, as = 0;
	function os() {
		for (var e = is, t = as = is = 0; t < e;) {
			var n = rs[t];
			rs[t++] = null;
			var r = rs[t];
			rs[t++] = null;
			var i = rs[t];
			rs[t++] = null;
			var a = rs[t];
			if (rs[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && us(n, i, a);
		}
	}
	function ss(e, t, n, r) {
		rs[is++] = e, rs[is++] = t, rs[is++] = n, rs[is++] = r, as |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function cs(e, t, n, r) {
		return ss(e, t, n, r), ds(e);
	}
	function ls(e, t) {
		return ss(e, null, null, t), ds(e);
	}
	function us(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - we(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ds(e) {
		if (50 < C0) throw C0 = 0, w0 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var fs = {};
	function ps(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ms(e, t, n, r) {
		return new ps(e, t, n, r);
	}
	function hs(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function gs(e, t) {
		var n = e.alternate;
		return n === null ? (n = ms(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function _s(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function vs(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") hs(e) && (s = 1);
		else if (typeof e == "string") s = function(e, t, n) {
			if (n === 1 || t.itemProp != null) return !1;
			switch (e) {
				case "meta":
				case "title": return !0;
				case "style":
					if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
					return !0;
				case "link":
					if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
					return t.rel !== "stylesheet" || (e = t.disabled, typeof t.precedence == "string" && e == null);
				case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
			}
			return !1;
		}(e, n, z.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (e) {
			case w: return e = ms(31, n, t, a), e.elementType = w, e.lanes = o, e;
			case m: return ys(n.children, a, o, t);
			case h:
				s = 8, a |= 24;
				break;
			case g: return e = ms(12, n, t, a | 2), e.elementType = g, e.lanes = o, e;
			case b: return e = ms(13, n, t, a), e.elementType = b, e.lanes = o, e;
			case x: return e = ms(19, n, t, a), e.elementType = x, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case v:
						s = 10;
						break e;
					case _:
						s = 9;
						break e;
					case y:
						s = 11;
						break e;
					case S:
						s = 14;
						break e;
					case C:
						s = 16, r = null;
						break e;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ms(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ys(e, t, n, r) {
		return e = ms(7, e, r, t), e.lanes = n, e;
	}
	function bs(e, t, n) {
		return e = ms(6, e, null, t), e.lanes = n, e;
	}
	function xs(e) {
		var t = ms(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ss(e, t, n) {
		return t = ms(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Cs = /* @__PURE__ */ new WeakMap();
	function ws(e, t) {
		if (typeof e == "object" && e) {
			var n = Cs.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: le(t)
			}, Cs.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: le(t)
		};
	}
	var Ts = [], Es = 0, ec = null, tc = 0, nc = [], rc = 0, ic = null, ac = 1, oc = "";
	function sc(e, t) {
		Ts[Es++] = tc, Ts[Es++] = ec, ec = e, tc = t;
	}
	function cc(e, t, n) {
		nc[rc++] = ac, nc[rc++] = oc, nc[rc++] = ic, ic = e;
		var r = ac;
		e = oc;
		var i = 32 - we(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - we(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, ac = 1 << 32 - we(t) + i | n << i | r, oc = a + e;
		} else ac = 1 << a | n << i | r, oc = e;
	}
	function lc(e) {
		e.return !== null && (sc(e, 1), cc(e, 1, 0));
	}
	function uc(e) {
		for (; e === ec;) ec = Ts[--Es], Ts[Es] = null, tc = Ts[--Es], Ts[Es] = null;
		for (; e === ic;) ic = nc[--rc], nc[rc] = null, oc = nc[--rc], nc[rc] = null, ac = nc[--rc], nc[rc] = null;
	}
	function dc(e, t) {
		nc[rc++] = ac, nc[rc++] = oc, nc[rc++] = ic, ac = t.id, oc = t.overflow, ic = e;
	}
	var fc = null, pc = null, mc = !1, hc = null, gc = !1, _c = Error(i(519));
	function vc(e) {
		throw wc(ws(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), _c;
	}
	function yc(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[_t] = e, t[vt] = r, n) {
			case "dialog":
				n2("cancel", t), n2("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				n2("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Ey.length; n++) n2(Ey[n], t);
				break;
			case "source":
				n2("error", t);
				break;
			case "img":
			case "image":
			case "link":
				n2("error", t), n2("load", t);
				break;
			case "details":
				n2("toggle", t);
				break;
			case "input":
				n2("invalid", t), Sn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				n2("invalid", t);
				break;
			case "textarea": n2("invalid", t), En(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || h2(t.textContent, n) ? (r.popover != null && (n2("beforetoggle", t), n2("toggle", t)), r.onScroll != null && n2("scroll", t), r.onScrollEnd != null && n2("scrollend", t), r.onClick != null && (t.onclick = cr), t = !0) : t = !1, t || vc(e, !0);
	}
	function bc(e) {
		for (fc = e.return; fc;) switch (fc.tag) {
			case 5:
			case 31:
			case 13:
				gc = !1;
				return;
			case 27:
			case 3:
				gc = !0;
				return;
			default: fc = fc.return;
		}
	}
	function xc(e) {
		if (e !== fc) return !1;
		if (!mc) return bc(e), mc = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || E2(e.type, e.memoizedProps)), n = !n), n && pc && vc(e), bc(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			pc = v4(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			pc = v4(e);
		} else t === 27 ? (t = pc, o4(e.type) ? (e = _4, _4 = null, pc = e) : pc = t) : pc = fc ? g4(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Sc() {
		pc = fc = null, mc = !1;
	}
	function Cc() {
		var e = hc;
		return e !== null && (l0 === null ? l0 = e : l0.push.apply(l0, e), hc = null), e;
	}
	function wc(e) {
		hc === null ? hc = [e] : hc.push(e);
	}
	var Tc = I(null), Ec = null, el = null;
	function tl(e, t, n) {
		R(Tc, t._currentValue), t._currentValue = n;
	}
	function nl(e) {
		e._currentValue = Tc.current, L(Tc);
	}
	function rl(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function il(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				e: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), rl(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), rl(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if ((a = s.sibling) !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function al(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if ((s = s.memoizedProps) !== null) {
					var c = a.type;
					eo(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === H.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [S3] : e.push(S3));
			}
			a = a.return;
		}
		e !== null && il(t, e, n, r), t.flags |= 262144;
	}
	function ol(e) {
		for (e = e.firstContext; e !== null;) {
			if (!eo(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function sl(e) {
		Ec = e, el = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function cl(e) {
		return ul(Ec, e);
	}
	function ll(e, t) {
		return Ec === null && sl(e), ul(e, t);
	}
	function ul(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, el === null) {
			if (e === null) throw Error(i(308));
			el = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else el = el.next = t;
		return n;
	}
	var dl = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, fl = t.unstable_scheduleCallback, pl = t.unstable_NormalPriority, ml = {
		$$typeof: v,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function hl() {
		return {
			controller: new dl(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function gl(e) {
		e.refCount--, e.refCount === 0 && fl(pl, function() {
			e.controller.abort();
		});
	}
	var _l = null, vl = 0, yl = 0, bl = null;
	function xl() {
		if (--vl === 0 && _l !== null) {
			bl !== null && (bl.status = "fulfilled");
			var e = _l;
			_l = null, yl = 0, bl = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Sl(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var Cl = j.S;
	j.S = function(e, t) {
		f0 = me(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (_l === null) {
				var n = _l = [];
				vl = 0, yl = xy(), bl = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return vl++, t.then(xl, xl), t;
		}(e, t), Cl !== null && Cl(e, t);
	};
	var wl = I(null);
	function Tl() {
		var e = wl.current;
		return e === null ? b1.pooledCache : e;
	}
	function El(e, t) {
		t === null ? R(wl, wl.current) : R(wl, t.pool);
	}
	function eu() {
		var e = Tl();
		return e === null ? null : {
			parent: ml._currentValue,
			pool: e
		};
	}
	var tu = Error(i(460)), nu = Error(i(474)), ru = Error(i(542)), iu = { then: function() {} };
	function au(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function ou(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(cr, cr), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, uu(e), e;
			default:
				if (typeof t.status == "string") t.then(cr, cr);
				else {
					if ((e = b1) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, uu(e), e;
				}
				throw cu = t, tu;
		}
	}
	function su(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (cu = e, tu) : e;
		}
	}
	var cu = null;
	function lu() {
		if (cu === null) throw Error(i(459));
		var e = cu;
		return cu = null, e;
	}
	function uu(e) {
		if (e === tu || e === ru) throw Error(i(483));
	}
	var du = null, fu = 0;
	function pu(e) {
		var t = fu;
		return fu += 1, du === null && (du = []), ou(du, e, t);
	}
	function mu(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function hu(e, t) {
		throw t.$$typeof === d ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function gu(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = gs(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null || (r = r.index) < n ? (t.flags |= 67108866, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? bs(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === m ? d(e, t, n.props.children, r, n.key) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === C && su(i) === t.type) ? a(t, n.props) : vs(n.type, n.key, n.props, null, e.mode, r), mu(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? Ss(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? ys(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function h(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = bs("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case f: return n = vs(t.type, t.key, t.props, null, e.mode, n), mu(n, t), n.return = e, n;
					case p: return t = Ss(t, e.mode, n), t.return = e, t;
					case C: return t = su(t), h(e, t, n);
				}
				if (A(t) || D(t)) return t = ys(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return h(e, pu(t), n);
				if (t.$$typeof === v) return h(e, ll(e, t), n);
				hu(e, t);
			}
			return null;
		}
		function g(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case f: return n.key === i ? l(e, t, n, r) : null;
					case p: return n.key === i ? u(e, t, n, r) : null;
					case C: return n = su(n), g(e, t, n, r);
				}
				if (A(n) || D(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return g(e, t, pu(n), r);
				if (n.$$typeof === v) return g(e, t, ll(e, n), r);
				hu(e, n);
			}
			return null;
		}
		function _(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case f: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case p: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case C: return r = su(r), _(e, t, n, r, i);
				}
				if (A(r) || D(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return _(e, t, n, pu(r), i);
				if (r.$$typeof === v) return _(e, t, n, ll(t, r), i);
				hu(t, r);
			}
			return null;
		}
		function y(c, l, u, d) {
			if (typeof u == "object" && u && u.type === m && u.key === null && (u = u.props.children), typeof u == "object" && u) {
				switch (u.$$typeof) {
					case f:
						e: {
							for (var b = u.key; l !== null;) {
								if (l.key === b) {
									if ((b = u.type) === m) {
										if (l.tag === 7) {
											n(c, l.sibling), d = a(l, u.props.children), d.return = c, c = d;
											break e;
										}
									} else if (l.elementType === b || typeof b == "object" && b && b.$$typeof === C && su(b) === l.type) {
										n(c, l.sibling), d = a(l, u.props), mu(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							u.type === m ? d = ys(u.props.children, c.mode, d, u.key) : (d = vs(u.type, u.key, u.props, null, c.mode, d), mu(d, u)), d.return = c, c = d;
						}
						return s(c);
					case p:
						e: {
							for (b = u.key; l !== null;) {
								if (l.key === b) {
									if (l.tag === 4 && l.stateNode.containerInfo === u.containerInfo && l.stateNode.implementation === u.implementation) {
										n(c, l.sibling), d = a(l, u.children || []), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							d = Ss(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case C: return u = su(u), y(c, l, u, d);
				}
				if (A(u)) return function(i, a, s, c) {
					for (var l = null, u = null, d = a, f = a = 0, p = null; d !== null && f < s.length; f++) {
						d.index > f ? (p = d, d = null) : p = d.sibling;
						var m = g(i, d, s[f], c);
						if (m === null) {
							d === null && (d = p);
							break;
						}
						e && d && m.alternate === null && t(i, d), a = o(m, a, f), u === null ? l = m : u.sibling = m, u = m, d = p;
					}
					if (f === s.length) return n(i, d), mc && sc(i, f), l;
					if (d === null) {
						for (; f < s.length; f++) (d = h(i, s[f], c)) !== null && (a = o(d, a, f), u === null ? l = d : u.sibling = d, u = d);
						return mc && sc(i, f), l;
					}
					for (d = r(d); f < s.length; f++) (p = _(d, i, f, s[f], c)) !== null && (e && p.alternate !== null && d.delete(p.key === null ? f : p.key), a = o(p, a, f), u === null ? l = p : u.sibling = p, u = p);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), mc && sc(i, f), l;
				}(c, l, u, d);
				if (D(u)) {
					if (typeof (b = D(u)) != "function") throw Error(i(150));
					return u = b.call(u), function(a, s, c, l) {
						if (c == null) throw Error(i(151));
						for (var u = null, d = null, f = s, p = s = 0, m = null, v = c.next(); f !== null && !v.done; p++, v = c.next()) {
							f.index > p ? (m = f, f = null) : m = f.sibling;
							var y = g(a, f, v.value, l);
							if (y === null) {
								f === null && (f = m);
								break;
							}
							e && f && y.alternate === null && t(a, f), s = o(y, s, p), d === null ? u = y : d.sibling = y, d = y, f = m;
						}
						if (v.done) return n(a, f), mc && sc(a, p), u;
						if (f === null) {
							for (; !v.done; p++, v = c.next()) (v = h(a, v.value, l)) !== null && (s = o(v, s, p), d === null ? u = v : d.sibling = v, d = v);
							return mc && sc(a, p), u;
						}
						for (f = r(f); !v.done; p++, v = c.next()) (v = _(f, a, p, v.value, l)) !== null && (e && v.alternate !== null && f.delete(v.key === null ? p : v.key), s = o(v, s, p), d === null ? u = v : d.sibling = v, d = v);
						return e && f.forEach(function(e) {
							return t(a, e);
						}), mc && sc(a, p), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return y(c, l, pu(u), d);
				if (u.$$typeof === v) return y(c, l, ll(c, u), d);
				hu(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = bs(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				fu = 0;
				var i = y(e, t, n, r);
				return du = null, i;
			} catch (t) {
				if (t === tu || t === ru) throw t;
				var a = ms(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var _u = gu(!0), vu = gu(!1), yu = !1;
	function bu(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function xu(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Su(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Cu(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, y1 & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ds(e), us(e, null, n), t;
		}
		return ss(e, r, t, n), ds(e);
	}
	function wu(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ut(e, n);
		}
	}
	function Tu(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if ((n = n.firstBaseUpdate) !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else (e = n.lastBaseUpdate) === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Eu = !1;
	function ed() {
		if (Eu) {
			var e = bl;
			if (e !== null) throw e;
		}
	}
	function td(e, t, n, r) {
		Eu = !1;
		var i = e.updateQueue;
		yu = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var d = e.alternate;
			d !== null && (d = d.updateQueue, (s = d.lastBaseUpdate) !== o && (s === null ? d.firstBaseUpdate = l : s.next = l, d.lastBaseUpdate = c));
		}
		if (a !== null) {
			var f = i.baseState;
			o = 0, d = l = c = null, s = a;
			do {
				var p = s.lane & -536870913, m = p !== s.lane;
				if (m ? (S1 & p) === p : (r & p) === p) {
					p !== 0 && p === yl && (Eu = !0), d !== null && (d = d.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					e: {
						var h = e, g = s;
						p = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (typeof (h = g.payload) == "function") {
									f = h.call(_, f, p);
									break e;
								}
								f = h;
								break e;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, (p = typeof h == "function" ? h.call(_, f, p) : h) == null) break e;
								f = u({}, f, p);
								break e;
							case 2: yu = !0;
						}
					}
					(p = s.callback) !== null && (e.flags |= 64, m && (e.flags |= 8192), (m = i.callbacks) === null ? i.callbacks = [p] : m.push(p));
				} else m = {
					lane: p,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, d === null ? (l = d = m, c = f) : d = d.next = m, o |= p;
				if ((s = s.next) === null) {
					if ((s = i.shared.pending) === null) break;
					m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
				}
			} while (1);
			d === null && (c = f), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = d, a === null && (i.shared.lanes = 0), r0 |= o, e.lanes = o, e.memoizedState = f;
		}
	}
	function nd(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function rd(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) nd(n[e], t);
	}
	var id = I(null), ad = I(0);
	function od(e, t) {
		e = t0, R(ad, e), R(id, t), t0 = e | t.baseLanes;
	}
	function sd() {
		R(ad, t0), R(id, id.current);
	}
	function cd() {
		t0 = ad.current, L(id), L(ad);
	}
	var ld = I(null), ud = null;
	function dd(e) {
		var t = e.alternate;
		R(gd, gd.current & 1), R(ld, e), ud === null && (t === null || id.current !== null || t.memoizedState !== null) && (ud = e);
	}
	function fd(e) {
		R(gd, gd.current), R(ld, e), ud === null && (ud = e);
	}
	function pd(e) {
		e.tag === 22 ? (R(gd, gd.current), R(ld, e), ud === null && (ud = e)) : md(e);
	}
	function md() {
		R(gd, gd.current), R(ld, ld.current);
	}
	function hd(e) {
		L(ld), ud === e && (ud = null), L(gd);
	}
	var gd = I(0);
	function _d(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && ((n = n.dehydrated) === null || p4(n) || m4(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var vd = 0, Q = null, yd = null, bd = null, xd = !1, Sd = !1, Cd = !1, wd = 0, Td = 0, Ed = null, ef = 0;
	function tf() {
		throw Error(i(321));
	}
	function nf(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!eo(e[n], t[n])) return !1;
		return !0;
	}
	function rf(e, t, n, r, i, a) {
		return vd = a, Q = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? bm : xm, Cd = !1, a = n(r, i), Cd = !1, Sd && (a = of(t, n, r, i)), af(e), a;
	}
	function af(e) {
		j.H = ym;
		var t = yd !== null && yd.next !== null;
		if (vd = 0, bd = yd = Q = null, xd = !1, Td = 0, Ed = null, t) throw Error(i(300));
		e === null || dh || (e = e.dependencies) !== null && ol(e) && (dh = !0);
	}
	function of(e, t, n, r) {
		Q = e;
		var a = 0;
		do {
			if (Sd && (Ed = null), Td = 0, Sd = !1, 25 <= a) throw Error(i(301));
			if (a += 1, bd = yd = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			j.H = Sm, o = t(n, r);
		} while (Sd);
		return o;
	}
	function sf() {
		var e = j.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? mf(t) : t, e = e.useState()[0], (yd === null ? null : yd.memoizedState) !== e && (Q.flags |= 1024), t;
	}
	function cf() {
		var e = wd !== 0;
		return wd = 0, e;
	}
	function lf(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function uf(e) {
		if (xd) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			xd = !1;
		}
		vd = 0, bd = yd = Q = null, Sd = !1, Td = wd = 0, Ed = null;
	}
	function df() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return bd === null ? Q.memoizedState = bd = e : bd = bd.next = e, bd;
	}
	function ff() {
		if (yd === null) {
			var e = Q.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = yd.next;
		var t = bd === null ? Q.memoizedState : bd.next;
		if (t !== null) bd = t, yd = e;
		else {
			if (e === null) throw Q.alternate === null ? Error(i(467)) : Error(i(310));
			yd = e, e = {
				memoizedState: yd.memoizedState,
				baseState: yd.baseState,
				baseQueue: yd.baseQueue,
				queue: yd.queue,
				next: null
			}, bd === null ? Q.memoizedState = bd = e : bd = bd.next = e;
		}
		return bd;
	}
	function pf() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function mf(e) {
		var t = Td;
		return Td += 1, Ed === null && (Ed = []), e = ou(Ed, e, t), t = Q, (bd === null ? t.memoizedState : bd.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? bm : xm), e;
	}
	function hf(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return mf(e);
			if (e.$$typeof === v) return cl(e);
		}
		throw Error(i(438, String(e)));
	}
	function gf(e) {
		var t = null, n = Q.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = Q.alternate;
			r !== null && (r = r.updateQueue) !== null && (r = r.memoCache) != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			});
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = pf(), Q.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = T;
		return t.index++, n;
	}
	function _f(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function vf(e) {
		return yf(ff(), yd, e);
	}
	function yf(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (vd & f) === f : (S1 & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === yl && (d = !0);
					else if ((vd & p) === p) {
						u = u.next, p === yl && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, Q.lanes |= p, r0 |= p;
					f = u.action, Cd && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, Q.lanes |= f, r0 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !eo(o, e.memoizedState) && (dh = !0, d && (n = bl) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function bf(e) {
		var t = ff(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			eo(o, t.memoizedState) || (dh = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function xf(e, t, n) {
		var r = Q, a = ff(), o = mc;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !eo((yd || a).memoizedState, n);
		if (s && (a.memoizedState = n, dh = !0), a = a.queue, yp(wf.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || bd !== null && bd.memoizedState.tag & 1) {
			if (r.flags |= 2048, mp(9, { destroy: void 0 }, Cf.bind(null, r, a, n, t), null), b1 === null) throw Error(i(349));
			o || vd & 127 || Sf(r, t, n);
		}
		return n;
	}
	function Sf(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = Q.updateQueue) === null ? (t = pf(), Q.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function Cf(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Tf(t) && Ef(e);
	}
	function wf(e, t, n) {
		return n(function() {
			Tf(t) && Ef(e);
		});
	}
	function Tf(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !eo(e, n);
		} catch {
			return !0;
		}
	}
	function Ef(e) {
		var t = ls(e, 2);
		t !== null && ev(t, e, 2);
	}
	function ep(e) {
		var t = df();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Cd) {
				Ce(!0);
				try {
					n();
				} finally {
					Ce(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: _f,
			lastRenderedState: e
		}, t;
	}
	function tp(e, t, n, r) {
		return e.baseState = n, yf(e, yd, typeof r == "function" ? r : _f);
	}
	function np(e, t, n, r, a) {
		if (gm(e)) throw Error(i(485));
		if ((e = t.action) !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			j.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, rp(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function rp(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = j.T, o = {};
			j.T = o;
			try {
				var s = n(i, r), c = j.S;
				c !== null && c(o, s), ip(e, t, s);
			} catch (n) {
				op(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), j.T = a;
			}
		} else try {
			a = n(i, r), ip(e, t, a);
		} catch (n) {
			op(e, t, n);
		}
	}
	function ip(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ap(e, t, n);
		}, function(n) {
			return op(e, t, n);
		}) : ap(e, t, n);
	}
	function ap(e, t, n) {
		t.status = "fulfilled", t.value = n, sp(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, rp(e, n)));
	}
	function op(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, sp(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function sp(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function cp(e, t) {
		return t;
	}
	function lp(e, t) {
		if (mc) {
			var n = b1.formState;
			if (n !== null) {
				e: {
					var r = Q;
					if (mc) {
						if (pc) {
							t: {
								for (var i = pc, a = gc; i.nodeType !== 8;) if (!a || (i = g4(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								pc = g4(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						vc(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = df(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: cp,
			lastRenderedState: t
		}, n.queue = r, n = pm.bind(null, Q, r), r.dispatch = n, r = ep(!1), a = hm.bind(null, Q, !1, r.queue), r = df(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = np.bind(null, Q, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function up(e) {
		return dp(ff(), yd, e);
	}
	function dp(e, t, n) {
		if (t = yf(e, t, cp)[0], e = vf(_f)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = mf(t);
		} catch (e) {
			throw e === tu ? ru : e;
		}
		else r = t;
		t = ff();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (Q.flags |= 2048, mp(9, { destroy: void 0 }, fp.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function fp(e, t) {
		e.action = t;
	}
	function pp(e) {
		var t = ff(), n = yd;
		if (n !== null) return dp(t, n, e);
		ff(), t = t.memoizedState, n = ff();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function mp(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = Q.updateQueue) === null && (t = pf(), Q.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function hp() {
		return ff().memoizedState;
	}
	function gp(e, t, n, r) {
		var i = df();
		Q.flags |= e, i.memoizedState = mp(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function _p(e, t, n, r) {
		var i = ff();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		yd !== null && r !== null && nf(r, yd.memoizedState.deps) ? i.memoizedState = mp(t, a, n, r) : (Q.flags |= e, i.memoizedState = mp(1 | t, a, n, r));
	}
	function vp(e, t) {
		gp(8390656, 8, e, t);
	}
	function yp(e, t) {
		_p(2048, 8, e, t);
	}
	function bp(e) {
		var t = ff().memoizedState;
		return function(e) {
			Q.flags |= 4;
			var t = Q.updateQueue;
			if (t === null) t = pf(), Q.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (y1 & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function xp(e, t) {
		return _p(4, 2, e, t);
	}
	function Sp(e, t) {
		return _p(4, 4, e, t);
	}
	function Cp(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function wp(e, t, n) {
		n = n == null ? null : n.concat([e]), _p(4, 4, Cp.bind(null, t, e), n);
	}
	function Tp() {}
	function Ep(e, t) {
		var n = ff();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && nf(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function em(e, t) {
		var n = ff();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && nf(t, r[1])) return r[0];
		if (r = e(), Cd) {
			Ce(!0);
			try {
				e();
			} finally {
				Ce(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function tm(e, t, n) {
		return n === void 0 || vd & 0x40000000 && !(S1 & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = E0(), Q.lanes |= e, r0 |= e, n);
	}
	function nm(e, t, n, r) {
		return eo(n, t) ? n : id.current === null ? !(vd & 42) || vd & 0x40000000 && !(S1 & 261930) ? (dh = !0, e.memoizedState = n) : (e = E0(), Q.lanes |= e, r0 |= e, t) : (e = tm(e, n, r), eo(e, t) || (dh = !0), e);
	}
	function rm(e, t, n, r, i) {
		var a = M.p;
		M.p = a !== 0 && 8 > a ? a : 8;
		var o = j.T, s = {};
		j.T = s, hm(e, !1, t, n);
		try {
			var c = i(), l = j.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? mm(e, t, Sl(c, r), T0(e)) : mm(e, t, r, T0(e));
		} catch (n) {
			mm(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, T0());
		} finally {
			M.p = a, o !== null && s.types !== null && (o.types = s.types), j.T = o;
		}
	}
	function im() {}
	function am(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		rm(e, om(e).queue, t, N, n === null ? im : function() {
			return sm(e), n(r);
		});
	}
	function om(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: N,
			baseState: N,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: _f,
				lastRenderedState: N
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: _f,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function sm(e) {
		var t = om(e);
		t.next === null && (t = e.alternate.memoizedState), mm(e, t.next.queue, {}, T0());
	}
	function cm() {
		return cl(S3);
	}
	function lm() {
		return ff().memoizedState;
	}
	function um() {
		return ff().memoizedState;
	}
	function dm(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = T0();
					e = Su(n);
					var r = Cu(t, e, n);
					r !== null && (ev(r, t, n), wu(r, t, n)), t = { cache: hl() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function fm(e, t, n) {
		var r = T0();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, gm(e) ? _m(t, n) : (n = cs(e, t, n, r)) !== null && (ev(n, e, r), vm(n, t, r));
	}
	function pm(e, t, n) {
		mm(e, t, n, T0());
	}
	function mm(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (gm(e)) _m(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, eo(s, o)) return ss(e, t, i, 0), b1 === null && os(), !1;
			} catch {}
			if ((n = cs(e, t, i, r)) !== null) return ev(n, e, r), vm(n, t, r), !0;
		}
		return !1;
	}
	function hm(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: xy(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, gm(e)) {
			if (t) throw Error(i(479));
		} else (t = cs(e, n, r, 2)) !== null && ev(t, e, 2);
	}
	function gm(e) {
		var t = e.alternate;
		return e === Q || t !== null && t === Q;
	}
	function _m(e, t) {
		Sd = xd = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function vm(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ut(e, n);
		}
	}
	var ym = {
		readContext: cl,
		use: hf,
		useCallback: tf,
		useContext: tf,
		useEffect: tf,
		useImperativeHandle: tf,
		useLayoutEffect: tf,
		useInsertionEffect: tf,
		useMemo: tf,
		useReducer: tf,
		useRef: tf,
		useState: tf,
		useDebugValue: tf,
		useDeferredValue: tf,
		useTransition: tf,
		useSyncExternalStore: tf,
		useId: tf,
		useHostTransitionStatus: tf,
		useFormState: tf,
		useActionState: tf,
		useOptimistic: tf,
		useMemoCache: tf,
		useCacheRefresh: tf
	};
	ym.useEffectEvent = tf;
	var bm = {
		readContext: cl,
		use: hf,
		useCallback: function(e, t) {
			return df().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: cl,
		useEffect: vp,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), gp(4194308, 4, Cp.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return gp(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			gp(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = df();
			t = t === void 0 ? null : t;
			var r = e();
			if (Cd) {
				Ce(!0);
				try {
					e();
				} finally {
					Ce(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = df();
			if (n !== void 0) {
				var i = n(t);
				if (Cd) {
					Ce(!0);
					try {
						n(t);
					} finally {
						Ce(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = fm.bind(null, Q, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = df();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = ep(e);
			var t = e.queue, n = pm.bind(null, Q, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Tp,
		useDeferredValue: function(e, t) {
			return tm(df(), e, t);
		},
		useTransition: function() {
			var e = ep(!1);
			return e = rm.bind(null, Q, e.queue, !0, !1), df().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = Q, a = df();
			if (mc) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), b1 === null) throw Error(i(349));
				S1 & 127 || Sf(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, vp(wf.bind(null, r, o, e), [e]), r.flags |= 2048, mp(9, { destroy: void 0 }, Cf.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = df(), t = b1.identifierPrefix;
			if (mc) {
				var n = oc, r = ac;
				n = (r & ~(1 << 32 - we(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = wd++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = ef++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: cm,
		useFormState: lp,
		useActionState: lp,
		useOptimistic: function(e) {
			var t = df();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = hm.bind(null, Q, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: gf,
		useCacheRefresh: function() {
			return df().memoizedState = dm.bind(null, Q);
		},
		useEffectEvent: function(e) {
			var t = df(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (y1 & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, xm = {
		readContext: cl,
		use: hf,
		useCallback: Ep,
		useContext: cl,
		useEffect: yp,
		useImperativeHandle: wp,
		useInsertionEffect: xp,
		useLayoutEffect: Sp,
		useMemo: em,
		useReducer: vf,
		useRef: hp,
		useState: function() {
			return vf(_f);
		},
		useDebugValue: Tp,
		useDeferredValue: function(e, t) {
			return nm(ff(), yd.memoizedState, e, t);
		},
		useTransition: function() {
			var e = vf(_f)[0], t = ff().memoizedState;
			return [typeof e == "boolean" ? e : mf(e), t];
		},
		useSyncExternalStore: xf,
		useId: lm,
		useHostTransitionStatus: cm,
		useFormState: up,
		useActionState: up,
		useOptimistic: function(e, t) {
			return tp(ff(), yd, e, t);
		},
		useMemoCache: gf,
		useCacheRefresh: um
	};
	xm.useEffectEvent = bp;
	var Sm = {
		readContext: cl,
		use: hf,
		useCallback: Ep,
		useContext: cl,
		useEffect: yp,
		useImperativeHandle: wp,
		useInsertionEffect: xp,
		useLayoutEffect: Sp,
		useMemo: em,
		useReducer: bf,
		useRef: hp,
		useState: function() {
			return bf(_f);
		},
		useDebugValue: Tp,
		useDeferredValue: function(e, t) {
			var n = ff();
			return yd === null ? tm(n, e, t) : nm(n, yd.memoizedState, e, t);
		},
		useTransition: function() {
			var e = bf(_f)[0], t = ff().memoizedState;
			return [typeof e == "boolean" ? e : mf(e), t];
		},
		useSyncExternalStore: xf,
		useId: lm,
		useHostTransitionStatus: cm,
		useFormState: pp,
		useActionState: pp,
		useOptimistic: function(e, t) {
			var n = ff();
			return yd === null ? (n.baseState = e, [e, n.queue.dispatch]) : tp(n, yd, e, t);
		},
		useMemoCache: gf,
		useCacheRefresh: um
	};
	Sm.useEffectEvent = bp;
	function Cm(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : u({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var wm = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = T0(), i = Su(r);
			i.payload = t, n != null && (i.callback = n), (t = Cu(e, i, r)) !== null && (ev(t, e, r), wu(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = T0(), i = Su(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = Cu(e, i, r)) !== null && (ev(t, e, r), wu(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = T0(), r = Su(n);
			r.tag = 2, t != null && (r.callback = t), (t = Cu(e, r, n)) !== null && (ev(t, e, n), wu(t, e, n));
		}
	};
	function Tm(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !to(n, r) || !to(i, a) : !0;
	}
	function Em(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && wm.enqueueReplaceState(t, t.state, null);
	}
	function eh(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = u({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function th(e) {
		ns(e);
	}
	function nh(e) {
		console.error(e);
	}
	function rh(e) {
		ns(e);
	}
	function ih(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function ah(e, t, n) {
		try {
			(0, e.onCaughtError)(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function oh(e, t, n) {
		return n = Su(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			ih(e, t);
		}, n;
	}
	function sh(e) {
		return e = Su(e), e.tag = 3, e;
	}
	function ch(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				ah(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			ah(t, n, r), typeof i != "function" && (h0 === null ? h0 = /* @__PURE__ */ new Set([this]) : h0.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function lh(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && al(t, n, a, !0), (n = ld.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13: return ud === null ? fv() : n.alternate === null && n0 === 0 && (n0 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === iu ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), ry(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === iu ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), ry(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return ry(e, r, a), fv(), !1;
		}
		if (mc) return (t = ld.current) === null ? (r !== _c && (t = Error(i(423), { cause: r }), wc(ws(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ws(r, n), a = oh(e.stateNode, r, a), Tu(e, a), n0 !== 4 && (n0 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== _c && (e = Error(i(422), { cause: r }), wc(ws(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ws(o, n), c0 === null ? c0 = [o] : c0.push(o), n0 !== 4 && (n0 = 2), t === null) return !0;
		r = ws(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = oh(n.stateNode, r, e), Tu(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (h0 === null || !h0.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = sh(a), ch(a, e, n, r), Tu(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var uh = Error(i(461)), dh = !1;
	function $(e, t, n, r) {
		t.child = e === null ? vu(t, null, n, r) : _u(t, e.child, n, r);
	}
	function fh(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return sl(t), r = rf(e, t, n, o, a, i), s = cf(), e !== null && !dh ? (lf(e, t, i), lg(e, t, i)) : (mc && s && lc(t), t.flags |= 1, $(e, t, r, i), t.child);
	}
	function ph(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !hs(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, mh(e, t, a, r, i)) : (e = vs(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !ug(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? to : n, n(o, r) && e.ref === t.ref) return lg(e, t, i);
		}
		return t.flags |= 1, e = gs(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function mh(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (to(a, r) && e.ref === t.ref) {
				if (dh = !1, t.pendingProps = r = a, ug(e, i)) e.flags & 131072 && (dh = !0);
				else return t.lanes = e.lanes, lg(e, t, i);
			}
		}
		return Sh(e, t, n, r, i);
	}
	function hh(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return _h(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && El(t, a === null ? null : a.cachePool), a === null ? sd() : od(t, a), pd(t);
			else return r = t.lanes = 536870912, _h(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && El(t, null), sd(), md(t)) : (El(t, a.cachePool), od(t, a), md(t), t.memoizedState = null);
		return $(e, t, i, n), t.child;
	}
	function gh(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function _h(e, t, n, r, i) {
		var a = Tl();
		return a = a === null ? null : {
			parent: ml._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && El(t, null), sd(), pd(t), e !== null && al(e, t, r, !0), t.childLanes = i, null;
	}
	function vh(e, t) {
		return t = ig({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function yh(e, t, n) {
		return _u(t, e.child, null, n), e = vh(t, t.pendingProps), e.flags |= 2, hd(t), t.memoizedState = null, e;
	}
	function bh(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (mc) {
				if (r.mode === "hidden") return e = vh(t, r), t.lanes = 536870912, gh(null, e);
				if (fd(t), (e = pc) ? (e = f4(e, gc), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ic === null ? null : {
						id: ac,
						overflow: oc
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = xs(e), n.return = t, t.child = n, fc = t, pc = null)) : e = null, e === null) throw vc(t);
				return t.lanes = 536870912, null;
			}
			return vh(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (fd(t), a) {
				if (t.flags & 256) t.flags &= -257, t = yh(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (dh || al(e, t, n, !1), a = (n & e.childLanes) !== 0, dh || a) {
				if ((r = b1) !== null && (s = dt(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, ls(e, s), ev(r, e, s), uh;
				fv(), t = yh(e, t, n);
			} else e = o.treeContext, pc = g4(s.nextSibling), fc = t, mc = !0, hc = null, gc = !1, e !== null && dc(t, e), t = vh(t, r), t.flags |= 4096;
			return t;
		}
		return e = gs(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function xh(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Sh(e, t, n, r, i) {
		return sl(t), n = rf(e, t, n, r, void 0, i), r = cf(), e !== null && !dh ? (lf(e, t, i), lg(e, t, i)) : (mc && r && lc(t), t.flags |= 1, $(e, t, n, i), t.child);
	}
	function Ch(e, t, n, r, i, a) {
		return sl(t), t.updateQueue = null, n = of(t, r, n, i), af(e), r = cf(), e !== null && !dh ? (lf(e, t, a), lg(e, t, a)) : (mc && r && lc(t), t.flags |= 1, $(e, t, n, a), t.child);
	}
	function wh(e, t, n, r, i) {
		if (sl(t), t.stateNode === null) {
			var a = fs, o = n.contextType;
			typeof o == "object" && o && (a = cl(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = wm, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, bu(t), o = n.contextType, a.context = typeof o == "object" && o ? cl(o) : fs, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (Cm(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && wm.enqueueReplaceState(a, a.state, null), td(t, r, a, i), ed(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = eh(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = fs, typeof u == "object" && u && (o = cl(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Em(t, a, r, o), yu = !1;
			var f = t.memoizedState;
			a.state = f, td(t, r, a, i), ed(), l = t.memoizedState, s || f !== l || yu ? (typeof d == "function" && (Cm(t, n, d, r), l = t.memoizedState), (c = yu || Tm(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, xu(e, t), o = t.memoizedProps, u = eh(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = fs, typeof l == "object" && l && (c = cl(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Em(t, a, r, c), yu = !1, f = t.memoizedState, a.state = f, td(t, r, a, i), ed();
			var p = t.memoizedState;
			o !== d || f !== p || yu || e !== null && e.dependencies !== null && ol(e.dependencies) ? (typeof s == "function" && (Cm(t, n, s, r), p = t.memoizedState), (u = yu || Tm(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ol(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, xh(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = _u(t, e.child, null, i), t.child = _u(t, null, n, i)) : $(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = lg(e, t, i), e;
	}
	function Th(e, t, n, r) {
		return Sc(), t.flags |= 256, $(e, t, n, r), t.child;
	}
	var Eh = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function eg(e) {
		return {
			baseLanes: e,
			cachePool: eu()
		};
	}
	function tg(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= o0), e;
	}
	function ng(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(gd.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (mc) {
				if (a ? dd(t) : md(t), (e = pc) ? (e = f4(e, gc), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: ic === null ? null : {
						id: ac,
						overflow: oc
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = xs(e), n.return = t, t.child = n, fc = t, pc = null)) : e = null, e === null) throw vc(t);
				return m4(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (md(t), a = t.mode, c = ig({
				mode: "hidden",
				children: c
			}, a), r = ys(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = eg(n), r.childLanes = tg(e, s, n), t.memoizedState = Eh, gh(null, r)) : (dd(t), rg(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated) !== null) {
			if (o) t.flags & 256 ? (dd(t), t.flags &= -257, t = ag(e, t, n)) : t.memoizedState === null ? (md(t), c = r.fallback, a = t.mode, r = ig({
				mode: "visible",
				children: r.children
			}, a), c = ys(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, _u(t, e.child, null, n), r = t.child, r.memoizedState = eg(n), r.childLanes = tg(e, s, n), t.memoizedState = Eh, t = gh(null, r)) : (md(t), t.child = e.child, t.flags |= 128, t = null);
			else if (dd(t), m4(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, wc({
					value: r,
					source: null,
					stack: null
				}), t = ag(e, t, n);
			} else if (dh || al(e, t, n, !1), s = (n & e.childLanes) !== 0, dh || s) {
				if ((s = b1) !== null && (r = dt(s, n)) !== 0 && r !== l.retryLane) throw l.retryLane = r, ls(e, r), ev(s, e, r), uh;
				p4(c) || fv(), t = ag(e, t, n);
			} else p4(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, pc = g4(c.nextSibling), fc = t, mc = !0, hc = null, gc = !1, e !== null && dc(t, e), t = rg(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (md(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = gs(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ys(c, a, n, null), c.flags |= 2) : c = gs(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, gh(null, r), r = t.child, (c = e.child.memoizedState) === null ? c = eg(n) : ((a = c.cachePool) === null ? a = eu() : (l = ml._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = tg(e, s, n), t.memoizedState = Eh, gh(e.child, r)) : (dd(t), n = e.child, e = n.sibling, n = gs(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function rg(e, t) {
		return t = ig({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function ig(e, t) {
		return e = ms(22, e, null, t), e.lanes = 0, e;
	}
	function ag(e, t, n) {
		return _u(t, e.child, null, n), e = rg(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function og(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), rl(e.return, t, n);
	}
	function sg(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function cg(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = gd.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, R(gd, o), $(e, t, r, n), r = mc ? tc : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && og(e, n, t);
			else if (e.tag === 19) og(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break e;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) (e = n.alternate) !== null && _d(e) === null && (i = n), n = n.sibling;
				(n = i) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), sg(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && _d(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				sg(t, !0, n, null, a, r);
				break;
			case "together":
				sg(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function lg(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), r0 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (al(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = gs(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = gs(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function ug(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && ol(e));
	}
	function dg(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) dh = !0;
			else {
				if (!ug(e, n) && !(t.flags & 128)) return dh = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							ee(t, t.stateNode.containerInfo), tl(t, ml, e.memoizedState.cache), Sc();
							break;
						case 27:
						case 5:
							ne(t);
							break;
						case 4:
							ee(t, t.stateNode.containerInfo);
							break;
						case 10:
							tl(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, fd(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (dd(t), (e = lg(e, t, n)) === null ? null : e.sibling) : ng(e, t, n) : (dd(t), t.flags |= 128, null);
							dd(t);
							break;
						case 19:
							var i = !!(e.flags & 128);
							if (r = (n & t.childLanes) !== 0, r ||= (al(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return cg(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), R(gd, gd.current), r) break;
							return null;
						case 22: return t.lanes = 0, hh(e, t, n, t.pendingProps);
						case 24: tl(t, ml, e.memoizedState.cache);
					}
					return lg(e, t, n);
				}(e, t, n);
				dh = !!(e.flags & 131072);
			}
		} else dh = !1, mc && t.flags & 1048576 && cc(t, tc, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = su(t.elementType), t.type = e, typeof e == "function") hs(e) ? (r = eh(e, r), t.tag = 1, t = wh(null, t, e, r, n)) : (t.tag = 0, t = Sh(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === y) {
								t.tag = 11, t = fh(null, t, e, r, n);
								break e;
							}
							if (a === S) {
								t.tag = 14, t = ph(null, t, e, r, n);
								break e;
							}
						}
						throw t = k(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Sh(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = eh(r, t.pendingProps), wh(e, t, r, a, n);
			case 3:
				e: {
					if (ee(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, xu(e, t), td(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, tl(t, ml, r), r !== o.cache && il(t, [ml], n, !0), ed(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Th(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = ws(Error(i(424)), t), wc(a), t = Th(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, pc = g4(e.firstChild), fc = t, mc = !0, hc = null, gc = !0, n = vu(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Sc(), r === a) {
							t = lg(e, t, n);
							break e;
						}
						$(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return xh(e, t), e === null ? (n = t3(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : mc || (n = t.type, e = t.pendingProps, r = C2(V.current).createElement(n), r[_t] = t, r[vt] = e, v2(r, n, e), nn(r), t.stateNode = r) : t.memoizedState = t3(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ne(t), e === null && mc && (r = t.stateNode = b4(t.type, t.pendingProps, V.current), fc = t, gc = !0, a = pc, o4(t.type) ? (_4 = a, pc = g4(r.firstChild)) : pc = a), $(e, t, t.pendingProps.children, n), xh(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && mc && ((a = r = pc) && ((r = u4(r, t.type, t.pendingProps, gc)) === null ? a = !1 : (t.stateNode = r, fc = t, pc = g4(r.firstChild), gc = !1, a = !0)), a || vc(t)), ne(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, E2(a, o) ? r = null : s !== null && E2(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = rf(e, t, sf, null, null, n), S3._currentValue = a), xh(e, t), $(e, t, r, n), t.child;
			case 6: return e === null && mc && ((e = n = pc) && ((n = d4(n, t.pendingProps, gc)) === null ? e = !1 : (t.stateNode = n, fc = t, pc = null, e = !0)), e || vc(t)), null;
			case 13: return ng(e, t, n);
			case 4: return ee(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _u(t, null, r, n) : $(e, t, r, n), t.child;
			case 11: return fh(e, t, t.type, t.pendingProps, n);
			case 7: return $(e, t, t.pendingProps, n), t.child;
			case 8:
			case 12: return $(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, tl(t, t.type, r.value), $(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, sl(t), a = cl(a), r = r(a), t.flags |= 1, $(e, t, r, n), t.child;
			case 14: return ph(e, t, t.type, t.pendingProps, n);
			case 15: return mh(e, t, t.type, t.pendingProps, n);
			case 19: return cg(e, t, n);
			case 31: return bh(e, t, n);
			case 22: return hh(e, t, n, t.pendingProps);
			case 24: return sl(t), r = cl(ml), e === null ? ((a = Tl()) === null && (a = b1, o = hl(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, bu(t), tl(t, ml, a)) : ((e.lanes & n) !== 0 && (xu(e, t), td(t, null, null, n), ed()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, tl(t, ml, r), r !== a.cache && il(t, [ml], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), tl(t, ml, r))), $(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function fg(e) {
		e.flags |= 4;
	}
	function pg(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (lv()) e.flags |= 8192;
				else throw cu = iu, nu;
			}
		} else e.flags &= -16777217;
	}
	function mg(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !h3(t)) {
			if (lv()) e.flags |= 8192;
			else throw cu = iu, nu;
		}
	}
	function hg(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ot(), e.lanes |= t, s0 |= t);
	}
	function gg(e, t) {
		if (!mc) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function _g(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function vg(e, t, n) {
		var r = t.pendingProps;
		switch (uc(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return _g(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), nl(ml), te(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (xc(t) ? fg(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Cc())), _g(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (fg(t), o === null ? (_g(t), pg(t, a, null, r, n)) : (_g(t), mg(t, o))) : o ? o === e.memoizedState ? (_g(t), t.flags &= -16777217) : (fg(t), _g(t), mg(t, o)) : ((e = e.memoizedProps) !== r && fg(t), _g(t), pg(t, a, e, r, n)), null;
			case 27:
				if (U(t), n = V.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && fg(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return _g(t), null;
					}
					e = z.current, xc(t) ? yc(t, e) : (e = b4(a, r, n), t.stateNode = e, fg(t));
				}
				return _g(t), null;
			case 5:
				if (U(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && fg(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return _g(t), null;
					}
					if (o = z.current, xc(t)) yc(t, o);
					else {
						var s = C2(V.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[_t] = t, o[vt] = r;
						e: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break e;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						switch (t.stateNode = o, v2(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break;
							case "img":
								r = !0;
								break;
							default: r = !1;
						}
						r && fg(t);
					}
				}
				return _g(t), pg(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && fg(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = V.current, xc(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = fc) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[_t] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || h2(e.nodeValue, n))) || vc(t, !0);
					} else e = C2(e).createTextNode(r), e[_t] = t, t.stateNode = e;
				}
				return _g(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = xc(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[_t] = t;
						} else Sc(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						_g(t), e = !1;
					} else n = Cc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (hd(t), t) : (hd(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return _g(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = xc(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[_t] = t;
						} else Sc(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						_g(t), a = !1;
					} else a = Cc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (hd(t), t) : (hd(t), null);
				}
				return hd(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), hg(t, t.updateQueue), _g(t), null);
			case 4: return te(), e === null && a2(t.stateNode.containerInfo), _g(t), null;
			case 10: return nl(t.type), _g(t), null;
			case 19:
				if (L(gd), (r = t.memoizedState) === null) return _g(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) gg(r, !1);
					else {
						if (n0 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = _d(e)) !== null) {
								for (t.flags |= 128, gg(r, !1), e = o.updateQueue, t.updateQueue = e, hg(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) _s(n, e), n = n.sibling;
								return R(gd, gd.current & 1 | 2), mc && sc(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && me() > p0 && (t.flags |= 128, a = !0, gg(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = _d(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, hg(t, e), gg(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !mc) return _g(t), null;
						} else 2 * me() - r.renderingStartTime > p0 && n !== 536870912 && (t.flags |= 128, a = !0, gg(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (_g(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = me(), e.sibling = null, n = gd.current, R(gd, a ? n & 1 | 2 : n & 1), mc && sc(t, r.treeForkCount), e);
			case 22:
			case 23: return hd(t), cd(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (_g(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : _g(t), (n = t.updateQueue) !== null && hg(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && L(wl), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), nl(ml), _g(t), null;
			case 25:
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function yg(e, t) {
		switch (uc(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return nl(ml), te(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return U(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (hd(t), t.alternate === null) throw Error(i(340));
					Sc();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (hd(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Sc();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return L(gd), null;
			case 4: return te(), null;
			case 10: return nl(t.type), null;
			case 22:
			case 23: return hd(t), cd(), e !== null && L(wl), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return nl(ml), null;
			default: return null;
		}
	}
	function bg(e, t) {
		switch (uc(t), t.tag) {
			case 3:
				nl(ml), te();
				break;
			case 26:
			case 27:
			case 5:
				U(t);
				break;
			case 4:
				te();
				break;
			case 31:
				t.memoizedState !== null && hd(t);
				break;
			case 13:
				hd(t);
				break;
			case 19:
				L(gd);
				break;
			case 10:
				nl(t.type);
				break;
			case 22:
			case 23:
				hd(t), cd(), e !== null && L(wl);
				break;
			case 24: nl(ml);
		}
	}
	function xg(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			ny(t, t.return, e);
		}
	}
	function Sg(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								ny(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			ny(t, t.return, e);
		}
	}
	function Cg(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				rd(t, n);
			} catch (t) {
				ny(e, e.return, t);
			}
		}
	}
	function wg(e, t, n) {
		n.props = eh(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ny(e, t, n);
		}
	}
	function Tg(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			ny(e, t, n);
		}
	}
	function Eg(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				ny(e, t, n);
			} finally {
				e.refCleanup = null, (e = e.alternate) != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				ny(e, t, n);
			}
			else n.current = null;
		}
	}
	function e_(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			ny(e, e.return, t);
		}
	}
	function t_(e, t, n) {
		try {
			var r = e.stateNode;
			y2(r, e.type, n, t), r[vt] = t;
		} catch (t) {
			ny(e, e.return, t);
		}
	}
	function n_(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && o4(e.type) || e.tag === 4;
	}
	function r_(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || n_(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && o4(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function i_(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(e), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = cr));
		else if (r !== 4 && (r === 27 && o4(e.type) && (n = e.stateNode, t = null), (e = e.child) !== null)) for (i_(e, t, n), e = e.sibling; e !== null;) i_(e, t, n), e = e.sibling;
	}
	function a_(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && o4(e.type) && (n = e.stateNode), (e = e.child) !== null)) for (a_(e, t, n), e = e.sibling; e !== null;) a_(e, t, n), e = e.sibling;
	}
	function o_(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			v2(t, r, n), t[_t] = e, t[vt] = n;
		} catch (t) {
			ny(e, e.return, t);
		}
	}
	var s_ = !1, c_ = !1, l_ = !1, u_ = typeof WeakSet == "function" ? WeakSet : Set, d_ = null;
	function f_(e, t) {
		if (e = e.containerInfo, x2 = n6, e = ao(e), oo(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (S2 = {
			focusedElem: e,
			selectionRange: n
		}, n6 = !1, d_ = t; d_ !== null;) if (t = d_, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, d_ = e;
		else for (; d_ !== null;) {
			switch (t = d_, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, (e = e === null ? null : e.events) !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = eh(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							ny(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, (n = e.nodeType) === 9) l4(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								l4(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if ((e = t.sibling) !== null) {
				e.return = t.return, d_ = e;
				break;
			}
			d_ = t.return;
		}
	}
	function p_(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				e1(e, n), r & 4 && xg(5, n);
				break;
			case 1:
				if (e1(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ny(n, n.return, e);
					}
					else {
						var i = eh(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ny(n, n.return, e);
						}
					}
				}
				r & 64 && Cg(n), r & 512 && Tg(n, n.return);
				break;
			case 3:
				if (e1(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						rd(e, t);
					} catch (e) {
						ny(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && o_(n);
			case 26:
			case 5:
				e1(e, n), t === null && r & 4 && e_(n), r & 512 && Tg(n, n.return);
				break;
			case 12:
				e1(e, n);
				break;
			case 31:
				e1(e, n), r & 4 && y_(e, n);
				break;
			case 13:
				e1(e, n), r & 4 && b_(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = oy.bind(null, n), h4(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || s_)) {
					t = t !== null && t.memoizedState !== null || c_, i = s_;
					var a = c_;
					s_ = r, (c_ = t) && !a ? n1(e, n, !!(n.subtreeFlags & 8772)) : e1(e, n), s_ = i, c_ = a;
				}
				break;
			case 30: break;
			default: e1(e, n);
		}
	}
	function m_(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, m_(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && Tt(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var h_ = null, g_ = !1;
	function __(e, t, n) {
		for (n = n.child; n !== null;) v_(e, t, n), n = n.sibling;
	}
	function v_(e, t, n) {
		if (Se && typeof Se.onCommitFiberUnmount == "function") try {
			Se.onCommitFiberUnmount(Y, n);
		} catch {}
		switch (n.tag) {
			case 26:
				c_ || Eg(n, t), __(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				c_ || Eg(n, t);
				var r = h_, i = g_;
				o4(n.type) && (h_ = n.stateNode, g_ = !1), __(e, t, n), x4(n.stateNode), h_ = r, g_ = i;
				break;
			case 5: c_ || Eg(n, t);
			case 6:
				if (r = h_, i = g_, h_ = null, __(e, t, n), h_ = r, g_ = i, h_ !== null) {
					if (g_) try {
						(h_.nodeType === 9 ? h_.body : h_.nodeName === "HTML" ? h_.ownerDocument.body : h_).removeChild(n.stateNode);
					} catch (e) {
						ny(n, t, e);
					}
					else try {
						h_.removeChild(n.stateNode);
					} catch (e) {
						ny(n, t, e);
					}
				}
				break;
			case 18:
				h_ !== null && (g_ ? (e = h_, s4(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), eb(e)) : s4(h_, n.stateNode));
				break;
			case 4:
				r = h_, i = g_, h_ = n.stateNode.containerInfo, g_ = !0, __(e, t, n), h_ = r, g_ = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Sg(2, n, t), c_ || Sg(4, n, t), __(e, t, n);
				break;
			case 1:
				c_ || (Eg(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && wg(n, t, r)), __(e, t, n);
				break;
			case 21:
				__(e, t, n);
				break;
			case 22:
				c_ = (r = c_) || n.memoizedState !== null, __(e, t, n), c_ = r;
				break;
			default: __(e, t, n);
		}
	}
	function y_(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				eb(e);
			} catch (e) {
				ny(t, t.return, e);
			}
		}
	}
	function b_(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			eb(e);
		} catch (e) {
			ny(t, t.return, e);
		}
	}
	function x_(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new u_()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new u_()), t;
				default: throw Error(i(435, e.tag));
			}
		}(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = sy.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function S_(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			e: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (o4(c.type)) {
							h_ = c.stateNode, g_ = !1;
							break e;
						}
						break;
					case 5:
						h_ = c.stateNode, g_ = !1;
						break e;
					case 3:
					case 4:
						h_ = c.stateNode.containerInfo, g_ = !0;
						break e;
				}
				c = c.return;
			}
			if (h_ === null) throw Error(i(160));
			v_(o, s, a), h_ = null, g_ = !1, (o = a.alternate) !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) w_(t, e), t = t.sibling;
	}
	var C_ = null;
	function w_(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				S_(t, e), T_(e), r & 4 && (Sg(3, e, e.return), xg(3, e), Sg(5, e, e.return));
				break;
			case 1:
				S_(t, e), T_(e), r & 512 && (c_ || n === null || Eg(n, n.return)), r & 64 && s_ && (e = e.updateQueue) !== null && (r = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r));
				break;
			case 26:
				var a = C_;
				if (S_(t, e), T_(e), r & 512 && (c_ || n === null || Eg(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								e: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									t: switch (r) {
										case "title":
											(!(o = a.getElementsByTagName("title")[0]) || o[wt] || o[_t] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), v2(o, r, n), o[_t] = e, nn(o), r = o;
											break e;
										case "link":
											var s = p3("link", "href", a).get(r + (n.href || ""));
											if (s) {
												for (var c = 0; c < s.length; c++) if ((o = s[c]).getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													s.splice(c, 1);
													break t;
												}
											}
											o = a.createElement(r), v2(o, r, n), a.head.appendChild(o);
											break;
										case "meta":
											if (s = p3("meta", "content", a).get(r + (n.content || ""))) {
												for (c = 0; c < s.length; c++) if ((o = s[c]).getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													s.splice(c, 1);
													break t;
												}
											}
											o = a.createElement(r), v2(o, r, n), a.head.appendChild(o);
											break;
										default: throw Error(i(468, r));
									}
									o[_t] = e, nn(o), r = o;
								}
								e.stateNode = r;
							} else m3(a, e.type, e.stateNode);
						} else e.stateNode = c3(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && t_(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode).parentNode.removeChild(n) : o.count--, r === null ? m3(a, e.type, e.stateNode) : c3(a, r, e.memoizedProps));
				}
				break;
			case 27:
				S_(t, e), T_(e), r & 512 && (c_ || n === null || Eg(n, n.return)), n !== null && r & 4 && t_(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (S_(t, e), T_(e), r & 512 && (c_ || n === null || Eg(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						er(a, "");
					} catch (t) {
						ny(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, t_(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (l_ = !0);
				break;
			case 6:
				if (S_(t, e), T_(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						ny(e, e.return, t);
					}
				}
				break;
			case 3:
				if (f3 = null, a = C_, C_ = w4(t.containerInfo), S_(t, e), C_ = a, T_(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					eb(t.containerInfo);
				} catch (t) {
					ny(e, e.return, t);
				}
				l_ && (l_ = !1, E_(e));
				break;
			case 4:
				r = C_, C_ = w4(e.stateNode.containerInfo), S_(t, e), T_(e), C_ = r;
				break;
			case 12:
				S_(t, e), T_(e);
				break;
			case 31:
				S_(t, e), T_(e), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, x_(e, r));
				break;
			case 13:
				S_(t, e), T_(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (d0 = me()), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, x_(e, r));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = s_, d = c_;
				if (s_ = u || a, c_ = d || l, S_(t, e), c_ = d, s_ = u, T_(e), r & 8192) e: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || s_ || c_ || t1(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) typeof (s = o.style).setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								ny(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								ny(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? c4(m, !0) : c4(l.stateNode, !1);
							} catch (e) {
								ny(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break e;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue) !== null && (n = r.retryQueue) !== null && (r.retryQueue = null, x_(e, n));
				break;
			case 19:
				S_(t, e), T_(e), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, x_(e, r));
				break;
			case 30:
			case 21: break;
			default: S_(t, e), T_(e);
		}
	}
	function T_(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (n_(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						a_(e, r_(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (er(o, ""), n.flags &= -33), a_(e, r_(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						i_(e, r_(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				ny(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function E_(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			E_(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function e1(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) p_(e, t.alternate, t), t = t.sibling;
	}
	function t1(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Sg(4, t, t.return), t1(t);
					break;
				case 1:
					Eg(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && wg(t, t.return, n), t1(t);
					break;
				case 27: x4(t.stateNode);
				case 26:
				case 5:
					Eg(t, t.return), t1(t);
					break;
				case 22:
					t.memoizedState === null && t1(t);
					break;
				default: t1(t);
			}
			e = e.sibling;
		}
	}
	function n1(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					n1(i, a, n), xg(4, a);
					break;
				case 1:
					if (n1(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ny(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) nd(c[i], s);
						} catch (e) {
							ny(r, r.return, e);
						}
					}
					n && o & 64 && Cg(a), Tg(a, a.return);
					break;
				case 27: o_(a);
				case 26:
				case 5:
					n1(i, a, n), n && r === null && o & 4 && e_(a), Tg(a, a.return);
					break;
				case 12:
					n1(i, a, n);
					break;
				case 31:
					n1(i, a, n), n && o & 4 && y_(i, a);
					break;
				case 13:
					n1(i, a, n), n && o & 4 && b_(i, a);
					break;
				case 22:
					a.memoizedState === null && n1(i, a, n), Tg(a, a.return);
					break;
				case 30: break;
				default: n1(i, a, n);
			}
			t = t.sibling;
		}
	}
	function r1(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && gl(n));
	}
	function i1(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && gl(e));
	}
	function a1(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) o1(e, t, n, r), t = t.sibling;
	}
	function o1(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				a1(e, t, n, r), i & 2048 && xg(9, t);
				break;
			case 1:
				a1(e, t, n, r);
				break;
			case 3:
				a1(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && gl(e)));
				break;
			case 12:
				if (i & 2048) {
					a1(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						ny(t, t.return, e);
					}
				} else a1(e, t, n, r);
				break;
			case 31:
			case 13:
				a1(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? a1(e, t, n, r) : (a._visibility |= 2, s1(e, t, n, r, !!(t.subtreeFlags & 10256))) : a._visibility & 2 ? a1(e, t, n, r) : c1(e, t), i & 2048 && r1(o, t);
				break;
			case 24:
				a1(e, t, n, r), i & 2048 && i1(t.alternate, t);
				break;
			default: a1(e, t, n, r);
		}
	}
	function s1(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					s1(a, o, s, c, i), xg(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, s1(a, o, s, c, i)) : u._visibility & 2 ? s1(a, o, s, c, i) : c1(a, o), i && l & 2048 && r1(o.alternate, o);
					break;
				case 24:
					s1(a, o, s, c, i), i && l & 2048 && i1(o.alternate, o);
					break;
				default: s1(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function c1(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					c1(n, r), i & 2048 && r1(r.alternate, r);
					break;
				case 24:
					c1(n, r), i & 2048 && i1(r.alternate, r);
					break;
				default: c1(n, r);
			}
			t = t.sibling;
		}
	}
	var l1 = 8192;
	function u1(e, t, n) {
		if (e.subtreeFlags & l1) for (e = e.child; e !== null;) d1(e, t, n), e = e.sibling;
	}
	function d1(e, t, n) {
		switch (e.tag) {
			case 26:
				u1(e, t, n), e.flags & l1 && e.memoizedState !== null && g3(n, C_, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				u1(e, t, n);
				break;
			case 3:
			case 4:
				var r = C_;
				C_ = w4(e.stateNode.containerInfo), u1(e, t, n), C_ = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = l1, l1 = 16777216, u1(e, t, n), l1 = r) : u1(e, t, n));
				break;
			default: u1(e, t, n);
		}
	}
	function f1(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function p1(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				d_ = r, g1(r, e);
			}
			f1(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) m1(e), e = e.sibling;
	}
	function m1(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				p1(e), e.flags & 2048 && Sg(9, e, e.return);
				break;
			case 3:
			case 12:
				p1(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, h1(e)) : p1(e);
				break;
			default: p1(e);
		}
	}
	function h1(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				d_ = r, g1(r, e);
			}
			f1(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					Sg(8, t, t.return), h1(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, h1(t));
					break;
				default: h1(t);
			}
			e = e.sibling;
		}
	}
	function g1(e, t) {
		for (; d_ !== null;) {
			var n = d_;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Sg(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: gl(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, d_ = r;
			else for (n = e; d_ !== null;) {
				r = d_;
				var i = r.sibling, a = r.return;
				if (m_(r), r === n) {
					d_ = null;
					break;
				}
				if (i !== null) {
					i.return = a, d_ = i;
					break;
				}
				d_ = a;
			}
		}
	}
	var _1 = {
		getCacheForType: function(e) {
			var t = cl(ml), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return cl(ml).controller.signal;
		}
	}, v1 = typeof WeakMap == "function" ? WeakMap : Map, y1 = 0, b1 = null, x1 = null, S1 = 0, C1 = 0, w1 = null, T1 = !1, E1 = !1, e0 = !1, t0 = 0, n0 = 0, r0 = 0, i0 = 0, a0 = 0, o0 = 0, s0 = 0, c0 = null, l0 = null, u0 = !1, d0 = 0, f0 = 0, p0 = 1e400, m0 = null, h0 = null, g0 = 0, _0 = null, v0 = null, y0 = 0, b0 = 0, x0 = null, S0 = null, C0 = 0, w0 = null;
	function T0() {
		return y1 & 2 && S1 !== 0 ? S1 & -S1 : j.T === null ? mt() : xy();
	}
	function E0() {
		if (o0 === 0) {
			if (!(S1 & 536870912) || mc) {
				var e = X;
				!((X <<= 1) & 3932160) && (X = 262144), o0 = e;
			} else o0 = 536870912;
		}
		return (e = ld.current) !== null && (e.flags |= 32), o0;
	}
	function ev(e, t, n) {
		(e === b1 && (C1 === 2 || C1 === 9) || e.cancelPendingCommit !== null) && (sv(e, 0), iv(e, S1, o0, !1)), ct(e, n), y1 & 2 && e === b1 || (e === b1 && (!(y1 & 2) && (i0 |= n), n0 === 4 && iv(e, S1, o0, !1)), my(e));
	}
	function tv(e, t, n) {
		if (y1 & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || it(e, t), a = r ? function(e, t) {
			var n = y1;
			y1 |= 2;
			var r = uv(), a = dv();
			b1 !== e || S1 !== t ? (m0 = null, p0 = me() + 500, sv(e, t)) : E1 = it(e, t);
			e: do
				try {
					if (C1 !== 0 && x1 !== null) {
						t = x1;
						var o = w1;
						t: switch (C1) {
							case 1:
								C1 = 0, w1 = null, vv(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (au(o)) {
									C1 = 0, w1 = null, _v(t);
									break;
								}
								t = function() {
									C1 !== 2 && C1 !== 9 || b1 !== e || (C1 = 7), my(e);
								}, o.then(t, t);
								break e;
							case 3:
								C1 = 7;
								break e;
							case 4:
								C1 = 5;
								break e;
							case 7:
								au(o) ? (C1 = 0, w1 = null, _v(t)) : (C1 = 0, w1 = null, vv(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (x1.tag) {
									case 26: s = x1.memoizedState;
									case 5:
									case 27:
										var c = x1;
										if (s ? h3(s) : c.stateNode.complete) {
											C1 = 0, w1 = null;
											var l = c.sibling;
											if (l !== null) x1 = l;
											else {
												var u = c.return;
												u === null ? x1 = null : (x1 = u, yv(u));
											}
											break t;
										}
								}
								C1 = 0, w1 = null, vv(e, t, o, 5);
								break;
							case 6:
								C1 = 0, w1 = null, vv(e, t, o, 6);
								break;
							case 8:
								ov(), n0 = 6;
								break e;
							default: throw Error(i(462));
						}
					}
					hv();
					break;
				} catch (t) {
					cv(e, t);
				}
			while (1);
			return el = Ec = null, j.H = r, j.A = a, y1 = n, x1 === null ? (b1 = null, S1 = 0, os(), n0) : 0;
		}(e, t) : pv(e, t, !0), o = r;
		do {
			if (a === 0) {
				E1 && !r && iv(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !rv(n)) a = pv(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						e: {
							var c = e;
							a = c0;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (sv(c, s).flags |= 256), (s = pv(c, s, !1)) !== 2) {
								if (e0 && !l) {
									c.errorRecoveryDisabledLanes |= o, i0 |= o, a = 4;
									break e;
								}
								o = l0, l0 = a, o !== null && (l0 === null ? l0 = o : l0.push.apply(l0, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					sv(e, 0), iv(e, t, 0, !0);
					break;
				}
				e: {
					switch (r = e, o = a) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							iv(r, t, o0, !T1);
							break e;
						case 2:
							l0 = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = d0 + 300 - me(), 10 < a)) {
						if (iv(r, t, o0, !T1), rt(r, 0, !0) !== 0) break e;
						y0 = t, r.timeoutHandle = t4(nv.bind(null, r, n, l0, m0, u0, t, o0, i0, s0, T1, o, "Throttled", -0, 0), a);
						break e;
					}
					nv(r, n, l0, m0, u0, t, o0, i0, s0, T1, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		my(e);
	}
	function nv(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, (d = t.subtreeFlags) & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: cr
			}, d1(t, a, d);
			var m = (a & 62914560) === a ? d0 - me() : (a & 4194048) === a ? f0 - me() : 0;
			if ((m = function(e, t) {
				return e.stylesheets && e.count === 0 && b3(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
					var r = setTimeout(function() {
						if (e.stylesheets && b3(e, e.stylesheets), e.unsuspend) {
							var t = e.unsuspend;
							e.unsuspend = null, t();
						}
					}, 6e4 + t);
					0 < e.imgBytes && _3 === 0 && (_3 = 62500 * function() {
						if (typeof performance.getEntriesByType == "function") {
							for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
								var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
								if (a && s && b2(o)) {
									for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
										var c = n[r], l = c.startTime;
										if (l > s) break;
										var u = c.transferSize, d = c.initiatorType;
										u && b2(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
									}
									if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
								}
							}
							if (0 < e) return t / e / 1e6;
						}
						return navigator.connection && typeof (e = navigator.connection.downlink) == "number" ? e : 5;
					}());
					var i = setTimeout(function() {
						if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && b3(e, e.stylesheets), e.unsuspend)) {
							var t = e.unsuspend;
							e.unsuspend = null, t();
						}
					}, (e.imgBytes > _3 ? 50 : 800) + t);
					return e.unsuspend = n, function() {
						e.unsuspend = null, clearTimeout(r), clearTimeout(i);
					};
				} : null;
			}(d, m)) !== null) {
				y0 = a, e.cancelPendingCommit = m(xv.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), iv(e, a, o, !l);
				return;
			}
		}
		xv(e, t, a, n, r, i, o, s, c);
	}
	function rv(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue) !== null && (n = n.stores) !== null) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!eo(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function iv(e, t, n, r) {
		t &= ~a0, t &= ~i0, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - we(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && lt(e, n, t);
	}
	function av() {
		return y1 & 6 ? !0 : (hy(0, !1), !1);
	}
	function ov() {
		if (x1 !== null) {
			if (C1 === 0) var e = x1.return;
			else e = x1, el = Ec = null, uf(e), du = null, fu = 0, e = x1;
			for (; e !== null;) bg(e.alternate, e), e = e.return;
			x1 = null;
		}
	}
	function sv(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, n4(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), y0 = 0, ov(), b1 = e, x1 = n = gs(e.current, null), S1 = t, C1 = 0, w1 = null, T1 = !1, E1 = it(e, t), e0 = !1, s0 = o0 = a0 = i0 = r0 = n0 = 0, l0 = c0 = null, u0 = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - we(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return t0 = t, os(), n;
	}
	function cv(e, t) {
		Q = null, j.H = ym, t === tu || t === ru ? (t = lu(), C1 = 3) : t === nu ? (t = lu(), C1 = 4) : C1 = t === uh ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, w1 = t, x1 === null && (n0 = 1, ih(e, ws(t, e.current)));
	}
	function lv() {
		var e = ld.current;
		return e === null ? !0 : (S1 & 4194048) === S1 ? ud === null : (S1 & 62914560) === S1 || S1 & 536870912 ? e === ud : !1;
	}
	function uv() {
		var e = j.H;
		return j.H = ym, e === null ? ym : e;
	}
	function dv() {
		var e = j.A;
		return j.A = _1, e;
	}
	function fv() {
		n0 = 4, T1 || (S1 & 4194048) !== S1 && ld.current !== null || (E1 = !0), !(r0 & 0x7ffffff) && !(i0 & 0x7ffffff) || b1 === null || iv(b1, S1, o0, !1);
	}
	function pv(e, t, n) {
		var r = y1;
		y1 |= 2;
		var i = uv(), a = dv();
		(b1 !== e || S1 !== t) && (m0 = null, sv(e, t)), t = !1;
		var o = n0;
		e: do
			try {
				if (C1 !== 0 && x1 !== null) {
					var s = x1, c = w1;
					switch (C1) {
						case 8:
							ov(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							ld.current === null && (t = !0);
							var l = C1;
							if (C1 = 0, w1 = null, vv(e, s, c, l), n && E1) {
								o = 0;
								break e;
							}
							break;
						default: l = C1, C1 = 0, w1 = null, vv(e, s, c, l);
					}
				}
				mv(), o = n0;
				break;
			} catch (t) {
				cv(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, el = Ec = null, y1 = r, j.H = i, j.A = a, x1 === null && (b1 = null, S1 = 0, os()), o;
	}
	function mv() {
		for (; x1 !== null;) gv(x1);
	}
	function hv() {
		for (; x1 !== null && !fe();) gv(x1);
	}
	function gv(e) {
		var t = dg(e.alternate, e, t0);
		e.memoizedProps = e.pendingProps, t === null ? yv(e) : x1 = t;
	}
	function _v(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Ch(n, t, t.pendingProps, t.type, void 0, S1);
				break;
			case 11:
				t = Ch(n, t, t.pendingProps, t.type.render, t.ref, S1);
				break;
			case 5: uf(t);
			default: bg(n, t), t = x1 = _s(t, t0), t = dg(n, t, t0);
		}
		e.memoizedProps = e.pendingProps, t === null ? yv(e) : x1 = t;
	}
	function vv(e, t, n, r) {
		el = Ec = null, uf(t), du = null, fu = 0;
		var i = t.return;
		try {
			if (lh(e, i, t, n, S1)) {
				n0 = 1, ih(e, ws(n, e.current)), x1 = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw x1 = i, t;
			n0 = 1, ih(e, ws(n, e.current)), x1 = null;
			return;
		}
		t.flags & 32768 ? (mc || r === 1 ? e = !0 : E1 || S1 & 536870912 ? e = !1 : (T1 = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = ld.current) !== null && r.tag === 13 && (r.flags |= 16384)), bv(t, e)) : yv(t);
	}
	function yv(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				bv(t, T1);
				return;
			}
			e = t.return;
			var n = vg(t.alternate, t, t0);
			if (n !== null) {
				x1 = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				x1 = t;
				return;
			}
			x1 = t = e;
		} while (t !== null);
		n0 === 0 && (n0 = 5);
	}
	function bv(e, t) {
		do {
			var n = yg(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, x1 = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				x1 = e;
				return;
			}
			x1 = e = n;
		} while (e !== null);
		n0 = 6, x1 = null;
	}
	function xv(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Ev();
		while (g0 !== 0);
		if (y1 & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= as, function(e, t, n, r, i, a) {
				var o = e.pendingLanes;
				e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
				var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
				for (n = o & ~n; 0 < n;) {
					var u = 31 - we(n), d = 1 << u;
					s[u] = 0, c[u] = -1;
					var f = l[u];
					if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
						var p = f[u];
						p !== null && (p.lane &= -536870913);
					}
					n &= ~d;
				}
				r !== 0 && lt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
			}(e, n, o, s, c, l), e === b1 && (x1 = b1 = null, S1 = 0), v0 = t, _0 = e, y0 = n, b0 = o, x0 = a, S0 = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
				return q(e, t);
			}(ve, function() {
				return ey(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = j.T, j.T = null, a = M.p, M.p = 2, s = y1, y1 |= 4;
				try {
					f_(e, t, n);
				} finally {
					y1 = s, M.p = a, j.T = r;
				}
			}
			g0 = 1, Sv(), Cv(), wv();
		}
	}
	function Sv() {
		if (g0 === 1) {
			g0 = 0;
			var e = _0, t = v0, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = y1;
				y1 |= 4;
				try {
					w_(t, e);
					var a = S2, o = ao(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && io(s.ownerDocument.documentElement, s)) {
						if (c !== null && oo(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ro(s, h), v = ro(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					n6 = !!x2, S2 = x2 = null;
				} finally {
					y1 = i, M.p = r, j.T = n;
				}
			}
			e.current = t, g0 = 2;
		}
	}
	function Cv() {
		if (g0 === 2) {
			g0 = 0;
			var e = _0, t = v0, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = y1;
				y1 |= 4;
				try {
					p_(e, t.alternate, t);
				} finally {
					y1 = i, M.p = r, j.T = n;
				}
			}
			g0 = 3;
		}
	}
	function wv() {
		if (g0 === 4 || g0 === 3) {
			g0 = 0, pe();
			var e = _0, t = v0, n = y0, r = S0;
			t.subtreeFlags & 10256 || t.flags & 10256 ? g0 = 5 : (g0 = 0, v0 = _0 = null, Tv(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (h0 = null), pt(n), t = t.stateNode, Se && typeof Se.onCommitFiberRoot == "function") try {
				Se.onCommitFiberRoot(Y, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = j.T, i = M.p, M.p = 2, j.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					j.T = t, M.p = i;
				}
			}
			y0 & 3 && Ev(), my(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === w0 ? C0++ : (C0 = 0, w0 = e) : C0 = 0, hy(0, !1);
		}
	}
	function Tv(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, gl(t));
	}
	function Ev() {
		return Sv(), Cv(), wv(), ey();
	}
	function ey() {
		if (g0 !== 5) return !1;
		var e = _0, t = b0;
		b0 = 0;
		var n = pt(y0), r = j.T, a = M.p;
		try {
			M.p = 32 > n ? 32 : n, j.T = null, n = x0, x0 = null;
			var o = _0, s = y0;
			if (g0 = 0, v0 = _0 = null, y0 = 0, y1 & 6) throw Error(i(331));
			var c = y1;
			if (y1 |= 4, m1(o.current), o1(o, o.current, s, n), y1 = c, hy(0, !1), Se && typeof Se.onPostCommitFiberRoot == "function") try {
				Se.onPostCommitFiberRoot(Y, o);
			} catch {}
			return !0;
		} finally {
			M.p = a, j.T = r, Tv(e, t);
		}
	}
	function ty(e, t, n) {
		t = ws(n, t), t = oh(e.stateNode, t, 2), (e = Cu(e, t, 2)) !== null && (ct(e, 2), my(e));
	}
	function ny(e, t, n) {
		if (e.tag === 3) ty(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				ty(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (h0 === null || !h0.has(r))) {
					e = ws(n, e), n = sh(2), (r = Cu(t, n, 2)) !== null && (ch(n, r, t, e), ct(r, 2), my(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function ry(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new v1();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (e0 = !0, i.add(n), e = iy.bind(null, e, t, n), t.then(e, e));
	}
	function iy(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, b1 === e && (S1 & n) === n && (n0 === 4 || n0 === 3 && (S1 & 62914560) === S1 && 300 > me() - d0 ? !(y1 & 2) && sv(e, 0) : a0 |= n, s0 === S1 && (s0 = 0)), my(e);
	}
	function ay(e, t) {
		t === 0 && (t = ot()), (e = ls(e, t)) !== null && (ct(e, t), my(e));
	}
	function oy(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), ay(e, n);
	}
	function sy(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), ay(e, n);
	}
	var cy = null, ly = null, uy = !1, dy = !1, fy = !1, py = 0;
	function my(e) {
		e !== ly && e.next === null && (ly === null ? cy = ly = e : ly = ly.next = e), dy = !0, uy || (uy = !0, i4(function() {
			y1 & 6 ? q(ge, gy) : _y();
		}));
	}
	function hy(e, t) {
		if (!fy && dy) {
			fy = !0;
			do
				for (var n = !1, r = cy; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - we(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, by(r, a));
						} else a = S1, !((a = rt(r, r === b1 ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || it(r, a) || (n = !0, by(r, a));
					}
					r = r.next;
				}
			while (n);
			fy = !1;
		}
	}
	function gy() {
		_y();
	}
	function _y() {
		dy = uy = !1;
		var e = 0;
		py !== 0 && function() {
			var e = window.event;
			return e && e.type === "popstate" ? e !== e4 && (e4 = e, !0) : (e4 = null, !1);
		}() && (e = py);
		for (var t = me(), n = null, r = cy; r !== null;) {
			var i = r.next, a = vy(r, t);
			a === 0 ? (r.next = null, n === null ? cy = i : n.next = i, i === null && (ly = n)) : (n = r, (e !== 0 || a & 3) && (dy = !0)), r = i;
		}
		g0 !== 0 && g0 !== 5 || hy(e, !1), py !== 0 && (py = 0);
	}
	function vy(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - we(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = at(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = b1, n = S1, n = rt(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (C1 === 2 || C1 === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && de(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || it(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && de(r), pt(n)) {
				case 2:
				case 8:
					n = _e;
					break;
				case 32:
					n = ve;
					break;
				case 268435456:
					n = J;
					break;
				default: n = ve;
			}
			return r = yy.bind(null, e), n = q(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && de(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function yy(e, t) {
		if (g0 !== 0 && g0 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Ev() && e.callbackNode !== n) return null;
		var r = S1;
		return (r = rt(e, e === b1 ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (tv(e, r, t), vy(e, me()), e.callbackNode != null && e.callbackNode === n ? yy.bind(null, e) : null);
	}
	function by(e, t) {
		if (Ev()) return null;
		tv(e, t, !0);
	}
	function xy() {
		if (py === 0) {
			var e = yl;
			e === 0 && (e = et, !((et <<= 1) & 261888) && (et = 256)), py = e;
		}
		return py;
	}
	function Sy(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : sr("" + e);
	}
	function Cy(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	for (var wy = 0; wy < es.length; wy++) {
		var Ty = es[wy];
		ts(Ty.toLowerCase(), "on" + (Ty[0].toUpperCase() + Ty.slice(1)));
	}
	ts(yo, "onAnimationEnd"), ts(bo, "onAnimationIteration"), ts(xo, "onAnimationStart"), ts("dblclick", "onDoubleClick"), ts("focusin", "onFocus"), ts("focusout", "onBlur"), ts(So, "onTransitionRun"), ts(Co, "onTransitionStart"), ts(wo, "onTransitionCancel"), ts(To, "onTransitionEnd"), sn("onMouseEnter", ["mouseout", "mouseover"]), sn("onMouseLeave", ["mouseout", "mouseover"]), sn("onPointerEnter", ["pointerout", "pointerover"]), sn("onPointerLeave", ["pointerout", "pointerover"]), on("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), on("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), on("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), on("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), on("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), on("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Ey = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), e2 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ey));
	function t2(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ns(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ns(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function n2(e, t) {
		var n = t[bt];
		n === void 0 && (n = t[bt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (o2(t, e, 2, !1), n.add(r));
	}
	function r2(e, t, n) {
		var r = 0;
		t && (r |= 4), o2(n, e, r, t);
	}
	var i2 = "_reactListening" + Math.random().toString(36).slice(2);
	function a2(e) {
		if (!e[i2]) {
			e[i2] = !0, rn.forEach(function(t) {
				t !== "selectionchange" && (e2.has(t) || r2(t, !1, e), r2(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[i2] || (t[i2] = !0, r2("selectionchange", !1, t));
		}
	}
	function o2(e, t, n, r) {
		switch (l6(t)) {
			case 2:
				var i = r6;
				break;
			case 8:
				i = i6;
				break;
			default: i = a6;
		}
		n = i.bind(null, t, n, e), i = void 0, !vr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function s2(e, t, n, r, i) {
		var o = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if ((s = Et(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		hr(function() {
			var r = o, i = ur(n), s = [];
			e: {
				var c = Eo.get(e);
				if (c !== void 0) {
					var l = ni, u = e;
					switch (e) {
						case "keypress": if (wr(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = bi;
							break;
						case "focusin":
							u = "focus", l = di;
							break;
						case "focusout":
							u = "blur", l = di;
							break;
						case "beforeblur":
						case "afterblur":
							l = di;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = li;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = ui;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Si;
							break;
						case yo:
						case bo:
						case xo:
							l = fi;
							break;
						case To:
							l = Ci;
							break;
						case "scroll":
						case "scrollend":
							l = ii;
							break;
						case "wheel":
							l = wi;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = pi;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = xi;
							break;
						case "toggle":
						case "beforetoggle": l = Ti;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = gr(m, p)) != null && d.push(c2(m, g, h)), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== lr && (u = n.relatedTarget || n.fromElement) && (Et(u) || u[yt])) break e;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, (u = u ? Et(u) : null) !== null && (f = a(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = li, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = xi, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : Z(l), h = u == null ? c : Z(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, Et(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) t: {
							for (d = u2, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break t;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && d2(s, c, l, d, !1), u !== null && f !== null && d2(s, f, u, d, !0);
					}
				}
				e: {
					if (c = r ? Z(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var v = ga;
					else if (ua(c)) {
						if (_a) v = Ea;
						else {
							v = wa;
							var y = Ca;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && ir(r.elementType) && (v = ga) : v = Ta;
					if (v &&= v(e, r)) {
						da(s, v, n, i);
						break e;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Cn(c, "number", c.value);
				}
				switch (y = r ? Z(r) : window, e) {
					case "focusin":
						(ua(y) || y.contentEditable === "true") && (co = y, lo = r, uo = null);
						break;
					case "focusout":
						uo = lo = co = null;
						break;
					case "mousedown":
						fo = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						fo = !1, po(s, n, i);
						break;
					case "selectionchange": if (so) break;
					case "keydown":
					case "keyup": po(s, n, i);
				}
				var b;
				if (ea) e: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break e;
						case "compositionend":
							x = "onCompositionEnd";
							break e;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break e;
					}
					x = void 0;
				}
				else ca ? oa(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (ra && n.locale !== "ko" && (ca || x !== "onCompositionStart" ? x === "onCompositionEnd" && ca && (b = Cr()) : (br = i, xr = "value" in br ? br.value : br.textContent, ca = !0)), y = l2(r, x), 0 < y.length && (x = new mi(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), (b || (b = sa(n)) !== null) && (x.data = b))), (b = na ? function(e, t) {
					switch (e) {
						case "compositionend": return sa(t);
						case "keypress": return t.which === 32 ? (aa = !0, ia) : null;
						case "textInput": return (e = t.data) === ia && aa ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (ca) return e === "compositionend" || !ea && oa(e, t) ? (e = Cr(), Sr = xr = br = null, ca = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return ra && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (x = l2(r, "onBeforeInput"), 0 < x.length && (y = new mi("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = Sy((i[vt] || null).action), o = r.submitter;
						o && (t = (t = o[vt] || null) ? Sy(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new ni("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (py !== 0) {
											var e = o ? Cy(i, o) : new FormData(i);
											am(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = o ? Cy(i, o) : new FormData(i), am(n, {
										pending: !0,
										data: e,
										method: i.method,
										action: a
									}, a, e));
								},
								currentTarget: i
							}]
						});
					}
				}(s, e, r, n, i);
			}
			t2(s, t);
		});
	}
	function c2(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function l2(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = gr(e, n)) != null && r.unshift(c2(e, i, a)), (i = gr(e, t)) != null && r.push(c2(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function u2(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function d2(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = gr(n, a)) != null && o.unshift(c2(n, l, c)) : i || (l = gr(n, a)) != null && o.push(c2(n, l, c))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var f2 = /\r\n?/g, p2 = /\u0000|\uFFFD/g;
	function m2(e) {
		return (typeof e == "string" ? e : "" + e).replace(f2, "\n").replace(p2, "");
	}
	function h2(e, t) {
		return t = m2(t), m2(e) === t;
	}
	function g2(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || er(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && er(e, "" + r);
				break;
			case "className":
				fn(e, "class", r);
				break;
			case "tabIndex":
				fn(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				fn(e, n, r);
				break;
			case "style":
				rr(e, r, o);
				break;
			case "data": if (t !== "object") {
				fn(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = sr("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && g2(e, t, "name", a.name, a, null), g2(e, t, "formEncType", a.formEncType, a, null), g2(e, t, "formMethod", a.formMethod, a, null), g2(e, t, "formTarget", a.formTarget, a, null)) : (g2(e, t, "encType", a.encType, a, null), g2(e, t, "method", a.method, a, null), g2(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = sr("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = cr);
				break;
			case "onScroll":
				r != null && n2("scroll", e);
				break;
			case "onScrollEnd":
				r != null && n2("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref":
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = sr("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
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
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				n2("beforetoggle", e), n2("toggle", e), dn(e, "popover", r);
				break;
			case "xlinkActuate":
				pn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				pn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				pn(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				pn(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				pn(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				pn(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				pn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				pn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				pn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				dn(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = ar.get(n) || n, dn(e, n, r));
		}
	}
	function _2(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				rr(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if ((n = r.__html) != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? er(e, r) : (typeof r == "number" || typeof r == "bigint") && er(e, "" + r);
				break;
			case "onScroll":
				r != null && n2("scroll", e);
				break;
			case "onScrollEnd":
				r != null && n2("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = cr);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": break;
			default: if (!an.hasOwnProperty(n)) e: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[vt] || null, typeof (o = o == null ? null : o[n]) == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break e;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : dn(e, n, r);
			}
		}
	}
	function v2(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				n2("error", e), n2("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: g2(e, t, o, s, n, null);
					}
				}
				a && g2(e, t, "srcSet", n.srcSet, n, null), r && g2(e, t, "src", n.src, n, null);
				return;
			case "input":
				n2("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: g2(e, t, r, d, n, null);
					}
				}
				Sn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in n2("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a]) != null) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: g2(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && wn(e, !!r, n, !0) : wn(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in n2("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s]) != null) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: g2(e, t, s, c, n, null);
				}
				En(e, r, a, o);
				return;
			case "option":
				for (l in n) n.hasOwnProperty(l) && (r = n[l]) != null && (l === "selected" ? e.selected = r && typeof r != "function" && typeof r != "symbol" : g2(e, t, l, r, n, null));
				return;
			case "dialog":
				n2("beforetoggle", e), n2("toggle", e), n2("cancel", e), n2("close", e);
				break;
			case "iframe":
			case "object":
				n2("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Ey.length; r++) n2(Ey[r], e);
				break;
			case "image":
				n2("error", e), n2("load", e);
				break;
			case "details":
				n2("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": n2("error", e), n2("load", e);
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
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u]) != null) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: g2(e, t, u, r, n, null);
				}
				return;
			default: if (ir(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d]) !== void 0 && _2(e, t, d, r, n, void 0);
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c]) != null && g2(e, t, c, r, n, null);
	}
	function y2(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked":
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || g2(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && g2(e, t, p, m, r, f);
					}
				}
				xn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || g2(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && g2(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? wn(e, !!n, n ? [] : "", !1) : wn(e, !!n, t, !0)) : wn(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value":
					case "children": break;
					default: g2(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && g2(e, t, s, a, r, o);
				}
				Tn(e, p, m);
				return;
			case "option":
				for (var h in n) p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h) && (h === "selected" ? e.selected = !1 : g2(e, t, h, null, r, p));
				for (l in r) p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null) && (l === "selected" ? e.selected = p && typeof p != "function" && typeof p != "symbol" : g2(e, t, l, p, r, m));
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && g2(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: g2(e, t, u, p, r, m);
				}
				return;
			default: if (ir(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && _2(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || _2(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && g2(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || g2(e, t, f, p, r, m);
	}
	function b2(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	var x2 = null, S2 = null;
	function C2(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function w2(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function T2(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function E2(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var e4 = null, t4 = typeof setTimeout == "function" ? setTimeout : void 0, n4 = typeof clearTimeout == "function" ? clearTimeout : void 0, r4 = typeof Promise == "function" ? Promise : void 0, i4 = typeof queueMicrotask == "function" ? queueMicrotask : r4 === void 0 ? t4 : function(e) {
		return r4.resolve(null).then(e).catch(a4);
	};
	function a4(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function o4(e) {
		return e === "head";
	}
	function s4(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if ((n = i.data) === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), eb(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") x4(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, x4(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[wt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && x4(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		eb(t);
	}
	function c4(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if ((n = r.data) === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function l4(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					l4(n), Tt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function u4(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[wt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if ((a = e.getAttribute("rel")) === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (((a = e.getAttribute("src")) !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if ((e = g4(e.nextSibling)) === null) break;
		}
		return null;
	}
	function d4(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = g4(e.nextSibling)) === null) return null;
		return e;
	}
	function f4(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = g4(e.nextSibling)) === null) return null;
		return e;
	}
	function p4(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function m4(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function h4(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function g4(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if ((t = e.data) === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var _4 = null;
	function v4(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return g4(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function y4(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function b4(e, t, n) {
		switch (t = C2(n), e) {
			case "html":
				if (!(e = t.documentElement)) throw Error(i(452));
				return e;
			case "head":
				if (!(e = t.head)) throw Error(i(453));
				return e;
			case "body":
				if (!(e = t.body)) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function x4(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Tt(e);
	}
	var S4 = /* @__PURE__ */ new Map(), C4 = /* @__PURE__ */ new Set();
	function w4(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var T4 = M.d;
	M.d = {
		f: function() {
			var e = T4.f(), t = av();
			return e || t;
		},
		r: function(e) {
			var t = en(e);
			t !== null && t.tag === 5 && t.type === "form" ? sm(t) : T4.r(e);
		},
		D: function(e) {
			T4.D(e), e3("dns-prefetch", e, null);
		},
		C: function(e, t) {
			T4.C(e, t), e3("preconnect", e, t);
		},
		L: function(e, t, n) {
			T4.L(e, t, n);
			var r = E4;
			if (r && e && t) {
				var i = "link[rel=\"preload\"][as=\"" + bn(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + bn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + bn(n.imageSizes) + "\"]")) : i += "[href=\"" + bn(e) + "\"]";
				var a = i;
				switch (t) {
					case "style":
						a = n3(e);
						break;
					case "script": a = o3(e);
				}
				S4.has(a) || (e = u({
					rel: "preload",
					href: t === "image" && n && n.imageSrcSet ? void 0 : e,
					as: t
				}, n), S4.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(r3(a)) || t === "script" && r.querySelector(s3(a)) || (t = r.createElement("link"), v2(t, "link", e), nn(t), r.head.appendChild(t)));
			}
		},
		m: function(e, t) {
			T4.m(e, t);
			var n = E4;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + bn(r) + "\"][href=\"" + bn(e) + "\"]", a = i;
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": a = o3(e);
				}
				if (!S4.has(a) && (e = u({
					rel: "modulepreload",
					href: e
				}, t), S4.set(a, e), n.querySelector(i) === null)) {
					switch (r) {
						case "audioworklet":
						case "paintworklet":
						case "serviceworker":
						case "sharedworker":
						case "worker":
						case "script": if (n.querySelector(s3(a))) return;
					}
					r = n.createElement("link"), v2(r, "link", e), nn(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			T4.X(e, t);
			var n = E4;
			if (n && e) {
				var r = tn(n).hoistableScripts, i = o3(e), a = r.get(i);
				a || ((a = n.querySelector(s3(i))) || (e = u({
					src: e,
					async: !0
				}, t), (t = S4.get(i)) && d3(e, t), a = n.createElement("script"), nn(a), v2(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		},
		S: function(e, t, n) {
			T4.S(e, t, n);
			var r = E4;
			if (r && e) {
				var i = tn(r).hoistableStyles, a = n3(e);
				t ||= "default";
				var o = i.get(a);
				if (!o) {
					var s = {
						loading: 0,
						preload: null
					};
					if (o = r.querySelector(r3(a))) s.loading = 5;
					else {
						e = u({
							rel: "stylesheet",
							href: e,
							"data-precedence": t
						}, n), (n = S4.get(a)) && u3(e, n);
						var c = o = r.createElement("link");
						nn(c), v2(c, "link", e), c._p = new Promise(function(e, t) {
							c.onload = e, c.onerror = t;
						}), c.addEventListener("load", function() {
							s.loading |= 1;
						}), c.addEventListener("error", function() {
							s.loading |= 2;
						}), s.loading |= 4, l3(o, t, r);
					}
					o = {
						type: "stylesheet",
						instance: o,
						count: 1,
						state: s
					}, i.set(a, o);
				}
			}
		},
		M: function(e, t) {
			T4.M(e, t);
			var n = E4;
			if (n && e) {
				var r = tn(n).hoistableScripts, i = o3(e), a = r.get(i);
				a || ((a = n.querySelector(s3(i))) || (e = u({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = S4.get(i)) && d3(e, t), a = n.createElement("script"), nn(a), v2(a, "link", e), n.head.appendChild(a)), a = {
					type: "script",
					instance: a,
					count: 1,
					state: null
				}, r.set(i, a));
			}
		}
	};
	var E4 = typeof document > "u" ? null : document;
	function e3(e, t, n) {
		var r = E4;
		if (r && typeof t == "string" && t) {
			var i = bn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), C4.has(i) || (C4.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), v2(t, "link", e), nn(t), r.head.appendChild(t)));
		}
	}
	function t3(e, t, n, r) {
		var a = (a = V.current) ? w4(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = n3(n.href), n = tn(a).hoistableStyles, (r = n.get(t)) || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = n3(n.href);
					var o = tn(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(r3(e))) && !o._p && (s.instance = o, s.state.loading = 5), S4.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, S4.set(e, n), o || a3(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = o3(n), n = tn(a).hoistableScripts, (r = n.get(t)) || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function n3(e) {
		return "href=\"" + bn(e) + "\"";
	}
	function r3(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function i3(e) {
		return u({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function a3(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), v2(t, "link", n), nn(t), e.head.appendChild(t));
	}
	function o3(e) {
		return "[src=\"" + bn(e) + "\"]";
	}
	function s3(e) {
		return "script[async]" + e;
	}
	function c3(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + bn(n.href) + "\"]");
				if (r) return t.instance = r, nn(r), r;
				var a = u({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), nn(r), v2(r, "style", a), l3(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = n3(n.href);
				var o = e.querySelector(r3(a));
				if (o) return t.state.loading |= 4, t.instance = o, nn(o), o;
				r = i3(n), (a = S4.get(a)) && u3(r, a), o = (e.ownerDocument || e).createElement("link"), nn(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), v2(o, "link", r), t.state.loading |= 4, l3(o, n.precedence, e), t.instance = o;
			case "script": return o = o3(n.src), (a = e.querySelector(s3(o))) ? (t.instance = a, nn(a), a) : (r = n, (a = S4.get(o)) && (r = u({}, n), d3(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), nn(a), v2(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, l3(r, n.precedence, e));
		return t.instance;
	}
	function l3(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n).insertBefore(e, t.firstChild);
	}
	function u3(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function d3(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var f3 = null;
	function p3(e, t, n) {
		if (f3 === null) {
			var r = /* @__PURE__ */ new Map(), i = f3 = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = f3, (r = i.get(n)) || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[wt] || a[_t] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function m3(e, t, n) {
		(e = e.ownerDocument || e).head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function h3(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function g3(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = n3(r.href), a = t.querySelector(r3(i));
				if (a) {
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = v3.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, nn(a);
					return;
				}
				a = t.ownerDocument || t, r = i3(r), (i = S4.get(i)) && u3(r, i), a = a.createElement("link"), nn(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), v2(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = v3.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var _3 = 0;
	function v3() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) b3(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var y3 = null;
	function b3(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, y3 = /* @__PURE__ */ new Map(), t.forEach(x3, e), y3 = null, v3.call(e));
	}
	function x3(e, t) {
		if (!(t.state.loading & 4)) {
			var n = y3.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), y3.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), (a = n.get(o) || r) === r && n.set(null, i), n.set(o, i), this.count++, r = v3.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e).insertBefore(i, e.firstChild), t.state.loading |= 4;
		}
	}
	var S3 = {
		$$typeof: v,
		Provider: null,
		Consumer: null,
		_currentValue: N,
		_currentValue2: N,
		_threadCount: 0
	};
	function C3(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = st(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = st(0), this.hiddenUpdates = st(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function w3(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = fs : fs;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = Su(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = Cu(e, r, t)) !== null && (ev(n, e, t), wu(n, e, t));
	}
	function T3(e, t) {
		if ((e = e.memoizedState) !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function E3(e, t) {
		T3(e, t), (e = e.alternate) && T3(e, t);
	}
	function e6(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = ls(e, 67108864);
			t !== null && ev(t, e, 67108864), E3(e, 67108864);
		}
	}
	function t6(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = T0();
			t = ft(t);
			var n = ls(e, t);
			n !== null && ev(n, e, t), E3(e, t);
		}
	}
	var n6 = !0;
	function r6(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 2, a6(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function i6(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 8, a6(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function a6(e, t, n, r) {
		if (n6) {
			var i = o6(r);
			if (i === null) s2(e, t, r, s6, n), v6(e, r);
			else if (function(e, t, n, r, i) {
				switch (t) {
					case "focusin": return d6 = y6(d6, e, t, n, r, i), !0;
					case "dragenter": return f6 = y6(f6, e, t, n, r, i), !0;
					case "mouseover": return p6 = y6(p6, e, t, n, r, i), !0;
					case "pointerover":
						var a = i.pointerId;
						return m6.set(a, y6(m6.get(a) || null, e, t, n, r, i)), !0;
					case "gotpointercapture": return a = i.pointerId, h6.set(a, y6(h6.get(a) || null, e, t, n, r, i)), !0;
				}
				return !1;
			}(i, e, t, n, r)) r.stopPropagation();
			else if (v6(e, r), t & 4 && -1 < _6.indexOf(e)) {
				for (; i !== null;) {
					var a = en(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = nt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - we(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									my(a), !(y1 & 6) && (p0 = me() + 500, hy(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = ls(a, 2)) !== null && ev(s, a, 2), av(), E3(a, 2);
					}
					if ((a = o6(r)) === null && s2(e, t, r, s6, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else s2(e, t, r, null, n);
		}
	}
	function o6(e) {
		return e = ur(e), c6(e);
	}
	var s6 = null;
	function c6(e) {
		if (s6 = null, (e = Et(e)) !== null) {
			var t = a(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if ((e = o(t)) !== null) return e;
					e = null;
				} else if (n === 31) {
					if ((e = s(t)) !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return s6 = e, null;
	}
	function l6(e) {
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
			case "resize":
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
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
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
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (he()) {
				case ge: return 2;
				case _e: return 8;
				case ve:
				case ye: return 32;
				case J: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var u6 = !1, d6 = null, f6 = null, p6 = null, m6 = /* @__PURE__ */ new Map(), h6 = /* @__PURE__ */ new Map(), g6 = [], _6 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function v6(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				d6 = null;
				break;
			case "dragenter":
			case "dragleave":
				f6 = null;
				break;
			case "mouseover":
			case "mouseout":
				p6 = null;
				break;
			case "pointerover":
			case "pointerout":
				m6.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": h6.delete(t.pointerId);
		}
	}
	function y6(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = en(t)) !== null && e6(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function b6(e) {
		var t = Et(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, ht(e.priority, function() {
							t6(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, ht(e.priority, function() {
							t6(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function x6(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = o6(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				lr = r, n.target.dispatchEvent(r), lr = null;
			} else return (t = en(n)) !== null && e6(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function S6(e, t, n) {
		x6(e) && n.delete(t);
	}
	function C6() {
		u6 = !1, d6 !== null && x6(d6) && (d6 = null), f6 !== null && x6(f6) && (f6 = null), p6 !== null && x6(p6) && (p6 = null), m6.forEach(S6), h6.forEach(S6);
	}
	function w6(e, n) {
		e.blockedOn === n && (e.blockedOn = null, u6 || (u6 = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, C6)));
	}
	var T6 = null;
	function E6(e) {
		T6 !== e && (T6 = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			T6 === e && (T6 = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (c6(r || n) === null) continue;
					break;
				}
				var a = en(n);
				a !== null && (e.splice(t, 3), t -= 3, am(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function eb(e) {
		function t(t) {
			return w6(t, e);
		}
		d6 !== null && w6(d6, e), f6 !== null && w6(f6, e), p6 !== null && w6(p6, e), m6.forEach(t), h6.forEach(t);
		for (var n = 0; n < g6.length; n++) {
			var r = g6[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < g6.length && (n = g6[0]).blockedOn === null;) b6(n), n.blockedOn === null && g6.shift();
		if ((n = (e.ownerDocument || e).$$reactFormReplay) != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[vt] || null;
			if (typeof a == "function") o || E6(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[vt] || null) s = o.formAction;
					else if (c6(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), E6(n);
			}
		}
	}
	function tb() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function nb(e) {
		this._internalRoot = e;
	}
	function rb(e) {
		this._internalRoot = e;
	}
	rb.prototype.render = nb.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		w3(t.current, T0(), e, t, null, null);
	}, rb.prototype.unmount = nb.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			w3(e.current, 2, null, e, null, null), av(), t[yt] = null;
		}
	}, rb.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = mt();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < g6.length && t !== 0 && t < g6[n].priority; n++);
			g6.splice(n, 0, e), n === 0 && b6(e);
		}
	};
	var ib = n.version;
	if (ib !== "19.2.8") throw Error(i(527, ib, "19.2.8"));
	M.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = function(e) {
			var t = e.alternate;
			if (!t) {
				if ((t = a(e)) === null) throw Error(i(188));
				return t === e ? e : null;
			}
			for (var n = e, r = t;;) {
				var o = n.return;
				if (o === null) break;
				var s = o.alternate;
				if (s === null) {
					if ((r = o.return) !== null) {
						n = r;
						continue;
					}
					break;
				}
				if (o.child === s.child) {
					for (s = o.child; s;) {
						if (s === n) return c(o), e;
						if (s === r) return c(o), t;
						s = s.sibling;
					}
					throw Error(i(188));
				}
				if (n.return !== r.return) n = o, r = s;
				else {
					for (var l = !1, u = o.child; u;) {
						if (u === n) {
							l = !0, n = o, r = s;
							break;
						}
						if (u === r) {
							l = !0, r = o, n = s;
							break;
						}
						u = u.sibling;
					}
					if (!l) {
						for (u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, r = o;
								break;
							}
							if (u === r) {
								l = !0, r = s, n = o;
								break;
							}
							u = u.sibling;
						}
						if (!l) throw Error(i(189));
					}
				}
				if (n.alternate !== r) throw Error(i(190));
			}
			if (n.tag !== 3) throw Error(i(188));
			return n.stateNode.current === n ? e : t;
		}(t), e = e === null ? null : l(e), e = e === null ? null : e.stateNode;
	};
	var ab = {
		bundleType: 0,
		version: "19.2.8",
		rendererPackageName: "react-dom",
		currentDispatcherRef: j,
		reconcilerVersion: "19.2.8"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var ob = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!ob.isDisabled && ob.supportsFiber) try {
			Y = ob.inject(ab), Se = ob;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = th, o = nh, s = rh;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new C3(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ms(3, null, null, t), e.current = a, a.stateNode = e, t = hl(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, bu(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, tb), e[yt] = t.current, a2(e), new nb(t);
	};
})), 
// node_modules/react-dom/client.js
ce = /* @__PURE__ */ n(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = se();
})), 
// src/music-panel/panel.css
K = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : R(H(e)), U(z(n, "default", {
	value: e,
	enumerable: !0
}), e)))(ie(), 1), le = ce(), ue = {
	youtube: "YouTube",
	vk: "VK Видео",
	vkAudio: "VK Музыка",
	spotify: "Spotify",
	yandex: "Яндекс Музыка",
	unknown: "Twitch"
}, q = {
	resolving: "Подготовка",
	ready: "Готов",
	playing: "Играет",
	played: "Прослушан",
	error: "Не принят",
	rejected: "Отклонён"
}, de = {
	track: {
		label: "Поиск треков",
		placeholder: "Исполнитель или название",
		empty: "Треки не найдены",
		hint: "Выберите трек для фона. Один трек будет повторяться."
	},
	playlist: {
		label: "Поиск плейлистов",
		placeholder: "Название или тема плейлиста",
		empty: "Плейлисты не найдены",
		hint: "Выберите плейлист для фона. Он будет повторяться по кругу."
	}
}, fe = {
	play: "Воспроизведение запущено",
	pause: "Музыка на паузе",
	skip: "Трек пропущен",
	move: "Очередь изменена",
	remove: "Трек убран из очереди",
	refund: "Возврат баллов выполнен",
	complete: "Заказ отмечен выполненным",
	settings: "Настройки музыки сохранены",
	seek: "Позиция воспроизведения изменена",
	add: "Трек добавлен в очередь"
}, pe = "ankuzo.music.monitor", me = "ankuzo.music.personalVolume", he = "ankuzo.music.monitorLease", ge = (e, t, n) => Math.max(t, Math.min(n, e));
function _e(e, t) {
	try {
		let n = localStorage.getItem(e);
		return n === null ? t : JSON.parse(n);
	} catch {
		return t;
	}
}
function ve(e, t) {
	try {
		localStorage.setItem(e, JSON.stringify(t));
	} catch {}
}
var ye = class {
	listeners = /* @__PURE__ */ new Set();
	state = null;
	snapshot;
	messages = {};
	previewOwner = !1;
	previewBusy = !1;
	previewSync = !0;
	previewEvent = null;
	previewError = "";
	showUnlock = !1;
	lastPreviewEpoch = null;
	pendingPreviewSeek = null;
	previewPlayer = crypto.randomUUID();
	progressAnchor = null;
	pendingSeek = null;
	seekToken = 0;
	scrubValue = null;
	scrubTimer = 0;
	monitorEnabled = _e(pe, !0) === !0;
	monitorVolumeRaw = _e(me, .7);
	monitorVolume = Number.isFinite(this.monitorVolumeRaw) && this.monitorVolumeRaw >= 0 && this.monitorVolumeRaw <= 1 ? Number(this.monitorVolumeRaw) : .7;
	monitorOwner = !1;
	monitorGeneration = 0;
	monitorLock = null;
	monitorRelease = null;
	monitorTimer = null;
	video = null;
	videoCleanup = null;
	pollTimer = 0;
	previewTimer = 0;
	pollEpoch = 0;
	pollFailures = 0;
	pollBusy = !1;
	lastParentStatus = null;
	lastParentTwitch = "";
	started = !1;
	cleanup = null;
	libraryLoaded = !1;
	libraryRetryAt = 0;
	libraryLikes = null;
	libraryPlaylists = [];
	rewardsLoaded = !1;
	rewardsRetryAt = 0;
	rewards = [];
	searchScope = "track";
	searchResults = [];
	searchSerial = 0;
	vkStamp = "";
	constructor() {
		this.snapshot = this.buildSnapshot();
	}
	subscribe = (e) => (this.listeners.add(e), () => this.listeners.delete(e));
	getSnapshot = () => this.snapshot;
	buildSnapshot() {
		let e = this.state, t = this.isAudible(), n = "Личное прослушивание выключено · звук OBS не меняется";
		return t ? n = e?.playerKind === "obs" ? "OBS воспроизводит · личное прослушивание включено" : "Личное прослушивание включено" : this.monitorEnabled && (n = "Звук открыт в другой вкладке пульта"), this.previewError && (n = this.previewError), {
			state: e,
			messages: { ...this.messages },
			monitor: {
				enabled: this.monitorEnabled,
				volume: this.monitorVolume,
				owner: this.monitorOwner
			},
			preview: {
				owner: this.previewOwner,
				showUnlock: this.showUnlock,
				status: n
			},
			library: {
				loaded: this.libraryLoaded,
				likesCount: this.libraryLikes,
				playlists: this.libraryPlaylists
			},
			rewards: {
				loaded: this.rewardsLoaded,
				list: this.rewards
			},
			search: {
				scope: this.searchScope,
				results: this.searchResults
			},
			vkQrUrl: this.state?.vk?.pending ? `api/vk/qr?t=${this.vkStamp || Math.floor(Date.now() / 1e4)}` : ""
		};
	}
	emit() {
		this.snapshot = this.buildSnapshot();
		for (let e of this.listeners) e();
	}
	isAudible() {
		return this.monitorEnabled && (this.previewOwner || this.state?.playerKind === "obs" && this.monitorOwner);
	}
	say(e, t, n = !1) {
		this.messages = {
			...this.messages,
			[e]: {
				text: t,
				error: n
			}
		}, this.emit();
	}
	clearMessage(e) {
		this.messages[e]?.text && (this.messages = {
			...this.messages,
			[e]: {
				text: "",
				error: !1
			}
		});
	}
	async api(e, t) {
		let n, r;
		try {
			n = await fetch(`api/${e}`, {
				credentials: "same-origin",
				cache: "no-store",
				signal: AbortSignal.timeout(e === "preview-player" ? 4e3 : e === "control" ? 8e3 : 15e3),
				...t === void 0 ? {} : {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						"X-Ankuzo-Music": "1"
					},
					body: JSON.stringify(t)
				}
			});
		} catch (e) {
			let t = e?.name;
			throw Error(t === "TimeoutError" || t === "AbortError" ? "Сервер не ответил. Повторите действие." : "Нет связи с сервером. Проверьте соединение.");
		}
		try {
			r = await n.json();
		} catch {
			throw Error("Нет ответа сервера. Обновите страницу");
		}
		if (!n.ok) throw Error(r.error || "Действие не выполнено");
		return r;
	}
	notifyParent(e) {
		if (window.parent !== window && this.lastParentStatus !== e) {
			this.lastParentStatus = e;
			try {
				window.parent.postMessage({
					type: "ankuzo:panel-status",
					panel: "music",
					online: e
				}, location.origin);
			} catch {}
		}
	}
	notifyLog(e, t = "info") {
		if (window.parent !== window) try {
			window.parent.postMessage({
				type: "ankuzo:panel-log",
				panel: "music",
				level: t,
				text: String(e).slice(0, 240)
			}, location.origin);
		} catch {}
	}
	notifyTwitch(e, t = !1) {
		if (window.parent === window) return;
		let n = {
			connected: !!e?.connected,
			error: !!e?.error,
			pending: !!e?.pending,
			login: String(e?.login || "")
		}, r = JSON.stringify(n);
		if (t || r !== this.lastParentTwitch) {
			this.lastParentTwitch = r;
			try {
				window.parent.postMessage({
					type: "ankuzo:music-twitch",
					state: n
				}, location.origin);
			} catch {}
		}
	}
	async command(e, t = {}) {
		try {
			let n = await this.api("control", {
				action: e,
				...t
			});
			return Array.isArray(n.items) && this.applyState(n), this.notifyLog(fe[e] || "Действие музыки выполнено", "ok"), n;
		} catch (t) {
			let n = t instanceof Error ? t.message : String(t);
			throw this.notifyLog((fe[e] || "Действие музыки") + " — ошибка: " + n, "error"), t;
		}
	}
	isStale(e, t) {
		return t ? e.epoch < t.epoch || e.revision < t.revision || e.epoch === t.epoch && e.revision === t.revision && Number.isFinite(e.serverNow) && Number.isFinite(t.serverNow) && (e.serverNow < t.serverNow || e.serverNow === t.serverNow && Number.isFinite(e.changedAt) && Number.isFinite(t.changedAt) && Number(e.changedAt) < Number(t.changedAt)) : !1;
	}
	applyState(e) {
		if (this.isStale(e, this.state)) return !1;
		this.state = e;
		let t = e.current, n = Number(t?.duration) || 0;
		return this.progressAnchor = {
			position: Math.max(0, Math.min(n || Number(e.position) || 0, Number(e.position) || 0)),
			at: performance.now(),
			playing: !!e.playing,
			epoch: e.epoch,
			trackId: t?.id || null,
			playerConnected: !!e.playerConnected,
			serverAge: Math.max(0, Math.min(3e3, Number(e.serverNow) - (Number(e.changedAt) || Number(e.serverNow) || 0)))
		}, this.pendingSeek && this.pendingSeek.trackId !== (t?.id || null) && this.clearPendingSeek(), e.vk?.pending && (this.vkStamp = String(Math.floor(Date.now() / 1e4))), this.notifyTwitch(e.twitch), this.syncPreview(), e.twitch?.connected && !this.rewardsLoaded && Date.now() >= this.rewardsRetryAt && this.loadRewards(), e.yandex?.connected && !this.libraryLoaded && Date.now() >= this.libraryRetryAt && this.loadLibrary(), this.emit(), !0;
	}
	async poll() {
		if (this.pollBusy || document.hidden) return !0;
		this.pollBusy = !0;
		try {
			let e = await this.api("state");
			return this.applyState(e), this.messages.feedback?.error && this.clearMessage("feedback"), this.notifyParent(!0), !0;
		} catch {
			return this.say("feedback", "Нет связи с сервером. Переподключаемся…", !0), this.notifyParent(!1), !1;
		} finally {
			this.pollBusy = !1;
		}
	}
	async pollLoop() {
		this.pollTimer = 0;
		let e = this.pollEpoch;
		if (document.hidden) return;
		let t = await this.poll();
		e === this.pollEpoch && (this.pollFailures = t ? 0 : Math.min(6, this.pollFailures + 1), document.hidden || (this.pollTimer = window.setTimeout(() => void this.pollLoop(), Math.min(12e3, 1500 * 1.65 ** this.pollFailures))));
	}
	kickPoll() {
		this.pollEpoch += 1, clearTimeout(this.pollTimer), this.pollTimer = 0, document.hidden || this.pollLoop();
	}
	async previewTick() {
		if (this.previewBusy) return;
		this.previewBusy = !0;
		let e = this.video, t = this.previewEvent || (this.previewOwner && this.state?.current && e && !e.paused && !e.seeking && e.readyState >= 3 ? {
			type: "progress",
			id: this.state.current.id,
			position: e.currentTime,
			epoch: this.state.epoch
		} : null);
		try {
			let e = await this.api("preview-player", {
				player: this.previewPlayer,
				event: t
			});
			this.previewEvent === t && (this.previewEvent = null), this.previewOwner !== e.owner && (this.previewSync = !0), this.previewOwner = e.owner, this.previewError = "", this.applyState(e);
		} catch {
			this.previewOwner = !1, this.previewError = "Нет связи с плеером. Переподключаемся…", e && (e.muted = !0, e.pause()), this.emit();
		} finally {
			this.previewBusy = !1;
		}
	}
	previewLoop() {
		this.previewTimer = 0, document.hidden || (this.previewTick(), this.previewTimer = window.setTimeout(() => this.previewLoop(), 750));
	}
	attachVideo(e) {
		if (this.video === e) return;
		if (this.videoCleanup?.(), this.video = e, !e) {
			this.videoCleanup = null;
			return;
		}
		let t = () => this.seekPreview(), n = () => this.queuePreviewEvent("ended"), r = () => this.queuePreviewEvent("error"), i = () => this.releasePreview();
		e.addEventListener("loadedmetadata", t), e.addEventListener("ended", n), e.addEventListener("error", r), window.addEventListener("pagehide", i), this.videoCleanup = () => {
			e.removeEventListener("loadedmetadata", t), e.removeEventListener("ended", n), e.removeEventListener("error", r), window.removeEventListener("pagehide", i);
		}, this.syncPreview();
	}
	queuePreviewEvent(e) {
		let t = this.video, n = this.state?.current;
		t && this.previewOwner && n && t.dataset.id === n.id && t.getAttribute("src") && (this.previewEvent = {
			type: e,
			id: n.id,
			epoch: this.state.epoch
		}, this.previewTick());
	}
	releasePreview() {
		let e = this.video;
		if (e) {
			e.pause();
			try {
				fetch("api/preview-player", {
					method: "POST",
					keepalive: !0,
					credentials: "same-origin",
					headers: {
						"Content-Type": "application/json",
						"X-Ankuzo-Music": "1"
					},
					body: JSON.stringify({
						player: this.previewPlayer,
						type: "release"
					})
				});
			} catch {}
		}
	}
	seekPreview() {
		let e = this.video;
		if (this.pendingPreviewSeek !== null && e && Number.isFinite(e.duration)) {
			let t = this.pendingPreviewSeek;
			this.pendingPreviewSeek = null, Math.abs(e.currentTime - t) > .4 && (e.currentTime = Math.max(0, Math.min(t, e.duration)));
		}
	}
	applyPersonalAudio(e) {
		let t = this.isAudible();
		return e.volume = this.monitorVolume, e.muted = !t, t;
	}
	syncPreview() {
		let e = this.video, t = this.state, n = t?.current;
		if (!e) {
			this.emit();
			return;
		}
		let r = !!n && !!t?.settings.showVideo && !["yandex", "vkAudio"].includes(n?.provider || "");
		if (n) {
			let i = e.dataset.id !== n.id;
			i && (e.dataset.id = n.id, e.src = "media/" + n.id, e.load()), i || this.lastPreviewEpoch !== t.epoch || this.previewSync ? (this.pendingPreviewSeek = t.position, this.previewSync = !1) : !this.previewOwner && Number.isFinite(e.duration) && Math.abs(e.currentTime - t.position) > 2 && (this.pendingPreviewSeek = t.position), this.lastPreviewEpoch = t.epoch, this.seekPreview();
			let a = this.applyPersonalAudio(e);
			t.playing && (this.previewOwner || r || a) ? e.paused && e.play().then(() => {
				this.showUnlock && (this.showUnlock = !1, this.emit());
			}).catch(() => {
				a && !this.showUnlock && (this.showUnlock = !0, this.emit());
			}) : (e.pause(), this.showUnlock &&= !1), !a && this.showUnlock && (this.showUnlock = !1);
		} else e.dataset.id && (e.pause(), e.removeAttribute("src"), delete e.dataset.id, e.load(), this.showUnlock = !1);
		!n && this.showUnlock && (this.showUnlock = !1);
	}
	enablePreview() {
		let e = this.video;
		e && e.play().then(() => {
			this.showUnlock = !1, this.emit();
		}).catch(() => this.say("feedback", "Браузер не смог включить звук. Повторите запуск", !0));
	}
	reserveMonitor() {
		if (this.stopMonitor(), !this.monitorEnabled) {
			this.emit();
			return;
		}
		let e = this.monitorGeneration, t = navigator.locks;
		if (t) {
			let n = new AbortController();
			this.monitorLock = n, t.request("ankuzo-music-monitor", { signal: n.signal }, async () => {
				e === this.monitorGeneration && (this.monitorOwner = !0, this.emit(), await new Promise((e) => {
					this.monitorRelease = e;
				}), e === this.monitorGeneration && (this.monitorOwner = !1, this.emit()));
			}).catch(() => {});
		} else {
			let e = () => {
				let e = _e(he, null);
				!e || !e.until || e.until < Date.now() || e.player === this.monitorPlayerId ? (ve(he, {
					player: this.monitorPlayerId,
					until: Date.now() + 2500
				}), this.monitorOwner = _e(he, null)?.player === this.monitorPlayerId) : this.monitorOwner = !1, this.emit();
			};
			e(), this.monitorTimer = window.setInterval(e, 1e3);
		}
	}
	monitorPlayerId = crypto.randomUUID();
	stopMonitor() {
		this.monitorGeneration += 1, this.monitorLock?.abort(), this.monitorLock = null, this.monitorRelease?.(), this.monitorRelease = null, this.monitorTimer !== null && (clearInterval(this.monitorTimer), this.monitorTimer = null), this.monitorOwner = !1;
	}
	setMonitorEnabled(e) {
		this.monitorEnabled = e, ve(pe, e), this.reserveMonitor(), this.syncPreview(), this.emit();
	}
	setMonitorVolume(e) {
		this.monitorVolume = ge(e, 0, 1), ve(me, this.monitorVolume), this.syncPreview(), this.emit();
	}
	clearPendingSeek() {
		this.pendingSeek &&= (clearTimeout(this.pendingSeek.timer), null);
	}
	progressValue() {
		let e = this.state, t = Number(e?.current?.duration) || 0;
		if (this.pendingSeek) return Math.max(0, Math.min(t || this.pendingSeek.position, this.pendingSeek.position));
		if (this.scrubValue !== null) return Math.max(0, Math.min(t || this.scrubValue, this.scrubValue));
		let n = this.video;
		if (this.previewOwner && e?.playing && e?.current && n && n.dataset.id === e.current.id && !n.seeking && Number.isFinite(n.currentTime) && n.readyState >= 1 && n) return Math.max(0, Math.min(t || n.currentTime, n.currentTime));
		let r = this.progressAnchor;
		if (!r || r.trackId !== (e?.current?.id || null)) return Math.max(0, Math.min(t, Number(e?.position) || 0));
		let i = r.position;
		if (r.playing && e?.playing && r.epoch === e.epoch && e.playerConnected !== !1) {
			let e = Math.max(0, 3e3 - r.serverAge);
			i += Math.min(e, Math.max(0, performance.now() - r.at)) / 1e3;
		}
		return Math.max(0, Math.min(t, i));
	}
	scrub(e) {
		if (!this.state?.current) return;
		let t = Number(this.state.current.duration) || 0;
		this.scrubValue = Math.max(0, Math.min(t || e, e)), clearTimeout(this.scrubTimer), this.scrubTimer = window.setTimeout(() => this.commitScrub(), 320);
	}
	commitScrub() {
		if (this.scrubValue === null) return;
		let e = this.scrubValue;
		this.scrubValue = null, clearTimeout(this.scrubTimer), this.startSeek(e);
	}
	startSeek(e) {
		let t = this.state;
		if (!t?.current) return;
		let n = Number(t.current.duration) || 0, r = Math.max(0, Math.min(n || e, e)), i = t.current.id;
		this.pendingSeek && clearTimeout(this.pendingSeek.timer);
		let a = ++this.seekToken;
		this.pendingSeek = {
			position: r,
			trackId: i,
			token: a,
			timer: window.setTimeout(() => {
				this.pendingSeek?.token === a && (this.pendingSeek = null, this.say("feedback", "Перемотка не подтверждена. Проверяем состояние…", !0), this.kickPoll());
			}, 5e3)
		};
		let o = this.video;
		if (this.previewOwner && o && o.dataset.id === i && Number.isFinite(o.duration) && Math.abs(o.currentTime - r) > .2) try {
			o.currentTime = Math.max(0, Math.min(r, o.duration));
		} catch {}
		this.command("seek", { position: r }).then(() => {
			this.pendingSeek?.token === a && (clearTimeout(this.pendingSeek.timer), this.pendingSeek = null, this.emit());
		}).catch((e) => {
			this.pendingSeek?.token === a && (clearTimeout(this.pendingSeek.timer), this.pendingSeek = null), this.say("feedback", e instanceof Error ? e.message : String(e), !0), this.poll();
		});
	}
	async addTrack(e) {
		if (!e.trim()) throw Error("Вставьте ссылку на трек");
		await this.command("add", { url: e.trim() }), this.say("add", "Добавлено. Готовим трек на сервере");
	}
	async playPause() {
		this.state && await this.command(this.state.playing ? "pause" : "play");
	}
	async skipTrack() {
		await this.command("skip");
	}
	async itemAction(e, t) {
		await this.command(e, { id: t }), (e === "refund" || e === "complete") && this.say("feedback", e === "refund" ? "Баллы возвращены" : "Готово");
	}
	async moveTrack(e, t) {
		let n = this.state;
		if (!n) return;
		let r = n.items.filter((e) => ["ready", "resolving"].includes(e.status)), i = r.findIndex((t) => t.id === e);
		if (i < 0) return;
		let a = t < 0 ? r[i - 1]?.id : r[i + 2]?.id || null;
		t < 0 && !a || (await this.command("move", {
			id: e,
			beforeId: a
		}), this.say("feedback", "Порядок очереди сохранён"));
	}
	async moveBefore(e, t) {
		if (t !== e) try {
			await this.command("move", {
				id: e,
				beforeId: t
			}), this.say("feedback", "Порядок очереди сохранён");
		} catch (e) {
			this.say("feedback", e instanceof Error ? e.message : String(e), !0), this.poll();
		}
	}
	async updateSetting(e) {
		try {
			await this.command("settings", { settings: e });
		} catch (e) {
			this.say("feedback", e instanceof Error ? e.message : String(e), !0), this.poll();
		}
	}
	async saveSettings(e) {
		await this.command("settings", { settings: e }), this.say("settings", "Настройки сохранены");
	}
	async saveRefundPolicy(e) {
		await this.command("settings", { settings: { autoRefund: e } }), this.say("refund", "Правило возврата сохранено");
	}
	async connectTwitch() {
		try {
			await this.api("twitch/connect", {}), this.notifyLog("Twitch: запрос подключения выполнен", "info");
		} catch (e) {
			throw this.notifyLog("Twitch: ошибка подключения — " + (e instanceof Error ? e.message : String(e)), "error"), e;
		}
		await this.poll(), this.state && this.notifyTwitch(this.state.twitch, !0);
	}
	async loadRewards() {
		this.rewardsLoaded = !0;
		try {
			let { rewards: e } = await this.api("twitch/rewards");
			this.rewards = Array.isArray(e) ? e : [], this.emit();
		} catch (e) {
			this.say("reward", e instanceof Error ? e.message : String(e), !0), this.rewardsLoaded = !1, this.rewardsRetryAt = Date.now() + 3e4;
		}
	}
	async selectReward(e) {
		if (!e) throw Error("Выберите награду");
		await this.api("twitch/reward", { id: e }), this.notifyLog("Награда Twitch выбрана", "ok"), this.say("reward", "Награда подключена"), await this.poll();
	}
	async createReward(e, t) {
		await this.command("settings", { settings: {
			rewardTitle: e.trim(),
			rewardCost: Number(t)
		} }), await this.api("twitch/reward", {}), this.notifyLog("Награда Twitch создана", "ok"), this.say("reward", "Награда создана. Зрители могут заказывать треки"), this.rewardsLoaded = !1, await this.poll();
	}
	async connectYandex() {
		await this.api("yandex/connect", {}), this.notifyLog("Яндекс Музыка: запрос подключения выполнен", "info"), await this.poll();
	}
	async connectVk() {
		await this.api("vk/connect", {}), this.notifyLog("VK: запрос подключения выполнен", "info"), this.vkStamp = "", await this.poll();
	}
	async background(e, t = {}) {
		let n = await this.api("background", {
			action: e,
			...t
		});
		this.applyState(n), this.say("bg", e === "source" ? "Готовим музыку. Заказы дождутся конца фонового трека." : "Готово");
	}
	async loadLibrary() {
		this.libraryLoaded = !0;
		try {
			let e = await this.api("yandex/library");
			this.libraryLikes = Number.isFinite(e.likesCount) ? Number(e.likesCount) : null, this.libraryPlaylists = Array.isArray(e.playlists) ? e.playlists : [], this.emit();
		} catch (e) {
			this.libraryLoaded = !1, this.libraryRetryAt = Date.now() + 3e4, this.say("bg", e instanceof Error ? e.message : String(e), !0);
		}
	}
	setSearchScope(e) {
		this.searchScope = e, this.searchSerial += 1, this.searchResults = [], this.clearMessage("bgSearch"), this.emit();
	}
	clearSearchResults() {
		this.searchResults = [], this.emit();
	}
	async search(e) {
		let t = e.trim();
		if (!t) {
			this.say("bgSearch", "Введите запрос", !0);
			return;
		}
		let n = ++this.searchSerial, r = this.searchScope;
		this.say("bgSearch", r === "playlist" ? "Ищем плейлисты…" : "Ищем треки…");
		try {
			let e = await this.api("yandex/search?q=" + encodeURIComponent(t) + "&type=" + r);
			if (n !== this.searchSerial) return;
			let i = r === "playlist" ? e.playlists || [] : e.tracks || [];
			this.searchResults = i, this.say("bgSearch", i.length ? de[r].hint : de[r].empty);
		} catch (e) {
			n === this.searchSerial && (this.searchResults = [], this.say("bgSearch", e instanceof Error ? e.message : String(e), !0));
		}
	}
	async copyOverlayLink() {
		let e = this.state?.overlayUrl;
		if (!e) return;
		let t = new URL(e, location.href).href;
		try {
			await navigator.clipboard.writeText(t), this.say("copy", "Ссылка скопирована. Вставьте её в источник «Браузер» OBS");
			return;
		} catch {}
		let n = document.createElement("textarea");
		n.value = t, n.style.position = "fixed", n.style.opacity = "0", document.body.append(n), n.select();
		let r = !1;
		try {
			r = document.execCommand("copy");
		} catch {
			r = !1;
		}
		n.remove(), this.say("copy", r ? "Ссылка скопирована. Вставьте её в источник «Браузер» OBS" : "Скопируйте ссылку из поля вручную");
	}
	start() {
		if (this.started) return;
		this.started = !0;
		let e = () => {
			clearTimeout(this.pollTimer), clearTimeout(this.previewTimer), this.pollTimer = 0, this.previewTimer = 0, this.pollEpoch += 1, document.hidden || (this.pollFailures = 0, this.pollLoop(), this.previewLoop(), this.syncPreview());
		}, t = () => {
			document.hidden || (this.pollFailures = 0, this.kickPoll());
		}, n = (e) => {
			e.origin === location.origin && e.source === window.parent && (e.data?.type === "ankuzo:refresh" ? (this.pollFailures = 0, this.kickPoll()) : e.data?.type === "ankuzo:music-twitch-action" && e.data.action === "connect" && this.connectTwitch().catch((e) => this.say("feedback", e instanceof Error ? e.message : String(e), !0)));
		}, r = (e) => {
			if (e.key === pe && (this.monitorEnabled = _e(pe, !0) === !0, this.reserveMonitor(), this.syncPreview(), this.emit()), e.key === me) {
				let e = Number(_e(me, .7));
				this.monitorVolume = Number.isFinite(e) ? ge(e, 0, 1) : .7, this.syncPreview(), this.emit();
			}
		};
		document.addEventListener("visibilitychange", e), window.addEventListener("online", t), window.addEventListener("message", n), window.addEventListener("storage", r), this.cleanup = () => {
			document.removeEventListener("visibilitychange", e), window.removeEventListener("online", t), window.removeEventListener("message", n), window.removeEventListener("storage", r);
		}, this.reserveMonitor(), this.pollLoop(), this.previewLoop();
	}
	dispose() {
		this.started && (this.started = !1, this.cleanup?.(), this.cleanup = null, clearTimeout(this.pollTimer), clearTimeout(this.previewTimer), clearTimeout(this.scrubTimer), clearTimeout(this.pendingSeek?.timer), this.stopMonitor(), this.videoCleanup?.(), this.videoCleanup = null, this.video = null);
	}
}, 
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
J = /* @__PURE__ */ new Set();
function be(e) {
	J.add(e), queueMicrotask(() => {
		J.delete(e) && e();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/order.js
var xe = 4, Y = (e, t) => !!(e.compareDocumentPosition(t) & xe), Se = (e, t) => Y(e, t) ? -1 : 1;
function Ce(e) {
	let t = e.length < 16 ? null : e[0].el.parentNode;
	for (; t && !e.every(({ el: e }) => t.contains(e));) t = t.parentNode;
	if (t) {
		let n = new Map(e.map((e) => [e.el, e])), r = [], i = e[0].el.ownerDocument.createTreeWalker(t, 1), a = e.length * 32;
		for (let o = t; o && a--; o = i.nextNode()) {
			let t = n.get(o);
			if (t && r.push(t) === e.length) return r;
		}
	}
	return e.sort((e, t) => Se(e.el, t.el));
}
function we() {
	let e = /* @__PURE__ */ new Map(), t, n = [], r = !1, i, a = /* @__PURE__ */ new Set(), o = (t) => e.get(t.key) === t;
	function s(e, n) {
		i ??= new MutationObserver(() => t = void 0);
		let r = n[n.length - 1]?.el;
		for (let { el: t } of e) for (let e = t.parentNode; e && !a.has(e) && (a.add(e), i.observe(e, { childList: !0 }), !e.contains(r)); e = e.parentNode);
	}
	return {
		list() {
			return i?.takeRecords().length && (t = void 0), t && (n.length || r) && (t = function(e) {
				let t = n.filter(o);
				if (t.some((e) => !e.el.isConnected)) return;
				let r = e.filter(o);
				if (!(t.length * Math.log2(r.length + 2) > r.length)) {
					for (let e of t) {
						let t = 0, n = r.length;
						for (; t < n;) {
							let i = t + n >> 1;
							Y(r[i].el, e.el) ? t = i + 1 : n = i;
						}
						r.splice(t, 0, e);
					}
					return i && s(t, r), r;
				}
			}(t)), n = [], r = !1, t ?? function() {
				let n = [...e.values()], r = Ce(n.filter((e) => e.el.isConnected));
				return r.length < n.length ? r : (typeof MutationObserver < "u" && (i?.disconnect(), a.clear(), s(r, r)), t = r);
			}();
		},
		add(s) {
			return t && e.has(s.key) && (r = !0), e.set(s.key, s), t && n.push(s), () => {
				o(s) && (e.delete(s.key), r = !0, e.size || (i?.disconnect(), a.clear(), t = void 0));
			};
		},
		get: (t) => e.get(t),
		size: () => e.size
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/trusted.js
var Te = (e) => e.isTrusted, 
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
Ee = /* @__PURE__ */ new WeakMap();
function et(e) {
	return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), "value");
}
function X(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var tt = /* @__PURE__ */ new Set();
function nt(e) {
	for (let t = e; t; t = t.parentElement) if (tt.has(t)) return !0;
	return !1;
}
function rt(e, t, n) {
	n?.asUser && !nt(e) ? (et(e).set.call(e, t), e.dispatchEvent(new Event("input", {
		bubbles: !0,
		composed: !0
	}))) : e.value !== t && (e.value = t);
}
function it(e, t) {
	Ee.get(e)?.forEach((e) => e(t));
}
function at(e, t) {
	let n = Ee.get(e);
	return n || (n = /* @__PURE__ */ new Set(), Ee.set(e, n), function(e) {
		let t = st.get(e);
		if (!t || !Object.getOwnPropertyDescriptor(e, "value")) {
			let n = Object.getOwnPropertyDescriptor(e, "value"), r = n ?? et(e), i = {
				configurable: !0,
				enumerable: r.enumerable,
				get() {
					return r.get.call(e);
				},
				set(t) {
					r.set.call(e, t), it(e, "write");
				}
			};
			Object.defineProperty(e, "value", i), t = {
				wrapper: i,
				unwrap: () => {
					n ? Object.defineProperty(e, "value", n) : delete e.value;
				}
			}, st.set(e, t);
		}
		let { wrapper: n, unwrap: r } = t, i = () => it(e, "input"), a = (t) => {
			t.target === e.form && X(t, () => it(e, "reset"));
		};
		e.addEventListener("input", i), e.ownerDocument.addEventListener("reset", a, !0), ot.set(e, () => {
			e.removeEventListener("input", i), e.ownerDocument.removeEventListener("reset", a, !0), Object.getOwnPropertyDescriptor(e, "value")?.set === n.set && (r(), st.delete(e));
		});
	}(e)), n.add(t), () => {
		n.delete(t), n.size || (Ee.delete(e), function(e) {
			ot.get(e)?.(), ot.delete(e);
		}(e));
	};
}
var ot = /* @__PURE__ */ new WeakMap(), st = /* @__PURE__ */ new WeakMap();
function ct(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var lt = /* @__PURE__ */ new WeakMap(), ut = /* @__PURE__ */ new WeakMap(), dt = /* @__PURE__ */ new WeakSet();
function ft(e) {
	return e ? lt.get(e)?.internals : void 0;
}
var pt = /* @__PURE__ */ new Map();
function mt(e) {
	if (typeof document > "u") return "";
	if (!pt.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, pt.set(e, t.validationMessage);
	}
	return pt.get(e);
}
var ht = /* @__PURE__ */ new Set(), gt = /* @__PURE__ */ new WeakMap();
function _t(e) {
	let t = gt.get(e);
	return t && e.validationMessage === t.message ? t.flag : void 0;
}
var vt = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password",
	"date",
	"month",
	"week",
	"time",
	"datetime-local",
	"number"
]), yt = /* @__PURE__ */ new WeakSet(), bt = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), xt = (e) => e.filter((e) => e instanceof HTMLInputElement && vt.has(e.type));
function St(e) {
	if (!e) return;
	let t = bt(e);
	t ? t.disabled || t.click() : xt(Array.from(e.elements)).filter((e) => !yt.has(e)).length <= 1 && e.requestSubmit();
}
function Ct(e, t = ["input", "change"]) {
	e && !nt(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
var wt = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function Tt(e, t) {
	let n = [], r = (n) => {
		n.target === e.form && X(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", r, !0), n.push(() => e.ownerDocument.removeEventListener("reset", r, !0));
	let i = () => t.focus();
	return e.addEventListener("focus", i), n.push(() => e.removeEventListener("focus", i)), n.push(en(e, t.disabled)), () => n.forEach((e) => e());
}
var Et = /* @__PURE__ */ new WeakMap();
function en(e, t) {
	let n, r, i = !0, a = () => {
		if (r) {
			r.disconnect();
			for (let t = e.parentElement; t?.closest("fieldset"); t = t.parentElement) r.observe(t, {
				childList: !0,
				attributeFilter: ["disabled"]
			});
		}
		let i = function(e) {
			for (let t = e.parentElement; t; t = t.parentElement) if (t instanceof HTMLFieldSetElement && t.disabled && !t.querySelector(":scope > legend")?.contains(e)) return !0;
			return !1;
		}(e);
		i !== n && t(n = i);
	}, o = () => {
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), Et.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), Et.delete(e);
	};
}
var Z = (e) => e.disabled || e.formDisabled, tn = (e, t) => en(e, (e) => t.set({ formDisabled: e }));
function nn(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), Tt(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !cn(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !cn(n) && r.push(dn(n, () => un(e)));
	}), () => r.forEach((e) => e());
}
function rn(e, t) {
	let n = () => rt(e, t.value());
	n();
	let r = (r) => {
		Te(r) && e.value !== t.value() && (t.autofill?.(e.value), n());
	};
	e.addEventListener("change", r);
	let i = [
		t.subscribe(n),
		Tt(e, {
			...t,
			write: n
		}),
		() => e.removeEventListener("change", r)
	];
	return () => i.forEach((e) => e());
}
function an(e, t) {
	let n = lt.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var on = 0, sn = (e) => `${e}-control`;
function cn(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || lt.has(e);
}
function ln(e, t = e) {
	return ft(e) ? dn(t, () => un(e), e) : () => {};
}
function un(e) {
	let t = [], n = e.closest("label");
	return n?.control === e && t.push(n), e.id && e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach((r) => {
		r !== n && r.control === e && t.push(r);
	}), t.sort(Se);
}
function dn(e, t, n = e) {
	let r, i = () => {
		let n = e.getAttribute("aria-labelledby");
		if (e.hasAttribute("aria-label") || n !== null && n !== r) return;
		let i = t();
		for (let e of i) e.id ||= `ui-sdk-label-${++on}`;
		let a = i.map((e) => e.id).join(" ");
		a ? (r = a, n !== a && e.setAttribute("aria-labelledby", a)) : (r !== void 0 && e.removeAttribute("aria-labelledby"), r = void 0);
	};
	return queueMicrotask(i), n.addEventListener("focusin", i), () => n.removeEventListener("focusin", i);
}
// node_modules/@ui-sdk/core/dist/foundation/forms/control.js
var fn = "[data-slot=\"slider\"],[data-slot=\"color-picker\"],[data-slot=\"date-input\"],[data-slot=\"time-input\"],input:not([type=\"hidden\"]):not([aria-hidden=\"true\"]),select,textarea,[data-slot=\"checkbox-group\"],[role=\"checkbox\"],[role=\"switch\"],[role=\"radiogroup\"],[role=\"radio\"],[role=\"combobox\"],[role=\"slider\"],[role=\"spinbutton\"],[role=\"textbox\"],[role=\"listbox\"],[data-slot=\"file-input-trigger\"]", pn = (e) => e.matches("[data-slot=\"slider\"]") && !e.querySelector("[data-slot=\"slider-thumb\"][data-index=\"1\"]"), mn = (e) => e.matches(fn) && !pn(e);
function hn(e, t = () => !0) {
	if (mn(e)) return e;
	for (let n of Array.from(e.querySelectorAll(fn))) if (t(n) && !pn(n)) return n;
}
// node_modules/@ui-sdk/core/dist/components/field/field-control.js
var gn = [
	"valueMissing",
	"typeMismatch",
	"patternMismatch",
	"tooLong",
	"tooShort",
	"rangeUnderflow",
	"rangeOverflow",
	"stepMismatch",
	"badInput",
	"customError"
], _n = {
	valid: !0,
	flags: {},
	message: ""
};
function vn(e) {
	return Array.from(e.querySelectorAll("*")).filter((t) => (t instanceof HTMLInputElement || t instanceof HTMLSelectElement || t instanceof HTMLTextAreaElement || !!ft(t) || !!t.constructor.formAssociated && "validity" in t) && t.type !== "hidden" && t.closest("[data-slot=\"field\"]") === e);
}
function yn(e) {
	let t = ft(e) ?? e;
	return {
		willValidate: t.willValidate,
		validity: t.validity,
		message: t.validationMessage
	};
}
var bn = (e) => e.hasAttribute("required") || e.getAttribute("aria-required") === "true", 
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
xn = /* @__PURE__ */ new WeakSet();
function Sn(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || xn.has(e) || xn.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var Cn = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function wn(e, t) {
	return Tn(e, t, void 0);
}
function Tn(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(Cn(e) && Cn(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			if (e.length !== t.length || xn.has(e) || xn.has(t)) return !1;
			for (let n = 0; n < e.length; n++) if (!Tn(e[n], t[n], i)) return !1;
			return !0;
		}
		let n = Object.keys(e);
		if (n.length !== Object.keys(t).length) return !1;
		for (let r of n) if (!(r in t) || !Tn(e[r], t[r], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
var En = /* @__PURE__ */ new WeakMap();
function er(e, t, n) {
	return tr(En.get(e).skipping, t, n);
}
function tr(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var nr = (e) => En.get(e).state(), rr = (e) => En.get(e).renders(), ir = (e, t) => {
	En.set(e, En.get(t));
}, ar = (e) => En.get(e).touch(), 
// node_modules/@ui-sdk/core/dist/foundation/kernel/selects.js
or = (e) => typeof e == "object" && !!e && !Array.isArray(e), sr = /* @__PURE__ */ new WeakMap();
function cr(e) {
	let t = sr.get(e);
	if (t) return t;
	let n = {
		selectors: /* @__PURE__ */ new Map(),
		selecting: /* @__PURE__ */ new Map()
	};
	return sr.set(e, n), e.setFanout((t, r, i) => {
		let a = e.get();
		for (let e of t) {
			let t = n.selecting.get(e);
			if (!t) continue;
			let o = (t) => n.selectors.get(`${String(e)}:${t}`)?.forEach(i), s = r[e];
			for (let [n, r] of t) n(s, a[e], o) === !0 && r.forEach(i);
		}
	}), n;
}
function lr(e) {
	let t = Object.entries(e).filter(([, e]) => or(e) || typeof e == "function" || e.length > 0), n = (e, t) => or(e) ? e.values(t) : typeof e == "function" ? e(t) : e, r = (e, r) => {
		let i = yr(e, r);
		return t.map(([e, t]) => [e, n(t, i)]);
	};
	return {
		reading(t, r) {
			let i = yr(t, r);
			return new Map(Object.entries(e).flatMap(([e, t]) => or(t) ? [] : [[e, n(t, i)]]));
		},
		selection(e, t) {
			let n = r(e, t);
			return n.length ? JSON.stringify(n) : "";
		},
		subscribe(t, n, i) {
			let a = [er(t.store, e, n)];
			for (let [o, s] of r(t, i)) {
				let r = e[o], i = or(r) ? r.moved : fr;
				a.push(...s.map((e) => ur(t.store, o, e, n, i))), i !== fr && a.push(dr(t.store, o, i, n));
			}
			return () => a.forEach((e) => e());
		}
	};
}
function ur(e, t, n, r, i = fr) {
	let a = dr(e, t, i, () => {}), o = tr(cr(e).selectors, `${String(t)}:${n}`, r);
	return () => {
		o(), a();
	};
}
function dr(e, t, n, r) {
	let { selecting: i } = cr(e), a = i.get(t);
	a || i.set(t, a = /* @__PURE__ */ new Map());
	let o = tr(a, n, r);
	return () => {
		o(), !a.size && i.get(t) === a && i.delete(t);
	};
}
function fr(e, t, n) {
	if (e == null ? e = gr(t, e) : t ??= gr(e, t), pr(e) && pr(t)) {
		for (let r in e) Object.hasOwn(t, r) && Object.is(e[r], t[r]) || n(r);
		for (let r in t) Object.hasOwn(e, r) || n(r);
		return;
	}
	if (!Array.isArray(e) || !Array.isArray(t)) return [e, t].forEach(n);
	let r = 0, i = 0;
	for (; r < e.length && e[r] === t[r];) r++;
	for (; i < e.length - r && i < t.length - r && e[e.length - 1 - i] === t[t.length - 1 - i];) i++;
	for (let a of [e, t]) for (let e = r; e < a.length - i; e++) n(a[e]);
}
var pr = (e) => !!e && Object.getPrototypeOf(e) === Object.prototype, mr = [], hr = {}, gr = (e, t) => Array.isArray(e) ? mr : pr(e) ? hr : t, 
// node_modules/@ui-sdk/core/dist/foundation/kernel/part.js
_r = (e) => e.owner, vr = (e) => _r(e).slots[e.slot], yr = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), br = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function xr(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => Sr(t)), t.released.push(e);
	};
}
function Sr(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function Cr(e, t = e.props, n = e.store.get()) {
	let r = vr(e), i = yr(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = _r(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), hi(e, l);
}
var wr = /* @__PURE__ */ new Set([
	"aria-label",
	"aria-labelledby",
	"aria-description",
	"title",
	"autocomplete",
	"autocapitalize",
	"autocorrect",
	"spellcheck",
	"inputmode",
	"enterkeyhint"
]), Tr = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function Er(e, t = e.props, n = e.store.get()) {
	return vr(e).state?.(n, yr(e, t)) ?? {};
}
function ei(e, t = e.props, n = e.store.get()) {
	return vr(e).present?.(n, yr(e, t)) ?? !0;
}
var ti = (e) => e.leases > 0;
function ni(e, t = e.props) {
	return hi(e, vr(e).live?.read(e.store.get(), yr(e, t)) ?? {});
}
var ri = (e) => vr(e).direct?.names, ii = (e, t = e.props) => vr(e).selects?.selection(e, t) ?? "", ai = {};
function oi(e, t, n = e.props) {
	let r = vr(e).selects, i = [xr(e), r ? r.subscribe(e, t, n) : er(e.store, ai, t)];
	return () => i.forEach((e) => e());
}
function si(e) {
	let { on: t, press: n } = vr(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || yi(t) || (_r(e).sleeping?.wake(), i(t, br(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (_r(e).sleeping?.wake(), n(br(e), t));
	}), r;
}
function ci(e) {
	e.propsListeners?.forEach((e) => e());
}
function li(e, t) {
	let n = e.propsListeners ??= /* @__PURE__ */ new Set();
	return n.add(t), () => {
		n.delete(t);
	};
}
var ui = /* @__PURE__ */ new WeakMap();
function di(e, t, n = { by: "core" }) {
	var r, i;
	let a = e, { parts: o } = a.owner, s = `${e.slot}:${e.key}`;
	!e.el && (o.get(s) ?? a) === a && (o.delete(s), o.set(s, a));
	let c = {};
	e.el = t, a.binding = c;
	let l = [xr(a)];
	r = vr(e), (i = ui.get(r)) === void 0 && (i = !!r.attrs && "hidden" in r.attrs(e.store.get(), yr(e, e.props)), ui.set(r, i)), i && u(t.ownerDocument);
	for (let [r, i] of Object.entries(si(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && l.push(p(t, r, i));
	let d = vr(e);
	d.live && l.push(d.live.attach(e, t)), n.by === "framework" && d.direct && l.push(d.direct.attach(e, t));
	let f = d.asleep?.(t, e);
	f && l.push(f);
	let m = () => {
		let n = d.bind?.(t, e);
		n && l.push(n);
	}, { sleeping: h } = a.owner;
	return h && d.bind ? (h.binds.add(m), l.push(() => h.binds.delete(m))) : m(), d.attrs && typeof MutationObserver < "u" && l.push(function(e, t) {
		(t.hasAttribute("id") || e.own !== void 0) && gi(e);
		let n = new MutationObserver(() => gi(e));
		return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
	}(a, t)), () => {
		l.forEach((e) => e()), a.binding === c && (e.el = a.binding = void 0, a.own !== void 0 && gi(a));
	};
}
function fi(e, t) {
	if (e.ref) return e.ref;
	let n = null, r = () => {};
	return e.ref = (i) => {
		i !== n && (r(), n = i, r = i ? di(e, i, t) : () => {});
	};
}
var pi = [
	"aria-activedescendant",
	"aria-controls",
	"aria-describedby",
	"aria-details",
	"aria-errormessage",
	"aria-flowto",
	"aria-labelledby",
	"aria-owns",
	"for",
	"headers"
], mi = (e) => vr(e).attrs?.(e.store.get(), yr(e, {
	...e.props,
	id: void 0
})).id;
function hi(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !pi.some((e) => t[e])) return t;
	let r = function(e, t) {
		let n = rr(t);
		if (e.aliases?.version === n) return e.aliases.map;
		let r = /* @__PURE__ */ new Map();
		for (let t of e.named) {
			let e = mi(t);
			e !== void 0 && e !== t.own && r.set(e, t.own);
		}
		return e.aliases = {
			version: n,
			map: r
		}, r;
	}(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of pi) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function gi(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), be(() => function(e, t) {
		let n = e.unread;
		e.unread = void 0;
		let r = e.renamed === !0;
		e.renamed = void 0;
		for (let e of n) r = vi(e, e.el && _i(e.el)) || r;
		r && ar(t);
	}(t, e.store))), t.unread.add(e);
}
var _i = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function vi(e, t) {
	let n = mi(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function yi(e) {
	return (e.type === "keydown" || e.type === "keyup") && s(e);
}
// node_modules/@ui-sdk/core/dist/components/field/field-attrs.js
function bi(e, t) {
	let n = t.shown(), r = t.invalid();
	return {
		disabled: t.disabled(),
		required: e.required,
		focused: e.focused,
		invalid: n && r,
		valid: e.external === void 0 && n && !r
	};
}
function xi(e, t) {
	let { disabled: n, required: r, focused: i, invalid: a, valid: o } = bi(e, t);
	return {
		"data-disabled": n ? "" : void 0,
		"data-required": r ? "" : void 0,
		"data-focused": i ? "" : void 0,
		"data-invalid": a ? "" : void 0,
		"data-valid": o ? "" : void 0
	};
}
function Si(e, t, n) {
	return typeof n.match == "boolean" ? n.match : t.disabled() || !t.shown() || !t.invalid() ? !1 : typeof n.match != "string" || e.external === void 0 && !!e.validity.flags[n.match];
}
function Ci(e, t) {
	return e.bound ? e : {
		labels: [`${t.id}-label`],
		descriptions: [`${t.id}-description`],
		errors: Si(e, t, {}) ? [`${t.id}-error`] : []
	};
}
function wi(e, t, n, r) {
	let { invalid: i } = bi(e, t), { labels: a, descriptions: o, errors: s } = Ci(e, t), c = [
		n.describedBy,
		...o,
		...s
	].filter(Boolean), l = n.id ?? r, u = e.namedByContent && a.length ? [...a, l] : a;
	return {
		id: l,
		"aria-labelledby": u.length ? u.join(" ") : void 0,
		"aria-describedby": c.length ? c.join(" ") : void 0,
		"aria-invalid": i ? "true" : void 0,
		disabled: e.disabled ? "" : void 0,
		...xi(e, t)
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var Ti = /* @__PURE__ */ new WeakMap(), Ei, ea = !1, ta = 0, na = () => ta > 0;
function ra(e) {
	Ei && Ei.starts.push(e);
}
function ia(e) {
	let t = Ti.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function aa(e) {
	let t = Ti.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var oa = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), sa = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach"), ca = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attached");
function la(e, t) {
	e?.[oa]?.(t);
}
function ua(e, t) {
	e?.[sa]?.(t);
}
var da = (e) => typeof e == "string" && /^[a-z]/.test(e) && !/^(internal|then|toJSON)$/.test(e) && !(e in {});
function fa() {
	let e, t = /* @__PURE__ */ new Map(), n = (t) => t === "internal" ? void 0 : e?.[t], r = (r) => {
		let i = t.get(r);
		return i || (i = (...t) => {
			let i = n(r);
			if (typeof i == "function") return i.apply(e, t);
		}, t.set(r, i), i);
	}, i = (t) => {
		if (!e) return da(t) ? r(t) : void 0;
		let i = n(t);
		return typeof i == "function" ? r(t) : i;
	}, a = (t) => t !== "internal" && !!e && Object.hasOwn(e, t);
	return new Proxy(/* @__PURE__ */ Object.create(null), {
		get(t, n) {
			return n === oa ? (t) => {
				e = t;
			} : n === ca ? e !== void 0 : n === sa ? (t) => {
				e === t && (e = void 0);
			} : i(n);
		},
		has: (e, t) => a(t),
		ownKeys: () => e ? Reflect.ownKeys(e).filter(a) : [],
		getOwnPropertyDescriptor: (e, t) => a(t) ? {
			value: i(t),
			enumerable: !0,
			configurable: !0
		} : void 0
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
var pa = /* @__PURE__ */ new WeakMap();
function ma(e, t) {
	let n = pa.get(e);
	n || pa.set(e, n = []), n.push(t);
}
function ha(e, t, n) {
	ma(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function ga(e, t, n, { live: r = !0 } = {}) {
	let { store: i } = e;
	ma(i, {
		from: "state",
		keys: t,
		derive: n
	}), i.subscribe((e) => {
		if (e && !r) return;
		let t = n(i.get());
		t && i.set(t);
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var _a = [
	"escape-key",
	"outside-press",
	"focus-out",
	"window-blur",
	"back",
	"swipe"
], va = /* @__PURE__ */ new Set([
	"image-load",
	"image-error",
	"imperative",
	"item-removed",
	"unmount",
	"reset",
	"restore",
	"timeout",
	"resize",
	"page-hide"
]), ya;
function ba(e, t) {
	if (ya === "agent") return ya;
	if (va.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && ya ? ya : e;
	}
	return ya ?? "programmatic";
}
function xa(e, t) {
	let n = ya;
	ya = e;
	try {
		return t();
	} finally {
		ya = n;
	}
}
function Sa(e, t, n = !0) {
	if (!n) return {
		...e,
		source: t
	};
	let r = !1;
	return {
		...e,
		source: t,
		cancel: () => {
			r = !0;
		},
		get canceled() {
			return r;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var Ca = {}, wa = /* @__PURE__ */ new Set(), Ta = /* @__PURE__ */ new WeakMap();
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function Ea(e) {
	let t = e.slots((e) => e), n = e.name, r = e.label ?? n, i = (i) => {
		let a = i, o = i.id, s = function(e, t) {
			let n = e, r = 0, i = 0, a, o, s = !1, c, l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d, f = {
				get() {
					return c ?? p();
				},
				set(e, r = !1) {
					if (a && !r && !s) {
						let t = p();
						if (t !== n) {
							let n = { ...t };
							for (let t in e) delete n[t];
							f.set(n, !0);
						}
					}
					let i = [];
					for (let t in e) Sn(n[t], e[t]) || i.push(t);
					if (!i.length) return;
					let o = n;
					n = {
						...n,
						...e
					}, m(i, o, i.every((e) => t.includes(e)), r);
				},
				subscribe(e) {
					return l.add(e), () => {
						l.delete(e);
					};
				},
				setFanout(e) {
					d = e;
				},
				follow(e) {
					a = e;
				},
				view(e, t) {
					let n = c;
					c = e;
					try {
						return t();
					} finally {
						c = n;
					}
				}
			};
			function p() {
				if (!a || s) return n;
				s = !0;
				let e;
				try {
					e = a(n);
				} finally {
					s = !1;
				}
				if (!e) return n;
				if (o?.state === n && o.over === e) return o.result;
				let t = n;
				for (let r in e) if (!Sn(n[r], e[r])) {
					t = {
						...n,
						...e
					};
					break;
				}
				return o = {
					state: n,
					over: e,
					result: t
				}, t;
			}
			function m(e, t, n, a) {
				n || r++, a || i++;
				let o = (t) => t(n, a, e);
				l.forEach(o);
				for (let [t, n] of u) (!e.length || e.some((e) => !Object.hasOwn(t, e))) && n.forEach(o);
				d?.(e, t, o);
			}
			return En.set(f, {
				state: () => n,
				renders: () => r,
				writes: () => i,
				touch: () => m([], n, !1, !1),
				skipping: u
			}), f;
		}({
			...e.state(a),
			...e.sync?.(a)
		}, e.live ?? []), c = [], l = [], u = Object.create(t), d = /* @__PURE__ */ new Set(), f = {
			name: n,
			label: r,
			slots: u,
			parts: /* @__PURE__ */ new Map(),
			released: []
		}, { parts: p } = f;
		function m(e = {}) {
			return e.id ?? (e.value == null ? "" : String(e.value));
		}
		let h, g = {
			id: o,
			label: r,
			store: s,
			options: () => a,
			onOptions: (e) => l.push(e),
			onDestroy: (e) => c.push(e),
			parts: () => p.values(),
			element: function(e, t) {
				if (t === void 0) {
					for (let t of p.values()) if (t.slot === e && t.el?.isConnected) return t.el;
					return;
				}
				let n = p.get(`${e}:${t}`)?.el;
				return n?.isConnected ? n : void 0;
			},
			props: (e, t = "") => {
				let n = h?.[e];
				return n && m(n) === t ? n : p.get(`${e}:${t}`)?.props;
			}
		}, _;
		function v() {
			_ = e.api(g), function(e, t) {
				let n = e.options().controller, r = !1;
				ra(() => (r = !0, la(n, t), () => {
					r = !1, ua(n, t);
				})), e.onOptions(({ controller: e }) => {
					e !== n && (ua(n, t), n = e, r && la(e, t));
				});
			}(g, _);
		}
		function y() {
			let { sleeping: e } = f;
			if (e) {
				f.sleeping = void 0, function(e, t) {
					let n = Ei, r = { starts: [] };
					Ei = r;
					try {
						t();
					} finally {
						Ei = n;
					}
					let i = Ti.get(e);
					if (i) {
						i.starts.push(...r.starts);
						for (let e of i.stops ? r.starts : []) {
							let t = e();
							t && i.stops.push(t);
						}
					}
				}(S, v);
				for (let t of [...e.binds]) t();
			}
		}
		e.asleep?.(a) ? f.sleeping = {
			wake: y,
			binds: /* @__PURE__ */ new Set()
		} : v();
		let b = !1, x = (t, n) => function(e, t, n, r) {
			let i = pa.get(e);
			if (!i) return n;
			let a = n ?? {};
			for (let o of i) {
				if (!n && o.from === "state") continue;
				let i = {
					...r,
					...a
				}, s = o.from === "state" ? e.view(i, () => o.derive(i)) : o.derive(a, r, t);
				a = { ...a };
				for (let e of o.keys) s && e in s ? a[e] = s[e] : o.from === "state" && (a[e] = i[e]);
			}
			return n || Object.keys(a).length ? a : void 0;
		}(s, t, e.sync?.(t), n), S = {
			types: void 0,
			name: n,
			id: o,
			get: s.get,
			subscribe: s.subscribe,
			get api() {
				return y(), _;
			},
			part: function(e, t = {}, n = !1) {
				let r = m(t), i = `${e}:${r}`, a = p.get(i);
				if (!a) p.set(i, a = {
					slot: e,
					key: r,
					id: o,
					get api() {
						return _;
					},
					store: s,
					props: t,
					el: void 0,
					owner: f,
					leases: 0
				}), n && function(e) {
					let { owner: t } = e;
					t.released.length || queueMicrotask(() => Sr(t)), t.released.push(e);
				}(a);
				else if (n) return a;
				return a.props = t, ci(a), a;
			},
			use: function(e) {
				d.has(e) || (d.add(e), Object.assign(u, e.slots), y(), e.extend?.(_));
			},
			preview(e) {
				let t = x({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!Sn(n[e], t[e])) return {
					...n,
					...t
				};
			},
			view(e, t, n) {
				let r = h;
				h = n;
				try {
					return s.view(e, t);
				} finally {
					h = r;
				}
			},
			setOptions(t) {
				let n = nr(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, f.sleeping && !e.asleep(a) && y();
				let r = x(a, n), i;
				{
					for (let e of l) i = e(a, r) ?? i;
					let e = nr(s) === n ? r : x(a, nr(s));
					e && xa(i, () => s.set(e, !0));
				}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = nr(s), i) => {
					if (i) return x({
						...i,
						id: o
					}, r);
					if (b) return n;
					let a = e();
					return (t?.options !== a || t.state !== r) && (t = {
						options: a,
						state: r
					}, n = x({
						...a,
						id: o
					}, r)), n;
				};
				return s.follow(r), r;
			},
			destroy() {
				b || (b = !0, function(e) {
					aa(e), Ti.delete(e);
				}(S), function(e) {
					ta++;
					try {
						e();
					} finally {
						ta--;
					}
				}(() => c.forEach((e) => e())));
			}
		};
		return ir(S, s), function(e, t, n) {
			let r, i, a = () => {
				r?.(), r = void 0, i && wa.delete(i), i = void 0;
			};
			ra(() => {
				if (Ca.add) r = Ca.add(e, t, n);
				else if (typeof document < "u" && (wa.add(i = new WeakRef(e)), Ta.set(e, () => r = Ca.add?.(e, t, n)), wa.size % 1e3 == 0)) for (let e of wa) e.deref() || wa.delete(e);
				return a;
			});
		}(S, p, e), S;
	}, a = (e) => function(e) {
		let t = Ei, n = { starts: [] };
		Ei = n;
		let r;
		try {
			r = e();
		} finally {
			Ei = t;
		}
		return Ti.set(r, n), t ? t.starts.push(() => (ia(r), () => aa(r))) : !ea && typeof document < "u" && ia(r), r;
	}(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var eo = /* @__PURE__ */ new WeakMap();
function to(e) {
	let t = eo.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, eo.set(e, t);
	}
	return t;
}
var no = (e) => rr(e);
// node_modules/@ui-sdk/core/dist/components/field/field-set.js
function ro(e, t) {
	let n = e.id, r = t(n);
	if (typeof MutationObserver > "u") return () => r();
	let i = new MutationObserver(() => {
		e.id !== n && (n = e.id, r(), r = t(n));
	});
	return i.observe(e, { attributeFilter: ["id"] }), () => {
		i.disconnect(), r();
	};
}
// node_modules/@ui-sdk/core/dist/components/field/field.js
var io = (e) => e === null ? void 0 : e === "" || e === "true" || e !== "false" && e, ao = (e) => (t) => t.closest("[data-slot=\"field\"]") === e, oo = function(e) {
	let { id: t, store: n, element: r, parts: i } = e, a, o = () => n.get().external ?? n.get().revealed, s = () => n.get().disabled || n.get().formDisabled, c = () => n.get().external ?? !n.get().validity.valid, l = () => {
		let e = n.get();
		for (let t of i()) if (t.slot === "error" && ti(t) && t.el?.isConnected !== !1 && Si(e, v, t.props)) return !0;
		return !1;
	}, u, d = (e, n) => {
		let r = u ?? [...i()].find((t) => t.slot === "error" && t.props.id === void 0 && Si(e, v, t.props))?.key;
		return !n || r === n ? `${t}-error` : `${t}-error-${n}`;
	}, f = [], m = !0, h;
	function g() {
		m = !0, clearTimeout(h), h = setTimeout(() => m = !1);
	}
	function _(e) {
		f = e;
		let t = _n;
		for (let n of e) {
			let { willValidate: e, validity: r, message: i } = yn(n);
			if (!e || r.valid) continue;
			let a = {};
			for (let e of gn) r[e] && (a[e] = !0);
			let o = _t(n);
			o && a.customError && (delete a.customError, a[o] = !0), t = {
				valid: !1,
				flags: a,
				message: i
			};
			break;
		}
		let r = e.some(bn);
		r !== n.get().required && n.set({ required: r });
		let i = n.get().validity;
		(i.valid !== t.valid || i.message !== t.message || gn.some((e) => !!i.flags[e] != !!t.flags[e])) && n.set({ validity: t });
	}
	let v = {
		id: t,
		shown: o,
		disabled: s,
		invalid: c,
		control: () => r("control") ?? (a ? hn(a, ao(a)) : void 0),
		activate(e) {
			let t = v.control();
			t && !s() && function(e, t) {
				let n = e.getAttribute("role"), r = n === "checkbox" || n === "switch" || n === "radio" || e instanceof HTMLInputElement && (e.type === "checkbox" || e.type === "radio"), i = e instanceof HTMLButtonElement && !n;
				r || i || n === "radiogroup" ? e.click() : n === "group" ? (e.querySelector("input:not([type='hidden'])") ?? e.querySelector("[tabindex=\"0\"]"))?.focus() : e.focus(), t?.preventDefault();
			}(t, e);
		},
		internal: {
			errorId: d,
			descriptionId: (e) => function(e, t, n) {
				let r = [...e].find((e) => e.slot === "description")?.key;
				return !n || r === n ? `${t}-description` : `${t}-description-${n}`;
			}(i(), t, e),
			bindRoot(e) {
				return a = e, function(e) {
					b(), g(), be(() => n.set({ bound: !0 }));
					let t = () => {
						let t = vn(e)[0];
						return ft(t)?.form ?? t?.form ?? e.closest("form");
					}, r = [
						en(e, (e) => n.set({ formDisabled: e })),
						p(e, "focusin", () => n.set({ focused: !0 })),
						p(e, "focusout", (t) => {
							t.relatedTarget instanceof Node && e.contains(t.relatedTarget) || n.set({ focused: !1 });
						})
					], i = (t) => {
						t.target instanceof Node && e.contains(t.target) && b();
					};
					for (let t of ["input", "change"]) e.ownerDocument.addEventListener(t, i), r.push(() => e.ownerDocument.removeEventListener(t, i));
					let a = (r) => {
						let i = r.target;
						g(), n.set({ revealed: !0 }), _(vn(e)), l() ? (r.preventDefault(), function(e, t) {
							let n = t ?? e.ownerDocument;
							dt.has(n) || (dt.add(n), setTimeout(() => dt.delete(n)), function(e) {
								let t = ut.get(e);
								t ? t() : e.focus();
							}(e));
						}(i, t())) : function(e, t) {
							return dt.has(t ?? e.ownerDocument);
						}(i, t()) && r.preventDefault();
					};
					e.addEventListener("invalid", a, !0), r.push(() => e.removeEventListener("invalid", a, !0));
					let o = (r) => {
						r.target === t() && X(r, () => {
							n.set({ revealed: !1 }), _(vn(e));
						});
					};
					e.ownerDocument.addEventListener("reset", o, !0), r.push(() => e.ownerDocument.removeEventListener("reset", o, !0));
					let s = n.get().external;
					if (r.push(n.subscribe(() => {
						let e = n.get().external;
						e === void 0 == (s === void 0) ? s = e : (s = e, n.set({ revealed: !1 }), b());
					})), r.push(function(e) {
						return ht.add(e), () => {
							ht.delete(e);
						};
					}((t) => {
						e.contains(t) && b();
					})), typeof MutationObserver < "u") {
						let t = new MutationObserver((t) => {
							(f.some((t) => !e.contains(t)) || t.some((e) => e.type === "attributes")) && b();
						});
						t.observe(e, {
							subtree: !0,
							childList: !0,
							attributeFilter: [
								"required",
								"aria-required",
								"disabled",
								"pattern"
							]
						}), r.push(() => t.disconnect());
					}
					return () => {
						clearTimeout(h), r.forEach((e) => e());
					};
				}(e);
			},
			register(e, t) {
				let r = !0, i = !1;
				return be(() => {
					r && (i = !0, n.set({ [e]: [...n.get()[e], t] }));
				}), () => {
					r = !1, be(() => {
						let r = n.get()[e], a = r.indexOf(t);
						i && a !== -1 && n.set({ [e]: r.filter((e, t) => t !== a) });
					});
				};
			},
			holdError(e, n) {
				return e.id === `${t}-error` ? (u = n, () => queueMicrotask(() => {
					u === n && !e.isConnected && (u = void 0);
				})) : () => {};
			},
			message: () => n.get().validity.message,
			hasControlPart: () => !!r("control"),
			announce(e) {
				if (typeof MutationObserver > "u") return () => {};
				let t = () => e.textContent?.replace(/\s+/g, " ").trim() ?? "", n = m, r = "", i = () => {
					let i = t();
					i && i !== r && (r = i, n || Promise.resolve().then(() => ip).then(({ announce: t }) => e.isConnected && t(i, { doc: e.ownerDocument }), () => {}));
				}, a = setTimeout(() => {
					n && (r = t()), n = !1, i();
				}), o = new MutationObserver(i);
				return o.observe(e, {
					childList: !0,
					characterData: !0,
					subtree: !0
				}), () => {
					clearTimeout(a), o.disconnect();
				};
			},
			adopt(e) {
				let t = e instanceof HTMLButtonElement && !e.hasAttribute("role");
				be(() => n.set({
					controlId: e.id || null,
					labelable: cn(e) && !t,
					namedByContent: t
				}));
			}
		}
	}, y = !1, b = () => {
		y || (y = !0, queueMicrotask(() => {
			y = !1, a && _(vn(a));
		}));
	};
	return v;
}, so = /* @__PURE__ */ Ea({
	name: "field",
	options: {
		name: "string",
		disabled: "boolean",
		invalid: "boolean"
	},
	state: (e) => ({
		disabled: !!e.disabled,
		name: e.name,
		external: e.invalid,
		focused: !1,
		revealed: !1,
		formDisabled: !1,
		validity: _n,
		labels: [],
		descriptions: [],
		errors: [],
		bound: !1,
		controlId: null,
		labelable: !0,
		namedByContent: !1,
		required: !1
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		name: e.name,
		external: e.invalid
	}),
	api: (e) => oo(e),
	slots: (e) => ({
		root: e({
			state: (e, { api: t }) => bi(e, t),
			attrs: (e, { api: t }) => xi(e, t),
			bind: (e, { api: t, store: n }) => {
				let r = [t.internal.bindRoot(e)];
				return t.internal.hasControlPart() || r.push(function(e, t, n) {
					let r, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o, s = () => {
						let s = r;
						if (!s || !e.contains(s) || t.internal.hasControlPart()) return;
						let c = n.get(), l = (s.getAttribute("aria-describedby") ?? "").split(/\s+/).filter((e) => e && !a.has(e)).join(" "), { id: u, ...d } = wi(c, t, {
							id: s.id,
							describedBy: l
						}, sn(t.id)), { descriptions: f, errors: p } = Ci(c, t);
						a = /* @__PURE__ */ new Set([...f, ...p]);
						let m = /* @__PURE__ */ new Map();
						for (let [e, t] of Object.entries(d)) {
							if (t === void 0) {
								i.has(e) && s.removeAttribute(e);
								continue;
							}
							let n = s.getAttribute(e);
							(e !== "aria-labelledby" || n === null || n === i.get(e) || Tr(n)) && (m.set(e, t), n !== t && s.setAttribute(e, t));
						}
						i = m;
						let h = c.name, g = function(e, t) {
							for (let n = e; n && n !== t; n = n.parentElement) if (ft(n)) return n;
							return e.matches("input, select, textarea") ? e : void 0;
						}(s, e), _ = g?.getAttribute("name");
						g && (_ == null || o?.el === g && _ === o.name) && (h ? g.setAttribute("name", h) : _ != null && g.removeAttribute("name"), o = {
							el: g,
							name: h
						});
					}, c = (e) => {
						e.id ||= sn(t.id), t.internal.adopt(e);
					}, l = typeof MutationObserver > "u" ? void 0 : new MutationObserver((e) => {
						r && e.some((e) => e.attributeName === "id") && c(r), s();
					}), u = () => {
						if (t.internal.hasControlPart()) return;
						let e = t.control();
						e !== r && e !== void 0 && (r = e, a = /* @__PURE__ */ new Set(), c(e), l?.disconnect(), l?.observe(e, { attributeFilter: ["aria-describedby", "id"] }), s());
					};
					queueMicrotask(u);
					let d = n.subscribe(() => {
						u(), s();
					}), f = typeof MutationObserver > "u" ? void 0 : new MutationObserver(u);
					return f?.observe(e, {
						childList: !0,
						subtree: !0
					}), () => {
						d(), f?.disconnect(), l?.disconnect();
					};
				}(e, t, n)), () => r.forEach((e) => e());
			}
		}),
		label: e({
			props: { id: "string" },
			state: (e, { api: t }) => bi(e, t),
			attrs: (e, { id: t, props: n, api: r }) => ({
				id: n.id ?? `${t}-label`,
				for: e.labelable ? e.controlId ?? sn(t) : void 0,
				...xi(e, r)
			}),
			press({ api: e, el: t }, n) {
				t instanceof HTMLLabelElement && t.control || e.activate(n);
			},
			bind: (e, { api: t }) => ro(e, (e) => t.internal.register("labels", e))
		}),
		description: e({
			props: {
				id: "string",
				value: {
					kind: "string",
					from: "field"
				}
			},
			state: (e, { api: t }) => bi(e, t),
			attrs: (e, { key: t, props: n, api: r }) => ({
				id: n.id ?? r.internal.descriptionId(t),
				...xi(e, r)
			}),
			bind: (e, { api: t }) => ro(e, (e) => t.internal.register("descriptions", e))
		}),
		error: e({
			props: {
				id: "id",
				match: io,
				value: {
					kind: "string",
					from: "field"
				}
			},
			present: (e, { props: t, api: n }) => Si(e, n, t),
			state: (e, { api: t }) => ({
				...bi(e, t),
				message: e.validity.message
			}),
			attrs: (e, { id: t, key: n, props: r, api: i }) => ({
				id: r.id ?? i.internal.errorId(e, n),
				...xi(e, i)
			}),
			bind: (e, { api: t, key: n }) => {
				let r = ro(e, (e) => t.internal.register("errors", e)), i = t.internal.holdError(e, n), a = t.internal.announce(e);
				return () => {
					r(), i(), a();
				};
			}
		}),
		control: e({
			props: {
				id: "string",
				describedBy: "string"
			},
			state: (e, { api: t }) => bi(e, t),
			attrs: (e, { id: t, props: n, api: r }) => wi(e, r, n, sn(t)),
			bind: (e, { api: t }) => (t.internal.adopt(e), () => {})
		})
	}),
	agent: { shown: (e) => !!e.errors.length }
}), 
// node_modules/@ui-sdk/core/dist/foundation/platform/platform.js
co = G();
function lo() {
	return l && typeof HTMLElement.prototype.showPopover == "function";
}
function uo(e = document) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
}
function fo(e) {
	let t = [e], n = e;
	for (; n;) {
		let e = n.assignedSlot ?? n.parentNode ?? n.host;
		e && e !== n.parentNode && t.push(e), n = e;
	}
	return t;
}
function po(e, t) {
	return fo(t).some((t) => e.contains(t));
}
var mo;
// node_modules/@ui-sdk/core/dist/foundation/text/locale.js
function ho(e) {
	try {
		return Intl.getCanonicalLocales(e ? e.split(/[.@]/)[0].replaceAll("_", "-") : [])[0];
	} catch {}
}
function go() {
	if (typeof navigator < "u") return ho(navigator.languages?.[0] ?? navigator.language);
}
function _o(e, t) {
	let n = () => t(function(e) {
		if (typeof document < "u") return ho((e ?? document.documentElement).closest("[lang]")?.getAttribute("lang")) ?? go();
	}(e) ?? null);
	e.isConnected ? n() : queueMicrotask(n);
}
var vo = (e) => e.locale ?? e.pageLocale ?? "en-US", 
// node_modules/@ui-sdk/core/dist/foundation/text/match.js
yo = "abcdefghijklmnopqrstuvwxyz", bo = /\p{Diacritic}/gu, xo = /\p{Script=Latin}/u, So = /^[\u0000-\u007f]*$/, Co = /^(tr|az|lt)\b/i, wo, To = !1, Eo = (e) => (wo ||= (!To && typeof window < "u" && (To = !0, window.addEventListener("languagechange", () => wo = void 0)), function(e) {
	let t = new Intl.Collator(e, {
		sensitivity: "base",
		usage: "search"
	}), n = Co.test(e ?? "") ? (t) => t.toLocaleLowerCase(e) : (e) => e.toLowerCase(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	function a(e) {
		let i = r.get(e);
		if (i !== void 0) return i;
		let a = n(e);
		if (e < "") return r.set(e, a), a;
		let o = n(e.normalize("NFD").replace(bo, ""));
		return o.length === e.length && o !== a && t.compare(e, o) === 0 ? i = o : xo.test(e) && (i = [...yo].find((n) => t.compare(e, n) === 0)), i ??= a.length === e.length ? a : e, r.set(e, i), i;
	}
	return {
		locale: e,
		fold: function(e) {
			let t = i.get(e);
			if (t !== void 0) return t;
			if (So.test(e)) t = n(e);
			else {
				t = "";
				for (let n of e) t += a(n);
			}
			return i.size > 5e4 && i.clear(), i.set(e, t), t;
		}
	};
}(go()))).fold(e);
function es(e) {
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return t;
}
var ts = /* @__PURE__ */ new Set([
	" ",
	"-",
	"_",
	"/",
	".",
	":",
	",",
	"(",
	")",
	"[",
	"]",
	"@",
	"#"
]), ns = (e, t) => t === 0 || ts.has(e[t - 1]), 
// node_modules/@ui-sdk/core/dist/foundation/text/typeahead.js
rs = (e) => Eo(e).trim();
function is(e) {
	return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function as(e, t) {
	return t.length === 1 ? e + 1 : Math.max(e, 0);
}
function os(e = 500) {
	let t = "", n = "", r = !1, i;
	function a() {
		t = "", n = "", r = !1, clearTimeout(i);
	}
	function o(e, t, n) {
		let r = e.length;
		for (let i = 0; i < r; i++) {
			let a = ((n + i) % r + r) % r;
			if (rs(e[a]).startsWith(t)) return a;
		}
		return -1;
	}
	return Object.assign(function(s, c, l) {
		if (s.length !== 1 || s === " " && !t) return -1;
		clearTimeout(i), i = setTimeout(a, e);
		let u = rs(s) || s;
		if (r = u === n && (r || t.length === 1), n = u, t += u, r) {
			let e = o(c, t, Math.max(l, 0));
			return e === -1 ? o(c, u, as(l, u)) : e;
		}
		return o(c, t, as(l, t));
	}, {
		reset: a,
		active: () => t.length > 0
	});
}
// node_modules/@ui-sdk/core/dist/foundation/focus/collection.js
var ss = (e, t) => e === "horizontal" || e === "vertical" ? e : t;
function cs(e, t, n) {
	if (t === "both") return ls(e, n) ?? (e === "Home" ? "first" : e === "End" ? "last" : void 0);
	let r = t === "vertical" ? "ArrowDown" : n ? "ArrowLeft" : "ArrowRight", i = t === "vertical" ? "ArrowUp" : n ? "ArrowRight" : "ArrowLeft";
	if (e === r) return 1;
	if (e === i) return -1;
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
function ls(e, t) {
	if (e === "ArrowDown" || e === (t ? "ArrowLeft" : "ArrowRight")) return 1;
	if (e === "ArrowUp" || e === (t ? "ArrowRight" : "ArrowLeft")) return -1;
}
function us(e, t = null) {
	let n = e.filter((e) => e.focusable);
	if (t !== null && n.some((e) => e.key === t)) return t;
	let r = n.filter((e) => !e.disabled);
	return (r.find((e) => e.preferred) ?? r[0] ?? n[0])?.key ?? null;
}
function ds(e, t, n, r) {
	if (t === "first") return 0;
	if (t === "last") return n - 1;
	let i = e + t;
	return r ? (i % n + n) % n : Math.max(0, Math.min(n - 1, i));
}
function fs(e, t, n, r, i = 0, a = 0) {
	return n - i < e ? Math.max(0, n - i) : n + r + a > e + t ? Math.max(0, n + r + a - t) : e;
}
function ps(e) {
	return typeof e == "string" ? {
		value: e,
		label: e
	} : e;
}
var ms = (e) => typeof e == "object" && "type" in e && e.type === "group", hs = (e) => typeof e == "object" && "type" in e && e.type === "separator";
function gs(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		if (!hs(e)) {
			if (ms(e)) for (let i of e.items) n.push(_s(ps(i), t, `group-${r}`));
			else n.push(_s(ps(e), t));
		}
	}), n;
}
function _s(e, t, n) {
	return {
		key: t(e.value),
		value: e.value,
		label: e.label,
		keywords: e.keywords,
		disabled: !!e.disabled,
		group: n
	};
}
function vs(e, t) {
	for (let n = e.parentElement; n; n = n.parentElement) {
		let r = getComputedStyle(n);
		if (/(auto|scroll)/.test(r.overflowY) && n.scrollHeight > n.clientHeight) {
			let t = e.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientTop + n.scrollTop, i = parseFloat(r.scrollPaddingTop) || 0, a = parseFloat(r.scrollPaddingBottom) || 0, o = fs(n.scrollTop, n.clientHeight, t, e.offsetHeight, i, a), s = Math.min(o, n.scrollHeight - n.clientHeight);
			s !== n.scrollTop && (n.scrollTop = s);
			return;
		}
		if (n === t) return;
	}
}
function ys(e, t, n) {
	if (n === !1 || n === void 0 || !t.trim()) return 1;
	if (typeof n == "function") {
		let r = n(e, t);
		return typeof r == "number" ? Math.max(0, r) : +!!r;
	}
	return +!![e.label, ...e.keywords ?? []].some((e) => (
	// node_modules/@ui-sdk/core/dist/foundation/lists/listbox.js
	function(e, t, n) {
		let r = Eo(t.trim());
		if (!r) return !0;
		let i = Eo(e);
		return n === "startsWith" ? i.startsWith(r, es(i)) : i.includes(r);
	})(e, t, n));
}
function bs(e, t, n) {
	return ys(e, t, n) > 0;
}
var xs = (e, t) => t.score - e.score, Ss = {
	data: function(e, t, n, { rank: r = !1 } = {}) {
		if (n === !1 || n === void 0 || !t.trim()) return e;
		if (r) return function(e, t, n) {
			let r = [], i, a = (e, t) => {
				r.push({
					entry: e,
					score: t,
					separator: r.length ? i : void 0
				}), i = void 0;
			};
			for (let r of e) {
				if (hs(r)) {
					i = r;
					continue;
				}
				if (ms(r)) {
					let e = [];
					for (let i of r.items) {
						let r = ys(ps(i), t, n);
						r > 0 && e.push({
							entry: i,
							score: r
						});
					}
					if (!e.length) continue;
					e.sort(xs), a({
						...r,
						items: e.map((e) => e.entry)
					}, e[0].score);
					continue;
				}
				let e = ys(ps(r), t, n);
				e > 0 && a(r, e);
			}
			let o = [...r].sort(xs);
			return o.some((e, t) => e !== r[t]) ? o.map((e) => e.entry) : r.flatMap((e) => e.separator ? [e.separator, e.entry] : [e.entry]);
		}(e, t, n);
		let i = [], a, o = (e) => {
			a && i.length && i.push(a), a = void 0, i.push(e);
		};
		for (let r of e) if (hs(r)) a = r;
		else if (ms(r)) {
			let e = r.items.filter((e) => bs(ps(e), t, n));
			e.length && o({
				...r,
				items: e
			});
		} else bs(ps(r), t, n) && o(r);
		return i;
	},
	matches: bs
};
function Cs(e, { apple: t }) {
	let { key: n } = e;
	if (n === "ArrowDown") return e.metaKey ? "last" : 1;
	if (n === "ArrowUp") return e.metaKey ? "first" : -1;
	if (n === "PageDown") return 10;
	if (n === "PageUp") return -10;
	let r = t && e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey;
	if (r && n === "n") return 1;
	if (r && n === "p") return -1;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/attrs.js
function ws(e) {
	return {
		"data-open": e ? "" : void 0,
		"data-closed": e ? void 0 : ""
	};
}
function Ts(e) {
	return e.replace(/[\s%]/g, encodeURIComponent);
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layers.js
var Es = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.layers@2")] ??= {
	stack: [],
	listening: /* @__PURE__ */ new Map()
};
function ec() {
	return Es.persistent ??= /* @__PURE__ */ new Set();
}
function tc(e) {
	return nc().some((t) => (t.order ?? 0) > e);
}
function nc() {
	return Es.stack.filter((e) => e.active());
}
function rc() {
	return nc();
}
function ic(e, t, n) {
	return ac(e, fo(t), n);
}
function ac(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : nc().some((r) => r.parent === e && ac(r, t, n));
}
function oc(e, t) {
	return ic(e, t);
}
function sc(e) {
	let t = fo(e);
	return nc().reverse().find((e) => t.some((t) => e.contains(t)));
}
function cc() {
	return Es.closed;
}
function lc(e) {
	return e.el?.ownerDocument ?? document;
}
function uc(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || s(t)) return;
	let r = nc().filter((t) => lc(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (Es.escapeAt = performance.now(), r.onEscape(t));
}
function dc(e) {
	Es.pushed = (Es.pushed ?? 0) + 1, e.order = Es.pushed, Es.stack.push(e);
	let t = function(e) {
		let t = e.defaultView;
		if (!t) return () => {};
		let n = Es.listening.get(e);
		n || Es.listening.set(e, n = {
			layers: 0,
			stop: function(e, t) {
				let n = !1, r, i;
				function a(e, t, n) {
					let r = [], i = !1;
					if (function(e) {
						for (let t of ec()) if (po(t, e)) return !0;
						return !1;
					}(t)) return {
						dismissed: r,
						consume: i
					};
					for (let a of [...Es.stack].reverse()) if (a.active()) {
						if (ic(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
					} else if (a.exiting?.()) {
						if (ic(a, t, e)) break;
						if (a.modal === !1) continue;
						a.overBackdrop?.(n.x, n.y) && (i = !0);
						break;
					}
					return {
						dismissed: r,
						consume: i
					};
				}
				function o(e, t, n) {
					let { dismissed: r, consume: i } = a(e, t, n);
					for (let t of r) t.onOutsidePress?.(e);
					return i;
				}
				let s = p(t, "pointerdown", (e) => {
					n = !1;
					let t = e.composedPath()[0];
					if (e.pointerType === "touch") {
						r = {
							x: e.clientX,
							y: e.clientY,
							target: t
						};
						return;
					}
					if (r = void 0, i = void 0, function(e, t) {
						if (!(t instanceof Element)) return !1;
						if (t === t.ownerDocument.documentElement) return e.clientX >= t.clientWidth || e.clientY >= t.clientHeight;
						if (t.clientWidth === 0 && t.clientHeight === 0) return !1;
						let n = t.getBoundingClientRect(), r = getComputedStyle(t);
						return (
						// node_modules/@ui-sdk/core/dist/foundation/platform/scrollbar.js
						function(e, t) {
							let { x: n, y: r } = e, { borders: i } = t, a = n >= i.left && n < t.width - i.right && r >= i.top && r < t.height - i.bottom, o = n >= t.clientLeft && n < t.clientLeft + t.clientWidth && r >= t.clientTop && r < t.clientTop + t.clientHeight;
							return a && !o;
						})({
							x: e.clientX - n.left,
							y: e.clientY - n.top
						}, {
							width: n.width,
							height: n.height,
							clientLeft: t.clientLeft,
							clientTop: t.clientTop,
							clientWidth: t.clientWidth,
							clientHeight: t.clientHeight,
							borders: {
								top: parseFloat(r.borderTopWidth) || 0,
								right: parseFloat(r.borderRightWidth) || 0,
								bottom: parseFloat(r.borderBottomWidth) || 0,
								left: parseFloat(r.borderLeftWidth) || 0
							}
						});
					}(e, t)) return;
					let o = {
						x: e.clientX,
						y: e.clientY
					}, { dismissed: s, consume: c } = a(e, t, o);
					if (s[0]?.outsidePress === "click") {
						if (e.button !== 0) return;
						i = {
							layer: s[0],
							target: t,
							point: o
						}, c && (e.preventDefault(), n = !0);
					} else {
						c && (e.preventDefault(), n = !0);
						for (let t of s) t.onOutsidePress?.(e);
					}
				}, { capture: !0 }), c = p(t, "pointerup", (e) => {
					let t = i;
					i = void 0, t && t.layer.active() && (ic(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
				}, { capture: !0 }), l = p(t, "click", (e) => {
					if (n && e.detail) {
						n = !1, e.preventDefault(), e.stopPropagation();
						return;
					}
					if (n = !1, !r) return;
					let t = r;
					r = void 0, Math.hypot(e.clientX - t.x, e.clientY - t.y) > 10 || o(e, t.target, {
						x: t.x,
						y: t.y
					}) && (e.preventDefault(), e.stopPropagation());
				}, { capture: !0 }), u = p(e, "keydown", (t) => uc(e, t)), d = p(t, "blur", (e) => {
					for (let t of nc().reverse()) t.onBlur?.(e);
				});
				return () => {
					if (s(), c(), u(), d(), !n) return l();
					let e = () => (l(), r(), i()), r = p(t, "pointerdown", e, { capture: !0 }), i = p(t, "click", e, { capture: !0 });
				};
			}(e, t)
		});
		let r = n;
		return r.layers++, () => {
			--r.layers > 0 || (Es.listening.delete(e), r.stop());
		};
	}(lc(e)), n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = Es.stack.indexOf(e);
		r !== -1 && Es.stack.splice(r, 1), t();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/modal.js
var fc = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.modal@2")] ??= {
	holders: /* @__PURE__ */ new WeakMap(),
	thaw: /* @__PURE__ */ new WeakMap(),
	inert: /* @__PURE__ */ new WeakMap()
};
function pc(e = document, t) {
	let n = {}, r = fc.holders.get(e);
	r || fc.holders.set(e, r = /* @__PURE__ */ new Set()), r.size || fc.thaw.set(e, function(e) {
		var t, n, r;
		let { scroller: i, gutter: o, padding: s } = hc.get(e) ?? (t = e.defaultView ?? window, n = function(e, t) {
			let { body: n, documentElement: r } = e;
			return !n || t.getComputedStyle(r).overflowY === "visible" ? r : /auto|scroll/.test(t.getComputedStyle(n).overflowY) ? n : r;
		}(e, t), r = t.getComputedStyle(n), {
			scroller: n,
			gutter: function(e, t, n, r) {
				if (e === t.documentElement) return n.innerWidth - e.clientWidth;
				let i = (parseFloat(r.borderLeftWidth) || 0) + (parseFloat(r.borderRightWidth) || 0);
				return e.offsetWidth - e.clientWidth - i;
			}(n, e, t, r),
			padding: parseFloat(r.paddingRight) || 0
		}), c = mc({
			scrollbar: o,
			gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
			padding: s
		}), l = Object.entries(c).map(([e, t]) => a(i, e, t));
		return o > 0 && l.push(a(e.documentElement, "--scrollbar-width", `${o}px`)), () => l.forEach((e) => e());
	}(e)), r.add(n);
	let o = t && d() ? function(e) {
		let t = e.ownerDocument, n = t.defaultView ?? window;
		i(t, "ui-sdk-scroll-guard", _c);
		let r = !e.hasAttribute("data-scroll-guard");
		r && e.setAttribute("data-scroll-guard", "");
		let a = "browser", o = p(t, "touchstart", (e) => {
			var r;
			let i = e.target instanceof Element ? e.target : null;
			a = (r = {
				fingers: e.touches.length,
				zoomed: (n.visualViewport?.scale ?? 1) !== 1,
				scroller: !!i && function(e, t) {
					let { body: n, documentElement: r } = e.ownerDocument;
					for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (gc(i, t)) return !0;
					return !1;
				}(i, n),
				slider: !!i?.closest("input[type=\"range\"]"),
				selecting: t.getSelection()?.type === "Range"
			}).fingers > 1 || r.zoomed ? "browser" : r.scroller || r.slider || r.selecting ? "element" : "page";
		}, {
			capture: !0,
			passive: !0
		}), s = p(t, "touchmove", (e) => {
			a === "page" && e.cancelable && e.preventDefault();
		}, { passive: !1 });
		return () => {
			o(), s(), r && e.removeAttribute("data-scroll-guard");
		};
	}(t) : void 0;
	return () => {
		r.delete(n) && (o?.(), r.size || (fc.thaw.get(e)?.(), fc.thaw.delete(e)));
	};
}
function mc({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
var hc = /* @__PURE__ */ new WeakMap();
function gc(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
var _c = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function vc(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function yc(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll("[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output")),
		...[...ec()].filter((e) => e.isConnected)
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = vc(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = vc(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
		if (i.has(e) || !(e instanceof HTMLElement)) continue;
		let t = fc.inert.get(e) ?? (e.inert ? 1e400 : 0);
		t === 0 && (e.inert = !0), t !== 1e400 && fc.inert.set(e, t + 1), a.push(e);
	}
	return () => {
		for (let e of a) {
			let t = fc.inert.get(e);
			t !== void 0 && (t <= 1 ? (e.inert = !1, fc.inert.delete(e)) : fc.inert.set(e, t - 1));
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
var bc = "pointer", xc = !1, Sc = !1, Cc = "mouse", wc = !1, Tc = () => wc = !1, Ec = null, el = () => Ec = null;
function tl(e) {
	(e.key === "Enter" || e.key === " ") && (Ec = e.target, setTimeout(el));
}
function nl(e) {
	tl(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (bc = "keyboard");
}
function rl(e) {
	if (bc = "pointer", !("pointerType" in e)) {
		wc || (Cc = "touch");
		return;
	}
	wc = !0, setTimeout(Tc);
	let t = e.pointerType;
	Cc = ol(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function il() {
	xc || typeof document > "u" || (xc = !0, document.addEventListener("keydown", nl, !0), document.addEventListener("keyup", tl, !0), document.addEventListener("pointerdown", rl, !0), document.addEventListener("touchstart", rl, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function al() {
	xc || Sc || (Sc = !0, queueMicrotask(il));
}
function ol(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
var sl = () => bc === "keyboard" ? "keyboard" : Cc;
function cl(e) {
	if (il(), !e) return sl();
	if (!Te(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return e.detail > 0 ? Cc : Ec && Ec.contains(e.target) ? "keyboard" : "virtual";
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? ol(e) ? "virtual" : t : "button" in e ? Cc : sl();
}
function ll(e, t, n = () => []) {
	let r = t, i, a = (t) => {
		r = t, e.getAttribute("data-modality") !== t && e.setAttribute("data-modality", t);
	};
	a(t);
	let o = (e) => {
		e.metaKey || e.ctrlKey || /^(Meta|Control|Alt|Shift)$/.test(e.key) || a("keyboard");
	}, s = () => a("pointer"), c = (e) => {
		let t = {
			x: e.clientX,
			y: e.clientY
		}, n = i && Math.hypot(t.x - i.x, t.y - i.y) > 2;
		i = t, n && r !== "pointer" && a("pointer");
	}, l = [e, ...n().filter((e) => !!e)];
	for (let e of l) e.addEventListener("keydown", o, !0);
	return e.addEventListener("pointerdown", s, !0), e.addEventListener("pointermove", c, !0), () => {
		for (let e of l) e.removeEventListener("keydown", o, !0);
		e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointermove", c, !0), e.removeAttribute("data-modality");
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-behavior.js
var ul = {
	tab: "close",
	blur: "always",
	outsidePress: "pointerdown",
	shield: !1,
	keepTrigger: !0,
	focusOnMount: !1,
	dismissOnFocusLoss: !0,
	closeWatcher: !1,
	blocking: !1,
	movesFocus: !0
}, dl = (e) => e.trapFocus ? "trap" : "flow", fl = {
	menu: ul,
	select: ul,
	combobox: {
		...ul,
		tab: "native"
	},
	popover: {
		...ul,
		tab: dl,
		blur: "iframe"
	},
	dialog: {
		...ul,
		tab: dl,
		blur: "never",
		outsidePress: "click",
		shield: !0,
		keepTrigger: !1,
		focusOnMount: !0,
		dismissOnFocusLoss: !1,
		closeWatcher: !0,
		blocking: (e) => e.inertAndLock
	},
	tooltip: {
		...ul,
		tab: "native",
		movesFocus: !1
	},
	hoverCard: {
		...ul,
		tab: "flow"
	},
	navigationMenu: {
		...ul,
		tab: "flow",
		blur: "never"
	}
}, 
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
pl = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function ml(e) {
	let t = pl();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function hl(e, t, n = `[data-slot="${e.getAttribute("data-slot")}"]`) {
	return t.target.closest(n) === e;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var gl = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function _l(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : vl(e)).some((e) => e.checked && _l(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function vl(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function yl(e) {
	return Array.from(e.querySelectorAll(gl)).filter(_l);
}
function bl(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(gl) && !i.shadowRoot?.delegatesFocus && _l(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
			if (i.shadowRoot || o.length) {
				let s = [];
				n(i.shadowRoot?.children ?? o, s), r.push({
					index: e,
					stops: [...a, ...t(s)]
				});
			} else r.push({
				index: e,
				stops: a
			}), n(i.children, r);
		}
	}, r = [];
	return n(e.children, r), r.flatMap((e) => e.stops);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/presence.js
var xl = /* @__PURE__ */ new WeakMap();
function Sl(e, t) {
	xl.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(Cl), r = n?.every((t) => wl(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) Cl(t) && !n.some((e) => Tl(t, e)) && t.finish();
	let i, a, o = requestAnimationFrame(() => a = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (i = tu(e, t));
	}));
	return () => {
		cancelAnimationFrame(o), clearTimeout(a), i?.(), e.removeAttribute("data-starting-style");
	};
}
var Cl = (e) => "transitionProperty" in e, wl = (e) => e.effect?.target, Tl = (e, t) => wl(e) === wl(t) && e.transitionProperty === t.transitionProperty;
function El(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function eu(e) {
	let t = (e, t, n = "1") => {
		let r = El(e), i = El(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function tu(e, t) {
	let n = !1, r = e.getAnimations({ subtree: !0 }), i = () => {
		n || (n = !0, clearTimeout(a), t());
	}, a = r.length ? setTimeout(i, Math.max(Math.max(eu(getComputedStyle(e)), eu(getComputedStyle(e, "::backdrop"))), function(e) {
		let t = 0;
		for (let n of e) {
			let e = n.effect?.getComputedTiming(), r = Number(e?.endTime);
			e && Number.isFinite(r) && (t = Math.max(t, r - (Number(e.localTime) || 0)));
		}
		return t;
	}(r)) + 50) : void 0;
	return r.length ? Promise.allSettled(r.map((e) => e.finished)).then(i) : function(e) {
		e();
	}(i), () => {
		n = !0, clearTimeout(a);
	};
}
function nu(e, t) {
	e.toggleAttribute("data-open", t), e.toggleAttribute("data-closed", !t);
}
function ru(e, t) {
	xl.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
	let n = e.hasAttribute("inert");
	e.setAttribute("inert", "");
	let r = e.ownerDocument?.defaultView?.MutationObserver, i = !1, a = r && new r(() => i = !0);
	a?.observe(e, { attributeFilter: ["inert"] });
	let o = 0, s = () => {
		cancelAnimationFrame(o), xl.delete(e), e.removeAttribute("data-ending-style"), i ||= !!a?.takeRecords().length, a?.disconnect(), i || e.toggleAttribute("inert", n);
	}, c = !1, l = tu(e, () => {
		if (!c) return s(), t();
		xl.set(e, s), o = requestAnimationFrame(() => {
			o = requestAnimationFrame(s);
		}), t();
	});
	return c = !0, () => {
		l(), s();
	};
}
var iu = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, au = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function ou(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function su(e, t, n) {
	ha(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function cu(e) {
	return e.isConnected && !e.closest("[inert]");
}
function lu(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function uu() {
	let e = uo();
	return !e || e === e.ownerDocument.body || !cu(e) || e.checkVisibility?.() === !1;
}
function du(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function fu(e) {
	return e.getRootNode().activeElement;
}
var pu = /* @__PURE__ */ new WeakMap(), mu = /* @__PURE__ */ new WeakSet(), hu = /* @__PURE__ */ new WeakMap();
function gu(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || mu.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-value.js
var _u = /* @__PURE__ */ new Map();
function vu(e, { maxLabels: t, getMoreLabel: n } = {}, r = "en-US") {
	if (t === void 0) return e.join(", ");
	let i = e.length > t ? [...e.slice(0, t), (n ?? ((e) => `${e} more`))(e.length - t)] : e;
	if (typeof Intl.ListFormat != "function") return i.join(", ");
	let a = n ? r : "en-US", o = _u.get(a);
	return o || _u.set(a, o = new Intl.ListFormat(a, { type: "conjunction" })), o.format(i);
}
function yu(e) {
	return Array.isArray(e) ? e : e == null ? [] : [e];
}
var 
// node_modules/@ui-sdk/core/dist/foundation/kernel/bound-keys.js
bu = /* @__PURE__ */ new WeakMap();
function xu(e, t) {
	let n = bu.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let r = [t];
	bu.set(e, r), be(() => {
		bu.delete(e);
		let t = {};
		for (let e of r) e(t);
		e.set(t);
	});
}
function Su(e, t, { now: n = !1 } = {}) {
	let r = (r) => n ? e.set({ [t]: r }) : xu(e, (e) => e[t] = r);
	return r(!0), () => r(!1);
}
var Cu = (e, t) => `on${e[0].toUpperCase()}${e.slice(1)}${t}`, 
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
wu = (e, t) => ba(e, t && (() => cl(t)));
function Tu() {
	return al(), wu;
}
function Eu(e, t = Tu()) {
	return function(e, t) {
		let { store: n, options: r } = e, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
		return e.onOptions((e, t) => {
			if (!t) return;
			let n;
			for (let [e, r] of i) e in t && (Sn(t[e], r.value) && (n = r.source), i.delete(e));
			return n;
		}), (s, c, l) => {
			if (o.has(s) && Sn(o.get(s), c)) return !1;
			let u = (a.get(s) ?? 0) + 1;
			a.set(s, u);
			let d = n.get()[s];
			if (Sn(d, c)) return !1;
			let { reason: f, event: p } = l, m = Sa(l, l.source ?? t(f, p));
			m.source;
			let h = r(), g = h[s] !== void 0, _ = o.has(s), v = o.get(s);
			o.set(s, c);
			try {
				xa(m.source, () => {
					let e = Cu(s, "Change"), t = h[e];
					typeof t == "function" && t(c, m);
					let r = a.get(s) !== u;
					m.canceled || g || r || n.set({ [s]: c });
				});
			} finally {
				_ ? o.set(s, v) : o.delete(s);
			}
			return !m.canceled && (Ca.change?.(e.id, s, c, m, d), g && i.set(s, {
				value: c,
				source: m.source
			}), !0);
		};
	}(e, t);
}
function ed(e, t = Tu()) {
	return (n, r, i) => {
		if (na()) return;
		let a = Sa(i, t(i.reason, i.event), !1), o = e.options()[Cu(n, "Commit")];
		o && xa(a.source, () => o(r, a)), Ca.commit?.(e.id, n, r, a);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function td(e, t) {
	return Ce([...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected)).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
var nd = /* @__PURE__ */ new WeakSet(), rd = (e) => (nd.add(e), e), id = /* @__PURE__ */ Symbol("canceled action");
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function ad(e, t) {
	return rd(Promise.resolve({
		reason: e,
		source: wu(e, t)
	}));
}
// node_modules/@ui-sdk/core/dist/foundation/platform/anchoring.js
var od, sd = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
}, cd = /* @__PURE__ */ new WeakMap(), ld = 0;
function ud(e) {
	let t = cd.get(e);
	if (t || (t = `--ui-anchor-${++ld}`, cd.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var dd = /* @__PURE__ */ new Map(), fd = () => {}, pd = fd, md = (e) => dd.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), hd = (e) => dd.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n()), gd = /* @__PURE__ */ new Map();
function _d(e) {
	let t = new AbortController(), n = {
		capture: !0,
		passive: !0,
		signal: t.signal
	};
	for (let t of [
		"scroll",
		"load",
		"transitionstart",
		"animationstart"
	]) e.addEventListener(t, md, n);
	let r = new MutationObserver(hd);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
var vd = (e) => e === "top" || e === "bottom";
function Q(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function yd(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
var bd = (e, t, n = !1) => n && vd(e) && t !== "center" ? t === "start" ? "end" : "start" : t, xd = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function Sd(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: T(r.side, r.rtl)
	}, s = bd(a.side, a.align, a.rtl), c = a.side, l = Q(e, t, c, s, a), u = yd(c, l, t, i, a.collisionPadding);
	if (u > 0) {
		let n = o[c], r = Q(e, t, n, s, a);
		yd(n, r, t, i, a.collisionPadding) < u && (c = n, l = r);
	}
	let d = a.collisionPadding, f = function(e, t, n, r) {
		let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
		return {
			width: Math.max(0, s),
			height: Math.max(0, o)
		};
	}(c, e, i, a);
	if (yd(c, l, t, i, d) > 0 && ((c === "top" || c === "bottom") && t.height && e.height >= t.height ? (l.y = xd(xd(l.y, i.y + d, i.y + i.height - t.height - d), e.y, e.y + e.height - t.height), f.height = Math.max(0, i.height - d * 2)) : (c === "left" || c === "right") && t.width && e.width >= t.width && (l.x = xd(xd(l.x, i.x + d, i.x + i.width - t.width - d), e.x, e.x + e.width - t.width), f.width = Math.max(0, i.width - d * 2))), c === "top" || c === "bottom") {
		let n = xd(l.x, i.x + d, i.x + i.width - t.width - d);
		l.x = n === l.x ? n : xd(n, e.x - t.width, e.x + e.width);
	} else {
		let n = xd(l.y, i.y + d, i.y + i.height - t.height - d);
		l.y = n === l.y ? n : xd(n, e.y - t.height, e.y + e.height);
	}
	return {
		...l,
		side: c,
		align: a.align,
		available: f
	};
}
var Cd = ["--available-height", "--available-width"], wd = !1;
function Td() {
	wd || (wd = !0, ne(() => c(Cd)));
}
function Ed(e) {
	let t = /* @__PURE__ */ new Map(), n = (e, n) => t.get(e) !== n && (t.set(e, n), !0);
	return {
		style(t, r) {
			n(`style:${t}`, r) && e.style.setProperty(t, r);
		},
		attribute(t, r) {
			n(t, r) && (r === null ? e.removeAttribute(t) : e.setAttribute(t, r));
		},
		reset: () => t.clear()
	};
}
var ef = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], tf = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, nf = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join(), rf = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
}, 
// node_modules/@ui-sdk/core/dist/foundation/text/accessible-name.js
af = [
	["button", "button"],
	["a[href]", "link"],
	["input[type=checkbox][switch]", "switch"],
	["input[type=checkbox]", "checkbox"],
	["input[type=radio]", "radio"],
	["input[type=range]", "slider"],
	["dialog", "dialog"],
	["h1, h2, h3, h4, h5, h6", "heading"]
], of = /* @__PURE__ */ new Set([
	"button",
	"cell",
	"checkbox",
	"columnheader",
	"gridcell",
	"heading",
	"link",
	"menuitem",
	"menuitemcheckbox",
	"menuitemradio",
	"option",
	"radio",
	"row",
	"rowheader",
	"switch",
	"tab",
	"treeitem"
]);
function sf(e) {
	if (e.hasAttribute("hidden") || e.getAttribute("aria-hidden") === "true") return !0;
	let t = e.ownerDocument.defaultView?.getComputedStyle(e);
	return t?.display === "none" || t?.visibility === "hidden";
}
function cf(e) {
	return (e.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((t) => t && function(e, t) {
		return e.getRootNode().getElementById?.(t) ?? null;
	}(e, t)).filter((e) => !!e).map((e) => e.getAttribute("aria-label") ?? df(e, !0)).join(" ");
}
function lf(e) {
	return e.localName === "img" ? e.getAttribute("alt") ?? "" : e.localName === "svg" ? [...e.children].find((e) => e.localName === "title")?.textContent ?? "" : "";
}
function uf(e, t, n) {
	if (e.matches("input, select, textarea")) return "";
	let r = !t && cf(e) || e.getAttribute("aria-label")?.trim() || lf(e);
	if (r) return ` ${r} `;
	if (e.localName === "svg") return "";
	let i = df(e, t, n), a = e.getAttribute("title");
	return i || (a ? ` ${a} ` : "");
}
function df(e, t = !1, n = sf(e)) {
	let r = "";
	for (let i of e.childNodes) i.nodeType === Node.TEXT_NODE ? r += i.nodeValue : i.nodeType === Node.ELEMENT_NODE && (n || !sf(i)) && (r += uf(i, t, n));
	return r;
}
var ff = (e) => e.replace(/\s+/g, " ").trim(), pf = (e) => [...e.labels ?? []].map((e) => df(e)).join(" "), mf = [
	cf,
	(e) => e.getAttribute("aria-label") ?? "",
	pf,
	lf,
	(e) => of.has(function(e) {
		return e.getAttribute("role")?.trim().split(/\s+/)[0] || (af.find(([t]) => e.matches(t))?.[1] ?? "");
	}(e)) ? df(e) : "",
	(e) => e.getAttribute("title") ?? ""
];
[...mf.filter((e) => e !== pf)];
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
function hf(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function gf(e, t, n) {
	return {
		side: e.side ?? t.side ?? "bottom",
		align: e.align ?? t.align,
		sideOffset: e.sideOffset ?? t.sideOffset ?? 4,
		alignOffset: e.alignOffset ?? t.alignOffset ?? 0,
		collisionPadding: e.collisionPadding,
		arrow: n,
		arrowPadding: e.arrowPadding
	};
}
var _f = {
	position: function(e, t, n = {}) {
		let r = () => typeof n == "function" ? n() : n;
		c(Cd), Object.assign(t.style, {
			position: "fixed",
			inset: "auto",
			margin: "0",
			left: "0",
			top: "0"
		});
		let i = Ed(t), a = getComputedStyle(t), s, l = "", u = !1, d = !1, f = !1, p = [], m = () => {}, h = !1, g, _ = {
			left: "0",
			top: "0"
		}, v, y = /* @__PURE__ */ new Set();
		function b(e = {
			left: "0",
			top: "0"
		}) {
			g && function(e) {
				let t = cd.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
				n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
			}(g.anchor), g = void 0;
			for (let e of y) i.style(e, "");
			y.clear(), l = "", i.style("inset", "auto"), i.style("margin", "0"), i.style("left", e.left), i.style("top", e.top);
		}
		function x() {
			var n, c;
			if (f) return !1;
			let S = r(), C = {
				side: S.side ?? "bottom",
				align: S.align ?? "start",
				sideOffset: Number(S.sideOffset ?? 4),
				alignOffset: Number(S.alignOffset ?? 0),
				collisionPadding: Number(S.collisionPadding ?? 8)
			}, w = Number(S.arrowPadding ?? 6), E = typeof e == "function" ? e() : e;
			if (!E) return !1;
			let D = "nodeType" in E ? E : void 0, O = D && (
			// node_modules/@ui-sdk/core/dist/foundation/platform/position.js
			function(e) {
				let t = e;
				if (!e.getClientRects().length && (getComputedStyle(e).display !== "contents" || ((t = e.ownerDocument.createRange()).selectNodeContents(e), !t.getClientRects().length))) return;
				let { x: n, y: r, width: i, height: a } = t.getBoundingClientRect();
				return {
					x: n,
					y: r,
					width: i,
					height: a
				};
			})(D);
			if (D && u && (!D.isConnected || !O)) return g && b(_), !1;
			let k = D ? function(e) {
				let t = [];
				for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
				return t;
			}(D) : [];
			(k.length !== p.length || k.some((e, t) => e !== p[t])) && (m(), p = k, m = function(e) {
				let t = [...e];
				for (let e of t) {
					let t = gd.get(e) ?? {
						count: 0,
						stop: _d(e)
					};
					t.count++, gd.set(e, t);
				}
				return () => {
					for (let e of t.splice(0)) {
						let t = gd.get(e);
						--t.count || (t.stop(), gd.delete(e));
					}
				};
			}(k)), d = !D && "getBoundingClientRect" in E;
			let A = function() {
				let e = window.visualViewport;
				return {
					x: e?.offsetLeft ?? 0,
					y: e?.offsetTop ?? 0,
					width: e?.width ?? document.documentElement.clientWidth,
					height: e?.height ?? document.documentElement.clientHeight
				};
			}();
			if (g && (D !== g.anchor || !sd(A)) && b(), h) g && ud(g.anchor);
			else if (h = !0, D && O && function(e, t, n, r, i) {
				if (!(od ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
					"position-anchor: --a",
					"position-try-fallbacks: flip-y",
					"position-visibility: always"
				].every((e) => CSS.supports(e))) || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !sd(i)) return !1;
				let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
				return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
			}(D, O, t, a, A)) g = {
				anchor: D,
				name: ud(D)
			};
			else for (let e of ef) t.style.getPropertyValue(e) && t.style.removeProperty(e);
			let j = !u, M = t.style.transition;
			j && (t.style.transition = "none");
			let N = (n = O ?? E, c = "getBoundingClientRect" in n ? n.getBoundingClientRect() : {
				width: 0,
				height: 0,
				...n
			}, {
				x: c.x,
				y: c.y,
				width: c.width,
				height: c.height,
				left: c.x,
				top: c.y,
				right: c.x + c.width,
				bottom: c.y + c.height
			}), P = {
				width: t.offsetWidth,
				height: t.offsetHeight
			}, F = tf(S), I = F ? {
				width: F.offsetWidth,
				height: F.offsetHeight
			} : void 0, L = [
				N.x,
				N.y,
				N.width,
				N.height,
				P.width,
				P.height,
				A.x,
				A.y,
				A.width,
				A.height,
				I?.width,
				I?.height,
				...Object.values(C),
				w
			].join();
			if (L === l && (!F || F === s?.el)) return !1;
			l = L;
			let R = {
				left: t.clientLeft,
				top: t.clientTop,
				width: t.clientWidth,
				height: t.clientHeight
			}, z = a.direction === "rtl", B = function(e, t) {
				let n = (t) => parseFloat(e.getPropertyValue(t)) || 0, r = (t, r) => e.boxSizing === "border-box" ? 0 : n(`padding-${t}`) + n(`padding-${r}`) + n(`border-${t}-width`) + n(`border-${r}-width`), i = parseFloat(e.width) + r("left", "right"), a = parseFloat(e.height) + r("top", "bottom"), o = {
					width: Math.abs(i - t.width) < 1,
					height: Math.abs(a - t.height) < 1
				};
				return {
					width: o.width ? i : t.width,
					height: o.height ? a : t.height,
					exact: o
				};
			}(a, P);
			if (g) {
				let e = T(C.side, z), t = function(e, t, n, r, i) {
					let { sideOffset: a, alignOffset: s, collisionPadding: c } = r, l = t === "top" || t === "bottom", [u, d] = l ? ["left", "right"] : ["top", "bottom"], f = l ? i.width : i.height, p = n === "start" ? `anchor(${u}) + ${s}px` : n === "end" ? `anchor(${d}) - ${f + s}px` : `anchor(center) - ${f / 2 - s}px`, m = o[t];
					return {
						[m]: `round(anchor(${t}), 1px)`,
						[t]: "auto",
						[`margin-${m}`]: `${a}px`,
						[`margin-${t}`]: `${c}px`,
						[u]: `round(min(max(${p}, min(${c}px, anchor(${d}))), max(100% - ${f + c}px, anchor(${u}) - ${f}px)), 1px)`,
						"position-anchor": e,
						"position-try-fallbacks": l ? "flip-y" : "flip-x",
						"position-visibility": "always"
					};
				}(g.name, e, bd(e, C.align, z), C, B);
				for (let [e, n] of Object.entries(t)) y.add(e), i.style(e, n);
			}
			let V = function(e, t, n) {
				let [r = 0, i = 0] = n.transformOrigin.split(" ").map((e) => parseFloat(e) || 0), a = (e, t) => e ? e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0 : 0, o = n.translate && n.translate !== "none" ? n.translate.split(" ") : [], s = a(o[0], t.width), c = a(o[1], t.height), l = n.rotate && n.rotate !== "none" ? n.rotate.split(" ") : [], [u, d, f] = {
					x: [
						1,
						0,
						0
					],
					y: [
						0,
						1,
						0
					],
					z: [
						0,
						0,
						1
					]
				}[l[0]] ?? (l.length === 4 ? l.slice(0, 3).map(parseFloat) : [
					0,
					0,
					1
				]), p = Math.hypot(u, d, f) || 1, [m, h, g] = [
					u / p,
					d / p,
					f / p
				], _ = l.length ? rf(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
					v + (1 - v) * m * m,
					(1 - v) * m * h - y * g,
					(1 - v) * m * h + y * g,
					v + (1 - v) * h * h
				], [x = 1, S = x] = n.scale && n.scale !== "none" ? n.scale.split(" ").map(parseFloat) : [], C = /^matrix(3d)?\((.*)\)$/.exec(n.transform ?? ""), w = C?.[2].split(",").map(parseFloat) ?? [], [T, E, D, O, k, A, j, M, N] = C ? C[1] ? [
					w[0],
					w[1],
					w[4],
					w[5],
					w[12],
					w[13],
					w[3],
					w[7],
					w[15]
				] : [
					...w,
					0,
					0,
					1
				] : [
					1,
					0,
					0,
					1,
					0,
					0,
					0,
					0,
					1
				], P = (e, t) => {
					let [n, a] = [e - r, t - i], o = j * n + M * a + N || 1, l = x * (T * n + D * a + k) / o, u = S * (E * n + O * a + A) / o;
					return [r + s + b[0] * l + b[1] * u, i + c + b[2] * l + b[3] * u];
				}, F = [
					P(0, 0),
					P(t.width, 0),
					P(0, t.height),
					P(t.width, t.height)
				], I = F.map(([e]) => e), L = F.map(([, e]) => e), R = Math.min(...I), z = Math.min(...L), B = (e, t, n = !1) => t > .01 && Math.abs(e - t) >= (n ? .05 : 1) ? e / t : 1, V = {
					x: B(e.width, Math.max(...I) - R, t.exact?.width),
					y: B(e.height, Math.max(...L) - z, t.exact?.height)
				};
				return {
					x: e.x - V.x * R,
					y: e.y - V.y * z,
					scale: V
				};
			}(t.getBoundingClientRect(), B, a), { scale: H } = V, ee = {
				width: B.width * H.x,
				height: B.height * H.y
			}, te = {
				...C,
				sideOffset: C.sideOffset * (vd(C.side) ? H.y : H.x),
				alignOffset: C.alignOffset * (vd(C.side) ? H.x : H.y),
				rtl: z
			}, ne = {
				x: N.x,
				y: N.y,
				width: N.width,
				height: N.height
			}, U = Sd(ne, ee, A, te), re = v;
			v = ne;
			let ie = (e) => Math.abs(V.x - e.x) <= 1 && Math.abs(V.y - e.y) <= 1;
			if (g) {
				let e = ie(U), n = !e && !!re && ie(Sd(re, ee, A, te));
				if (!e && !n) return b(), t.style.transition = M, x();
				n && (l = ""), _ = {
					left: `${parseFloat(a.left) + parseFloat(a.marginLeft)}px`,
					top: `${parseFloat(a.top) + parseFloat(a.marginTop)}px`
				};
			} else {
				let e = {
					x: V.x - (parseFloat(a.left) || 0) * H.x,
					y: V.y - (parseFloat(a.top) || 0) * H.y
				}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
				i.style("left", `${r((U.x - e.x) / H.x)}px`), i.style("top", `${r((U.y - e.y) / H.y)}px`);
			}
			let ae = vd(U.side) ? H.x : H.y;
			j && (u = !0, a.left, t.style.transition = M), i.attribute("data-side", U.side), i.attribute("data-align", U.align), i.style("--available-height", `${U.available.height / H.y}px`), i.style("--available-width", `${U.available.width / H.x}px`), i.style("--anchor-width", `${N.width / H.x}px`), i.style("--anchor-height", `${N.height / H.y}px`);
			let [oe, W] = function(e, t, n, r, i, a) {
				if (e === "top" || e === "bottom") {
					let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
					return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
				}
				let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
				return [e === "right" ? 0 : i.width, o];
			}(U.side, U.align, z, N, ee, U);
			i.style("--transform-origin", `${Math.round(oe / H.x)}px ${Math.round(W / H.y)}px`);
			let G = {
				x: U.x + R.left * H.x,
				y: U.y + R.top * H.y,
				width: R.width * H.x,
				height: R.height * H.y
			}, se = function(e, t, n, r) {
				let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
				return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
			}(N, G, U.side, w * ae);
			if (i.style("--arrow-offset", `${Math.round(se / ae)}px`), F && I) {
				let e = function(e, t, n, r, i) {
					let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
					return {
						offset: Math.round(l),
						clamped: Math.abs(l - s) > .5
					};
				}(N, {
					...G,
					...ee
				}, {
					width: I.width * H.x,
					height: I.height * H.y
				}, U.side, w * ae), t = Math.round(e.offset / ae);
				s?.el !== F && (s = {
					el: F,
					write: Ed(F)
				});
				let { write: n } = s;
				n.style("position", "absolute"), n.style("left", vd(U.side) ? `${t}px` : ""), n.style("top", vd(U.side) ? "" : `${t}px`), n.attribute("data-side", U.side), n.attribute("data-align", U.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
			}
			return !0;
		}
		let S = 0, C = 0;
		function w() {
			S = 0, ((C = x() ? 0 : C + 1) < 3 || d) && (S = requestAnimationFrame(w));
		}
		function E() {
			C = 0, S ||= requestAnimationFrame(w);
		}
		let D = function(e, t) {
			dd.size || (pd = function() {
				let e = new AbortController(), t = {
					capture: !0,
					passive: !0,
					signal: e.signal
				}, n = [
					[document, [
						"scroll",
						"load",
						"input",
						"pointermove",
						"focusin",
						"transitionstart",
						"animationstart"
					]],
					[window, ["resize"]],
					[window.visualViewport, ["resize", "scroll"]],
					[document.fonts, ["loadingdone"]]
				];
				for (let [e, r] of n) for (let n of r) e?.addEventListener(n, md, t);
				let r = new MutationObserver(hd);
				return r.observe(document, {
					subtree: !0,
					childList: !0,
					attributes: !0,
					characterData: !0
				}), () => {
					e.abort(), r.disconnect();
				};
			}());
			let n = typeof ResizeObserver == "function" ? new ResizeObserver(e) : void 0;
			return t && n?.observe(t), dd.set(e, n && t), () => {
				n?.disconnect(), dd.delete(e), dd.size || (pd(), pd = fd);
			};
		}(E, t), O = setInterval(() => S || x() && E(), 500);
		x(), E();
		let k = () => {
			cancelAnimationFrame(S), clearInterval(O), D(), m(), p = [], f = !0;
		}, A = r(), j = nf(A), M = tf(A);
		return Object.assign(k, {
			follow: function() {
				let e = r(), t = nf(e), n = tf(e);
				(t !== j || n !== M) && (j = t, M = n, E());
			},
			place() {
				u = !1, l = "", i.reset(), s?.write.reset(), x();
			}
		});
	},
	prepare: () => ra(Td),
	anchor: hf,
	options: gf
}, 
// node_modules/@ui-sdk/core/dist/foundation/popups/presentation.js
vf, yf = () => vf ??= import("./sheet-presentation-BRYHQpWt.js"), bf = (e) => l && matchMedia(e).matches, xf = {
	behavior: "select",
	modal: "pointer",
	dismissal: 
	// node_modules/@ui-sdk/core/dist/foundation/popups/dismissal.js
	function(e, t = {}) {
		let n = () => e().dismissible !== !1, r = (t, n) => e().onDismissAttempt?.({
			reason: t,
			event: n
		});
		return {
			allows(e, i) {
				let a = t.refusal?.(e) ?? (function(e) {
					return _a.includes(e);
				}(e) && !n() ? "attempt" : void 0);
				return !a || (a === "attempt" && e !== "focus-out" && e !== "window-blur" && (r(e, i), t.refused?.(e)), !1);
			},
			sheet: {
				dismissible: n,
				onDismissAttempt: (e) => r("swipe", e)
			}
		};
	},
	placement: _f,
	presentation: 
	// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
	function(e, t) {
		let n = e.preset.behavior === "dialog";
		return n && e.store.set({ presentation: "dialog" }), function(e, t, n, r, i) {
			let a = () => {
				let e = n(), t = e === "auto" && bf("(max-width: 640px) and (pointer: coarse)");
				return e === "sheet" || t ? "sheet" : r;
			}, o = () => e.set({ presentation: a() }), s = n();
			return s === "sheet" && o(), l && !vf && (s === "sheet" || s === "auto" && bf("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => yf().then((e) => e.prepareVariables())), {
				open: o,
				resolve: a,
				bind(r, a) {
					let s = t();
					if (n() === "auto" && s.opener() === "initial" && e.get().open && queueMicrotask(o), e.get().presentation !== "sheet") return s.bind(r, a);
					let c, l = !1, u = () => r.hidden ||= !0, d = new MutationObserver(u), f = (e) => {
						d.disconnect(), l || (c = e());
					};
					yf().then(({ presentSheet: e }) => f(() => e(r, s, {
						...i?.sheet,
						...a
					})), () => f(() => s.bind(r, a))), u(), d.observe(r, { attributeFilter: ["hidden"] });
					let p = ml(r);
					return () => {
						l = !0, d.disconnect(), p(), c?.();
					};
				}
			};
		}(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
	}
}, 
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-listing.js
Sf = {}, 
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-parts.js
Cf = [], wf = [
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"ctrl+n",
	"ctrl+p"
], Tf = (e) => Z(e) || e.readOnly, Ef = (e) => ({
	"data-disabled": Z(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function ep(e, { api: t, key: n, props: r }) {
	return t.internal.listbox.register(n, e, () => {
		let e = t.internal.itemProps(n) ?? r;
		return {
			value: e.value,
			label: e.label,
			keywords: e.keywords,
			disabled: e.disabled,
			group: e.group,
			index: e.index
		};
	});
}
function tp(e, { api: t, key: n, props: r }) {
	let i = ep(e, {
		api: t,
		key: n,
		props: r
	});
	return t.internal.selection.isSelected(n, r.value) && t.internal.selection.queueLabels(), i;
}
function np({ focusOnSelfClick: e }) {
	return {
		attrs: (e) => ({
			...Ef(e),
			...ws(e.open)
		}),
		bind: (t, n) => rp(t, n, { focusOnSelfClick: e })
	};
}
function rp(e, { api: t, store: n }, { focusOnSelfClick: r }) {
	let { selection: i } = t.internal, a = an(e, {
		value: () => {
			let e = i.keys();
			return n.get().multiple ? e : e[0] ?? null;
		},
		name: () => n.get().name,
		state: () => JSON.stringify(i.keys()),
		restore: t.internal.restore,
		valueMissing: () => n.get().required && i.keys().length === 0,
		message: () => mt("select"),
		anchor: t.internal.controlElement,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), o = () => {};
	queueMicrotask(() => {
		let n = t.internal.controlElement();
		n && (o = ln(e, n));
	});
	let s = (n) => {
		n.target === e && t.focus();
	};
	return r && e.addEventListener("click", s), () => {
		a(), o(), e.removeEventListener("click", s);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/announce.js
var ip = /* @__PURE__ */ r({ announce: () => sp }), ap = /* @__PURE__ */ new WeakMap(), op = {};
function sp(e, { priority: t = "polite", doc: n = typeof document > "u" ? void 0 : document } = {}) {
	if (!e || !n?.body) return;
	let r = function(e, t) {
		let n = ap.get(e);
		n || ap.set(e, n = {});
		let r = n[t];
		if (r?.isConnected) return r;
		let i = e.createElement("div");
		return i.setAttribute("role", t === "assertive" ? "alert" : "status"), i.setAttribute("aria-live", t), i.setAttribute("aria-atomic", "true"), i.setAttribute("data-ui-sdk-announcer", t === "assertive" ? "assertive" : ""), i.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap", e.body.append(i), n[t] = i, i;
	}(n, t);
	r.textContent = "", clearTimeout(op[t]), op[t] = setTimeout(() => {
		r.textContent = e;
	}, 100);
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-search.js
function cp(e) {
	return e.type === "removed" ? `${e.label} removed` : e.loading ? "Loading" : e.count ? e.count === 1 ? "1 result" : `${e.count} results` : "No results";
}
function lp({ store: e, query: t, count: n, loading: r, shown: i, silent: a, announcement: o }) {
	let s, c = t(), l = r(), u = !1, d = () => {
		if (s = void 0, !i() || a() || !t().trim()) return;
		let e = {
			type: "results",
			count: n(),
			query: t(),
			loading: r()
		}, c = (o() ?? cp)(e);
		c && sp(c), u = e.loading;
	};
	e.subscribe(() => {
		let e = t(), n = r(), i = e !== c, a = l && !n && u;
		c = e, l = n, (i || a) && (clearTimeout(s), s = setTimeout(d, 500));
	});
}
function up({ count: e, status: t, onLoadMore: n }) {
	let r = -1;
	function i() {
		let i = n(), a = t();
		i && a !== "loading" && (e() !== r || a === "error") && (r = e(), i());
	}
	return {
		reached: i,
		bind: function(e) {
			let t = (e) => {
				let t = e.target;
				t instanceof HTMLElement && t.scrollTop + t.clientHeight >= t.scrollHeight - 40 && i();
			};
			return e.addEventListener("scroll", t, {
				capture: !0,
				passive: !0
			}), () => e.removeEventListener("scroll", t, { capture: !0 });
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-keys.js
var dp = "\0select-all", fp = (e) => e.startsWith(dp), 
// node_modules/@ui-sdk/core/dist/foundation/focus/press-keeps-focus.js
pp = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
function mp(e, { el: t }) {
	let n = e.target.closest(pp);
	(!n || n.contains(t ?? null)) && e.preventDefault();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
function hp(e) {
	return {
		read: e,
		attach(e, t) {
			let n = `live:${e.id}`, r = () => bp(t, ni(e), n);
			r();
			let i = oi(e, r);
			return () => {
				i(), bp(t, {}, n);
			};
		}
	};
}
function gp(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return {
		names: e,
		attach: (n, r) => {
			let i = Cr(n), a = t.get(r) ?? /* @__PURE__ */ new Map();
			t.set(r, a);
			for (let [e, t] of a) i[e] === void 0 && r.getAttribute(e) === t && r.removeAttribute(e);
			a.clear();
			let o = () => {
				let t = Cr(n);
				for (let n of e) {
					let e = t[n];
					if (e === void 0) {
						i[n] !== void 0 && r.getAttribute(n) === i[n] && r.removeAttribute(n);
						continue;
					}
					let o = r.getAttribute(n);
					o !== e && (wr.has(n) && o !== null && o !== i[n] || (r.setAttribute(n, e), a.set(n, e)));
				}
				i = t;
			};
			return o(), oi(n, o);
		}
	};
}
var _p = /* @__PURE__ */ new WeakMap(), vp = /* @__PURE__ */ new WeakMap(), yp;
function bp(e, t, n = "render") {
	{
		let r = yp;
		yp = e;
		try {
			xp(e, t, n, !1);
		} finally {
			yp = r;
		}
	}
}
function xp(e, t, n, r) {
	let i = _p.get(e) ?? {}, a = i[n] ?? /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = t.style === void 0 ? [] : function(e) {
		let t = [];
		for (let n of e.split(";")) {
			let e = n.indexOf(":");
			e > 0 && t.push([n.slice(0, e).trim(), n.slice(e + 1).trim()]);
		}
		return t;
	}(t.style);
	for (let [e, t] of s) o.set(`style:${e}`, t);
	for (let [e, n] of Object.entries(t)) n !== void 0 && e !== "style" && o.set(e, n);
	let c = o.has("id") || a.has("id") ? e.getAttribute("id") : null, l = function(e, t, n) {
		return e === null || e === t[n]?.get("id") ? !1 : !e.startsWith("ui-sdk-") || Object.values(t).some((t) => t.get("id") === e);
	}(c, i, n);
	l && o.delete("id");
	let u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map();
	for (let t of /* @__PURE__ */ new Set([...o.keys(), ...a.keys()])) {
		if (!wr.has(t)) continue;
		let n = e.getAttribute(t);
		d.set(t, n), n === null || n === o.get(t) || t === "aria-labelledby" && Tr(n) || Object.values(i).some((e) => e.get(t) === n) || u.add(t);
	}
	for (let e of u) o.delete(e);
	for (let t of a.keys()) {
		if (o.has(t) || u.has(t) || t === "id" && l) continue;
		if (t.startsWith("style:")) {
			e.style.removeProperty(t.slice(6));
			continue;
		}
		if (!r) {
			e.removeAttribute(t), Sp(e, n, t, null);
			continue;
		}
		let i = e.getAttribute(t);
		if (i !== a.get(t)) continue;
		let s = vp.get(e)?.[n]?.get(t);
		s === void 0 ? e.removeAttribute(t) : i !== s && e.setAttribute(t, s);
	}
	for (let [t, n] of s) e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
	for (let [r, i] of Object.entries(t)) {
		if (i === void 0 || !o.has(r)) continue;
		let t = r === "id" ? c : d.has(r) ? d.get(r) : e.getAttribute(r);
		t !== (a.get(r) ?? null) && Sp(e, n, r, t), t !== i && (r === "value" && wp(e) && e.value !== i && (e.value = i), e.setAttribute(r, i));
	}
	i[n] = o, _p.set(e, i), r && delete vp.get(e)?.[n];
}
function Sp(e, t, n, r) {
	let i = r == null || n === "id" ? void 0 : pi.includes(n) ? Cp(r) : r;
	if (i === void 0) {
		vp.get(e)?.[t]?.delete(n);
		return;
	}
	let a = vp.get(e);
	a || vp.set(e, a = {}), (a[t] ??= /* @__PURE__ */ new Map()).set(n, i);
}
var Cp = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0, wp = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function Tp(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function Ep(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function em(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function tm(e, t) {
	Te(e) ? xa("keyboard", () => t.click()) : t.click();
}
function nm(e, t) {
	e.target === t && Tp(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || tm(e, t)) : e.key === " " && e.preventDefault());
}
function rm(e, t) {
	e.target === t && e.key === " " && Tp(t) === "other" && tm(e, t);
}
function im({ store: e, listbox: t, selection: n, show: r, hide: i, choose: a, setValue: o, prepare: c, searchElement: l, popupKeyDown: u }) {
	let d = !1;
	function f(r) {
		let i = e.get();
		if (i.multiple || i.readOnly || Z(i)) return !1;
		let a = t.search(r.key, n.keys()[0] ?? null);
		if (!a) return r.key !== " ";
		let s = t.find(a.key) ?? a;
		return t.remember(s.key, s.label, s.value), o(s.value, {
			reason: "list-navigation",
			event: r
		}), !0;
	}
	function m(t, n) {
		let { highlighted: r } = e.get();
		if (t.altKey && t.key === "ArrowDown") return;
		if (t.altKey && t.key === "ArrowUp") return g(t);
		let a = am(t, { field: !1 });
		if (a !== void 0) return h(t, a);
		switch (t.key) {
			case "Tab": return n ? i({
				reason: "focus-out",
				event: t,
				focus: !1
			}) : u(t);
			case "Escape": return u(t);
			case "Enter":
			case " ": return _(t, r);
		}
		is(t) && v(t, r);
	}
	function h(e, n) {
		e.preventDefault(), t.move(n, e);
	}
	function g(t) {
		let { highlighted: n, multiple: r } = e.get();
		t.preventDefault(), n !== null && !r ? a(n, t) : i({
			reason: "item-press",
			event: t
		});
	}
	function _(e, n) {
		if (e.key === " " && t.typing()) {
			if (v(e, n)) return;
			t.resetTyping();
		}
		if (e.preventDefault(), n === null) return;
		let r = t.element(n);
		if (r?.matches("a[href]")) return r.click();
		a(n, e);
	}
	function v(e, n) {
		let r = t.search(e.key, n);
		return r ? (e.preventDefault(), t.highlight(r.key, { event: e }), !0) : !1;
	}
	return {
		onTriggerKeyDown: function(n, i) {
			let { open: a, virtualFocus: o, searchable: s, focusInList: l } = e.get();
			if (a) {
				o && !s && !l && m(n, i);
				return;
			}
			if (n.key === " " && t.typing() && (n.preventDefault(), f(n))) return;
			let u = function(e) {
				if (e === "ArrowDown" || e === "ArrowUp") return "selected";
				if (e === "Home") return "first";
				if (e === "End") return "last";
			}(n.key);
			u ? (n.preventDefault(), r({
				event: n,
				by: "keyboard",
				focus: u
			})) : i?.tagName !== "BUTTON" && (n.key === "Enter" || n.key === " ") ? (n.preventDefault(), r({
				event: n,
				by: "keyboard"
			})) : is(n) && n.key !== " " && (c(), f(n) && n.preventDefault());
		},
		onContentKeyDown: function(n) {
			if (n.target === l()) return function(n) {
				if (s(n)) return;
				let { highlighted: r } = e.get();
				if (n.altKey && n.key === "ArrowUp") return g(n);
				let i = am(n, { field: !0 });
				if (i !== void 0) return h(n, i);
				switch (n.key) {
					case "Tab":
					case "Escape": return u(n);
					case "Enter": return n.preventDefault(), r === null ? void 0 : t.element(r)?.matches("a[href]") ? t.element(r)?.click() : a(r, n);
				}
			}(n);
			m(n);
		},
		pointerPress: function(n, o) {
			d = !0;
			let s = !e.get().open;
			s ? r({
				event: o,
				by: "pointer"
			}) : i({
				reason: "trigger-press",
				event: o
			});
			let c = {
				x: o.clientX,
				y: o.clientY,
				time: performance.now()
			}, l = p(window, "pointerup", (e) => {
				l();
				let r = e.composedPath()[0];
				if (po(n, r) || (d = !1), !s) return;
				let i = performance.now() - c.time >= 200, o = Math.hypot(e.clientX - c.x, e.clientY - c.y) > 4;
				if (!i && !o || po(n, r)) return;
				let u = function(e, t) {
					for (let n of fo(e)) {
						let e = n.closest?.(t);
						if (e) return e;
					}
					return null;
				}(r, "[role=\"option\"]"), f = u && t.entries().find((e) => t.element(e.key) === u);
				f && a(f.key, e);
			});
		},
		consumePressClick() {
			let e = d;
			return d = !1, e;
		}
	};
}
function am(e, { field: t }) {
	return e.key === "PageUp" || !t && e.key === "Home" ? "first" : e.key === "PageDown" || !t && e.key === "End" ? "last" : Cs(e, { apple: mo ??= l && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent) });
}
// node_modules/@ui-sdk/core/dist/components/select/select-api.js
var om = (e) => (e.searchable || e.virtualFocus) && !e.focusInList, 
// node_modules/@ui-sdk/core/dist/components/select/select-parts.js
sm = (e) => yu(e.value).length > 0;
function cm(e, t) {
	return {
		open: e.open,
		disabled: Z(e) || !!t.disabled,
		readOnly: e.readOnly,
		required: e.required,
		placeholder: !sm(e)
	};
}
function lm(e, t, n, r) {
	return {
		highlighted: e.highlighted === t,
		selected: r.internal.selection.isSelected(t, n.value),
		disabled: !!n.disabled
	};
}
function um(e, { api: t }) {
	return {
		open: e.open,
		presentation: e.presentation,
		multiple: e.multiple,
		items: t.internal.listbox.visibleData()?.list ?? Cf,
		status: e.status
	};
}
function dm(e, t, n) {
	if (e.labeled) return { "aria-labelledby": `${t}-label` };
	let r = e.open && e.labeled === !1 ? n.internal.triggerElement() : void 0, i = r && function(e) {
		return function(e, t) {
			for (let n of t) {
				let t = ff(n(e));
				if (t) return t;
			}
			return "";
		}(e, mf);
	}(r) || void 0;
	return {
		"aria-labelledby": i ? void 0 : `${t}-trigger`,
		"aria-label": i
	};
}
var fm = {
	open: [],
	mounted: [],
	value: [],
	initial: [],
	trigger: [],
	prepared: [],
	listed: [],
	labeled: [],
	multiple: [],
	disabled: [],
	readOnly: [],
	required: [],
	name: [],
	form: [],
	autoComplete: [],
	formDisabled: [],
	placeholder: [],
	items: [],
	labels: [],
	icons: [],
	pageLocale: [],
	query: [],
	searchable: [],
	focusInList: [],
	virtualFocus: [],
	status: [],
	mounts: [],
	settled: [],
	presentation: [],
	groupLabels: [],
	payload: [],
	titled: [],
	described: [],
	modal: []
}, 
// node_modules/@ui-sdk/core/dist/components/field/field-outside.js
pm = {
	disabled: !1,
	required: !1,
	focused: !1,
	invalid: !1,
	valid: !1,
	message: ""
}, mm = (e) => ({ "data-slot": `field-${e}` });
// node_modules/@ui-sdk/core/dist/foundation/number/steps.js
function hm(e, t, n) {
	return Math.min(Math.max(e, t), n);
}
function gm(e) {
	if (!Number.isFinite(e) || Number.isInteger(e)) return 0;
	let [t, n] = String(e).toLowerCase().split("e"), r = (t.split(".")[1] ?? "").length;
	return Math.max(0, r - Number(n ?? 0));
}
function _m(e, t) {
	return Number(e.toFixed(Math.min(t, 100)));
}
function vm(e, t) {
	return Number((e / t).toPrecision(15));
}
function ym(e) {
	return Number.isFinite(e.min) ? e.min : 0;
}
function bm(e) {
	return Math.max(gm(e.step), gm(ym(e)));
}
function xm(e) {
	if (!Number.isFinite(e.max) || !(e.step > 0)) return e.max;
	let t = ym(e);
	return _m(t + Math.floor(vm(e.max - t, e.step)) * e.step, bm(e));
}
function Sm(e, t, n = Math.round) {
	if (!(t.step > 0)) return e;
	let r = ym(t);
	return _m(r + n(vm(e - r, t.step)) * t.step, bm(t));
}
function Cm(e, t) {
	return t.step > 0 ? _m(hm(Sm(e, t), t.min, xm(t)), bm(t)) : hm(e, t.min, t.max);
}
function wm(e, t, n) {
	if (!(n.step > 0)) return hm(e + t, n.min, n.max);
	let r = ym(n), i = vm(e - r, n.step);
	return _m(hm(r + ((Number.isInteger(i) ? i : t > 0 ? Math.floor(i) : Math.ceil(i)) + t) * n.step, n.min, xm(n)), bm(n));
}
function Tm(e, t, { snap: n = !0, ease: r } = {}) {
	let i, a = t.snap?.threshold ?? 0;
	if (n && t.snap) for (let n of t.snap.points) Math.abs(n - e) <= a && (i === void 0 || Math.abs(n - e) < Math.abs(i - e)) && (i = n);
	if (i === void 0) return {
		value: Cm(e, t),
		point: void 0
	};
	let o = hm(i, t.min, t.max);
	if (!r || !(a > 0)) return {
		value: o,
		point: o
	};
	let s = 1 - Math.abs(o - e) / a, c = r === !0 ? s : r(s);
	return {
		value: hm(e + (o - e) * c, t.min, t.max),
		point: o
	};
}
// node_modules/@ui-sdk/core/dist/foundation/number/format.js
var Em = /* @__PURE__ */ new Map();
function eh(e, t = {}) {
	let n = `${e ?? ""}|${JSON.stringify(t)}`, r = Em.get(n);
	return r || (r = new Intl.NumberFormat(e, t), Em.set(n, r)), r;
}
var th = /* @__PURE__ */ new WeakMap();
// node_modules/@ui-sdk/core/dist/foundation/number/parse.js
function nh(e) {
	let t = e.split("/").map((e) => e.trim() === "" ? NaN : Number(e));
	return t.every(Number.isFinite) ? t : null;
}
// node_modules/@ui-sdk/react/dist/render-element.js
function rh(e) {
	return !!(e?.isDefaultPrevented?.() ?? e?.defaultPrevented);
}
function ih(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = ah(i, r) : e === "ref" && i ? t.ref = ch(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), rh(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function ah(e, t) {
	if (typeof e != "function" && typeof t != "function") return {
		...e,
		...t
	};
	let n = (e, t) => typeof e == "function" ? e(t) : e;
	return (r) => ({
		...n(e, r),
		...n(t, r)
	});
}
var oh = /* @__PURE__ */ new WeakMap();
function sh(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function ch(e, t) {
	if (!e || !t) return e ?? t;
	let n = oh.get(e);
	n || oh.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [sh(e, n), sh(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : sh(r ? t : e, null));
	}, n.set(t, r)), r;
}
function lh(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) n = t = n._init(n._payload);
	return t;
}
function uh(e, t, n, r = {}) {
	if (typeof t.className == "function" && (t = {
		...t,
		className: t.className(r)
	}), typeof t.style == "function" && (t = {
		...t,
		style: t.style(r)
	}), typeof t.children == "function" && (t = {
		...t,
		children: t.children(r)
	}), typeof n == "function") return n(t, r);
	let i = lh(n);
	return i ? K.cloneElement(i, ih(t, i.props)) : K.createElement(e, t);
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var dh = /* @__PURE__ */ n(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// node_modules/@ui-sdk/react/dist/use-primitive.js
$ = (/* @__PURE__ */ n(((e, t) => {
	t.exports = dh();
})))(), fh = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), ph = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ fh("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, mh = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), hh = /* @__PURE__ */ new Map();
function gh(e) {
	let t = hh.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return hh.size >= 500 && hh.clear(), hh.set(e, t), t;
}
var _h = /* @__PURE__ */ Object.assign(/* @__PURE__ */ fh("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), vh = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(_h)
};
function yh(e, t) {
	let n = `ui-sdk-${K.useId()}`, r = (r = {}) => function(e) {
		let t = ea;
		ea = !0;
		try {
			return e();
		} finally {
			ea = t;
		}
	}(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = K.useState(() => r());
	K.useLayoutEffect(() => ia(i), [i]);
	let o = {
		...t,
		id: n
	}, s = function(e) {
		let t;
		for (let n in e) {
			let r = Sh.get(e[n]);
			r && (t ??= []).push(r);
		}
		return t;
	}(t), c = i.get(), l = Ch(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	K.useLayoutEffect(() => {
		{
			let e = i, t = o, n = u, r = s;
			n && (n.handed = !0);
			let a = xh;
			xh = n;
			try {
				Ch(r, () => e.setOptions(t));
			} finally {
				xh = a;
			}
		}
	});
	let d = K.useRef({
		mounted: 0,
		destroyed: !1
	});
	K.useEffect(() => {
		let n = d.current;
		return n.mounted++, ig.delete(i), rg?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(function(e, t, n) {
			let r = to(e).options, i = t.get(), a = {};
			for (let e in i) {
				let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
				t in r && n[e] === void 0 && (a[t] = i[e]);
			}
			return a;
		}(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				aa(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				tg.has(i) ? ng(i) ? function(e, t) {
					ig.set(e, t), ag ??= setInterval(() => {
						for (let [e, t] of ig) ng(e) || (ig.delete(e), t());
						ig.size || (clearInterval(ag), ag = void 0);
					}, 1e3);
				}(i, e) : e() : rg?.register(n, i, n);
			});
		};
	}, [i]), K.useEffect(() => function() {
		for (let e of J) J.delete(e), e();
	}());
	let f = K.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return Eh(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = wh(f, {});
	return bh.set(p, u), p;
}
var bh = /* @__PURE__ */ new WeakMap(), xh, Sh = /* @__PURE__ */ new WeakMap();
function Ch(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => eg(t, e);
	}
	return n();
}
function wh(e, t) {
	let n = Object.defineProperties({}, {
		...Object.getOwnPropertyDescriptors(e),
		...Object.getOwnPropertyDescriptors(t),
		state: {
			get: () => Eh(n),
			enumerable: !0
		}
	}), r = bh.get(e);
	return r && bh.set(n, r), n;
}
function Th(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return eg(e, (e) => sg(i, i.props, r, e));
}
function Eh(e) {
	let { instance: t } = e, n = t.get(), r = bh.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = Ch(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function eg(e, t, n) {
	let r = Eh(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var tg = /* @__PURE__ */ new WeakMap(), ng = (e) => !!tg.get(e)?.isConnected, rg = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), ig = /* @__PURE__ */ new Map(), ag, og = /* @__PURE__ */ new WeakMap();
function sg(e, t, n, r) {
	{
		let t = n.id;
		!e.el && typeof t == "string" && vr(e).attrs && vi(e, t) && (_r(e).renamed = !0);
	}
	let i = {};
	for (let [t, n] of Object.entries(si(e))) {
		let e = _h[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return ih(i, n, function(e) {
		let t = {};
		for (let n in e) {
			let r = e[n];
			r !== void 0 && (t[ph[n] ?? n] = mh.has(n) ? !0 : n === "style" ? gh(r) : r);
		}
		return t;
	}(function(e, t) {
		let n;
		for (let r in e) e[r] !== void 0 && wr.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
		return n ?? e;
	}(Cr(e, t, r), (e) => n[ph[e] ?? e] != null)), {
		id: n.id,
		ref: function(e) {
			let t = og.get(e);
			if (t) return t;
			let n = fi(e, vh), r = !1;
			return t = (e) => {
				if (r = !e, e) return n(e);
				queueMicrotask(() => {
					r && n(null);
				});
			}, og.set(e, t), t;
		}(e)
	});
}
function cg(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var lg = /* @__PURE__ */ new WeakMap(), ug = (e) => typeof e == "object" ? e.kind : e, dg = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, fg = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function pg(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var mg = /* @__PURE__ */ new WeakMap();
function hg(e) {
	let t = mg.get(e);
	return t || mg.set(e, t = {
		context: K.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function gg({ handle: e, children: t }) {
	let { context: n } = hg(e.primitive), r = K.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ $.jsx(n.Provider, {
		value: r,
		children: t
	});
}
function _g(e) {
	return K.useContext(hg(e).context)?.handle;
}
function vg(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = hg(a), l = K.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = K.useMemo(() => ({
		handle: u,
		around: {}
	}), [u]), m = l?.handle === u ? l : p, h = c.has(t) ? {
		...n,
		value: n.id
	} : n, g = s.has(t) ? {
		handle: u,
		around: {
			...m.around,
			[t]: h
		},
		shown: {
			...m.shown,
			[t]: n
		}
	} : m, _ = function(e, t, n, r) {
		let { instance: i } = e, [, a] = K.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = eg(e, (t) => ({
			handle: e,
			around: r,
			props: n,
			snapshot: Er(o, n, t),
			read: /* @__PURE__ */ new Set(),
			attrs: Cr(o, n, t),
			present: ei(o, n, t),
			version: no(i)
		}), r), c = new Proxy(s.snapshot, { get(e, t) {
			return typeof t == "string" && s.read.add(t), e[t];
		} }), l = K.useRef(s), u = bh.get(e);
		u && !u.handed && u.pending.add(l);
		let d = K.useCallback((e, t = !1) => {
			let n = l.current;
			eg(n.handle, (r) => {
				if (n.read.size) {
					let e = Er(o, n.props, r);
					for (let t of n.read) if (!wn(e[t], n.snapshot[t])) return n.snapshot = e, !0;
				}
				let a = ei(o, n.props, r);
				return a === n.present ? no(i) === n.version && !t ? !1 : (n.version = no(i), a && !cg(Cr(o, n.props, r), n.attrs, e ? void 0 : ri(o))) : !0;
			}, n.around) && a();
		}, [i, o]);
		K.useLayoutEffect(() => {
			let e = o.props !== n && function(e, t) {
				for (let n in {
					...e,
					...t
				}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !Sn(e[n], t[n])) return !0;
				return !1;
			}(o.props, n);
			(function(e, t) {
				e.props !== t && (e.props = t, ci(e));
			})(o, n), u?.pending.delete(l), o.el && !ng(i) && tg.set(i, o.el), l.current = s, d(!0), e && lg.get(i)?.forEach((e) => e());
		});
		let f = ii(o, n);
		return K.useLayoutEffect(() => {
			let e = () => d(!0, !0), t = lg.get(i);
			t || lg.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
			let n = oi(o, () => {
				xh?.pending.has(l) || d(!1);
			}, l.current.props);
			return () => {
				t.delete(e), n();
			};
		}, [
			o,
			f,
			d
		]), c;
	}(u, t, n, g.shown), v = u.instance.part(t, n, !0);
	K.useLayoutEffect(() => () => fi(v, vh)(null), [v]);
	let y = eg(u, (e) => {
		if (!ei(v, n, e)) return;
		let t = lh(d), r = K.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return sg(v, n, i, e);
	}, g.shown), b = y ? uh(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ $.jsx(o.Provider, {
		value: g,
		children: b
	});
}
function yg(e, t) {
	let n = to(e), { context: r, provides: i, keyed: a } = hg(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = dg(t[n], n);
		r && i.add(r.slot), ug(t[n]) === "key" && a.add(e);
	}
	let o = fg(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = pg(r, n.options), o = yh(e, i);
		return t.root ? vg(o, "root", ...pg(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ $.jsx(gg, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => ug(t[e]) === "id"), l = Object.keys(t).find((e) => ug(t[e]) === "key"), u = (n) => {
			let [s, d] = pg(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = K.useId();
				s[e] ??= t;
			}
			let f = K.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = dg(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${fg(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return vg(e, i, s, d, a);
		};
		u.displayName = o + fg(i), s[fg(i)] = u;
	}
	return s;
}
// node_modules/@ui-sdk/react/dist/field-context.js
var bg = K.createContext(null), xg = () => () => {}, Sg = () => 0;
function Cg(e) {
	return wg(K.useContext(bg), e);
}
function wg(e, t) {
	let n = e ? () => no(e.instance) : Sg;
	return K.useSyncExternalStore(e ? e.instance.subscribe : xg, n, n), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let r = n["aria-labelledby"], i = Th(e, "control", {
				id: (t ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": Tr(r) ? void 0 : r
			});
			return {
				...i,
				"aria-labelledby": i["aria-labelledby"] ?? r,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function Tg(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, s] = e ? function(e, t) {
			let n = lh(t), r = K.isValidElement(n) ? n.props["aria-describedby"] : void 0;
			if (r === void 0 || !K.isValidElement(n)) return [e, n];
			let i = K.cloneElement(n, { "aria-describedby": void 0 });
			return [{
				...e,
				"aria-describedby": r
			}, i];
		}(i, n) : [i, n];
		return K.createElement(K.Fragment, null, uh(t, e ? e.props(o) : o, s, a), r);
	};
}
// node_modules/@ui-sdk/react/dist/field.js
var Eg = K.createContext(null), e_ = {
	label: (e) => void 0,
	control: (e) => void 0
};
function t_(e, t, { render: n, ...r }) {
	let i = e_[e];
	return uh(t, ih(mm(e), r, { ref: i }), n, pm);
}
function n_({ field: e, slot: t, part: n, props: r, tag: i }) {
	return vg(e, t, n, r, i);
}
function r_({ name: e, disabled: t, invalid: n, debug: r, ...i }) {
	let a = yh(so, {
		name: e,
		disabled: t,
		invalid: n,
		debug: r
	}), o = K.useMemo(() => wh(a, {
		name: e,
		disabled: t
	}), [
		a,
		e,
		t
	]);
	return /* @__PURE__ */ $.jsx(bg.Provider, {
		value: o,
		children: /* @__PURE__ */ $.jsx(Eg.Provider, {
			value: a,
			children: vg(a, "root", {}, i, "div")
		})
	});
}
function i_(e) {
	let t = K.useContext(bg);
	return t ? /* @__PURE__ */ $.jsx(n_, {
		field: t,
		slot: "label",
		part: { id: e.id },
		props: e,
		tag: "label"
	}) : t_("label", "label", e);
}
// node_modules/react-icons/lib/iconContext.mjs
var a_ = {
	color: void 0,
	size: void 0,
	className: void 0,
	style: void 0,
	attr: void 0
}, o_ = K.createContext && /*#__PURE__*/ K.createContext(a_), 
// node_modules/react-icons/lib/iconBase.mjs
s_ = [
	"attr",
	"size",
	"title"
];
function c_() {
	return (c_ = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(null, arguments);
}
function l_(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function u_(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? l_(Object(n), !0).forEach(function(t) {
			d_(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l_(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function d_(e, t, n) {
	return (t = function(e) {
		var t = function(e, t) {
			if (typeof e != "object" || !e) return e;
			var n = e[Symbol.toPrimitive];
			if (n !== void 0) {
				var r = n.call(e, t);
				if (typeof r != "object") return r;
				throw TypeError("@@toPrimitive must return a primitive value.");
			}
			return String(e);
		}(e, "string");
		return typeof t == "symbol" ? t : t + "";
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function f_(e) {
	return e && e.map((e, t) => /*#__PURE__*/ K.createElement(e.tag, u_({ key: t }, e.attr), f_(e.child)));
}
function p_(e) {
	return (t) => /*#__PURE__*/ K.createElement(m_, c_({ attr: u_({}, e.attr) }, t), f_(e.child));
}
function m_(e) {
	var t = (t) => {
		var n = e.attr, r = e.size, i = e.title, a = function(e, t) {
			if (e == null) return {};
			var n, r, i = function(e, t) {
				if (e == null) return {};
				var n = {};
				for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
					if (t.indexOf(r) !== -1) continue;
					n[r] = e[r];
				}
				return n;
			}(e, t);
			if (Object.getOwnPropertySymbols) {
				var a = Object.getOwnPropertySymbols(e);
				for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
			}
			return i;
		}(e, s_), o = r || t.size || "1em", s;
		return t.className && (s = t.className), e.className && (s = (s ? s + " " : "") + e.className), /*#__PURE__*/ K.createElement("svg", c_({
			stroke: "currentColor",
			fill: "currentColor",
			strokeWidth: "0"
		}, t.attr, n, a, {
			className: s,
			style: u_(u_({ color: e.color || t.color }, t.style), e.style),
			height: o,
			width: o,
			xmlns: "http://www.w3.org/2000/svg"
		}), i && /*#__PURE__*/ K.createElement("title", null, i), e.children);
	};
	return o_ === void 0 ? t(a_) : /*#__PURE__*/ K.createElement(o_.Consumer, null, (e) => t(e));
}
// node_modules/react-icons/fi/index.mjs
function h_(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "line",
			attr: {
				x1: "18",
				y1: "6",
				x2: "6",
				y2: "18"
			},
			child: []
		}, {
			tag: "line",
			attr: {
				x1: "6",
				y1: "6",
				x2: "18",
				y2: "18"
			},
			child: []
		}]
	})(e);
}
function g_(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "polygon",
			attr: { points: "5 4 15 12 5 20 5 4" },
			child: []
		}, {
			tag: "line",
			attr: {
				x1: "19",
				y1: "5",
				x2: "19",
				y2: "19"
			},
			child: []
		}]
	})(e);
}
function __(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "circle",
			attr: {
				cx: "11",
				cy: "11",
				r: "8"
			},
			child: []
		}, {
			tag: "line",
			attr: {
				x1: "21",
				y1: "21",
				x2: "16.65",
				y2: "16.65"
			},
			child: []
		}]
	})(e);
}
function v_(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [
			{
				tag: "polyline",
				attr: { points: "23 4 23 10 17 10" },
				child: []
			},
			{
				tag: "polyline",
				attr: { points: "1 20 1 14 7 14" },
				child: []
			},
			{
				tag: "path",
				attr: { d: "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" },
				child: []
			}
		]
	})(e);
}
function y_(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "polygon",
			attr: { points: "5 3 19 12 5 21 5 3" },
			child: []
		}]
	})(e);
}
function b_(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "rect",
			attr: {
				x: "6",
				y: "4",
				width: "4",
				height: "16"
			},
			child: []
		}, {
			tag: "rect",
			attr: {
				x: "14",
				y: "4",
				width: "4",
				height: "16"
			},
			child: []
		}]
	})(e);
}
function x_(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [
			{
				tag: "path",
				attr: { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" },
				child: []
			},
			{
				tag: "polyline",
				attr: { points: "15 3 21 3 21 9" },
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "10",
					y1: "14",
					x2: "21",
					y2: "3"
				},
				child: []
			}
		]
	})(e);
}
function S_(e) {
	return p_({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "rect",
			attr: {
				x: "9",
				y: "9",
				width: "13",
				height: "13",
				rx: "2",
				ry: "2"
			},
			child: []
		}, {
			tag: "path",
			attr: { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" },
			child: []
		}]
	})(e);
}
var C_ = 
// node_modules/@ui-sdk/core/dist/components/button/button.js
function(e) {
	let { store: t, options: n } = e, r = Tu(), i = (n, r, i) => {
		Sn(t.get()[n], r) || (t.set({ [n]: r }), function(e, t, n, r) {
			r.source ?? ba(r.reason), r.reason;
		}(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return function(e, t) {
		let n = () => {
			let t = e.options().pendingAnnouncement ?? "Loading";
			Promise.resolve().then(() => ip).then(({ announce: e }) => i && e(t), () => {});
		}, r, i = !1, a = e.store.subscribe(() => {
			let e = t();
			e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, 1e3)));
		});
		e.onDestroy(() => {
			i = !1, clearTimeout(r), a();
		});
	}(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (Z(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), function(e, t, n) {
			let r = (e) => {
				n.failed(e);
			}, i = () => xa(t, n.done), a;
			try {
				a = e({ source: t });
			} catch (e) {
				return r(e);
			}
			if (a !== id) {
				if (!((e) => !!e && typeof e.then == "function" && !nd.has(e))(a)) return i();
				n.pending(!0), a.then(() => {
					n.pending(!1), i();
				}, (e) => {
					n.pending(!1), r(e);
				});
			}
		}(a, s, {
			pending: (e) => i("pending", e, s),
			done: () => {},
			failed: (e) => i("error", e, s)
		});
	} } };
}, w_ = /* @__PURE__ */ Ea({
	name: "button",
	options: {
		disabled: "boolean",
		focusableWhenDisabled: "boolean",
		type: "string",
		pendingAnnouncement: "string",
		action: "action"
	},
	state: (e) => ({
		disabled: !!e.disabled,
		formDisabled: !1,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button",
		element: "unknown",
		pending: !1,
		error: void 0
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		focusableWhenDisabled: !!e.focusableWhenDisabled,
		type: e.type ?? "button"
	}),
	api: (e) => C_(e),
	slots: (e) => ({ root: e({
		...Ep((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: Z(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...em(e.element, {
				type: e.type,
				disabled: Z(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !Z(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": Z(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => nm(e, t),
			keyup: (e, { el: t }) => rm(e, t)
		},
		bind(e, { store: t }) {
			return t.set({ element: Tp(e) }), tn(e, t);
		}
	}) })
});
// node_modules/@ui-sdk/react/dist/button.js
function T_({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = yh(w_, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return vg(c, "root", {}, {
		...s,
		render: (e, t) => uh("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// src/components/liquid-glass/dom-snapshot.ts
var E_ = [
	"TopLeft",
	"TopRight",
	"BottomRight",
	"BottomLeft"
];
function e1(e, t, n) {
	let r = e.borderRadius;
	if (r && !r.includes("%") && !r.includes(" ") && !r.includes("/")) return Math.min(parseFloat(r) || 0, t / 2, n / 2);
	let i = e.borderTopLeftRadius;
	return !i.includes("%") && !i.includes(" ") && i === e.borderTopRightRadius && i === e.borderBottomRightRadius && i === e.borderBottomLeftRadius ? Math.min(parseFloat(i) || 0, t / 2, n / 2) : E_.map((r) => {
		let [i = "0", a = i] = e[`border${r}Radius`].split(" ");
		return {
			x: Math.max(0, a1(i, t)),
			y: Math.max(0, a1(a, n))
		};
	});
}
var t1 = (e) => typeof e == "number" ? e > 0 : e.some((e) => e.x > 0 && e.y > 0), n1 = (e, t) => typeof e == "number" ? Math.max(0, e - t) : e.map((e) => ({
	x: Math.max(0, e.x - t),
	y: Math.max(0, e.y - t)
})), r1 = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function i1(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var a1 = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function o1(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? a1(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function s1(e, t, n) {
	let [r, i, a, o] = i1(e, " ");
	return o ? [r === "right" ? t - o1(i, t) : o1(i, t), a === "bottom" ? n - o1(o, n) : o1(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [o1(r, t), o1(i, n)]);
}
var c1 = /* @__PURE__ */ new WeakMap();
function l1(e, t = "") {
	let n = c1.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return c1.set(e, {
		key: t,
		ok: r
	}), r;
}
var u1 = /* @__PURE__ */ new WeakMap();
function d1(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = u1.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		u1.set(e, t), e.addEventListener("load", () => {
			u1.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var f1 = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, p1 = /* @__PURE__ */ new Map();
function m1(e) {
	let t = p1.get(e);
	return t || (p1.size > 200 && p1.clear(), t = new Image(), f1(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, p1.set(e, t)), t;
}
function h1(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = s1(o.objectPosition, i.w - c, i.h - l), f = t1(a) || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var g1 = /* @__PURE__ */ new WeakMap(), _1 = !1;
function v1(e, t) {
	let n = [];
	for (let r of e) {
		let e = i1(r, " "), i = [];
		for (; e.length && /^-?[\d.]+(%|px)$/.test(e[e.length - 1]);) i.unshift(e.pop());
		if (!e.length) continue;
		let a = e.join(" ").replace(/currentcolor/gi, t);
		i.length || n.push({
			color: a,
			at: null,
			px: !1
		});
		for (let e of i) n.push({
			color: a,
			at: parseFloat(e),
			px: e.endsWith("px")
		});
	}
	return n.length > 1 ? n : null;
}
function y1(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = i1(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
	if (r[2] === "linear") {
		let e = Math.PI, n = "", r = c;
		if (/^to\s/.test(s)) {
			let t = /top/.test(s) ? "t" : /bottom/.test(s) ? "b" : "", i = /left/.test(s) ? "l" : /right/.test(s) ? "r" : "";
			t && i ? n = t + i : e = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[t || i] ?? Math.PI, r = !0;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(s)) {
			let t = parseFloat(s);
			e = s.endsWith("turn") ? t * Math.PI * 2 : s.endsWith("grad") ? t * Math.PI / 200 : s.endsWith("rad") ? t : t * Math.PI / 180, r = !0;
		}
		let o = v1(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = v1(l ? a.slice(1) : a, t);
	return p && {
		kind: "radial",
		repeating: i,
		stops: p,
		circle: /circle/.test(u) || f.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(u)?.[0] ?? "farthest-corner",
		size: f,
		at: d
	};
}
var b1 = /* @__PURE__ */ new Map();
function x1(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function S1(e, t, n, r = 1) {
	let i = e.map((e) => e.at === null ? null : e.px ? e.at / Math.max(t, 1e-6) : e.at / 100);
	i[0] === null && (i[0] = 0), i[i.length - 1] === null && (i[i.length - 1] = 1);
	for (let e = 1; e < i.length; e++) {
		if (i[e] === null) {
			let t = e;
			for (; i[t] === null;) t++;
			let n = i[e - 1], r = Math.max(i[t], n);
			for (let a = e; a < t; a++) i[a] = n + (r - n) * (a - e + 1) / (t - e + 1);
		}
		i[e] = Math.max(i[e], i[e - 1]);
	}
	let a = [];
	e.forEach((t, n) => {
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !r1(t.color), l = c && !!o && r1(o.color), u = c && !!s && r1(s.color);
		l && a.push([r, x1(o.color)]), u && a.push([r, x1(s.color)]), !l && !u && a.push([r, t.color]);
	});
	let o = a[0][0], s = a[a.length - 1][0], c = s - o;
	if (n && c > 1e-4) {
		let e = Math.floor(-o / c), t = Math.ceil((r - o) / c) - e;
		if (t > 200) return null;
		let n = a;
		a = [];
		for (let r = e; r < e + t; r++) for (let [e, t] of n) a.push([e + r * c, t]);
		o += e * c, s = o + t * c;
	}
	let l = Math.max(s - o, .02 / Math.max(t, 1e-6));
	return {
		from: o,
		to: o + l,
		stops: a.map(([e, t]) => [Math.min(1, Math.max(0, (e - o) / l)), t])
	};
}
function C1(e, t, n, r) {
	if (t.kind === "linear") {
		let i = t.angle;
		if (t.corner) {
			let e = Math.atan2(r, n);
			i = {
				tr: e,
				br: Math.PI - e,
				bl: Math.PI + e,
				tl: -e
			}[t.corner] ?? e;
		}
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = S1(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = s1(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = a1(t.size[0], n), u = t.size[1] ? a1(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = S1(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	for (let [e, t] of d.stops) p.addColorStop(e, t);
	e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
function w1(e, t, n, r, i, a, o, s) {
	let c = t.textContent ?? "", l = c.replace(/\s+/g, " ").trim();
	if (!l) return;
	s.selectNodeContents(t);
	let u = [...s.getClientRects()].filter((e) => e.width > .5);
	if (!u.some(o)) return;
	let d = n.textTransform;
	d === "uppercase" ? l = l.toLocaleUpperCase(a) : d === "lowercase" ? l = l.toLocaleLowerCase(a) : d === "capitalize" && (l = l.replace(/(^|\s)(\S)/g, (e, t, n) => t + n.toUpperCase()));
	let f = n.direction === "rtl";
	e.font = `${n.fontStyle} ${n.fontWeight} ${n.fontSize} ${n.fontFamily}`, "letterSpacing" in e && (e.letterSpacing = n.letterSpacing === "normal" ? "0px" : n.letterSpacing), e.direction = f ? "rtl" : "ltr", e.textAlign = "left", e.fillStyle = n.color, e.textBaseline = "alphabetic";
	let p = e.measureText("Hgİş"), m = p.fontBoundingBoxAscent, h = p.fontBoundingBoxDescent, g = e.measureText(" ").width, _ = l.split(" "), v = 0;
	u.forEach((t, n) => {
		let a = "";
		if (n === u.length - 1) a = _.slice(v).join(" ");
		else for (; v < _.length;) {
			let n = a ? `${a} ${_[v]}` : _[v];
			if (a && e.measureText(n).width > t.width + 1) break;
			a = n, v++;
		}
		if (!a || !o(t)) return;
		let s = n === 0 && !f && /^\s/.test(c) && t.width - e.measureText(a).width > g * .5 ? g : 0, l = t.top - i + (t.height - (m + h)) / 2 + m;
		e.fillText(a, t.left - r + s, l);
	});
}
var T1;
function E1(e, t) {
	let n = e.maskImage || e.webkitMaskImage;
	if (!n || n === "none" || !n.includes("gradient(") || i1(n, ",").length !== 1) return null;
	let r = e.maskSize || "auto", i = e.maskPosition || "0% 0%";
	if (r !== "auto" && r !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(i)) return null;
	let a = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n) ? t.w : t.h, o = n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g, (e, t, n, r) => `${a * Number(t) / 100 + (n === "-" ? -1 : 1) * Number(r)}px`);
	if (o.includes("calc(")) return null;
	let s = y1(o, e.color);
	return s && s.kind !== "url" ? s : null;
}
var e0 = [], t0 = 0;
function n0(e, t, n, r) {
	let i = e.getTransform(), a = Math.max(0, Math.floor(t.x * i.a + i.e)), o = Math.max(0, Math.floor(t.y * i.d + i.f)), s = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * i.a + i.e)) - a, c = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * i.d + i.f)) - o;
	if (s < 1 || c < 1) return;
	let l = e0[t0] ??= [document.createElement("canvas"), document.createElement("canvas")], [u, d] = l.map((e) => (e.width = s, e.height = c, e.getContext("2d")));
	if (!u || !d) return void r();
	u.drawImage(e.canvas, a, o, s, c, 0, 0, s, c), e.save(), e.beginPath(), e.rect(t.x, t.y, t.w, t.h), e.clip(), t0++;
	try {
		r();
	} finally {
		t0--, e.restore();
	}
	d.drawImage(e.canvas, a, o, s, c, 0, 0, s, c);
	try {
		for (let [e, r] of [[u, "destination-out"], [d, "destination-in"]]) e.globalCompositeOperation = r, e.setTransform(i.a, 0, 0, i.d, i.e - a + t.x * i.a, i.f - o + t.y * i.d), C1(e, n, t.w, t.h), e.setTransform(1, 0, 0, 1, 0, 0), e.globalCompositeOperation = "source-over";
	} catch {
		return;
	}
	e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.filter = "none", e.clearRect(a, o, s, c), e.drawImage(l[0], a, o), e.globalCompositeOperation = "lighter", e.drawImage(l[1], a, o), e.restore();
}
function r0(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
var i0 = [
	"Top",
	"Right",
	"Bottom",
	"Left"
], a0 = (e, t) => [2 * e[0] - t[0], 2 * e[1] - t[1]], o0 = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, s0;
function c0(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l } = n, u = r.left, d = r.top, f = [], p = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, m = function(e) {
		if (s0?.of === e) return s0.is;
		let t;
		try {
			t = Intl.getCanonicalLocales(e)[0];
		} catch {}
		return s0 = {
			of: e,
			is: t
		}, t;
	}(document.documentElement.lang), h = document.createRange(), g = (n, r, i = !1, a = getComputedStyle(n), s) => {
		if (o?.(n)) return;
		let c = a.display;
		if (c === "none" || a.visibility === "hidden") return;
		let _ = r * Number(a.opacity);
		if (_ < .01) return;
		let y = i || n === t ? "" : a.position;
		if (y === "fixed" || y === "sticky") {
			f.push({
				element: n,
				opacity: r
			}), l?.pinned.push(n);
			return;
		}
		let b = () => {
			let t = /flex|grid/.test(c), r = [];
			if (a.contentVisibility === "hidden") return;
			let i = n instanceof HTMLDetailsElement && !n.open ? n.querySelector(":scope > summary") : void 0;
			for (let e of n.childNodes) {
				if (i !== void 0 && e !== i) continue;
				if (!(e instanceof Element)) {
					r.push({
						node: e,
						childStyle: null,
						layer: 1,
						z: 0
					});
					continue;
				}
				let n = getComputedStyle(e), a, o = n.position;
				if (o !== "fixed" && o !== "sticky" && n.display !== "contents" && (a = e.getBoundingClientRect(), o0(a) || !p(a))) continue;
				let [s, c] = r0(n, t);
				r.push({
					node: e,
					childStyle: n,
					layer: s,
					z: c,
					rect: a
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: t, childStyle: n, rect: i } of r) n ? g(t, _, !1, n, i) : t.nodeType === Node.TEXT_NODE && (e.globalAlpha = _, w1(e, t, a, u, d, m, p, h));
		};
		if (c === "contents") {
			b();
			return;
		}
		let x = s ?? n.getBoundingClientRect();
		if (o0(x) || !p(x)) return;
		if (l) {
			if (i) l.touched = !0;
			else if (!l.loose) {
				let e = n.style;
				l.loose = a.animationName !== "none" || a.backgroundImage !== "none" && a.backgroundAttachment.includes("fixed") || !!e && !!(e.transform || e.translate || e.rotate || e.scale);
			}
		}
		let S = {
			x: x.left - u,
			y: x.top - d,
			w: x.width,
			h: x.height
		}, C = function(e, t) {
			if (!e || e === "none") return null;
			let n = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(e);
			if (n) {
				let e = new Path2D();
				return e.addPath(new Path2D(n[1]), new DOMMatrix().translate(t.x, t.y)), e;
			}
			let r = /^inset\((.*)\)$/s.exec(e);
			if (!r) return null;
			let [i, a = ""] = r[1].split(/\s+round\s+/), o = (e, t) => e.endsWith("%") ? parseFloat(e) / 100 * t : parseFloat(e) || 0, s = i.trim().split(/\s+/), c = o(s[0], t.h), l = o(s[1] ?? s[0], t.w), u = o(s[2] ?? s[0], t.h), d = o(s[3] ?? s[1] ?? s[0], t.w), f = Math.max(0, t.w - d - l), p = Math.max(0, t.h - c - u), m = new Path2D();
			return m.roundRect(t.x + d, t.y + c, f, p, Math.min(a ? o(a.trim().split(/\s+/)[0], Math.min(f, p)) : 0, f / 2, p / 2)), m;
		}(a.clipPath, S);
		C && (e.save(), e.clip(C));
		try {
			let t = E1(a, S);
			t ? n0(e, S, t, () => v(n, a, x, S, _, b, c === "inline")) : v(n, a, x, S, _, b, c === "inline");
		} finally {
			C && e.restore();
		}
	}, _ = (t, n, r) => {
		let a = t.backgroundClip !== "text", o = a ? t.backgroundColor : "";
		if (a && r1(o) && (e.beginPath(), e.roundRect(n.x, n.y, n.w, n.h, r()), e.fillStyle = o, e.fill()), a && t.backgroundImage !== "none") {
			let a = { ...n };
			i && (a.x = Math.max(n.x, i.left - u), a.y = Math.max(n.y, i.top - d), a.w = Math.min(n.x + n.w, i.right - u) - a.x, a.h = Math.min(n.y + n.h, i.bottom - d) - a.y);
			let o = t.backgroundAttachment.includes("fixed") ? {
				x: -u,
				y: -d,
				w: innerWidth,
				h: innerHeight
			} : n;
			e.save(), e.beginPath(), e.roundRect(n.x, n.y, n.w, n.h, r()), e.clip(), function(e, t, n, r, i) {
				let a = function(e) {
					let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = b1.get(n);
					return r || (b1.size > 300 && b1.clear(), r = i1(t, ",").map((t) => y1(t, e.color)), b1.set(n, r)), r;
				}(t), o = i1(t.backgroundSize, ","), s = i1(t.backgroundPosition, ","), c = i1(t.backgroundRepeat, ",");
				for (let t = a.length - 1; t >= 0; t--) {
					let l = a[t];
					if (!l) continue;
					let u = null, d = n.w, f = n.h;
					if (l.kind === "url") {
						if (u = m1(l.src), !d1(u, i) || !l1(u)) continue;
						d = u.naturalWidth, f = u.naturalHeight;
					}
					let p = o[t % o.length] ?? "auto";
					if (p === "cover" || p === "contain") {
						let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
						d *= e, f *= e;
					} else {
						let [e = "auto", t = "auto"] = i1(p, " "), r = d / f;
						e !== "auto" && (d = a1(e, n.w)), t !== "auto" && (f = a1(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
					}
					if (!(d >= .5 && f >= .5)) continue;
					let [m, h] = s1(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, S = n.y + h, C = y ? Math.floor((r.x - x) / d) : 0, w = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, T = b ? Math.floor((r.y - S) / f) : 0, E = b ? Math.floor((r.y + r.h - S - .01) / f) : 0;
					if (!((w - C + 1) * (E - T + 1) > 400)) try {
						for (let t = T; t <= E; t++) for (let n = C; n <= w; n++) e.save(), e.translate(x + n * d, S + t * f), u ? e.drawImage(u, 0, 0, d, f) : C1(e, l, d, f), e.restore();
					} catch {
						e.restore();
					}
				}
			}(e, t, o, a, s), e.restore();
		}
		if (t.borderWidth !== "0px") {
			let i = i0.map((e) => ({
				width: parseFloat(t[`border${e}Width`]) || 0,
				line: t[`border${e}Style`],
				color: t[`border${e}Color`]
			})), [a, o, s, c] = i.map((e) => e.width), l = i.every((e) => e.width === a && e.line === i[0].line && e.color === i[0].color), u = [
				[n.x, n.y],
				[n.x + n.w, n.y],
				[n.x + n.w, n.y + n.h],
				[n.x, n.y + n.h]
			], d = [
				[n.x + c, n.y + a],
				[n.x + n.w - o, n.y + a],
				[n.x + n.w - o, n.y + n.h - s],
				[n.x + c, n.y + n.h - s]
			];
			i.forEach(({ width: t, line: i, color: a }, o) => {
				if (!(!(t > 0) || i === "none" || !r1(a) || l && o > 0)) {
					if (e.save(), e.beginPath(), l) e.roundRect(n.x + t / 2, n.y + t / 2, n.w - t, n.h - t, n1(r(), t / 2));
					else {
						let [t, i, a, s] = [
							u[o],
							u[(o + 1) % 4],
							d[(o + 1) % 4],
							d[o]
						];
						t1(r()) && (e.roundRect(n.x, n.y, n.w, n.h, r()), e.clip(), e.beginPath());
						for (let [n, r] of [
							a0(t, s),
							a0(i, a),
							a0(a, i),
							a0(s, t)
						]) e.lineTo(n, r);
						e.clip(), e.beginPath();
						let c = [(t[0] + s[0]) / 2, (t[1] + s[1]) / 2], l = [(i[0] + a[0]) / 2, (i[1] + a[1]) / 2];
						e.moveTo(...a0(c, l)), e.lineTo(...a0(l, c));
					}
					e.lineWidth = t, e.strokeStyle = a, e.setLineDash(i === "dashed" ? [4, 3] : []), e.stroke(), e.restore();
				}
			});
		}
	}, v = (n, r, i, a, o, l, f) => {
		let p, m = () => p ??= e1(r, i.width, i.height), h = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		h && function(e, t, n, r) {
			let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
			if (l < 1 || u < 1) return;
			let d = Math.ceil(r * a * 3);
			T1 ??= document.createElement("canvas"), T1.width = l + 2 * d, T1.height = u + 2 * d;
			let f = T1.getContext("2d");
			f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(T1, d, d, 1, u, 0, d, d, u), f.drawImage(T1, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(T1, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(T1, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(T1, s - d, c - d), e.restore());
		}(e, a, m(), Number(h[1])), e.globalAlpha = o;
		let g = f ? n.getClientRects() : void 0;
		if (g && g.length > 1) {
			let t = (r.boxDecorationBreak || r.getPropertyValue("-webkit-box-decoration-break")) === "clone", n = r.direction === "rtl", i = 0;
			for (let e of g) i += e.width;
			let a = 0;
			for (let o of g) {
				let s = {
					x: o.left - u,
					y: o.top - d,
					w: o.width,
					h: o.height
				};
				e.save(), e.beginPath(), e.rect(s.x, s.y, s.w, s.h), e.clip(), t || (s.x -= n ? i - a - o.width : a, s.w = i), a += o.width;
				let c;
				_(r, s, () => c ??= e1(r, s.w, s.h)), e.restore();
			}
		} else _(r, a, m);
		if (n instanceof SVGSVGElement) {
			(function(e, t, n, r, i, a) {
				if (_1) return;
				let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = g1.get(t);
				if (!s || s.key !== o) {
					let e = t.cloneNode(!0), i = [t, ...t.querySelectorAll("*")], a = [e, ...e.querySelectorAll("*")];
					i.forEach((e, t) => {
						let n = getComputedStyle(e), r = a[t];
						r.removeAttribute("class"), r.style.fill = n.fill, r.style.stroke = n.stroke, r.style.animation = "none";
					}), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(r.w)), e.setAttribute("height", String(r.h)), e.style.color = n;
					let c = new Image();
					c.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, s = {
						key: o,
						image: c
					}, g1.set(t, s);
				}
				d1(s.image, i) && (l1(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : _1 = !0);
			})(e, n, r.color, a, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.width && n.height && l1(n) && e.drawImage(n, a.x, a.y, a.w, a.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && l1(n, t) ? n : m1(t);
			d1(i, s) && l1(i, t) && h1(e, i, i.naturalWidth, i.naturalHeight, a, m(), r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && l1(n, n.currentSrc) && h1(e, n, n.videoWidth, n.videoHeight, a, m(), r);
			return;
		}
		let v = n !== t && r.overflow !== "visible" && n !== document.body && n !== document.documentElement;
		v && (e.save(), e.beginPath(), e.roundRect(a.x, a.y, a.w, a.h, m()), e.clip()), l(), v && e.restore();
	};
	g(t, 1);
	for (let e = 0; e < f.length; e++) {
		if (a) {
			let t = f[e].element.getBoundingClientRect();
			if (!(t.right > a.left && t.left < a.right && t.bottom > a.top && t.top < a.bottom)) continue;
		}
		g(f[e].element, f[e].opacity, !0);
	}
	e.globalAlpha = 1;
}
function l0(e, t, n, r, i) {
	c0(e, t, {
		...i,
		origin: n,
		region: {
			left: n.left - r,
			top: n.top - r,
			right: n.left + n.width + r,
			bottom: n.top + n.height + r
		}
	});
}
var u0 = /* @__PURE__ */ new WeakMap(), d0 = (e) => u0.get(e)?.(), f0 = {
	x: 24,
	y: 20
}, p0 = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, m0 = {
	after: 120,
	apart: 50
}, h0 = 0, g0 = 0;
function _0(e, t) {
	let n = () => {
		let r = Math.max(h0, g0 + m0.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		h0 = performance.now() + m0.apart, e(0), t();
	};
	e(window.setTimeout(n, m0.after));
}
var v0 = `
${t}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function y0(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => y0(e, t[n]));
	if (!K.isValidElement(e) || !K.isValidElement(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!y0(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function b0({ children: e }) {
	let [t, n] = K.useState({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !y0(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ $.jsx($.Fragment, { children: e.map((e, t) => /* @__PURE__ */ $.jsx(b0, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ $.jsx($.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ $.jsxs($.Fragment, { children: [/* @__PURE__ */ $.jsx("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ $.jsx("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ $.jsx("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ $.jsx("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
var x0 = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function S0({ word: e, shown: t, keep: n = !1, children: r }) {
	let i = K.useRef(null), a = K.useRef(null), [o, s] = K.useState();
	if (K.useLayoutEffect(() => {
		let e = i.current, t = a.current;
		if (!e) return;
		let n = () => {
			let n = parseFloat(getComputedStyle(e).width), r = t ? parseFloat(getComputedStyle(t).width) : 0;
			n > 0 && (r > 0 || !t) && s((e) => e && e.word === n && e.icon === r ? e : {
				word: n,
				icon: r
			});
		};
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), t && r.observe(t), () => r.disconnect();
	}, [n]), n) {
		let n = `max(var(--glass-open, 0), ${+!!t})`;
		return /* @__PURE__ */ $.jsxs("span", {
			className: "inline-flex items-center",
			children: [r, /* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !t,
				className: `block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity] ${x0}`,
				style: o ? {
					width: `calc(${o.word}px * ${n})`,
					opacity: n
				} : {
					maxWidth: `calc(999px * ${n})`,
					opacity: n
				},
				children: /* @__PURE__ */ $.jsx("span", {
					ref: i,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: e
				})
			})]
		});
	}
	let c = o || t ? "" : "w-0", l = `col-start-1 row-start-1 transition-opacity ${x0}`;
	return /* @__PURE__ */ $.jsxs("span", {
		className: `relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width] ${x0}`,
		style: { width: o && (t ? o.word : o.icon) },
		children: [/* @__PURE__ */ $.jsx("span", {
			"aria-hidden": !t,
			className: `block ${l} ${c}`,
			style: { opacity: +!!t },
			children: /* @__PURE__ */ $.jsx("span", {
				ref: i,
				className: "block w-max whitespace-nowrap",
				children: e
			})
		}), /* @__PURE__ */ $.jsx("span", {
			ref: a,
			"aria-hidden": t,
			className: `flex w-max items-center justify-self-start ${l}`,
			style: { opacity: +!t },
			children: r
		})]
	});
}
var C0 = /* @__PURE__ */ new WeakSet();
function w0() {
	return /* @__PURE__ */ $.jsx("style", {
		href: "liquid-glass",
		precedence: "default",
		children: v0
	});
}
function T0({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: r = 0, backdrop: i, live: a = !1, slack: o = 0, except: s, trigger: c, disabled: l = !1, swell: u = !0, pulse: d, pulseHold: f, pull: p = !0, restHeight: g, optics: v }) {
	let y = K.useRef(null), b = K.useRef(t);
	b.current = t;
	let S = Math.max(0, typeof o == "number" ? o : o.x ?? 0), T = Math.max(0, typeof o == "number" ? o : o.y ?? 0), E = typeof o == "object" && !!o.fixedWidth, D = K.useRef({
		tint: n,
		blur: r,
		optics: v,
		restHeight: g
	});
	D.current = {
		tint: n,
		blur: r,
		optics: v,
		restHeight: g
	};
	let O = K.useRef(null);
	K.useEffect(() => O.current?.(), [
		t,
		n,
		r,
		v,
		g
	]);
	let A = K.useRef(null), j = K.useRef(f);
	j.current = f;
	let N = K.useRef(null), R = K.useRef(t);
	K.useEffect(() => {
		let e = R.current;
		R.current = t, e !== t && e !== "none" && t !== "none" && N.current?.();
	}, [t]);
	let z = K.useRef(d);
	return K.useEffect(() => {
		Object.is(z.current, d) || (z.current = d, A.current?.());
	}, [d]), K.useEffect(() => {
		let t = y.current, n = t?.parentElement, r = t?.getContext("2d"), o = l ? null : _();
		if (!t || !n || !r || !o) return;
		let d = e === "clear", f = 0, g = 0, v = !1, R = null, z = null, B = [
			1,
			1,
			1
		], V = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], H = null, ee = 1, te = null, ne = !1, U = 1, re = !1, ie = !1, ae = !1, oe = !1, W = !1, G = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: !0,
			fill: "",
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			painted: [],
			pins: [],
			rigid: !1,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			read: "",
			scrolled: !1,
			timer: 0,
			near: void 0
		}, se = {
			x: 0,
			v: 0
		}, ce = {
			x: 0,
			v: 0
		}, K = {
			x: 0,
			v: 0
		}, le = {
			x: 1,
			v: 0
		}, ue = {
			x: 0,
			v: 0
		}, q = [], de = [], fe = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (de[e] === i) return;
			de[e] = i;
			let a = q[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, pe = 0, me = 0, he = 0, ge = 0, _e = [], ve = 0, ye = 0, J = 0, be = !1, xe = () => {
			be = !1, oe ? (ce.v += f0.x, K.v += f0.y) : J = .16;
		}, Y = 0, Se = 0, Ce = "", we = "", Te = "", Ee = (e) => {
			Ce !== e && (Ce = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, et = () => 1 + 12 / Math.max(f, 1), X = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: u,
			pull: p && u,
			grow: 1,
			step: (e, t) => {
				if (t) {
					se.x = ce.x = K.x = se.v = ce.v = K.v = 0, ue.x = v && b.current === "apart" ? 1 : 0, ue.v = 0;
					for (let e of _e) e.x = ue.x, e.v = 0;
					return ve = +!ue.x, Se = +!!oe, ye = J = Y = 0, be = !1, Ee(""), le.x = 1, X.grow = 1, U !== 1 && (X.dirty = !0), U = 1, !1;
				}
				let n = ye > 0;
				ye = Math.max(0, ye - e);
				let r = J > 0;
				J = Math.max(0, J - e);
				let i = oe || n || r ? 1 : 0, o = ae || u && X.held === !0 || n, s = o ? Math.min(1.08, et()) : i ? Math.min(1.04, et()) : 1, c = m(se, +!!o, k.press, e), l = m(ce, i, k.hoverX, e), p = m(K, i, k.hoverY, e), h = m(le, s, k.press, e), _ = b.current === "apart" && X.visible && !ae, y = q.length > 0, x = v ? m(ue, +!!_, y ? _ ? k.budBody : k.budIn : _ ? k.dropletOut : k.dropletIn, e) : !1;
				ge = y && _ ? ge + e : 0;
				for (let t = 0; t < q.length; t++) {
					let n = _ && ge >= M.wait + (t ? M.lead + (t - 1) * M.stagger : 0);
					(m(_e[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? k.budOut : k.budIn, e) || _ && !n) && (x = !0);
				}
				ve = w(ve + (_ ? -1 : 1) * e * 12), be && (_ || ue.x < .15) && xe(), Y = w(Y + (+!!n - Y) * Math.min(1, e * (n ? p0.in : p0.out))), !n && Y < .004 && (Y = 0), Se = w(Se + (i - Se) * Math.min(1, e * (i > Se ? p0.even : p0.back)));
				let S = Y * p0.amount * 2 * .08;
				Ee(Y ? `${(1 + S * (ce.x - Se) * g / Math.max(f, 1)).toFixed(4)} ${(1 + S * (K.x - Se)).toFixed(4)}` : ""), X.grow = le.x;
				let C = 1 - U > .004;
				return U = C ? U + (1 - U) * Math.min(1, e * 14) : 1, c || l || p || h || x || n || r || be || Y > 0 || C || d && a && X.visible;
			},
			lens: (e) => {
				if (e) {
					f = n.offsetWidth, g = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(f, g) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					R = r >= Math.min(f, g) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					z = R !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = v, s = b.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					v = s.length > 0;
					let c = s.length === 1 ? s[0].dataset.glassDrop : "", l = c === "above" || c === "beside";
					q = s.length > 1 || l ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - f / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - g / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], de.length = 0, pe = q.length > 1 ? Math.max(0, f / 2 - (q[0].x - q[0].r - Math.max(0, q[1].x - q[1].r - q[0].x - q[0].r))) : 0, me = c === "above" ? Math.max(0, -g / 2 - (q[0].y - q[0].r)) : 0, he = c === "beside" ? q[0].x < 0 ? -Math.max(0, -f / 2 - (q[0].x - q[0].r)) : Math.max(0, q[0].x + q[0].r - f / 2) : 0, v !== a && o.wake();
					let u = o.resolveColor(F(n.parentElement));
					if (B = [
						u[0],
						u[1],
						u[2]
					], d) {
						let e = D.current.optics, t = .2126 * B[0] + .7152 * B[1] + .0722 * B[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? o.resolveColor(r) : null, a = i ? [
							i[0],
							i[1],
							i[2]
						] : t > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						], s = .2126 * a[0] + .7152 * a[1] + .0722 * a[2] > .5 ? "light" : "dark";
						n.dataset.glassTone !== s && (n.dataset.glassTone = s), ne = s === "dark", V = [a, a];
						let c = ne ? {
							...e,
							...e?.dark
						} : e, l = c?.borderColor && (c.borderAlpha ?? 0) > 0 ? o.resolveColor(c.borderColor) : null;
						H = l ? [[
							l[0],
							l[1],
							l[2]
						], [
							l[0],
							l[1],
							l[2]
						]] : null, ee = l ? w((c?.borderAlpha ?? 0) * l[3]) : 1;
						let u = (c?.outlineAlpha ?? 0) > 0 ? o.resolveColor(c?.outlineColor || "#000000") : null;
						te = u ? {
							color: [
								u[0],
								u[1],
								u[2]
							],
							alpha: w((c?.outlineAlpha ?? 0) * u[3])
						} : null, U = 1, ie = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = o.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, s = o.resolveColor(r.borderTopColor), c = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let l = L(B, [
							i[0],
							i[1],
							i[2]
						], i[3]), u = a > 0 && s[3] > .02 ? L(l, [
							s[0],
							s[1],
							s[2]
						], s[3]) : null;
						re = c || i[3] < .02 && !u;
						let d = ie ? L(V[0], V[1], U) : l, f = ie && H ? L(H[0], H[1], U) : u ?? l, p = ie && (d.some((e, t) => Math.abs(e - l[t]) > .004) || !!H != !!u);
						V = [d, l], H = u ? [f, u] : null, U = +!p, ie = !0, p && o.wake();
					}
				}
				if (f < 2 || g < 2) return null;
				if (re) return W && (W = !1, delete n.dataset.glassReady), null;
				let r = w(se.x, -.12, 1.15), c = Math.max(.5, le.x), l = P(1, Math.min(1.08, et()), r) / c, p = g * .08 / c, m = q.length > 0, _ = v ? w(ue.x, 0, m ? 1.2 : 1.06) : 0, y = m ? pe * _ : g * 1.25 * _, O = me * (1 - _), k = Math.abs(he) * (1 - _), A = Math.sign(he), j = Math.max(1, D.current.restHeight ?? g), N = g / 2 * l + p * K.x, ae = (f / 2 - g / 2) * l + p * P(ce.x - K.x, ce.x * .5, h(0, .15, _)), oe = m ? Math.ceil((q[q.length - 1].x - (f / 2 - pe)) * M.overshoot) + 2 : 0, ge = Math.max(f / 2 * l + p * ce.x, !m && _ > .001 ? ae + N : 0), ye = X.pulled?.sx ?? 1, J = X.pulled?.sy ?? 1, be = ye === 1 && J === 1 ? 0 : Math.max(f, g) <= x.smallUntil ? x.smallStretchMax : x.stretchMax, xe = u ? Math.ceil(C(g) / 4) + 3 : 0, Y = D.current.optics, Se = (Y?.shadow ?? 1) > 0, Ce = (u ? 34 : 20.4) * Math.max(.05, Y?.shadowSoftness ?? 1) * 1.5, Ee = ((u ? 22 : 11) * Math.max(0, Y?.shadowOffset ?? 1) * 1.6 + Ce) / 120, tt = Se && (Y?.shadowSoftness ?? 1) > 1 ? Math.ceil(j * Ce / 120) + 8 : 0, rt = Y?.bendMode === "bezel" ? Y.bendDepth === void 0 ? Math.min(.3 * Math.min(f, g), 36) : w(Y.bendDepth) * Math.min(f, g) / 2 : 0, it = rt > 0 ? {
					depth: rt,
					bend: (Y?.refraction ?? 2) * .5 * rt,
					zoom: Y?.zoom,
					split: .2 * Math.max(0, Y?.dispersion ?? .6),
					shine: Y?.rimShine
				} : void 0, at = it && it.bend < 0 ? Math.ceil(-it.bend) + 2 : 0, ot = (e) => Math.max(8, Math.ceil(ge * (1 + e) - f / 2 + 2), xe, oe, tt, at, he ? Math.ceil(Math.abs(he)) + 10 : 0), st = (e) => Math.max(10, Math.ceil(N * (1 + e) - g / 2 + 2), xe, Math.ceil(tt / 3), at, me ? Math.ceil(me) + 10 : 0), ct = ot(be), lt = st(be), ut = Math.max(Se ? Math.round(j * Math.max(.8, Ee + .08) + 4) + (tt ? 8 : 0) : lt, at), dt = lt + (S > 0 || T > 0 ? (24 - (Math.ceil(g) + lt + ut) % 24) % 24 : 0), ft = be ? {
					x: ct - ot(0),
					top: lt - st(0)
				} : void 0, pt = S > 0 && !E ? (128 - (Math.ceil(f) + 2 * ct) % 128) % 128 : 0, mt = `${ct + f / 2}px ${dt + g / 2}px`, ht = ye === 1 && J === 1 ? "" : `${(1 / ye).toFixed(6)} ${(1 / J).toFixed(6)}`;
				(ht !== we || ht && mt !== Te) && (t.style.transformOrigin = Te = mt, t.style.scale = we = ht);
				let gt = n.getBoundingClientRect(), _t = w(se.x), vt = j / 120, yt = P(50.4, 62, _t), bt = R === null ? 999 : R * (N / (g / 2)), xt = z ? z.map((e) => e * (N / (g / 2))) : void 0, { tint: St, blur: Ct, optics: wt } = D.current, Tt = Math.max(w(wt?.light ?? 1, 0, 3), 1e-4), Et = g * .34 * J * h(0, .15, _) * (1 - h(.8, 1, _)), en = Math.hypot(N * J, y * l * ye / 2) - N * J, Z = m ? q.flatMap((e, t) => {
					let n = Math.min(_e[t]?.x ?? 0, 1 + M.overshoot), r = P(M.seed, 1, h(0, Math.min(1, M.grown + t * M.grownStep), n)), i = P(P(q[0].x, e.x, w(M.from)), e.x, n);
					if (fe(t, i - e.x, r, w(n)), n <= .001) return [];
					let a = j * M.softness * h(0, .15, n) * (1 - h(.8, 1, n));
					return [{
						x: i,
						y: e.y + O / 2,
						r: e.r * r,
						k: a * (1 - .6 * ve)
					}];
				}) : void 0;
				return {
					left: -ct - n.clientLeft,
					top: -dt - n.clientTop,
					width: f + 2 * ct + pt,
					height: g + dt + ut,
					room: ft,
					unit: vt,
					cx: ct + f / 2,
					cy: dt + g / 2 - O / 2,
					hx: ((f / 2 - y / 2) * l + p * ce.x) * ye + k / 2,
					hy: N * J + O / 2,
					radius: bt,
					corners: xt,
					bodyX: -y / 2 * l * ye + A * k / 2,
					droplets: Z,
					droplet: !m && _ > .001 ? {
						x: ae * ye,
						r: N * J,
						k: P(Et, Math.min(Et, 4 * en), ve)
					} : void 0,
					bevel: (R === null ? yt : Math.min(yt, bt / vt * 1.2)) * Math.max(.05, wt?.bevel ?? 1),
					band: R === null || v ? void 0 : yt * .35 * Math.max(.05, wt?.bendDepth ?? 1),
					shadow: .12 * P(.55, 1, _t) * Math.max(0, wt?.shadow ?? 1) / Tt,
					shadowSoftness: 34 * P(.6, 1, _t) * Math.max(.05, wt?.shadowSoftness ?? 1),
					shadowOffset: 22 * P(.5, 1, _t) * Math.max(0, wt?.shadowOffset ?? 1),
					shadowFlush: wt?.shadowFlush,
					strength: Tt,
					tune: wt && {
						rim: wt.rim,
						rimWidth: wt.rimWidth,
						fresnel: wt.fresnel,
						inner: wt.inner,
						reflection: wt.reflection,
						caustic: wt.caustic,
						mirror: wt.mirror,
						bendCurve: wt.bendCurve,
						bendDepth: wt.bendDepth,
						saturation: wt.saturation,
						frostEdge: wt.frostEdge
					},
					color: L(V[0], V[1], U),
					border: H ? L(H[0], H[1], U) : void 0,
					borderAlpha: d ? ee : void 0,
					borderWidth: d ? wt?.borderWidth : void 0,
					outline: d && te ? {
						...te,
						width: Math.max(0, wt?.outlineWidth ?? 1)
					} : void 0,
					surface: B,
					edgeClear: .2,
					cursorLight: wt?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: d ? {
						height: j,
						live: a,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - f) / 2 - ct,
								top: r.top + (r.height - g) / 2 - dt,
								width: f + 2 * ct + pt,
								height: g + dt + ut
							};
							l0(e, (i ? n.closest(i) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!s && e.matches(s),
								onStale: nt
							});
						}
					} : void 0,
					refraction: d ? {
						paint: (e) => {
							e.translate(ct, dt);
							let t = I(B), r = t !== G.fill;
							G.fill = t, e.fillStyle = t, e.fillRect(-ct, -dt, f + 2 * ct + pt, g + dt + ut);
							let c = (i ? n.closest(i) : null) ?? document.body, l = n.getBoundingClientRect(), u = l.left + (l.width - f) / 2, d = l.top + (l.height - g) / 2, p = e.canvas, m = `${p.width}:${p.height}:${Math.round(u * 2)}:${Math.round(d * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, h = performance.now();
							G.ctx ||= G.canvas.getContext("2d");
							let _ = {
								left: u - ct,
								top: d - dt,
								right: u + f + ct,
								bottom: d + g + ut
							}, v = u - G.lx + scrollX - G.sx, y = d - G.ly + scrollY - G.sy, b = G.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom;
							}), x = scrollX === G.sx && scrollY === G.sy ? b.every((e) => G.painted.includes(e)) : G.rigid && !b.length && !G.pins.some((e) => e.right > v - ct && e.left < v + f + ct && e.bottom > y - dt && e.top < y + g + ut), C = !a && x && G.size === `${p.width}:${p.height}` && Math.abs(v) < .05 && Math.abs(y) < .05, w = e.getTransform(), E = m !== G.key, D = !a && G.ex + G.ey > 0 && x && w.a === G.a && w.d === G.d && v - ct > G.box.left - .05 && y - dt > G.box.top - .05 && v + f + ct < G.box.right + .05 && y + g + ut < G.box.bottom + .05, O = G.scrolled;
							G.scrolled = !1, G.near !== X.near && (G.near = X.near, G.stale = !0);
							let k = h - G.at > (a ? 12 : 120), A = C && O, j = !!G.ctx && (G.stale || (D ? r : E && !C || k && !A));
							if (clearTimeout(G.timer), G.timer = 0, G.ctx && j) {
								G.stale = !1, G.key = m, G.at = h, G.size = `${p.width}:${p.height}`, G.lx = u, G.ly = d, G.sx = scrollX, G.sy = scrollY;
								let e = a ? 0 : S, t = a ? 0 : T, r = Math.round(e * w.a), i = Math.round(t * w.d);
								G.ex = r, G.ey = i, G.a = w.a, G.d = w.d, G.e = w.e, G.f = w.f, G.box = {
									left: -ct - e,
									top: -dt - t,
									right: f + ct + e,
									bottom: g + ut + t
								};
								let l = {
									left: _.left - e,
									top: _.top - t,
									right: _.right + e,
									bottom: _.bottom + t
								};
								(G.canvas.width !== p.width + 2 * r || G.canvas.height !== p.height + 2 * i) && (G.canvas.width = p.width + 2 * r, G.canvas.height = p.height + 2 * i);
								let v = G.ctx;
								v.setTransform(1, 0, 0, 1, 0, 0), v.clearRect(0, 0, G.canvas.width, G.canvas.height), v.setTransform(w.a, w.b, w.c, w.d, w.e + r, w.f + i);
								let y = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								c0(v, c, {
									origin: {
										left: u,
										top: d
									},
									region: l,
									pinnedIn: _,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!X.near?.includes(e) || !!s && e.matches(s),
									onStale: () => {
										G.stale = !0, X.dirty = !0, o.wake();
									},
									found: y
								}), G.pinned = y.pinned, G.rigid = !y.loose, G.painted = [], G.pins = [];
								for (let e of y.touched ? y.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > _.left && t.left < _.right && t.bottom > _.top && t.top < _.bottom && (G.painted.push(e), G.pins.push({
										left: t.left - u,
										top: t.top - d,
										right: t.right - u,
										bottom: t.bottom - d
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let M = D && !j, N = M ? -Math.round(G.ex + G.a * v + G.e - w.e) : -G.ex, P = M ? -Math.round(G.ey + G.d * y + G.f - w.f) : -G.ey;
							e.drawImage(G.canvas, N, P), e.restore(), (M ? !C || !O && h - G.at > m0.after : A && k && !j) && _0((e) => G.timer = e, () => {
								G.stale = !0, X.repaint = !0, o.wake();
							});
							let F = `${p.width}:${p.height}:${N}:${P}`, L = F !== G.read;
							return G.read = F, M && L && (g0 = h), j || r || L;
						},
						refract: P(44, 37, _t) * Math.max(0, wt?.refraction ?? 1),
						magnify: Math.max(0, wt?.magnify ?? 0),
						dispersion: Math.max(0, wt?.dispersion ?? .12),
						blurCenter: Math.max(0, wt?.clearBlur ?? .35),
						blurEdge: Math.max(0, wt?.clearBlurEdge ?? 2.2),
						frost: w(ne ? wt?.dark?.tint ?? St : St),
						blur: Ct,
						blurMix: wt?.frostMix,
						radial: wt?.bendMode === "radial" ? .065 * Math.max(0, wt?.refraction ?? 1) : void 0,
						bezel: it
					} : void 0,
					screenX: gt.left + gt.width / 2,
					screenY: gt.top + gt.height / 2,
					scale: gt.width / Math.max(f * ye, .001)
				};
			},
			drawn: () => {
				W || (W = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, X.grow = 1;
			}
		}, tt = () => n.matches(":disabled, [aria-disabled='true']"), nt = () => {
			X.dirty = !0, o.wake();
		};
		O.current = nt, N.current = () => {
			u && !n.matches(":disabled") && (v && b.current === "merged" && ue.x >= .15 ? be = !0 : xe(), nt());
		}, A.current = () => {
			u && !n.matches(":disabled") && (oe && (ce.v += f0.x, K.v += f0.y), ye = Math.max(0, j.current ?? .16), o.light(X), nt());
		}, u0.set(n, () => {
			o.light(X), nt();
		});
		let rt = () => {
			u && !tt() && (ae = !0, o.wake());
		}, it = () => {
			ae = !1, o.wake();
		}, at = (e) => {
			u && e.pointerType === "mouse" && !tt() && (oe = !0, nt());
		}, ot = () => {
			ae = !1, oe = !1, nt();
		}, st = (c ? n.closest(c) : null) ?? n;
		st !== n && (X.pressArea = st), st.addEventListener("pointerdown", rt), st.addEventListener("pointerup", it), st.addEventListener("pointercancel", it), st.addEventListener("pointerenter", at), st.addEventListener("pointerleave", ot);
		let ct = new IntersectionObserver(([e]) => {
			X.visible = e.isIntersecting, nt();
		});
		ct.observe(n);
		let lt = new ResizeObserver(nt);
		lt.observe(n), n.addEventListener("glass-measure", nt);
		let ut = new MutationObserver(nt);
		ut.observe(n, {
			childList: !0,
			attributes: !0,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		let dt = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) G.scrolled = !0;
			else if (r.contains(n)) G.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			X.repaint = !0, o.wake();
		};
		return d && addEventListener("scroll", dt, {
			passive: !0,
			capture: !0
		}), o.add(X), () => {
			o.remove(X), clearTimeout(G.timer), r.clearRect(0, 0, t.width, t.height), ct.disconnect(), lt.disconnect(), n.removeEventListener("glass-measure", nt), ut.disconnect(), removeEventListener("scroll", dt, { capture: !0 }), st.removeEventListener("pointerdown", rt), st.removeEventListener("pointerup", it), st.removeEventListener("pointercancel", it), st.removeEventListener("pointerenter", at), st.removeEventListener("pointerleave", ot), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of q) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", O.current = null, A.current = null, N.current = null, u0.delete(n);
		};
	}, [
		e,
		i,
		a,
		S,
		T,
		E,
		s,
		c,
		l,
		u,
		p
	]), /* @__PURE__ */ $.jsxs($.Fragment, { children: [/* @__PURE__ */ $.jsx(w0, {}), /* @__PURE__ */ $.jsx("canvas", {
		ref: y,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: -1,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// src/components/liquid-glass/glass-button.tsx
var E0 = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, ev = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function tv({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: s = !1, tempo: c, className: l = "", type: u = "button", ...d }) {
	let f = s ? `${K.Children.only(e).props.className ?? ""} ${l}` : l, p = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(f) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${E0[n]} ${ev[t]}`, m = (e) => /* @__PURE__ */ $.jsxs($.Fragment, { children: [
		/* @__PURE__ */ $.jsx(T0, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ $.jsx(b0, { children: r }),
		/* @__PURE__ */ $.jsx(b0, { children: e }),
		r && i === "end" && /* @__PURE__ */ $.jsx(b0, { children: r })
	] });
	if (s) {
		let t = K.Children.only(e);
		return K.cloneElement(t, {
			...d,
			"data-glass-host": "",
			"data-glass-tempo": c,
			className: `${p} ${t.props.className ?? ""} ${l}`
		}, m(t.props.children));
	}
	return /* @__PURE__ */ $.jsx(T_, {
		"data-glass-host": "",
		"data-glass-tempo": c,
		type: u,
		className: `${p} ${l}`,
		...d,
		children: m(e)
	});
}
// src/components/liquid-glass/glass-gather.ts
var nv = {
	span: 420,
	reach: 1.15,
	in: 360,
	release: 220,
	run: 1100,
	ramp: 140,
	ringIn: 120,
	peek: .08,
	tight: 28,
	pull: .16,
	falloff: .45,
	haze: 16,
	crest: 22,
	trough: 8,
	wake: 14,
	split: 2
}, rv = 120, iv = "#version 300 es\nin vec2 aPos;\nout vec2 vUV;\nvoid main() {\n  vUV = aPos * 0.5 + 0.5;\n  vUV.y = 1.0 - vUV.y;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", av = "#version 300 es\nprecision highp float;\nin vec2 vUV;\nout vec4 outColor;\nuniform sampler2D uPage;\nuniform vec2  uRes;     // the field, CSS px\nuniform float uDpr;\nuniform vec2  uO;       // the point, CSS px from the field's top left\nuniform float uSpan;    // the length the lean is measured by, CSS px\nuniform float uReach;   // where the field ends, CSS px from the point\nuniform float uScale;   // 0..1, how hard the page moves, by the span\nuniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)\nuniform float uHaze;    // 0..1, how much the gather softens\nuniform float uFront;   // the crest, CSS px from the point\nuniform float uWidth;   // crest half-width, CSS px\nuniform float uRing;    // 0..1, ripple strength (fades as it travels)\nuniform vec2  uLean;    // the pull at the point, and the share of the span it fades over\nuniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px\nuniform float uSplit;   // how far apart the colours are read at the crest, CSS px\nuniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)\nuniform float uKeepR;   // its corner radius, CSS px\nuniform float uKeepSoft; // how far in from its edge the picture fades out, CSS px (0: at the edge)\n\nvec4 page(vec2 p, float lod) {\n  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);\n}\n\nvec4 soft(vec2 p, float r) {\n  if (r < 0.4) return page(p, 0.0);\n  float lod = max(0.0, log2(r * uDpr / 5.0));\n  vec4 acc = page(p, lod);\n  for (int i = 1; i < 16; i++) {\n    float fi = float(i);\n    float a = fi * 2.39996;\n    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);\n  }\n  return acc / 16.0;\n}\n\nvoid main() {\n  vec2 px = vUV * uRes;\n  vec2 d = px - uO;\n  float dist = length(d);\n  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);\n  // The field ends where nothing is moved any more: past it the page itself shows.\n  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);\n\n  // Gather: read further out near the point, so the page there is drawn in towards it. The\n  // softening rings it: the point is where something is about to stand, and the blur comes in around it.\n  float near = exp(-dist / (uLean.y * uSpan));\n  vec2 move = d * uGather * uLean.x * near;\n  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);\n\n  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the\n  // surface ripples and springs flat. It runs out of the point, every way alike.\n  float u = (dist - uFront) / uWidth;\n  float crest = exp(-u * u);\n  float trough = exp(-pow(abs((u + 2.6) / 1.4), 2.0));\n  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;\n  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.\n  blur += uWave.w * uScale * uRing * exp(-pow(abs((u * 0.5 + 0.2) / 0.9), 2.0));\n\n  move *= within;\n  blur *= within;\n\n  // The picture shows only where it differs from the page under it.\n  float shown = smoothstep(0.2, 1.2, length(move) + blur);\n  // What was pressed is left as it is, live: the page leans in around it.\n  if (uKeep.z > 0.0) {\n    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;\n    // (A box of room around what was pressed lets the picture go softly, over its room: light\n    // that reaches past the glass, a lit thumb's halo, fades there and is not cut off on a line.)\n    shown *= smoothstep(-0.5 - uKeepSoft, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);\n  }\n  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as\n  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three\n  // exponentials a pixel, and the compiler then rounds one value in two million another way.)\n  if (shown <= 0.0) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  vec2 sp = px + move;\n  vec4 col = soft(sp, blur);\n\n  // A hairline of colour either side of the crest, as soft as the page around it.\n  float split = crest * uRing * uSplit * uScale * within;\n  if (split > 0.3) {\n    float lod = max(0.0, log2(blur * uDpr / 5.0));\n    col.r = page(sp + dir * split, lod).r;\n    col.b = page(sp - dir * split, lod).b;\n  }\n\n  outColor = vec4(col.rgb * shown, shown);\n}", ov = .19, sv;
function cv() {
	if (sv !== void 0) return sv;
	sv = null;
	let e = document.createElement("canvas"), t = e.getContext("webgl2", {
		alpha: !0,
		premultipliedAlpha: !0,
		antialias: !1,
		depth: !1,
		stencil: !1
	}), n = document.createElement("canvas"), r = n.getContext("2d");
	if (!t || !r) return null;
	let i = (e, n) => {
		let r = t.createShader(e);
		return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
	}, a = i(t.VERTEX_SHADER, iv), o = i(t.FRAGMENT_SHADER, av), s = t.createProgram();
	if (!a || !o || !s) return null;
	if (t.attachShader(s, a), t.attachShader(s, o), t.linkProgram(s), !t.getProgramParameter(s, t.LINK_STATUS)) {
		for (let e of [a, o]) t.getShaderParameter(e, t.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", t.getShaderInfoLog(e));
		return null;
	}
	t.useProgram(s), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), t.STATIC_DRAW);
	let c = t.getAttribLocation(s, "aPos");
	t.enableVertexAttribArray(c), t.vertexAttribPointer(c, 2, t.FLOAT, !1, 0, 0), t.uniform1i(t.getUniformLocation(s, "uPage"), 0);
	let l = {};
	for (let e of [
		"uRes",
		"uDpr",
		"uO",
		"uSpan",
		"uReach",
		"uScale",
		"uGather",
		"uHaze",
		"uFront",
		"uWidth",
		"uRing",
		"uLean",
		"uWave",
		"uSplit",
		"uKeep",
		"uKeepR",
		"uKeepSoft"
	]) l[e] = t.getUniformLocation(s, e);
	return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-glass-gather", ""), e.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
		lv?.end(), sv = null;
	}), sv = {
		canvas: e,
		gl: t,
		at: l,
		tex: null,
		tw: 0,
		th: 0,
		picture: n,
		ctx: r
	};
}
var lv = null, uv = 2;
function dv(e, t = {}) {
	let n = 0, r = 0, i = 0, a = 0, o = !1, s = function(e, t, n, r) {
		if (!(!(typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches) && _() && cv())) return null;
		let i = _(), a = cv();
		if (!i || !a) return null;
		let { canvas: o, gl: s, at: c, picture: l, ctx: u } = a, d = Math.max(120, t.span ?? nv.span), f = d * nv.reach, p = Math.max(0, Math.floor(e.x - f)), m = Math.max(0, Math.ceil(t.above ?? 0), Math.floor(e.y - f)), h = Math.min(innerWidth, Math.ceil(e.x + f)), g = Math.min(innerHeight, Math.ceil(e.y + f)), v = h - p, y = g - m;
		if (v < 8 || y < 8) return null;
		let b = Math.min(2, devicePixelRatio || 1), x = lv?.gather ?? 0;
		lv?.end();
		let S = (e) => e.hasAttribute("data-glass-skip") || !!t.skip?.(e), C = !1, T = () => {
			C = !1, u.setTransform(b, 0, 0, b, 0, 0), u.fillStyle = F(document.body), u.fillRect(0, 0, v, y), c0(u, document.body, {
				origin: {
					left: p,
					top: m
				},
				region: {
					left: p,
					top: m,
					right: h,
					bottom: g
				},
				skip: S,
				onStale: () => void (C = !0)
			}), s.texSubImage2D(s.TEXTURE_2D, 0, 0, 0, s.RGBA, s.UNSIGNED_BYTE, l), s.generateMipmap(s.TEXTURE_2D);
		};
		l.width = Math.round(v * b), l.height = Math.round(y * b), o.width = l.width, o.height = l.height, o.style.left = `${p}px`, o.style.top = `${m}px`, o.style.width = `${v}px`, o.style.height = `${y}px`, s.viewport(0, 0, o.width, o.height), s.activeTexture(s.TEXTURE0), !a.tex || a.tw !== l.width || a.th !== l.height ? (a.tex && s.deleteTexture(a.tex), a.tex = s.createTexture(), s.bindTexture(s.TEXTURE_2D, a.tex), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_S, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_WRAP_T, s.CLAMP_TO_EDGE), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MAG_FILTER, s.LINEAR), s.texParameteri(s.TEXTURE_2D, s.TEXTURE_MIN_FILTER, s.LINEAR_MIPMAP_LINEAR), s.texStorage2D(s.TEXTURE_2D, Math.floor(Math.log2(Math.max(l.width, l.height))) + 1, s.RGBA8, l.width, l.height), a.tw = l.width, a.th = l.height) : s.bindTexture(s.TEXTURE_2D, a.tex), T();
		let E = performance.now(), D = w(d / 600, .25, 1), O = .5 * f / Math.sqrt(nv.tight);
		s.uniform2f(c.uRes, v, y), s.uniform1f(c.uDpr, b), s.uniform2f(c.uO, e.x - p, e.y - m), s.uniform1f(c.uSpan, d), s.uniform1f(c.uReach, f), s.uniform1f(c.uScale, D), s.uniform1f(c.uWidth, O);
		let k = nv.pull, A = nv.falloff * d, j = (t.haze ?? nv.haze) * D;
		s.uniform2f(c.uLean, k, nv.falloff), s.uniform4f(c.uWave, t.haze ?? nv.haze, nv.crest, nv.trough, nv.wake), s.uniform1f(c.uSplit, nv.split);
		let M = t.keep && parseFloat(getComputedStyle(t.keep).borderTopLeftRadius) || 0, N = Math.max(0, t.soft ?? 0), P = "", I = () => {
			let e = t.keep?.getBoundingClientRect(), n = e ? `${e.left},${e.top},${e.width},${e.height}` : "";
			if (!e || n === P) return;
			P = n, s.uniform4f(c.uKeep, e.left + e.width / 2 - p, e.top + e.height / 2 - m, e.width / 2, e.height / 2), s.uniform1f(c.uKeepR, Math.min(e.width / 2, e.height / 2, M));
			let r = t.keep instanceof HTMLElement && t.keep.offsetWidth ? e.width / t.keep.offsetWidth : 1;
			s.uniform1f(c.uKeepSoft, N * r);
		};
		s.uniform4f(c.uKeep, 0, 0, 0, 0), s.uniform1f(c.uKeepR, 0), s.uniform1f(c.uKeepSoft, 0), I();
		let L = performance.now(), R = !1, z = () => {}, B = () => {
			R || (R = !0, z(), removeEventListener("scroll", V, { capture: !0 }), removeEventListener("resize", B), o.remove(), lv === H && (lv = null));
		}, V = () => {
			r?.() || B();
		}, H = {
			end: B,
			gather: x
		};
		lv = H;
		let ee = !0;
		return addEventListener("scroll", V, {
			capture: !0,
			passive: !0
		}), addEventListener("resize", B), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT), document.body.appendChild(o), z = i.drive(() => {
			if (R) return !1;
			let i = performance.now();
			r?.() || (C ? T() : i - E >= rv && (E = i, document.getAnimations().some((e) => {
				if (e.playState !== "running") return !1;
				let t = e.effect?.target;
				if (!t) return !1;
				for (let e = t; e; e = e.parentElement) if (S(e)) return !1;
				let n = t.getBoundingClientRect();
				return n.width > 0 && n.height > 0 && n.right > p && n.left < h && n.bottom > m && n.top < g;
			}) && T())), t.keep?.isConnected && !r?.() && I();
			let a = n(i - L, x, f);
			if (!a) return B(), !1;
			H.gather = a.gather;
			let l = a.ring > 0 ? f : function(e, t, n, r) {
				let i = (r) => r * e * Math.exp(-r / n) + t * Math.exp(-2 * r / n);
				if (e * n / Math.E + t * Math.exp(-96 / n) < ov) return 0;
				if (i(r) >= ov) return r;
				let a = Math.min(n, r);
				if (i(a) < ov) return a;
				let o = r;
				for (let e = 0; e < 24; e++) {
					let e = (a + o) / 2;
					i(e) >= ov ? a = e : o = e;
				}
				return o;
			}(Math.abs(a.gather) * k, Math.abs(a.haze) * j, A, f);
			if (l <= 0) return ee || (ee = !0, s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT)), !0;
			ee = !1, s.uniform1f(c.uGather, a.gather), s.uniform1f(c.uHaze, a.haze), s.uniform1f(c.uFront, a.front), s.uniform1f(c.uRing, a.ring), s.clearColor(0, 0, 0, 0), s.clear(s.COLOR_BUFFER_BIT);
			let u = Math.max(0, Math.floor((e.x - p - l - 1) * b)), d = Math.min(o.width, Math.ceil((e.x - p + l + 1) * b)), _ = Math.max(0, Math.floor((e.y - m - l - 1) * b)), v = Math.min(o.height, Math.ceil((e.y - m + l + 1) * b)), y = d - u < o.width || v - _ < o.height;
			return y && (s.enable(s.SCISSOR_TEST), s.scissor(u, o.height - v, Math.max(0, d - u), Math.max(0, v - _))), s.drawArrays(s.TRIANGLES, 0, 3), y && s.disable(s.SCISSOR_TEST), !0;
		}), {
			end: B,
			canvas: o
		};
	}(e, t, (e, t, o) => ({
		gather: n,
		haze: r,
		front: i * o,
		ring: a
	}), () => o);
	return s && {
		lean: (e, t = e) => {
			n = w(e, 0, uv), r = w(t);
		},
		ripple: (e, t) => {
			i = w(e), a = w(t, 0, uv);
		},
		still: () => void (o = !0),
		end: s.end,
		canvas: s.canvas
	};
}
// src/components/liquid-glass/glass-wave-model.ts
var fv = {
	colorful: {
		colors: [
			[
				255,
				201,
				21
			],
			[
				126,
				196,
				255
			],
			[
				180,
				40,
				230
			],
			[
				235,
				100,
				160
			],
			[
				255,
				176,
				122
			],
			[
				154,
				160,
				255
			],
			[
				127,
				217,
				238
			]
		],
		ahead: [
			255,
			122,
			182
		],
		behind: [
			90,
			190,
			255
		]
	},
	green: {
		colors: [
			[
				53,
				186,
				0
			],
			[
				140,
				235,
				90
			],
			[
				0,
				196,
				110
			],
			[
				190,
				250,
				130
			],
			[
				40,
				160,
				60
			],
			[
				110,
				225,
				160
			],
			[
				90,
				210,
				40
			]
		],
		ahead: [
			196,
			255,
			120
		],
		behind: [
			0,
			150,
			70
		]
	},
	ocean: {
		colors: [
			[
				40,
				120,
				255
			],
			[
				90,
				200,
				255
			],
			[
				20,
				80,
				200
			],
			[
				120,
				230,
				240
			],
			[
				60,
				150,
				255
			],
			[
				150,
				180,
				255
			],
			[
				0,
				180,
				220
			]
		],
		ahead: [
			150,
			230,
			255
		],
		behind: [
			30,
			70,
			220
		]
	},
	sunset: {
		colors: [
			[
				255,
				140,
				60
			],
			[
				255,
				90,
				120
			],
			[
				255,
				200,
				80
			],
			[
				240,
				70,
				90
			],
			[
				255,
				170,
				120
			],
			[
				220,
				90,
				200
			],
			[
				255,
				120,
				80
			]
		],
		ahead: [
			255,
			220,
			120
		],
		behind: [
			200,
			60,
			160
		]
	},
	mono: {
		colors: [
			[
				240,
				240,
				245
			],
			[
				200,
				205,
				215
			],
			[
				255,
				255,
				255
			],
			[
				170,
				175,
				190
			],
			[
				225,
				228,
				235
			],
			[
				190,
				195,
				205
			],
			[
				245,
				245,
				250
			]
		],
		ahead: [
			255,
			255,
			255
		],
		behind: [
			160,
			165,
			180
		]
	}
}, pv = {
	colorful: {
		colors: [
			[
				255,
				186,
				0
			],
			[
				70,
				160,
				255
			],
			[
				180,
				40,
				230
			],
			[
				235,
				90,
				150
			],
			[
				255,
				140,
				80
			],
			[
				120,
				110,
				255
			],
			[
				40,
				190,
				220
			]
		],
		ahead: [
			235,
			90,
			150
		],
		behind: [
			70,
			160,
			255
		]
	},
	green: {
		colors: [
			[
				53,
				186,
				0
			],
			[
				40,
				160,
				60
			],
			[
				0,
				196,
				110
			],
			[
				90,
				210,
				40
			],
			[
				0,
				150,
				70
			],
			[
				60,
				200,
				120
			],
			[
				70,
				180,
				20
			]
		],
		ahead: [
			53,
			186,
			0
		],
		behind: [
			0,
			150,
			70
		]
	},
	ocean: {
		colors: [
			[
				40,
				120,
				255
			],
			[
				20,
				80,
				200
			],
			[
				60,
				150,
				255
			],
			[
				0,
				140,
				220
			],
			[
				30,
				70,
				220
			],
			[
				90,
				130,
				255
			],
			[
				0,
				160,
				230
			]
		],
		ahead: [
			60,
			150,
			255
		],
		behind: [
			30,
			70,
			220
		]
	},
	sunset: {
		colors: [
			[
				255,
				140,
				60
			],
			[
				255,
				90,
				120
			],
			[
				240,
				150,
				40
			],
			[
				240,
				70,
				90
			],
			[
				255,
				120,
				80
			],
			[
				220,
				90,
				200
			],
			[
				235,
				100,
				60
			]
		],
		ahead: [
			255,
			140,
			60
		],
		behind: [
			200,
			60,
			160
		]
	},
	mono: {
		colors: [
			[
				150,
				154,
				162
			],
			[
				120,
				124,
				134
			],
			[
				175,
				178,
				186
			],
			[
				105,
				109,
				118
			],
			[
				140,
				144,
				152
			],
			[
				165,
				168,
				176
			],
			[
				128,
				132,
				140
			]
		],
		ahead: [
			175,
			178,
			186
		],
		behind: [
			100,
			104,
			112
		]
	}
}, mv = {
	colour: .6,
	blur: .35,
	trail: .5
};
function hv(e) {
	return e.anticipation + Math.max(e.travel * .6, e.linger + e.rimFade, e.linger + e.hairlineLinger + e.hairlineFade, e.particleLife);
}
function gv(e, t, n, r) {
	let i = (e, t, n) => {
		let r = 1 - e;
		return 3 * r * r * e * t + 3 * r * e * e * n + e * e * e;
	};
	return (a) => {
		if (a <= 0) return 0;
		if (a >= 1) return 1;
		let o = 0, s = 1;
		for (let t = 0; t < 24; t++) {
			let t = (o + s) / 2;
			i(t, e, n) < a ? o = t : s = t;
		}
		return i((o + s) / 2, t, r);
	};
}
var _v = gv(.22, 1, .36, 1), vv = [
	.22,
	1,
	.36,
	1
], yv = _v, bv = gv(.42, 0, .58, 1), xv = (e, t, n) => {
	let r = Math.min(Math.max((n - e) / (t - e), 0), 1);
	return r * r * (3 - 2 * r);
};
function Sv() {
	return {
		ox: 0,
		oy: 0,
		tilt: 0,
		spine: 0,
		radius: 0,
		moved: 0,
		squash: 1,
		time: 0,
		energy: 0,
		swell: 0,
		width: 0,
		height: 0,
		gravity: 0,
		glow: 0,
		clearRadius: 0,
		hairClearRadius: 0,
		rim: 0,
		sparkle: 0,
		flying: 0,
		launched: !1,
		hasCleared: !1,
		ring: !1,
		sideways: !1,
		hold: 0
	};
}
var Cv = /* @__PURE__ */ new Float32Array(21), wv = (e, t, n) => {
	let r = Math.sin(e * t + n) * 43758.5453;
	return r - Math.floor(r);
}, Tv = (e, t, n) => {
	let r = Math.sin(e * 12.9898 + t * 78.233 + n * 37.719) * 43758.5453;
	return r - Math.floor(r);
};
function Ev(e, t, n, r, i = {
	x: 0,
	y: 0,
	a: 0
}) {
	let a = .5 + .5 * Math.sin(t.time * e.twinkleRate + e.phase), o = e.brightness * (.7 + .3 * a), s = Math.min(Math.max(r.particleSpread, 0), 1), c = n.x + n.w / 2, l = n.y + n.h / 2;
	if (!t.launched) {
		let a = t.time / e.hop + e.hopOffset, s = Math.floor(a), u = a - s, d = xv(0, .25, u) * (1 - xv(.55, 1, u)), f = 1 - xv(r.anticipation * .75, r.anticipation, t.time), p = t.sparkle * d * f * o * r.gatherDots;
		if (t.ring) {
			let t = Tv(e.index, s, 1) * 2 * Math.PI, a = Math.min(n.w, n.h) / 2 + r.particleGap + r.particleFlight, o = a + Math.max(r.particleReach - a, 0) * Tv(e.index, s, 2) - r.particleFlight * u * u;
			return i.x = c + Math.cos(t) * o, i.y = l + Math.sin(t) * o, i.a = p, i;
		}
		let m = (t.sideways ? n.h : n.w) / 2, h = (t.sideways ? n.w : n.h) / 2, g = (Tv(e.index, s, 1) * 2 - 1) * (m + 24), _ = r.particleGap + r.particleFlight, v = _ + Math.max(r.particleReach - _, 0) * Tv(e.index, s, 2), y = Math.min(n.w, n.h) / 2, b = h + v, x = Math.min(Math.max(g, -m + y), m - y), S = t.sideways ? c + b : c + g, C = t.sideways ? l + g : l - b, w = (t.sideways ? c + h : c + x) - S, T = (t.sideways ? l + x : l - h) - C, E = Math.max(Math.hypot(w, T), 1), D = r.particleFlight * u * u;
		return i.x = S + w / E * D, i.y = C + T / E * D, i.a = p, i;
	}
	let u = (1 - xv(e.life * .55, e.life, t.flying)) * o, d = e.sway * Math.sin(e.swayRate * t.flying + e.phase) * Math.min(t.flying / .25, 1);
	if (t.ring) {
		let r = Math.min(n.w, n.h) / 2, a = r + ((t.radius - r) * e.pace + e.drift * t.flying) * s, o = Math.cos(e.heading), c = Math.sin(e.heading);
		return i.x = t.ox + o * a - c * d, i.y = t.oy + c * a + o * d, i.a = u, i;
	}
	let f = Math.min(n.w, n.h) / 2, p = 1 + .22 * t.moved * e.pace * s, m = e.column * (t.sideways ? n.h : n.w) / 2 * p + d, h = (f + (t.radius - f) * e.pace * s) * (1 - .3 * e.column * e.column) + e.drift * t.flying * s, g = Math.cos(t.tilt), _ = Math.sin(t.tilt);
	return i.x = t.ox + g * m + _ * h, i.y = t.oy + _ * m - g * h, i.a = u, i;
}
function ey(e) {
	let t = (e) => {
		let t = e / 255;
		return t <= .04045 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, [n, r, i] = [
		t(e[0]),
		t(e[1]),
		t(e[2])
	], a = Math.cbrt(.4122214708 * n + .5363325363 * r + .0514459929 * i), o = Math.cbrt(.2119034982 * n + .6806995451 * r + .1073969566 * i), s = Math.cbrt(.0883024619 * n + .2817188376 * r + .6299787005 * i);
	return [
		.2104542553 * a + .793617785 * o - .0040720468 * s,
		1.9779984951 * a - 2.428592205 * o + .4505937099 * s,
		.0259040371 * a + .7827717662 * o - .808675766 * s
	];
}
// src/components/liquid-glass/glass-wave-renderer.ts
var ty = "#version 300 es\nin vec2 aPos;\nout vec2 vUv;\nvoid main() {\n  vUv = aPos * 0.5 + 0.5;\n  gl_Position = vec4(aPos, 0.0, 1.0);\n}", ny = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uTex;\nuniform vec2 uStep;\nuniform float uSigma;\nout vec4 outColor;\nvoid main() {\n  float r = ceil(uSigma * 3.0);\n  vec4 acc = vec4(0.0);\n  float wsum = 0.0;\n  for (float i = -48.0; i <= 48.0; i += 1.0) {\n    if (abs(i) > r) continue;\n    float w = exp(-0.5 * i * i / (uSigma * uSigma));\n    acc += texture(uTex, vUv + uStep * i) * w;\n    wsum += w;\n  }\n  outColor = acc / wsum;\n}", ry = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform sampler2D uTex;\nuniform float uLod;\nout vec4 outColor;\nvoid main() { outColor = textureLod(uTex, vUv, uLod); }", iy = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform float uLight;
uniform vec3 uLumps[7];
out vec4 outColor;

const float coverZone = ${60 .toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < 7; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow(abs((d - 30.0) / 50.0), 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow(abs((d + 84.0) / 72.0), 2.0)));
  lab.yz *= 1.22;
  // the near-white core just behind the front: a glow on a dark screen, a milky ring on a light one
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * (1.0 - uLight) * exp(-pow(abs((d + 8.0) / 26.0), 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    // the edge line leans to white on a dark surface, to near-black on a light one
    vec3 hair = mix(oklabToSRGB(rimLab), mix(vec3(1.0), vec3(0.05), uLight), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`, ay = "#version 300 es\nin vec3 aDot;\nuniform vec2 uSize;\nuniform float uPoint;\nout float vA;\nvoid main() {\n  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);\n  gl_Position = vec4(clip, 0.0, 1.0);\n  gl_PointSize = uPoint;\n  vA = aDot.z;\n}", oy = "#version 300 es\nprecision highp float;\nin float vA;\nuniform float uScale;\nuniform float uPoint;\nuniform float uLight;\nout vec4 outColor;\nvoid main() {\n  float a = fract(vA);\n  float size = floor(vA) / 10.0;\n  float r = length(gl_PointCoord - 0.5) * uPoint;\n  float edge = size * uScale * 0.5;\n  float cov = clamp(edge - r + 0.5, 0.0, 1.0);\n  // white particles on a dark surface, near-black on a light one\n  outColor = vec4(mix(vec3(1.0), vec3(0.05), uLight) * a * cov, a * cov);\n}";
function sy(e, t, n) {
	let r = e.createShader(t);
	if (e.shaderSource(r, n), e.compileShader(r), !e.getShaderParameter(r, e.COMPILE_STATUS)) throw Error(`${t === e.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${e.isContextLost() ? "context lost" : e.getShaderInfoLog(r)}`);
	return r;
}
function cy(e, t, n) {
	let r = e.createProgram();
	if (e.attachShader(r, sy(e, e.VERTEX_SHADER, t)), e.attachShader(r, sy(e, e.FRAGMENT_SHADER, n)), e.bindAttribLocation(r, 0, "aPos"), e.bindAttribLocation(r, 0, "aDot"), e.linkProgram(r), !e.getProgramParameter(r, e.LINK_STATUS)) throw Error(e.getProgramInfoLog(r) || "link");
	let i = /* @__PURE__ */ new Map();
	return {
		p: r,
		loc: (t) => (i.has(t) || i.set(t, e.getUniformLocation(r, t)), i.get(t))
	};
}
var ly = [
	"uC0",
	"uC1",
	"uC2",
	"uR0",
	"uR1",
	"uR2"
], uy = 7;
function dy(e) {
	return {
		w: e.naturalWidth || e.videoWidth || e.displayWidth || e.width || 1,
		h: e.naturalHeight || e.videoHeight || e.displayHeight || e.height || 1
	};
}
var fy = class {
	canvas;
	gl;
	quad;
	dots;
	main;
	blur;
	copy;
	dot;
	screens = {
		content: null,
		revealed: null
	};
	blank = null;
	sizePt = {
		w: 1,
		h: 1
	};
	farBlur = -1;
	field = /* @__PURE__ */ new Float32Array(19);
	dotsSize = 0;
	pal = /* @__PURE__ */ new Float32Array(27);
	palKey = null;
	ahead = /* @__PURE__ */ new Float32Array(3);
	behind = /* @__PURE__ */ new Float32Array(3);
	alpha;
	ok;
	constructor(e, t = {}) {
		this.canvas = e, this.alpha = !!t.alpha;
		let n = e.getContext("webgl2", {
			antialias: !1,
			premultipliedAlpha: !0,
			alpha: this.alpha,
			depth: !1,
			stencil: !1,
			preserveDrawingBuffer: !1
		});
		this.ok = !!n, this.gl = n, n ? (this.main = cy(n, ty, iy), this.blur = cy(n, ty, ny), this.copy = cy(n, ty, ry), this.dot = cy(n, ay, oy), this.quad = n.createBuffer(), n.bindBuffer(n.ARRAY_BUFFER, this.quad), n.bufferData(n.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), n.STATIC_DRAW), this.dots = n.createBuffer()) : (this.quad = this.dots = null, this.main = this.blur = this.copy = this.dot = null);
	}
	get lost() {
		return !this.ok || this.gl.isContextLost();
	}
	get maxTextureSize() {
		return this.ok ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 0;
	}
	has(e) {
		return !!this.screens[e];
	}
	texture(e, t, n, r = !1) {
		let i = this.gl, a = i.createTexture();
		return i.bindTexture(i.TEXTURE_2D, a), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), n ? i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, i.RGBA, i.UNSIGNED_BYTE, n) : i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, e, t, 0, i.RGBA, i.UNSIGNED_BYTE, null), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, r ? i.LINEAR_MIPMAP_LINEAR : i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), r && i.generateMipmap(i.TEXTURE_2D), a;
	}
	target(e, t) {
		let n = this.gl, r = this.texture(e, t), i = n.createFramebuffer();
		return n.bindFramebuffer(n.FRAMEBUFFER, i), n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, r, 0), {
			tex: r,
			fb: i,
			w: e,
			h: t
		};
	}
	drop(e) {
		e && (this.gl.deleteTexture(e.tex), this.gl.deleteFramebuffer(e.fb));
	}
	quadDraw(e) {
		let t = this.gl;
		t.useProgram(e.p), t.bindBuffer(t.ARRAY_BUFFER, this.quad), t.enableVertexAttribArray(0), t.vertexAttribPointer(0, 2, t.FLOAT, !1, 0, 0), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
	}
	blurred(e, t, n, r, i) {
		let a = this.gl, o = r * (t / this.sizePt.w), s = Math.max(1, Math.round(o / 5)), c = Math.max(1, Math.round(t / s)), l = Math.max(1, Math.round(n / s)), u = i;
		u && u.w === c && u.h === l || (this.drop(u), u = this.target(c, l));
		let d = this.scratch(c, l);
		a.viewport(0, 0, c, l), a.bindFramebuffer(a.FRAMEBUFFER, u.fb), a.activeTexture(a.TEXTURE0), a.bindTexture(a.TEXTURE_2D, e), a.useProgram(this.copy.p), a.uniform1i(this.copy.loc("uTex"), 0), a.uniform1f(this.copy.loc("uLod"), Math.log2(s)), this.quadDraw(this.copy);
		let f = o / s;
		return a.useProgram(this.blur.p), a.uniform1i(this.blur.loc("uTex"), 0), a.uniform1f(this.blur.loc("uSigma"), Math.max(f, .01)), a.bindFramebuffer(a.FRAMEBUFFER, d.fb), a.bindTexture(a.TEXTURE_2D, u.tex), a.uniform2f(this.blur.loc("uStep"), 1 / c, 0), this.quadDraw(this.blur), a.bindFramebuffer(a.FRAMEBUFFER, u.fb), a.bindTexture(a.TEXTURE_2D, d.tex), a.uniform2f(this.blur.loc("uStep"), 0, 1 / l), this.quadDraw(this.blur), a.bindFramebuffer(a.FRAMEBUFFER, null), u;
	}
	scratches = /* @__PURE__ */ new Map();
	scratch(e, t) {
		let n = `${e}x${t}`, r = this.scratches.get(n);
		return r || (r = this.target(e, t), this.scratches.set(n, r)), r;
	}
	setScreen(e, t, n, r, i = "content") {
		if (!this.ok) return;
		let a = this.gl, { w: o, h: s } = dy(e);
		this.sizePt.w = t, this.sizePt.h = n;
		let c = this.screens[i];
		c && (c.w !== o || c.h !== s) && (this.dropScreen(c), c = null), c ? (a.bindTexture(a.TEXTURE_2D, c.sharp), a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), a.texImage2D(a.TEXTURE_2D, 0, a.RGBA, a.RGBA, a.UNSIGNED_BYTE, e), a.generateMipmap(a.TEXTURE_2D)) : c = {
			sharp: this.texture(o, s, e, !0),
			near: null,
			far: null,
			w: o,
			h: s
		}, c.near = this.blurred(c.sharp, c.w, c.h, uy, c.near), c.far = this.blurred(c.sharp, c.w, c.h, Math.max(r, uy), c.far), this.screens[i] = c, this.farBlur = r;
	}
	setSize(e, t) {
		this.sizePt.w = Math.max(e, 1), this.sizePt.h = Math.max(t, 1);
	}
	clearScreen(e) {
		this.ok && (this.dropScreen(this.screens[e]), this.screens[e] = null);
	}
	dropScreen(e) {
		e && (this.gl.deleteTexture(e.sharp), this.drop(e.near), this.drop(e.far));
	}
	patchScreen(e, t, n, r) {
		if (!this.ok) return;
		let i = this.screens[e];
		if (!i) return;
		let { w: a, h: o } = dy(t);
		if (n < 0 || r < 0 || n + a > i.w || r + o > i.h) return;
		let s = this.gl;
		s.bindTexture(s.TEXTURE_2D, i.sharp), s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), s.texSubImage2D(s.TEXTURE_2D, 0, n, r, s.RGBA, s.UNSIGNED_BYTE, t), s.generateMipmap(s.TEXTURE_2D);
	}
	reblur(e) {
		if (!this.ok) return;
		let t = this.screens[e];
		t && (t.near = this.blurred(t.sharp, t.w, t.h, uy, t.near), t.far = this.blurred(t.sharp, t.w, t.h, Math.max(this.farBlur, uy), t.far));
	}
	setBlur(e) {
		if (this.ok && e !== this.farBlur) {
			this.farBlur = e;
			for (let t of [this.screens.content, this.screens.revealed]) t && (t.far = this.blurred(t.sharp, t.w, t.h, Math.max(e, uy), t.far));
		}
	}
	clear() {
		if (!this.ok) return;
		let e = this.gl;
		e.bindFramebuffer(e.FRAMEBUFFER, null), e.viewport(0, 0, this.canvas.width, this.canvas.height), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT);
	}
	blankTexture() {
		if (!this.blank) {
			let e = this.gl;
			this.blank = e.createTexture(), e.bindTexture(e.TEXTURE_2D, this.blank), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST);
		}
		return this.blank;
	}
	render(e, t, n, r, i = {}) {
		if (!this.ok) return;
		let a = this.screens.content;
		if (!a && !this.alpha) return;
		if (!e && this.alpha) {
			this.clear();
			return;
		}
		let o = i.same ? a : this.screens.revealed ?? a, s = this.gl, c = this.canvas.width, l = this.canvas.height;
		s.bindFramebuffer(s.FRAMEBUFFER, null), s.viewport(0, 0, c, l), s.disable(s.BLEND);
		let u = this.main;
		s.useProgram(u.p);
		let d = a ? null : this.blankTexture();
		for (let e = 0; e < 6; e++) {
			let t = e < 3 ? a : o, n = t ? e % 3 == 0 ? t.sharp : e % 3 == 1 ? t.near.tex : t.far.tex : d;
			s.activeTexture(s.TEXTURE0 + e), s.bindTexture(s.TEXTURE_2D, n), s.uniform1i(u.loc(ly[e]), e);
		}
		s.uniform2f(u.loc("uSize"), this.sizePt.w, this.sizePt.h), s.uniform2f(u.loc("uPx"), c, l);
		let f = !!e;
		if (s.uniform1i(u.loc("uLive"), +!!f), !e) {
			s.uniform1i(u.loc("uRevealed"), 0), this.quadDraw(u);
			return;
		}
		let p = a ? Math.min(Math.max(i.gain ?? 1, 0), 1) : 0, m = e.energy * p, h = e.gravity * p, g = this.field;
		g[0] = e.ox, g[1] = e.oy, g[2] = e.spine, g[3] = e.radius, g[4] = e.squash, g[5] = e.time, g[6] = m, g[7] = e.swell, g[8] = e.width, g[9] = e.height, g[10] = h, g[11] = e.glow, g[12] = e.clearRadius, g[13] = e.rim, g[14] = e.tilt, g[15] = +!!e.ring, g[16] = e.hold, g[17] = +!!e.launched, g[18] = e.hairClearRadius, s.uniform1fv(u.loc("uF"), g);
		let _ = m > 0;
		s.uniform1i(u.loc("uContent"), +!e.hasCleared), s.uniform1i(u.loc("uRevealed"), +!!e.launched), s.uniform1i(u.loc("uLens"), _ || h > 0 ? 1 : 0), s.uniform1i(u.loc("uSame"), i.same || o === a ? 1 : 0), s.uniform1i(u.loc("uRound"), +!!i.round), s.uniform1f(u.loc("uFloor"), Math.min(Math.max(i.floor ?? +!this.alpha, 0), 1)), s.uniform1f(u.loc("uRelease"), Math.max(i.release ?? 0, 0)), s.uniform1f(u.loc("uAmplitude"), t.amplitude), s.uniform1f(u.loc("uLensWidth"), t.lensWidth), s.uniform1f(u.loc("uAberration"), t.aberration), s.uniform1f(u.loc("uBlur"), _ ? Math.max(t.blur, uy) : 0), s.uniform1f(u.loc("uBlurAhead"), t.blurAhead), s.uniform1f(u.loc("uBlurBehind"), t.blurBehind), s.uniform1f(u.loc("uNear"), uy);
		let v = Math.min(t.palette.colors.length, 9);
		if (this.palKey !== t.palette) {
			this.palKey = t.palette;
			for (let e = 0; e < v; e++) this.pal.set(ey(t.palette.colors[e]), e * 3);
			this.ahead.set(ey(t.palette.ahead)), this.behind.set(ey(t.palette.behind));
		}
		if (s.uniform3fv(u.loc("uPal"), this.pal), s.uniform1i(u.loc("uPalCount"), Math.max(v, 1)), s.uniform3fv(u.loc("uAhead"), this.ahead), s.uniform3fv(u.loc("uBehind"), this.behind), s.uniform1f(u.loc("uLead"), t.lead), s.uniform1f(u.loc("uTail"), t.tail), s.uniform1f(u.loc("uStrength"), t.strength), s.uniform1f(u.loc("uRimWidth"), t.rimWidth), s.uniform1f(u.loc("uRimSoftness"), t.rimSoftness), s.uniform1f(u.loc("uCorner"), t.cornerRadius), s.uniform1f(u.loc("uUneven"), t.rimUnevenness), s.uniform1f(u.loc("uPulse"), t.rimPulse), s.uniform1f(u.loc("uHairW"), t.hairlineWidth), s.uniform1f(u.loc("uHairO"), t.hairlineOpacity), s.uniform1f(u.loc("uHairWhite"), t.hairlineWhite), s.uniform1f(u.loc("uLight"), +!!i.light), s.uniform3fv(u.loc("uLumps"), n), this.quadDraw(u), r && r.count > 0) {
			let e = this.dot;
			s.enable(s.BLEND), s.blendFunc(s.ONE, s.ONE_MINUS_SRC_ALPHA), s.useProgram(e.p), s.uniform2f(e.loc("uSize"), this.sizePt.w, this.sizePt.h);
			let n = c / this.sizePt.w;
			s.uniform1f(e.loc("uScale"), n), s.uniform1f(e.loc("uLight"), +!!i.light), s.uniform1f(e.loc("uPoint"), Math.ceil((t.particleSize + 1) * n) + 2), s.bindBuffer(s.ARRAY_BUFFER, this.dots), this.dotsSize < r.data.length && (s.bufferData(s.ARRAY_BUFFER, r.data.byteLength, s.DYNAMIC_DRAW), this.dotsSize = r.data.length), s.bufferSubData(s.ARRAY_BUFFER, 0, r.data, 0, r.count * 3), s.enableVertexAttribArray(0), s.vertexAttribPointer(0, 3, s.FLOAT, !1, 0, 0), s.drawArrays(s.POINTS, 0, r.count), s.disable(s.BLEND);
		}
	}
	prime(e, t, n, r, i = {}) {
		if (!this.ok) return;
		let a = this.gl;
		a.enable(a.SCISSOR_TEST), a.scissor(0, 0, 1, 1), this.render(e, t, n, r, i), a.disable(a.SCISSOR_TEST), this.clear();
	}
	dispose() {
		if (!this.ok) return;
		let e = this.gl;
		this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = {
			content: null,
			revealed: null
		}, this.blank && e.deleteTexture(this.blank), this.blank = null;
		for (let e of this.scratches.values()) this.drop(e);
		this.scratches.clear();
		for (let t of [
			this.main,
			this.blur,
			this.copy,
			this.dot
		]) e.deleteProgram(t.p);
		e.deleteBuffer(this.quad), e.deleteBuffer(this.dots);
	}
}, 
// src/components/liquid-glass/glass-sweep.ts
py = [
	"top",
	"bottom",
	"left",
	"right",
	"center"
], my = {
	look: "wave",
	wave: {},
	letGo: 240,
	from: "top",
	colors: null,
	edge: 0,
	tones: 1,
	soft: 0,
	dusk: 0,
	wake: 600,
	line: 30,
	dots: .5,
	linger: .5,
	drag: .2,
	dragCurve: 3,
	dragHaze: 1,
	warm: 3e3,
	gather: 1500,
	hold: 1.35,
	strike: 1.8,
	sink: 0,
	beat: 0,
	snap: 700,
	ripple: 1,
	rippleRun: 900,
	release: 1200,
	run: 1700,
	ramp: 140,
	peek: .08,
	tight: 15,
	curve: .4,
	alpha: 1.1,
	brightness: 1.8,
	dim: 1.8,
	swell: .3,
	palette: {
		a: [
			.3868,
			.4775,
			.9051
		],
		b: [
			.3987,
			.2431,
			.0931
		],
		c: [
			.5,
			.5,
			.5
		],
		d: [
			.4333,
			.0268,
			.7671
		]
	}
}, hy = [
	"pointerdown",
	"wheel",
	"keydown"
], gy;
function _y() {
	if (document.querySelector("style[data-sweep-css]")) return;
	let e = document.createElement("style");
	e.setAttribute("data-sweep-css", ""), e.textContent = "\nhtml[data-sweep] { view-transition-name: root !important; }\nhtml[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }\nhtml[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }\nhtml[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }\nhtml[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }\n@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }\nhtml[data-sweep]::view-transition { pointer-events: none; }\nhtml[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }\nhtml[data-sweep]::view-transition-image-pair(*) { isolation: auto; }\nhtml[data-sweep]::view-transition-old(*),\nhtml[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }\nhtml[data-sweep]::view-transition-old(root) { z-index: 2; }\nhtml[data-sweep]::view-transition-new(root) { z-index: 1; }\nhtml[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }\nhtml[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }\nhtml[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }\nhtml[data-sweep]::view-transition-old(sweep-lean),\nhtml[data-sweep]::view-transition-old(sweep-band),\nhtml[data-sweep]::view-transition-old(sweep-keep) { display: none; }\nhtml[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }\n", document.head.appendChild(e);
}
function vy(e) {
	let t = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT), n = t.nextNode();
	for (; n;) {
		let r = !0;
		if (!e.has(n) && !n.hasAttribute("data-glass-gather") && !n.hasAttribute("data-sweep-band")) {
			let t = getComputedStyle(n), i = t.getPropertyValue("view-transition-name");
			i && i !== "none" && (n.setAttribute("data-sweep-unnamed", ""), e.add(n)), r = t.display !== "none";
		}
		n = r ? t.nextNode() : yy(t);
	}
}
function yy(e) {
	do
		if (e.nextSibling()) return e.currentNode;
	while (e.parentNode());
	return null;
}
function by(e) {
	for (let t of e) t.removeAttribute("data-sweep-unnamed");
	e.clear();
}
var xy, Sy = {
	anticipation: 0,
	pull: 0,
	inhale: 0,
	gatherGlow: 0,
	gatherDots: 0
}, Cy = (e) => {
	let [t, n, r] = n2(e);
	return [
		t * 255,
		n * 255,
		r * 255
	];
}, wy = (e, t, n) => [
	e[0] + (t[0] - e[0]) * n,
	e[1] + (t[1] - e[1]) * n,
	e[2] + (t[2] - e[2]) * n
], Ty = null;
function Ey({ point: e, keep: t, under: n, span: r, above: i, work: a, change: o, S: s, from: c, colors: l, taken: u, engine: d, w: f }) {
	var p;
	o2 = !0;
	let m = t instanceof HTMLElement ? t : null, h = m?.contains(document.activeElement) ? document.activeElement : null;
	m && (m.inert = !0);
	let g = () => {
		m && m.inert && (m.inert = !1, h?.isConnected && document.activeElement === document.body && h.focus({ preventScroll: !0 }));
	}, { canvas: _, renderer: v, pictures: y } = f, b = document.documentElement, x = innerWidth, S = innerHeight, C = u?.lean.canvas.isConnected ? u : null, T = !C, E = C ? C.lean : T ? null : c2(e, r, t, i), D = C?.gather ?? 0, O = C?.haze ?? 0, k = u2(t, e, s.sink, D), A = () => s.beat > 0 ? r2(s.beat) : void 0, j = c === "center", M = j ? "center" : c === "left" || c === "right" ? "horizontal" : "vertical", N = c === "right", P = c === "top", I = w(Math.sqrt(x * S / 334836), .6, 2.2), L = x / I, R = S / I, z = function(e) {
		let t = {
			type: e,
			anticipation: .5,
			travel: 2.28,
			launchGap: 0,
			linger: -.35,
			rimFade: 3.03,
			returnSpeed: 1.45,
			pull: 24,
			inhale: 56,
			gatherGlow: .33,
			gatherDots: 1,
			amplitude: 34,
			lensWidth: 150,
			aberration: .78,
			swell: 22,
			blur: 18,
			blurAhead: 90,
			blurBehind: 240,
			lead: 130,
			tail: 300,
			strength: .92,
			rimWidth: 14,
			rimUnevenness: 1,
			rimStrength: .82,
			rimSoftness: 343,
			cornerRadius: 62,
			rimPulse: .6,
			hairlineWidth: 1.5,
			hairlineOpacity: .9,
			hairlineWhite: .95,
			hairlineLinger: .47,
			hairlineFade: 3,
			orientation: .5,
			particleCount: 64,
			particleSize: 1.8,
			particleReach: 150,
			particleFlight: 30,
			particleGap: 24,
			particleLife: 2.19,
			particleSpread: 1,
			palette: fv.colorful
		};
		return e === "center" ? {
			...t,
			anticipation: .25,
			travel: 3.43,
			rimFade: 2.51,
			hairlineLinger: .96,
			strength: .6,
			rimStrength: .6,
			aberration: 0,
			gatherGlow: 0,
			gatherDots: 0,
			particleCount: 89,
			particleLife: 3.93,
			particleSpread: .64,
			palette: fv.green,
			cornerRadius: 48,
			pull: 14.4,
			inhale: 33.6,
			amplitude: 20.4,
			lensWidth: 90,
			swell: 13.2,
			blur: 10.8,
			blurAhead: 54,
			blurBehind: 144,
			lead: 78,
			tail: 180,
			rimSoftness: 205.8,
			particleReach: 90,
			particleFlight: 18,
			particleGap: 11
		} : t;
	}(M), B = z;
	for (let [e, t] of Object.entries({
		...j && !T ? Sy : null,
		...s.wave
	})) typeof t == "number" && Number.isFinite(t) && (B[e] = t);
	z.palette = function(e, t) {
		if (e) {
			let [t, n, r, i] = [
				0,
				1,
				2,
				3
			].map((t) => Cy(e[t % e.length]));
			return {
				colors: [
					n,
					r,
					t,
					i,
					n,
					wy(r, i, .5),
					wy(n, t, .5)
				],
				ahead: i,
				behind: t
			};
		}
		let n = (e) => [
			0,
			1,
			2
		].map((n) => w(t.a[n] + t.b[n] * Math.cos(2 * Math.PI * (t.c[n] * e + t.d[n]))) * 255);
		return {
			colors: [
				0,
				1,
				2,
				3,
				4,
				5,
				6
			].map((e) => n(e / 7)),
			ahead: wy(n(.2), [
				255,
				255,
				255
			], .45),
			behind: wy(n(.7), [
				0,
				0,
				0
			], .3)
		};
	}(l, s.palette), z.cornerRadius = 0, z.hairlineWidth /= Math.sqrt(I), z.particleSize /= Math.sqrt(I);
	let V = function(e) {
		if (!Ty) {
			let e = document.createElement("canvas");
			e.width = e.height = 1, Ty = e.getContext("2d", { willReadFrequently: !0 });
		}
		if (!Ty) return !1;
		Ty.clearRect(0, 0, 1, 1), Ty.fillStyle = e, Ty.fillRect(0, 0, 1, 1);
		let [t, n, r] = Ty.getImageData(0, 0, 1, 1).data, i = (e) => (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
		return .2126 * i(t) + .7152 * i(n) + .0722 * i(r) > .3;
	}(F(document.body)), H = V ? (p = { ...z }, p.strength *= mv.colour, p.rimStrength *= mv.colour, p.hairlineOpacity *= mv.colour, p.gatherGlow *= mv.colour, p.blur *= mv.blur, p.blurBehind *= mv.trail, (z.palette === fv.mono || z.palette === pv.mono) && (p.hairlineOpacity = 0), p.palette = function(e) {
		for (let t in fv) if (fv[t] === e) return pv[t];
		return e;
	}(z.palette), p) : z, ee = hv(H), te = function(e) {
		let t = [];
		for (let n = 0; n < Math.round(e.particleCount); n++) {
			let r = n + 1, i = (e) => r * e % 1, a = i(.5497004779);
			t.push({
				index: r,
				column: (i(.7548776662) * 2 - 1) * .92,
				heading: i(.7548776662) * 2 * Math.PI,
				pace: .35 + .72 * Math.sqrt(i(.8191725134)),
				drift: 15 + 50 * i(.6710436067),
				sway: 3 + 11 * i(.4142135624),
				swayRate: 2.5 + 3.5 * i(.7320508076),
				twinkleRate: 8 + 12 * i(.2360679775),
				phase: i(.6180339887) * 2 * Math.PI,
				life: e.particleLife * (.4 + .6 * i(.6457513111)),
				size: e.particleSize * (.55 + .45 * a * a),
				brightness: .3 + .7 * i(.6055512755),
				hop: .16 + .14 * i(.1231056256),
				hopOffset: i(.472135955)
			});
		}
		return t;
	}(H), ne = {
		data: new Float32Array(te.length * 3),
		count: 0
	}, U = Sv(), re = {
		x: 0,
		y: 0,
		a: 0
	}, ie = j && n?.isConnected ? n.getBoundingClientRect() : null, ae = N ? x - e.x : e.x, oe = P ? S - e.y : e.y, W;
	if (j) W = ie && ie.width > 0 ? {
		x: ie.left,
		y: ie.top,
		w: ie.width,
		h: ie.height
	} : {
		x: ae - 29 * I,
		y: oe - 29 * I,
		w: 58 * I,
		h: 58 * I
	};
	else if (M === "horizontal") {
		let e = S - 48 * I;
		W = {
			x: -20 * I,
			y: (S - e) / 2,
			w: 40 * I,
			h: e
		};
	} else {
		let e = x - 48 * I;
		W = {
			x: (x - e) / 2,
			y: S - 20 * I,
			w: e,
			h: 40 * I
		};
	}
	let G = {
		x: W.x / I,
		y: W.y / I,
		w: W.w / I,
		h: W.h / I
	}, se = Math.min(2, devicePixelRatio || 1, Math.sqrt(9e6 / (x * S))), ce = Math.max(1, Math.round(x * se)), K = Math.max(1, Math.round(S * se)), le = (e) => e.hasAttribute("data-glass-skip") || e === t, ue = (e, t) => {
		let n = y[e];
		n.isConnected || document.body.appendChild(n), (n.width !== ce || n.height !== K) && (n.width = ce, n.height = K);
		let r = n.getContext("2d");
		return r ? (r.setTransform(N ? -se : se, 0, 0, P ? -se : se, N ? ce : 0, P ? K : 0), r.globalAlpha = 1, r.fillStyle = F(document.body), r.fillRect(0, 0, x, S), c0(r, document.body, {
			origin: {
				left: 0,
				top: 0
			},
			region: {
				left: 0,
				top: 0,
				right: x,
				bottom: S
			},
			skip: le
		}), v.setScreen(n, L, R, H.blur, t), !0) : !1;
	};
	_.width = ce, _.height = K, _.style.width = `${x}px`, _.style.height = `${S}px`, _.style.transform = N || P ? `scale(${N ? -1 : 1}, ${P ? -1 : 1})` : "", v.clear();
	let q = (e = 0, t = 0) => {
		let n = U.radius - 60;
		if (n <= 0) return "none";
		let r = [], i = (n, i) => r.push(`${(n - e).toFixed(1)}px ${(i - t).toFixed(1)}px`);
		for (let [e, t] of [
			[-.02, -.02],
			[1.02, -.02],
			[1.02, 1.02],
			[-.02, 1.02],
			[-.02, -.02]
		]) i(e * x, t * S);
		let a = Math.cos(U.tilt), o = Math.sin(U.tilt);
		for (let e = 0; e <= 56; e++) {
			let t = e / 56 * Math.PI * 2, r = ((Math.cos(t) >= 0 ? U.spine : -U.spine) + n * Math.cos(t)) / U.squash, s = n * Math.sin(t), c = (U.ox + a * r - o * s) * I, l = (U.oy + o * r + a * s) * I;
			i(N ? x - c : c, P ? S - l : l);
		}
		return `polygon(evenodd, ${r.join(", ")})`;
	}, de = 60 + H.swell + 12, fe = "waiting", pe = performance.now(), me = 0, he = 0, ge = 0, _e = 1, ve = {
		gather: D,
		haze: O
	}, ye = !1, J = null, be = null, xe = /* @__PURE__ */ new Set(), Y = () => {
		for (let e of f.cut ?? []) e.style.clipPath = "";
	}, Se = () => {
		let e = !!J && !U.hasCleared;
		J?.skipTransition(), E?.end(), E = null, g(), e && ye && (ye = !1, ue(1, "content"));
	}, Ce = (e) => {
		Se(), e instanceof PointerEvent && e.isPrimary && e.button === 0 && i2(e);
	}, we = () => {
		J = null, be?.cancel(), be = null, Y();
		for (let e of hy) removeEventListener(e, Ce, !0);
		b.removeAttribute("data-sweep"), by(xe), t?.removeAttribute("data-sweep-kept"), fe === "run" && Se();
	}, Te = () => {
		ge = performance.now(), _e = ve.gather, fe = "run";
	}, Ee = (e) => e.catch(() => {}).then(() => {
		Se(), ye = !1, ue(0, "content"), requestAnimationFrame(Te);
	}), et = () => {
		fe = "turn", E?.still(), ue(0, "content"), document.body.appendChild(_), vy(xe), b.setAttribute("data-sweep", ""), ie && t?.setAttribute("data-sweep-kept", "");
		let e = Promise.resolve(), n = !1, r = document.startViewTransition(async () => {
			e = Promise.resolve().then(o), (n = !await Promise.race([e.then(() => !0, () => !0), r2(200).then(() => !1)])) || (ye = ue(1, "revealed"), vy(xe));
		});
		J = r, r.finished.catch(() => {}).then(we), r.ready.then(() => {
			if (n) r.skipTransition(), Ee(e);
			else {
				if (ie) try {
					be = b.animate({ opacity: [1, 0] }, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: "::view-transition-old(sweep-keep)"
					}), be.pause();
				} catch {}
				for (let e of hy) addEventListener(e, Ce, {
					capture: !0,
					passive: !0
				});
				Te();
			}
		}, () => void Ee(e));
	}, X = () => {
		E?.end(), E = null, k.end(), J?.skipTransition(), Y(), v.lost || v.clear(), _.remove(), o2 = !1, g();
	};
	Promise.all([a, r2(T ? 0 : s.gather)]).then(A).then(() => {
		me = performance.now(), he = ve.gather, fe = "snap";
	}, X);
	let tt = ie ? Math.max(...[ie.left, ie.right].flatMap((e) => [ie.top, ie.bottom].map((t) => Math.hypot(e - (ie.left + ie.width / 2), t - (ie.top + ie.height / 2))))) : 0;
	return d.drive(() => {
		if (!o2) return !1;
		let e = performance.now(), { gather: t, haze: n } = ve;
		if (T && fe === "snap") return et(), !0;
		if (T && fe === "waiting") return !0;
		if (fe === "waiting" || fe === "snap") {
			let r = w((e - pe) / (s.gather + s.beat));
			if (t = D + Math.max(0, s.hold - D) * e2(r) * r, n = O, fe === "snap") {
				let r = Math.max(s.strike, he), i = r > 0 ? s.snap * (1 - he / r) : 0, a = i > 0 ? w((e - me) / i) : 1;
				if (t = he + (r - he) * t2(a), n = O + (1 - O) * e2(a), a >= 1) return ve = {
					gather: t,
					haze: n
				}, E?.lean(t, n), k.to(t), et(), !0;
			}
		} else if (fe === "run") {
			if (v.lost) return X(), !1;
			let r = e - ge, i = w(r / (ee * 1e3)), a = Math.max(0, 1 - Math.max(0, r - H.anticipation * 1e3) / Math.max(1, s.letGo)) ** 2;
			if (t = _e * a, n = Math.min(1, _e) * a, i >= 1) return X(), !1;
			if (function(e, t, n, r, i, a, o) {
				let s = hv(i), c = Math.min(Math.max(e, 0), 1) * s, l = c - i.anticipation, u = xv(0, Math.max(i.anticipation, .001), c), d = Math.min(Math.max(l / i.travel, 0), 1), f = function(e) {
					let t = e.easeX1 ?? .22, n = e.easeY1 ?? 1, r = e.easeX2 ?? .36, i = e.easeY2 ?? 1;
					return t === .22 && n === 1 && r === .36 && i === 1 ? _v : ((t !== vv[0] || n !== vv[1] || r !== vv[2] || i !== vv[3]) && (vv = [
						t,
						n,
						r,
						i
					], yv = gv(Math.min(Math.max(t, 0), 1), n, Math.min(Math.max(r, 0), 1), i)), yv);
				}(i)(d), p = i.type === "center", m = i.type === "horizontal", h = p ? 1 : 1.4, g = t.x + t.w / 2, _ = t.y + t.h / 2, v = Math.min(t.w, t.h) / 2, y = m ? t.h : t.w, b = p ? 0 : Math.max(0, y / 2 - v), x = m ? Math.PI / 2 : 0, S = Math.cos(x), C = Math.sin(x), w = 0 * y / 2 * i.orientation, T = 0 * i.orientation * .45, E = x + T, D = xv(0, .45, f), O = Math.cos(E), k = Math.sin(E), A = 0;
				for (let e = 0; e < 4; e++) {
					let t = (e & 1 ? n : 0) - g - w * S, i = (e & 2 ? r : 0) - _ - w * C;
					A = Math.max(A, Math.hypot((O * t + k * i) * h, -k * t + O * i));
				}
				let j = A + (i.swell + 60) * h, M = 1 - xv(.2, .55, d), N = v + Math.max(i.launchGap, 0), P = l < 0 ? N + i.inhale * (1 - u) : N + (j + 100 - N) * f, F = Math.min(.5 * Math.max(i.gatherGlow, 0), 1), I = v - i.rimSoftness, L = A + (i.rimSoftness + i.swell) * h, R = o ?? Sv(), z = xv(0, .1, f);
				return R.ox = g + w * z * S, R.oy = _ + w * z * C, R.tilt = x + T * z, R.spine = b * (1 - D), R.radius = P, R.moved = f, R.squash = 1 + (h - 1) * xv(0, .5, f), R.time = c, R.energy = xv(0, .05, d) * M, R.swell = i.swell * xv(0, .3, f), R.width = n, R.height = r, R.gravity = i.pull * u * (1 - xv(0, .22, l)), R.glow = l < 0 ? F * u : (F + (1 - F) * xv(0, .07, d)) * M, R.clearRadius = I + (L - I) * bv((l - i.linger) / Math.max(i.rimFade, .01)), R.hairClearRadius = I + (L - I) * bv((l - i.linger - i.hairlineLinger) / Math.max(i.hairlineFade, .01)), R.rim = i.rimStrength * xv(0, .1, d) * (1 - xv(.9, 1, c / s)), R.sparkle = xv(0, Math.max(i.anticipation, .001) * .35, c), R.flying = Math.max(l, 0), R.launched = l > 0, R.hasCleared = P > j, R.ring = p, R.sideways = m, R.hold = p ? v : 0, R;
			}(i, G, L, R, H, null, U), J) {
				if (U.hasCleared) Se();
				else if (f.cut) {
					f.cut[0].style.clipPath = q();
					let e = E?.canvas.getBoundingClientRect();
					f.cut[1].style.clipPath = e ? q(e.left, e.top) : "";
				}
				be && (be.currentTime = e2(w((U.radius * I - tt - 24) / (.3 * S))) * 1e3);
			}
			let o = 0;
			for (let e of te) Ev(e, U, G, H, re), re.a <= .002 || (ne.data[o * 3] = re.x, ne.data[o * 3 + 1] = re.y, ne.data[o * 3 + 2] = Math.floor(e.size * 10) + Math.min(re.a, .999), o++);
			ne.count = o, v.setSize(L, R), v.setBlur(H.blur), v.render(U, H, function(e, t, n, r, i) {
				let a = 4 * (Math.max(t / 2 - r, 0) + Math.max(n / 2 - r, 0) + .5 * Math.PI * r), o = Cv;
				for (let t = 0; t < 7; t++) {
					let n = wv(t, 12.9898, 1.3), r = wv(t, 78.233, 4.1), s = wv(t, 39.425, 2.7), c = a * (t + .35 * n) / 7 + e * (-22 + 44 * r) * (1 + 2 * i), l = a / 7 * (.2 + .25 * s), u = (.25 + .3 * i) * Math.sin(e * (1.1 + 1.2 * n) * (1 + i) + t * 2.4);
					o[t * 3] = c, o[t * 3 + 1] = l, o[t * 3 + 2] = (.2 + 2.6 * r) * (1 + u);
				}
				return o;
			}(i * ee, L, R, 0, H.rimPulse), ne, {
				floor: 0,
				gain: 1,
				round: !0,
				same: !ye,
				light: V,
				release: ye ? de : 0
			});
		}
		return ve = {
			gather: t,
			haze: n
		}, E?.lean(t, n), k.to(t), !0;
	}), !0;
}
var e2 = (e) => e * e * (3 - 2 * e), t2 = (e) => 1 - (1 - e) ** 3, n2 = (e) => {
	let t = e.replace("#", ""), n = parseInt(t.length === 3 ? t.replace(/./g, "$&$&") : t, 16) || 0;
	return [
		(n >> 16) / 255,
		(n >> 8 & 255) / 255,
		(n & 255) / 255
	];
}, r2 = (e) => new Promise((t) => setTimeout(t, e));
function i2(e) {
	let t = (t) => {
		if (r(), t.target !== document.documentElement) return;
		let n = document.elementFromPoint(e.clientX, e.clientY);
		n instanceof HTMLElement && n !== document.documentElement && (t.stopImmediatePropagation(), n.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), n.click());
	}, n = setTimeout(() => r(), 1500), r = () => {
		clearTimeout(n), removeEventListener("click", t, !0);
	};
	addEventListener("click", t, !0);
}
function a2({ zone: e, along: t, lag: n, center: r, sideways: i, far: a }) {
	let o = n + e, s = Math.ceil((o + e + 1.5 * t) / 4), c = s * 4, l = document.createElement("canvas");
	l.width = i ? s : 96, l.height = i ? 96 : s;
	let u = l.getContext("2d");
	if (!u) return null;
	let d = u.createImageData(l.width, l.height);
	for (let t = 0; t < 96; t++) {
		let c = w(((t + .5) / 96 - r) / .5, -1, 1), u = o - n * c * c;
		for (let n = 0; n < s; n++) {
			let r = w(((n + .5) * 4 - u + e) / (2 * e)), o = a ? s - 1 - n : n;
			d.data[(i ? t * l.width + o : o * l.width + t) * 4 + 3] = Math.round(255 * r * r * (3 - 2 * r));
		}
	}
	u.putImageData(d, 0, 0);
	let f = l.toDataURL("image/png"), p = new Image();
	return p.src = f, p.decode?.().catch(() => {}), {
		url: f,
		length: c,
		crest: o,
		read: p
	};
}
var o2 = !1, s2 = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, c2 = (e, t, n, r) => dv(e, {
	span: t ?? Math.min(innerWidth, innerHeight),
	keep: n,
	soft: l2(n),
	above: r,
	skip: n && ((e) => e === n)
}), l2 = (e) => {
	if (!e?.hasAttribute("data-sweep-keep")) return 0;
	let t = getComputedStyle(e);
	return Math.max(0, Math.min(parseFloat(t.paddingTop), parseFloat(t.paddingRight), parseFloat(t.paddingBottom), parseFloat(t.paddingLeft)) || 0);
};
function u2(e, t, n, r) {
	let i = n > 0 && e instanceof HTMLElement ? e : null;
	if (!i) return {
		to: (e) => {},
		end: () => {}
	};
	let a = i.getBoundingClientRect(), o = {
		origin: i.style.transformOrigin,
		transform: i.style.transform
	};
	return i.style.transformOrigin = `${t.x - a.left}px ${t.y - a.top}px`, {
		to: (e) => void (i.style.transform = `scale(${(1 / (1 + n * nv.pull * Math.max(0, e - r))).toFixed(4)})`),
		end: () => {
			i.style.transformOrigin = o.origin, i.style.transform = o.transform;
		}
	};
}
var d2 = null;
function f2({ at: e, keep: t, under: n = t, span: r, above: i, tune: a, work: o, change: s, ...c }) {
	let l = {
		...my,
		...a
	}, u = c.from ?? l.from, d = c.colors === void 0 ? l.colors : c.colors, f = d2;
	d2 = null;
	let p = s2() && !o2 ? _() : null, m = p && l.look === "wave" ? function() {
		if (xy !== void 0) return xy;
		xy = null;
		let e = document.createElement("canvas"), t = new fy(e, { alpha: !0 });
		if (!t.ok) return null;
		e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
		let n = () => {
			let e = document.createElement("canvas");
			return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", e;
		}, r = {
			canvas: e,
			renderer: t,
			pictures: [n(), n()],
			cut: null
		};
		e.addEventListener("webglcontextlost", () => {
			e.remove();
			for (let e of r.pictures) e.remove();
			xy = void 0;
		}), _y();
		try {
			let e = document.createElement("style");
			e.setAttribute("data-sweep-cut", ""), document.head.appendChild(e);
			let t = e.sheet;
			t && (t.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), t.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [t.cssRules[0], t.cssRules[1]]);
		} catch {}
		return xy = r, r;
	}() : null;
	if (p && m) return Ey({
		point: e,
		keep: t,
		under: n,
		span: r,
		above: i,
		work: o,
		change: s,
		S: l,
		from: u,
		colors: d?.length ? d : null,
		taken: f,
		engine: p,
		w: m
	});
	let h = p && function() {
		if (gy !== void 0) return gy;
		gy = null;
		let e = document.createElement("canvas"), t = e.getContext("webgl", {
			alpha: !0,
			antialias: !1,
			premultipliedAlpha: !0,
			depth: !1,
			stencil: !1
		});
		if (!t) return null;
		let n = (e, n) => {
			let r = t.createShader(e);
			return r ? (t.shaderSource(r, n), t.compileShader(r), r) : null;
		}, r = n(t.VERTEX_SHADER, "\nattribute vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }"), i = n(t.FRAGMENT_SHADER, "\nprecision mediump float;\nuniform vec2  uRes;\nuniform float uTime;\nuniform float uProgress;    // 0..1 along the travel\nuniform float uAlpha;\nuniform float uTight;\nuniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves\nuniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin\nuniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner\nuniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)\nuniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)\nuniform float uLine;        // how thick the pale line at the front is, in pixels\nuniform float uDots;        // how many specks of light the wake carries, 0..1\nuniform float uDpr;\nuniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens\nuniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)\nuniform float uUnderR;      // its corner radius, in pixels\nuniform float uUnderA;      // 0..1, how much of it is still kept clear of the band\nuniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)\nuniform float uTones;       // how far the colours run across the band and along it\nuniform float uStops;       // 1: four colours of its own, 0: the palette\nuniform vec3  uC0;\nuniform vec3  uC1;\nuniform vec3  uC2;\nuniform vec3  uC3;\nuniform float uHue;\nuniform float uBrightness;\nuniform float uSwell;\nuniform float uCurve;       // how far the ends trail the middle, in screen heights\nuniform float uCenter;      // where the curve centres, 0..1 across\nuniform vec3  uPalA;\nuniform vec3  uPalB;\nuniform vec3  uPalC;\nuniform vec3  uPalD;\n\n#define PI 3.14159265359\n\nvec3 pal(float t) {\n  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));\n  // Four colours in a ring, each run into the next.\n  float f = fract(t) * 4.0;\n  float k = smoothstep(0.0, 1.0, fract(f));\n  if (f < 1.0) return mix(uC0, uC1, k);\n  if (f < 2.0) return mix(uC1, uC2, k);\n  if (f < 3.0) return mix(uC2, uC3, k);\n  return mix(uC3, uC0, k);\n}\n\n// The page under the band darkens a little while it leans in, least at the point it leans towards.\nvec4 dusked(vec4 c) {\n  if (uDusk <= 0.0) return c;\n  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);\n  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));\n  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));\n}\n\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / uRes;\n  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner\n  // What a ring comes out from under is left clear: the band is drawn around it, not over it.\n  float clear = 1.0;\n  if (uUnder.z > 0.0) {\n    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;\n    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;\n    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);\n  }\n  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);\n  float cross = s.x;\n  float unit = uRes.y;   // what d is measured in, in pixels\n  float d;\n  if (uFrom > 3.5) {\n    // A ring: how far out from where it opened, in screen heights.\n    d = distance(s * uRes, uOrigin) / uRes.y - pos;\n  } else {\n    // A band: away from the side it leaves, down the screen from the top.\n    bool sideways = uFrom > 1.5;\n    float axis = sideways ? s.x : s.y;\n    if (sideways) cross = s.y;\n    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;\n    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;\n    if (sideways) unit = uRes.x;\n\n    // The ends trail the middle on a parabola.\n    float c = (cross - uCenter) / 0.5;\n    float cc = clamp(c, -1.0, 1.0);\n    d = axis - pos + uCurve * cc * cc;\n    // Measured square to the band, not along its travel: its slanted ends would come out thinner.\n    // Past the end of the curve (a band centred on something near a side of the screen runs\n    // straight from there on) the measure is let go over a quarter of the screen, not at once:\n    // the band would change its width along a line.\n    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;\n    d /= sqrt(1.0 + bend * bend);\n  }\n  if (uWake > 0.5 && uStops > 0.5) {\n    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,\n    // then the deep one thinning out; ahead of it, a faint dark haze.\n    float far = d * unit;\n    vec2 at = s * uRes;\n    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;\n    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);\n    float b = max(-far, 0.0) / (uWake * uneven);\n    float a = max(far, 0.0) / (uWake * 0.3);\n    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));\n    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);\n    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);\n    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;\n    float alpha = hazeA + wakeA;\n\n    // Specks of light in the wake, each in a cell of its own, coming and going.\n    vec2 cell = floor(at / (16.0 * uDpr));\n    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);\n    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;\n    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));\n    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));\n    rgb = rgb * (1.0 - speck) + vec3(speck);\n    alpha = alpha * (1.0 - speck) + speck;\n\n    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.\n    float behindIt = max(-d, 0.0);\n    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);\n    float age = clamp(behindIt / uLinger, 0.0, 1.0);\n    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);\n    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));\n    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);\n    rgb = rgb * (1.0 - rimA) + rimCol * rimA;\n    alpha = alpha * (1.0 - rimA) + rimA;\n\n    // The line at the front, over all of it.\n    float line = 0.85 * exp(-far * far / (uLine * uLine));\n    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;\n    alpha = alpha * (1.0 - line) + line;\n\n    float k = min(uAlpha, 1.0);\n    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);\n    return;\n  }\n\n  float band = exp(-d * d * uTight);\n\n  // The slope of the crest, as if it stood up from the page: the colours turn with it.\n  float slope = -2.0 * d * uTight * band;\n  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));\n\n  // A short, faint wake behind the crest, and a halo while it is mid-screen.\n  float behind = max(-d, 0.0);\n  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;\n  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);\n  // The colour it leaves on the edges of the screen, where it has passed.\n  vec2 px = s * uRes;\n  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);\n  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);\n  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);\n\n  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;\n  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;\n  // Several tones at once: the colours run across the band, front to back, and drift along it.\n  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;\n  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);\n  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).\n  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));\n  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;\n\n  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));\n  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);\n  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);\n\n  // Weaker as it comes on and as it leaves the screen.\n  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));\n  float bodyA = intensity * uAlpha * entry;\n  float high = band * uAlpha * entry * uSwell;\n  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;\n  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);\n}"), a = t.createProgram();
		if (!r || !i || !a) return null;
		if (t.attachShader(a, r), t.attachShader(a, i), t.linkProgram(a), !t.getProgramParameter(a, t.LINK_STATUS)) return console.warn("[sweep] the band shader failed to compile", t.getShaderInfoLog(i)), null;
		t.useProgram(a), t.bindBuffer(t.ARRAY_BUFFER, t.createBuffer()), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			1,
			-1,
			-1,
			1,
			1,
			1
		]), t.STATIC_DRAW);
		let o = t.getAttribLocation(a, "a");
		t.enableVertexAttribArray(o), t.vertexAttribPointer(o, 2, t.FLOAT, !1, 0, 0);
		let s = {};
		for (let e of /* @__PURE__ */ "uRes.uTime.uProgress.uAlpha.uTight.uTravel.uHue.uBrightness.uSwell.uCurve.uCenter.uFrom.uOrigin.uEdge.uWake.uLine.uDots.uDpr.uLinger.uUnder.uUnderR.uUnderA.uDusk.uTones.uStops.uC0.uC1.uC2.uC3.uPalA.uPalB.uPalC.uPalD".split(".")) s[e] = t.getUniformLocation(a, e);
		return e.setAttribute("aria-hidden", "true"), e.setAttribute("data-glass-skip", ""), e.setAttribute("data-sweep-band", ""), e.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", e.addEventListener("webglcontextlost", () => {
			e.remove(), gy = void 0;
		}), _y(), gy = {
			canvas: e,
			gl: t,
			at: s,
			hue: Math.random() * .4,
			born: performance.now()
		};
	}();
	if (!p || !h) return f?.lean.end(), !1;
	o2 = !0;
	let g = t instanceof HTMLElement ? t : null, v = g?.contains(document.activeElement) ? document.activeElement : null;
	g && (g.inert = !0);
	let { canvas: y, gl: b, at: x } = h, S = document.documentElement, C = innerWidth, T = innerHeight, E = Math.min(2, devicePixelRatio || 1), D = f?.lean.canvas.isConnected ? f : null, O = D ? D.lean : c2(e, r, t, i), k = D?.gather ?? 0, A = D?.haze ?? 0, j = u2(t, e, l.sink, k), M = () => l.beat > 0 ? r2(l.beat) : void 0, N = d?.length ? d : null, P = u === "center", F = u === "left" || u === "right", I = u === "bottom" || u === "right", L = l.wake > 0 && !!N, R = Math.max(.2, l.linger), z = L ? R : Math.max(.2, Math.sqrt(4.6 / l.tight)), B = Math.hypot(Math.max(e.x, C - e.x), Math.max(e.y, T - e.y)) / T, V = P ? {
		start: 0,
		end: B + z
	} : {
		start: -.2,
		end: 1 + z + l.curve
	}, H = w(F ? e.y / T : e.x / C), ee = (e, t) => {
		let n = I ? 1 - t : t;
		return F ? [n * C, e * T] : [e * C, n * T];
	}, te = (t, n = 0, r = 0) => {
		let i = V.start + (V.end - V.start) * t, a = [], o = (e, t) => a.push(`${(e - n).toFixed(1)}px ${(t - r).toFixed(1)}px`);
		if (P) {
			for (let [e, t] of [
				[-.02, -.02],
				[1.02, -.02],
				[1.02, 1.02],
				[-.02, 1.02],
				[-.02, -.02]
			]) o(e * C, t * T);
			for (let t = 0; t <= 48; t++) {
				let n = t / 48 * Math.PI * 2;
				o(e.x + Math.cos(n) * i * T, e.y + Math.sin(n) * i * T);
			}
			return `polygon(evenodd, ${a.join(", ")})`;
		}
		for (let e = 0; e <= 32; e++) {
			let t = -.02 + 1.04 * e / 32, n = w((t - H) / .5, -1, 1);
			o(...ee(t, i - l.curve * n * n));
		}
		return o(...ee(1.02, i + 3)), o(...ee(-.02, i + 3)), `polygon(${a.join(", ")})`;
	}, ne = F ? C : T, U = P ? 0 : Math.max(0, l.soft) * .5 * ne / Math.sqrt(l.tight), re = U > 0 ? a2({
		zone: U,
		along: ne,
		lag: l.curve * ne,
		center: H,
		sideways: F,
		far: I
	}) : null, ie = ((P ? B : 1 + l.curve + U / ne) - V.start) / (V.end - V.start);
	y.width = Math.round(C * E), y.height = Math.round(T * E), y.style.width = `${C}px`, y.style.height = `${T}px`, b.viewport(0, 0, y.width, y.height), b.uniform2f(x.uRes, y.width, y.height), b.uniform1f(x.uTight, l.tight), b.uniform2f(x.uTravel, V.start, V.end), b.uniform1f(x.uHue, h.hue), b.uniform1f(x.uBrightness, S.getAttribute("data-theme") === "dark" ? l.dim : l.brightness), b.uniform1f(x.uSwell, l.swell), b.uniform1f(x.uCurve, l.curve), b.uniform1f(x.uCenter, H), b.uniform1f(x.uFrom, py.indexOf(u)), b.uniform2f(x.uOrigin, e.x * E, e.y * E), b.uniform1f(x.uEdge, l.edge * E), b.uniform1f(x.uTones, l.tones), b.uniform1f(x.uWake, l.wake * E), b.uniform1f(x.uLine, Math.max(.5, l.line) * E), b.uniform1f(x.uDots, l.dots), b.uniform1f(x.uDpr, E), b.uniform1f(x.uLinger, R);
	let ae = P && n ? n.getBoundingClientRect() : null, oe = () => {
		let e = n?.isConnected ? n.getBoundingClientRect() : null;
		if (!n || !e || e.width <= 0) return;
		let t = Math.min(e.width / 2, e.height / 2, parseFloat(getComputedStyle(n).borderTopLeftRadius) || 0);
		b.uniform4f(x.uUnder, (e.left + e.width / 2) * E, (e.top + e.height / 2) * E, e.width / 2 * E, e.height / 2 * E), b.uniform1f(x.uUnderR, t * E);
	};
	b.uniform4f(x.uUnder, 0, 0, 0, 0), ae && oe();
	let W = ae ? Math.max(Math.hypot(ae.left - e.x, ae.top - e.y), Math.hypot(ae.right - e.x, ae.top - e.y), Math.hypot(ae.left - e.x, ae.bottom - e.y), Math.hypot(ae.right - e.x, ae.bottom - e.y)) : 0, G = [(W + 24) / (V.end * T), (W + 24) / (V.end * T) + .3 / V.end].map((e) => w(e, 0, .98));
	if (b.uniform1f(x.uStops, +!!N), N) for (let e = 0; e < 4; e++) b.uniform3f(x[`uC${e}`], ...n2(N[e % N.length]));
	let { a: se, b: ce, c: K, d: le } = l.palette;
	b.uniform3f(x.uPalA, se[0], se[1], se[2]), b.uniform3f(x.uPalB, ce[0], ce[1], ce[2]), b.uniform3f(x.uPalC, K[0], K[1], K[2]), b.uniform3f(x.uPalD, le[0], le[1], le[2]), b.clearColor(0, 0, 0, 0), b.clear(b.COLOR_BUFFER_BIT), document.body.appendChild(y);
	let ue = l.hold >= l.strike, q = "waiting", de = performance.now(), fe = 0, pe = 0, me = 0, he = 1, ge = 1, _e = {
		gather: k,
		haze: A,
		progress: 0,
		strength: 0
	}, ve = null, ye = [], J = /* @__PURE__ */ new Set(), be = () => {
		ve?.skipTransition(), O?.end(), O = null;
	}, xe = (e) => {
		be(), e instanceof PointerEvent && e.isPrimary && e.button === 0 && i2(e);
	}, Y = () => {
		ve = null;
		for (let e of ye) e.cancel();
		ye = [];
		for (let e of hy) removeEventListener(e, xe, !0);
		S.removeAttribute("data-sweep"), by(J), t?.removeAttribute("data-sweep-kept"), q === "run" && be();
	}, Se = () => {
		me = performance.now(), he = _e.strength, ge = _e.gather, q = "run";
	}, Ce = () => {
		q = "turn", O?.still(), vy(J), S.setAttribute("data-sweep", ""), ae && t?.setAttribute("data-sweep-kept", "");
		let e = Promise.resolve(), n = !1, r = document.startViewTransition(async () => {
			e = Promise.resolve().then(s), (n = !await Promise.race([e.then(() => !0, () => !0), r2(200).then(() => !1)])) || vy(J);
		});
		ve = r, r.finished.catch(() => {}).then(Y), r.ready.then(() => {
			if (n) {
				r.skipTransition(), e.catch(() => {}).then(() => {
					be(), requestAnimationFrame(Se);
				});
				return;
			}
			let t = (e, t = 0, n = 0) => {
				try {
					let r = S.animate({ clipPath: [te(0, t, n), te(1, t, n)] }, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: e
					});
					r.pause(), ye.push(r);
				} catch {}
			}, i = (e, t = 0, n = 0) => {
				if (!re) return !1;
				try {
					let r = (e) => {
						let r = (V.start + (V.end - V.start) * e) * ne - re.crest, i = I ? ne - r - re.length : r;
						return F ? `${(i - t).toFixed(1)}px ${-n}px` : `${-t}px ${(i - n).toFixed(1)}px`;
					}, i = F ? `${re.length}px ${T}px` : `${C}px ${re.length}px`, a = `url("${re.url}")`, o = S.animate({
						maskImage: [a, a],
						maskSize: [i, i],
						maskRepeat: ["no-repeat", "no-repeat"],
						maskPosition: [r(0), r(1)]
					}, {
						duration: 1e3,
						fill: "both",
						easing: "linear",
						pseudoElement: e
					});
					return o.pause(), ye.push(o), !0;
				} catch {
					return !1;
				}
			}, a = (e, n = 0, r = 0) => void (i(e, n, r) || t(e, n, r));
			a("::view-transition-old(root)");
			let o = O?.canvas.getBoundingClientRect();
			if (o && a("::view-transition-new(sweep-lean)", o.left, o.top), ae) try {
				let e = S.animate({
					opacity: [
						1,
						1,
						0,
						0
					],
					offset: [
						0,
						G[0],
						G[1],
						1
					]
				}, {
					duration: 1e3,
					fill: "both",
					easing: "linear",
					pseudoElement: "::view-transition-old(sweep-keep)"
				});
				e.pause(), ye.push(e);
			} catch {}
			for (let e of hy) addEventListener(e, xe, {
				capture: !0,
				passive: !0
			});
			Se();
		}, () => e.catch(() => {}).then(() => {
			be(), Se();
		}));
	}, we = () => {
		O?.end(), O = null, j.end(), ve?.skipTransition(), y.remove(), o2 = !1, g && (g.inert = !1, v?.isConnected && document.activeElement === document.body && v.focus({ preventScroll: !0 }));
	};
	return Promise.all([o, r2(l.gather)]).then(M).then(() => {
		fe = performance.now(), pe = _e.gather, q = "snap";
	}, we), p.drive(() => {
		if (!o2) return !1;
		let e = performance.now(), { gather: t, haze: n, progress: r, strength: i } = _e, a = {
			along: 0,
			ring: 0
		};
		if (q === "waiting" || q === "snap") {
			let a = w((e - de) / (l.gather + l.beat));
			if (t = k + Math.max(0, l.hold - k) * e2(a) * a, n = ue ? Math.max(A, Math.min(1, t)) : A, i = (ue ? 1 : .55) * e2(a), r = l.peek * e2(a), q === "snap") {
				let r = Math.max(l.strike, pe), a = r > 0 ? l.snap * (1 - pe / r) : 0, o = a > 0 ? w((e - fe) / a) : 1;
				t = pe + (r - pe) * t2(o), n = A + (1 - A) * e2(o), i = Math.max(i, e2(o)), o >= 1 && Ce();
			}
		} else if (q === "run") {
			let o = e - me, s = w(o / l.run), c = Math.max(0, 1 - o / l.release) ** 2;
			t = ge * c, n = Math.min(1, ge) * c;
			let u = l.rippleRun > 0 ? w(o / l.rippleRun) : 1;
			a = {
				along: nv.peek + (1 - nv.peek) * (1 - (1 - u) ** 2.4),
				ring: l.ripple * (1 - u) ** 1.2 * e2(w(o / l.ramp))
			}, r = l.peek + (1 - l.peek) * (1 - (1 - s) ** 2.4), i = (L ? 1 - e2(w((s - .7) / .3)) : (1 - s) ** 1.2) * (he + (1 - he) * e2(w(o / l.ramp)));
			for (let e of ye) e.currentTime = w(r) * 1e3;
			if (ve && r >= ie && be(), s >= 1) return we(), !1;
		}
		return _e = {
			gather: t,
			haze: n,
			progress: r,
			strength: i
		}, O?.lean(t, n), j.to(t), O?.ripple(a.along, a.ring), b.uniform1f(x.uTime, (e - h.born) / 1e3), b.uniform1f(x.uProgress, r), b.uniform1f(x.uAlpha, w(i * l.alpha, 0, 1.5)), b.uniform1f(x.uUnderA, q === "run" ? ((e) => 1 - e2(w((e - G[0]) / Math.max(.001, G[1] - G[0]))))(r) : 1), b.uniform1f(x.uDusk, w(l.dusk) * w(t)), ae && oe(), b.clear(b.COLOR_BUFFER_BIT), b.drawArrays(b.TRIANGLE_STRIP, 0, 4), !0;
	}), !0;
}
function p2(e, t = my.from) {
	let n = e.getBoundingClientRect(), r = t === "center" && e.matches("[role=\"slider\"]"), i = {
		x: r ? n.right - n.height / 2 : n.left + n.width / 2,
		y: n.top + n.height / 2
	}, a = 0;
	for (let e of document.querySelectorAll("[data-sweep-above]")) a = Math.max(a, e.getBoundingClientRect().bottom);
	let o = a < i.y ? a : 0, s = t === "top" ? {
		x: i.x,
		y: o
	} : t === "bottom" ? {
		x: i.x,
		y: innerHeight
	} : t === "left" ? {
		x: 0,
		y: i.y
	} : t === "right" ? {
		x: innerWidth,
		y: i.y
	} : i, c = t === "center" && a < i.y ? (i.y - a) / nv.reach : 1e400, l = r && e.querySelector("[data-glass-slide=\"disc\"]") || e;
	return {
		at: s,
		keep: e.closest("[data-sweep-keep]") ?? e,
		under: l,
		span: Math.min(innerWidth, innerHeight, c),
		above: o,
		from: t
	};
}
// src/components/liquid-glass/glass-action-button.tsx
var m2 = {
	sm: {
		host: "h-8 pl-4 text-[13px]",
		drop: "size-8 [&_svg]:size-3.5",
		apart: 52,
		merged: 30,
		cap: 32
	},
	md: {
		host: "h-10 pl-5 text-sm",
		drop: "size-10 [&_svg]:size-4",
		apart: 65,
		merged: 36,
		cap: 40
	},
	lg: {
		host: "h-12 pl-6 text-[15px]",
		drop: "size-12 [&_svg]:size-[18px]",
		apart: 78,
		merged: 42,
		cap: 48
	}
}, h2 = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
}, g2 = {
	duration: .25,
	gap: .01
}, _2 = (e) => `linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, v2 = {
	maskImage: `${_2("to right")},${_2("to bottom")}`,
	maskComposite: "intersect",
	WebkitMaskImage: `${_2("to right")},${_2("to bottom")}`,
	WebkitMaskComposite: "source-in"
}, y2 = { scale: "var(--glass-bend, 1)" }, b2 = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", x2 = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": !0
}, S2 = () => /* @__PURE__ */ $.jsxs("svg", {
	...x2,
	strokeWidth: "2",
	children: [/* @__PURE__ */ $.jsx("path", { d: "M4 12h14" }), /* @__PURE__ */ $.jsx("path", { d: "m11 5 7 7-7 7" })]
}), C2 = () => /* @__PURE__ */ $.jsx("svg", {
	...x2,
	strokeWidth: "2.5",
	"data-glass-spin": "",
	children: /* @__PURE__ */ $.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" })
}), w2 = () => /* @__PURE__ */ $.jsx("svg", {
	...x2,
	strokeWidth: "2.5",
	children: /* @__PURE__ */ $.jsx("path", {
		"data-glass-draw": "",
		d: "M4.5 12.75l6 6 9-13.5"
	})
});
function T2({ children: e, onAction: t, onActionError: n, pendingLabel: r, successLabel: i, errorLabel: a, resetAfter: o = 0, resetKey: s, icon: c, sweep: l = !1, material: u = "clear", size: d = "md", tint: f, disabled: p = !1, className: m = "", type: h = "button", ...g }) {
	let _ = m2[d], [v, y] = K.useState("idle"), [b, x] = K.useState(!1), [S, C] = K.useState(!1), [w, T] = K.useState(), [E, D] = K.useState(0), O = K.useRef(null), k = K.useRef(!0), A = v === "pending" ? r ?? e : v === "success" ? i ?? e : b ? a ?? e : e;
	K.useEffect(() => {
		let e = O.current;
		if (!e) return;
		let t = new ResizeObserver(() => T(e.offsetWidth));
		return t.observe(e), () => t.disconnect();
	}, []), K.useEffect(() => (k.current = !0, () => {
		k.current = !1;
	}), []), K.useEffect(() => {
		if (v !== "success" || !o) return;
		let e = setTimeout(() => y("idle"), o);
		return () => clearTimeout(e);
	}, [v, o]);
	let j = K.useRef(0), M = K.useRef(s);
	K.useEffect(() => {
		Object.is(M.current, s) || (M.current = s, j.current++, y("idle"), x(!1));
	}, [s]);
	let N = (e) => {
		if (v !== "idle" || p) return;
		let r = ++j.current, i = () => k.current && r === j.current;
		C(!0), x(!1), y("pending");
		let a = new Promise((e) => e(t())), o = () => {
			i() && (y("success"), D((e) => e + 1));
		}, s = (e) => {
			i() && (y("idle"), x(!0)), n?.(e);
		}, c = l === !0 ? {} : l || null;
		if (!c) return void a.then(o, s);
		let d = () => {
			if (!i()) return;
			let e;
			return co.flushSync(() => {
				o(), e = c.change?.();
			}), e;
		}, f = p2(e, c.from);
		u === "clear" && (f.under = null), f2({
			...f,
			colors: c.colors,
			tune: c.tune,
			work: a,
			change: d
		}) ? a.catch(s) : a.then(d, s);
	}, P = S ? { "data-glass-in": "" } : {}, F = typeof A == "string", I = S ? F ? g2.duration + g2.gap * Math.max(0, Array.from(A).length - 1) : .25 : 0, L = Math.max(I, S ? .54 : 0) + .6;
	return /* @__PURE__ */ $.jsxs("button", {
		type: h,
		"data-glass-host": "",
		"data-glass-tempo": "quick",
		"data-state": v,
		"aria-busy": v === "pending",
		"aria-disabled": v !== "idle" || void 0,
		disabled: p,
		onClick: (e) => N(e.currentTarget),
		style: { paddingRight: _.merged },
		className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${_.host} ${h2[u]} ${m}`,
		...g,
		children: [
			/* @__PURE__ */ $.jsx(T0, {
				material: u,
				tint: f,
				droplet: v === "idle" ? "apart" : "merged",
				pulse: E,
				pulseHold: L
			}),
			/* @__PURE__ */ $.jsx("style", {
				href: "liquid-glass-letters",
				precedence: "default",
				children: "\n@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}\n[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}\n@keyframes glass-fade{from{opacity:0}}\n@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}\n"
			}),
			/* @__PURE__ */ $.jsxs("span", {
				"aria-hidden": !0,
				className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${b2}`,
				style: {
					width: w,
					...v2,
					...y2
				},
				children: [/* @__PURE__ */ $.jsx("span", {
					ref: O,
					className: "invisible absolute",
					children: A
				}), F ? /* @__PURE__ */ $.jsx("span", { children: Array.from(A, (e, t) => /* @__PURE__ */ $.jsx("span", {
					...S ? { "data-glass-letter": "" } : {},
					style: { "--glass-c": t },
					children: e
				}, t)) }, v) : /* @__PURE__ */ $.jsx("span", {
					...P,
					children: A
				}, v)]
			}),
			/* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !0,
				className: `shrink-0 transition-[width] ${b2}`,
				style: { width: v === "idle" ? _.apart - _.merged : 0 }
			}),
			v === "idle" && /* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !0,
				"data-glass-fallback": "",
				className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",
				style: { right: _.cap }
			}),
			/* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !0,
				"data-glass-drop": "",
				className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${b2} ${_.drop}`,
				style: {
					...y2,
					translate: v === "idle" ? void 0 : "-3px"
				},
				children: /* @__PURE__ */ $.jsx("span", {
					className: "flex",
					...P,
					children: v === "pending" ? /* @__PURE__ */ $.jsx(C2, {}) : v === "success" ? /* @__PURE__ */ $.jsx(w2, {}) : c ?? /* @__PURE__ */ $.jsx(S2, {})
				}, v)
			}),
			/* @__PURE__ */ $.jsx("span", {
				className: "sr-only",
				children: e
			}),
			/* @__PURE__ */ $.jsx("span", {
				role: "status",
				className: "sr-only",
				children: v === "pending" ? r ?? "" : v === "success" ? i ?? "" : b ? a ?? "" : ""
			})
		]
	});
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layout.js
var E2 = (e) => e.transform !== "none" || e.translate !== "none" || e.scale !== "none" || e.rotate !== "none";
function e4(e, t) {
	let n = {
		x: e.offsetLeft + t.clientLeft,
		y: e.offsetTop + t.clientTop
	};
	if (t === e.ownerDocument.body || function(e, t) {
		for (let n = e; n && n !== t;) {
			if (n !== e && (n.scrollLeft || n.scrollTop) || E2(getComputedStyle(n))) return !0;
			n = n.parentElement;
		}
		return !1;
	}(e, t)) return n;
	let r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = n4(t), o = (r.left - i.left) * a.width / i.width + t.scrollLeft, s = (r.top - i.top) * a.height / i.height + t.scrollTop;
	return {
		x: Math.abs(o - n.x) < 1 ? o : n.x,
		y: Math.abs(s - n.y) < 1 ? s : n.y
	};
}
function t4(e) {
	let t = 0, n = 0;
	for (let r = e; r; r = r.offsetParent) {
		let e = r.offsetParent;
		if (!e) {
			t += r.offsetLeft, n += r.offsetTop;
			continue;
		}
		let i = e4(r, e);
		t += i.x, n += i.y;
	}
	return {
		x: t,
		y: n
	};
}
function n4(e) {
	let t = getComputedStyle(e), n = (...e) => e.reduce((e, n) => e + (parseFloat(t.getPropertyValue(n)) || 0), 0), r = t.boxSizing !== "border-box", i = parseFloat(t.width) + (r ? n("padding-left", "padding-right", "border-left-width", "border-right-width") : 0), a = parseFloat(t.height) + (r ? n("padding-top", "padding-bottom", "border-top-width", "border-bottom-width") : 0);
	return {
		width: Number.isFinite(i) ? i : e.offsetWidth,
		height: Number.isFinite(a) ? a : e.offsetHeight
	};
}
function r4(e, t) {
	let { store: n } = e, r = t.key, i = t.remember ?? !0, a = we(), o = (
	// node_modules/@ui-sdk/core/dist/foundation/focus/roving-focus.js
	function() {
		let e;
		return (t, n) => (e === void 0 && n && (e = t), e === t);
	})(), s = null, c = !1, l = (e) => {
		c = !0, n.set({ [r]: e }), c = !1;
	}, u = null, d = null, f = (e) => t.disabled?.(e) ?? !1, p = (e) => t.focusable?.(e) ?? !0, m = (e) => t.preferred?.(e) ?? !1;
	function h(e = m) {
		let t = a.list();
		return !t.length || u && !t.some(({ part: e }) => e.key === u.key && p(e)) ? void 0 : us(t.map(({ part: t }) => ({
			key: t.key,
			disabled: f(t),
			focusable: p(t),
			preferred: e(t)
		})), s);
	}
	function g() {
		let e = h();
		e !== void 0 && l(e);
	}
	let _ = !1, v = !1;
	function y(e) {
		v ||= e, _ || (_ = !0, be(() => {
			_ = !1, g(), S(), v && t.onItemsChange?.(), v = !1;
		}));
	}
	function b(e, t) {
		let n = u = {
			key: e,
			from: t
		}, r = s;
		i && (s = e), l(e), setTimeout(() => {
			S(), u === n && (u = null, s === e && (s = r), y(!1));
		});
	}
	let x = (e) => (e.focus(), e.ownerDocument.activeElement === e);
	function S() {
		if (!u) return;
		let e = a.list().find(({ part: e }) => e.key === u.key);
		if (!e || !p(e.part)) return;
		let t = e.el.ownerDocument.activeElement;
		(t !== u.from && t !== null && t !== e.el.ownerDocument.body || x(e.el)) && (u = null);
	}
	let C = n.get()[r];
	e.onDestroy(n.subscribe(() => {
		let e = C;
		(C = n.get()[r]) === null && e !== null && !c && (s = null), C === e && a.size() && y(!1);
	}));
	function w() {
		return a.list().filter(({ part: e }) => p(e)).map(({ part: e, el: t }) => ({
			key: e.key,
			props: e.props,
			el: t
		}));
	}
	let T = {
		bind(e, t) {
			let o = a.add({
				key: t.key,
				el: e,
				part: t
			});
			if (u?.left && u.from === e) {
				let i = u.key;
				u.key = t.key, s === i && (s = t.key), n.get()[r] === i && l(t.key), e.ownerDocument.activeElement === e && (d = e);
			}
			let c = () => {
				d = e, i && T.remember(t.key);
			}, p = () => {
				d === e && (d = null);
			};
			e.addEventListener("focus", c), e.addEventListener("blur", p);
			let h = f(t), g = m(t), _ = li(t, () => {
				(f(t) !== h || m(t) !== g) && (h = f(t), g = m(t), y(!1));
			});
			return y(!0), () => {
				_(), e.removeEventListener("focus", c), e.removeEventListener("blur", p);
				let i = e.ownerDocument, a = !!i && (i.activeElement === e || d === e && i.activeElement === i.body);
				if (d === e && (d = null), o(), a && !u && n.get()[r] === t.key) {
					let n = u = {
						key: t.key,
						from: e,
						left: !0
					};
					setTimeout(() => {
						u === n && (u = null, y(!1));
					});
				}
				y(!0);
			};
		},
		tabIndex(e, n) {
			let i = e[r] ?? null;
			if (i !== null) return i === n.key ? "0" : "-1";
			let a = t.claims ? t.claims(e, n) : !f(n) && p(n);
			return o(n.key, a) ? "0" : "-1";
		},
		keydown(e, n) {
			if (e.defaultPrevented || e.altKey) return;
			let r = w(), i = r.find((e) => e.el === n);
			if (!i) return;
			let a = D(n), o;
			if (t.move) o = t.move(e, {
				from: i,
				items: r,
				rtl: a
			});
			else if (!e.ctrlKey && !e.metaKey) {
				let n = cs(e.key, t.orientation?.() ?? "vertical", a);
				n !== void 0 && (o = r[ds(r.indexOf(i), n, r.length, t.loop?.() ?? !1)]?.key);
			}
			if (o === void 0) return;
			e.preventDefault();
			let s = r.find((e) => e.key === o);
			return (!s || s !== i && !x(s.el)) && b(o, n), {
				key: o,
				from: i.key,
				shift: e.shiftKey
			};
		},
		items: w,
		focus(e) {
			if (e !== void 0) {
				let t = a.list().find(({ part: t }) => t.key === e);
				if (t && p(t.part) && x(t.el)) return;
				b(e, typeof document > "u" ? null : document.activeElement);
				return;
			}
			let t = a.list();
			(t.find((e) => e.key === C) ?? t[0])?.el.focus();
		},
		remember(e) {
			i && (s = e, l(e));
		},
		check: g,
		stopFor: (e) => a.list().some(({ part: t }) => e(t)) ? h(e) : void 0
	};
	return T;
}
// node_modules/@ui-sdk/core/dist/components/radio/radio-api.js
function i4(e, t = {}) {
	let n = e.value === void 0 ? e.defaultValue ?? null : e.value;
	return {
		value: n,
		initial: n,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		formDisabled: !1,
		stop: null,
		exiting: [],
		...t
	};
}
var a4 = (e) => e instanceof HTMLButtonElement, o4 = function(e, t = {
	group: "group",
	item: "root"
}) {
	let { id: n, store: r, options: i, element: a, props: o } = e, s = Eu(e), c = !1, l = (e) => !e.props?.disabled && !Z(r.get()), u = r4(e, {
		slot: t.item,
		key: "stop",
		remember: !1,
		disabled: (e) => !l(e),
		focusable: l,
		preferred: (e) => r.get().value === e.key,
		claims: (e, t) => (e.value ?? t.key) === t.key,
		move(e, { from: t, items: n, rtl: r }) {
			if (e.shiftKey) return;
			let a = ls(e.key, r);
			if (a !== void 0) return n[ds(n.indexOf(t), a, n.length, i().loop ?? !0)].key;
		}
	}), d = (e, t, n) => [...n.filter((e) => e !== t), ...e !== null && p(e) && !n.includes(e) ? [e] : []];
	ha(e, ["exiting", "stop"], (e, t) => {
		if (!("value" in e) || e.value === t.value) return;
		let n = e.value ?? null, r = u.stopFor((e) => e.key === n);
		return {
			exiting: d(t.value, n, t.exiting),
			...r !== void 0 && { stop: r }
		};
	});
	let f = r.get().value;
	r.subscribe(() => {
		let { value: e, exiting: t } = r.get();
		if (e === f) return;
		let n = f;
		f = e, c = !0, r.set({ exiting: d(n, e, t) }), u.check();
	});
	let p = (e) => !!a("indicator", e)?.isConnected, m = () => {
		let e = a(t.group);
		if (ft(e)) return e;
		let { value: n } = r.get();
		return n === null ? void 0 : a("input", n);
	}, h = {
		id: n,
		getValue: () => r.get().value,
		isChanged: () => c,
		setValue(e, { reason: n = "imperative", event: i } = {}) {
			let a = {
				reason: n,
				event: i
			}, c = r.get();
			if (Z(c) || c.readOnly || e !== null && o(t.item, e)?.disabled) return !1;
			let l = s("value", e, a);
			return l && n !== "restore" && Ct(m()), l;
		},
		focus: () => u.focus(),
		form: () => ft(a(t.group))?.form ?? td(e, "input")[0]?.el?.form ?? null,
		internal: {
			check: (e, t) => h.setValue(e, t),
			reset() {
				ct(i().value, i().defaultValue) || s("value", r.get().initial, { reason: "reset" });
			},
			restore(e) {
				s("value", e || null, { reason: "restore" });
			},
			setFormDisabled(e) {
				r.set({ formDisabled: e });
			},
			finishExit(e) {
				r.set({ exiting: r.get().exiting.filter((t) => t !== e) });
			},
			roving: u,
			group: () => a(t.group),
			radio: (e) => a(t.item, e),
			itemProps: (e) => o(t.item, e) ?? {},
			anchor: () => (u.items()[0] ?? td(e, t.item)[0])?.el,
			onKeyDown(e, t) {
				if (e.altKey || e.ctrlKey || e.metaKey) return;
				if (e.key === "Enter") {
					e.preventDefault(), e.repeat || St(h.form());
					return;
				}
				if (e.key === " ") {
					a4(t) || e.preventDefault();
					return;
				}
				let n = u.keydown(e, t);
				n && n.key !== n.from && !r.get().readOnly && h.setValue(n.key, {
					reason: "list-navigation",
					event: e
				});
			}
		}
	};
	return h;
};
function s4(e, t, n) {
	return {
		checked: e.value === t,
		disabled: !!n.disabled || Z(e),
		readOnly: e.readOnly,
		required: e.required
	};
}
var c4 = (e) => ({
	"aria-orientation": e.orientation,
	"data-orientation": e.orientation,
	"aria-required": e.required ? "true" : void 0,
	"aria-readonly": e.readOnly ? "true" : void 0,
	"aria-disabled": Z(e) ? "true" : void 0,
	"data-disabled": Z(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function l4(e, t, n = () => ({})) {
	return {
		group: e({
			role: "radiogroup",
			keys: { none: "Focus stays on a radio, whose keydown handles them." },
			state: t,
			attrs: c4,
			bind: (e, { api: t, store: n }) => (
			// node_modules/@ui-sdk/core/dist/components/radio/radio-parts.js
			function(e, t, n) {
				let r = an(e, {
					value: () => n.get().value,
					state: () => n.get().value ?? "",
					restore: t.internal.restore,
					valueMissing: () => n.get().required && n.get().value === null,
					message: () => mt("radio"),
					anchor: t.internal.anchor,
					focus: t.focus,
					reset: t.internal.reset,
					disabled: t.internal.setFormDisabled,
					subscribe: n.subscribe
				}), i = (n) => {
					n.target === e && t.focus();
				}, a = null, o = (e) => {
					a = Z(n.get()) ? e.target?.closest?.("label") ?? null : null;
				}, s = (t) => {
					let n = a;
					a = null;
					let r = t.target;
					n?.control === r && r !== e && r.blur();
				}, c = e.ownerDocument;
				return e.addEventListener("click", i), e.addEventListener("focusin", s), c.addEventListener("pointerdown", o, !0), () => {
					r(), e.removeEventListener("click", i), e.removeEventListener("focusin", s), c.removeEventListener("pointerdown", o, !0);
				};
			})(e, t, n)
		}),
		item: e({
			role: "radio",
			focus: "roving",
			keys: [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Enter",
				" "
			],
			props: {
				value: "string",
				disabled: "boolean"
			},
			selects: lr({
				value: ({ key: e }) => [e, null],
				stop: ({ key: e }) => [e, null],
				exiting: []
			}),
			state: (e, { key: t, props: n }) => s4(e, t, n),
			attrs: (e, { key: t, props: r, api: i }) => {
				let { checked: a, disabled: o } = s4(e, t, r);
				return {
					type: "button",
					"aria-checked": String(a),
					disabled: r.disabled ? "" : void 0,
					"aria-disabled": o ? "true" : void 0,
					tabindex: o ? r.disabled ? void 0 : "-1" : i.internal.roving.tabIndex(e, {
						key: t,
						props: r
					}),
					...function(e, t, n) {
						let { checked: r, disabled: i } = s4(e, t, n);
						return {
							"data-checked": r ? "" : void 0,
							"data-unchecked": r ? void 0 : "",
							"data-disabled": i ? "" : void 0,
							"data-readonly": e.readOnly ? "" : void 0,
							"data-required": e.required ? "" : void 0
						};
					}(e, t, r),
					...n(e, t, i)
				};
			},
			press({ api: e, key: t, props: n }, r) {
				r?.preventDefault(), n.disabled || e.internal.check(t, {
					reason: "item-press",
					event: r
				});
			},
			on: {
				mousedown: (e, { store: t, key: n, props: r }) => {
					s4(t.get(), n, r).disabled && e.preventDefault();
				},
				keydown: (e, { api: t, el: n }) => t.internal.onKeyDown(e, n),
				keyup: (e, { api: t, el: n, key: r, props: i }) => {
					e.key === " " && !a4(n) && !i.disabled && t.internal.check(r, {
						reason: "item-press",
						event: e
					});
				}
			},
			bind(e, t) {
				let n = t.api.internal.roving.bind(e, t), r = ln(e);
				return () => {
					r(), n();
				};
			}
		}),
		input: e({
			props: {
				value: "string",
				disabled: "boolean"
			},
			attrs: (e, { id: t, key: n, props: r }) => ({
				type: "radio",
				name: e.name ?? (e.required ? t : void 0),
				value: n,
				form: e.form,
				checked: e.initial === n ? "" : void 0,
				required: e.required ? "" : void 0,
				disabled: e.disabled || r.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: wt
			}),
			bind: (e, { api: t, store: n, key: r }) => nn(e, {
				checked: () => n.get().value === r,
				subscribe: n.subscribe,
				focus: t.focus,
				control: () => t.internal.radio(r),
				activate: (e) => {
					t.internal.itemProps(r).disabled || t.internal.check(r, {
						reason: "item-press",
						event: e
					});
				},
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled
			})
		})
	};
}
// node_modules/@ui-sdk/core/dist/components/segmented-control/segmented-control.js
var u4 = {
	group: "root",
	item: "item"
}, d4 = [
	"left",
	"right",
	"top",
	"bottom",
	"width",
	"height"
], f4 = (e) => ss(e.orientation, "horizontal"), p4 = /* @__PURE__ */ Ea({
	name: "segmented-control",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		loop: "boolean",
		orientation: "string",
		controller: "value"
	},
	state: (e) => i4(e, {
		orientation: f4(e),
		direction: "none"
	}),
	sync: (e) => ({
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		...e.defaultValue === void 0 ? {} : { initial: e.defaultValue },
		...e.value === void 0 ? {} : { value: e.value },
		orientation: f4(e)
	}),
	api: (e) => o4(e, u4),
	slots: (e) => {
		let { group: t, item: n, input: r } = l4(e, (e) => ({
			value: e.value,
			disabled: Z(e),
			readOnly: e.readOnly,
			required: e.required,
			orientation: e.orientation ?? "horizontal"
		}));
		return {
			root: t,
			item: n,
			input: r,
			indicator: e({
				role: "presentation",
				state: (e) => ({
					value: e.value,
					orientation: e.orientation ?? "horizontal",
					direction: e.direction ?? "none"
				}),
				attrs: (e) => ({
					"data-orientation": e.orientation,
					"data-activation-direction": e.direction ?? "none"
				}),
				bind(e, { api: t, store: n }) {
					let r = n.get().value, i = (e) => e === null ? void 0 : t.internal.radio(e)?.getBoundingClientRect();
					return (
					// node_modules/@ui-sdk/core/dist/foundation/selection/indicator.js
					function(e) {
						let t = () => {
							let t = e.list(), n = e.active();
							e.write(n && t ? function(e, t) {
								let n = t4(e), r = t4(t), i = n.x - r.x - t.clientLeft, a = n.y - r.y - t.clientTop, { width: o, height: s } = n4(e), c = {
									width: t.scrollWidth,
									height: t.scrollHeight
								};
								return {
									left: i,
									top: a,
									width: o,
									height: s,
									right: c.width - (i + o),
									bottom: c.height - (a + s)
								};
							}(n, t) : void 0);
						}, n = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(t), r = /* @__PURE__ */ new Set(), i = () => {
							let i = e.list(), a = new Set(i ? [i, ...i.querySelectorAll(e.itemSelector)] : []);
							for (let e of r) a.has(e) || (r.delete(e), n?.unobserve(e));
							for (let e of a) r.has(e) || (r.add(e), n?.observe(e));
							t();
						}, a = e.subscribe(i);
						return queueMicrotask(i), () => {
							a(), n?.disconnect();
						};
					})({
						list: () => t.internal.group() ?? e.parentElement,
						active: () => {
							let { value: e } = n.get();
							return e === null ? void 0 : t.internal.radio(e);
						},
						itemSelector: "[role=\"radio\"]",
						subscribe: (t) => n.subscribe(() => {
							if (n.get().value === r) return;
							let a = function(e, t, n) {
								if (!e || !t) return "none";
								let [r, i] = n === "vertical" ? [e.top, t.top] : [e.left, t.left];
								return i === r ? "none" : n === "vertical" ? i > r ? "down" : "up" : i > r ? "right" : "left";
							}(i(r), i(n.get().value), n.get().orientation ?? "horizontal");
							r = n.get().value, e.setAttribute("data-activation-direction", a), n.set({ direction: a }), t();
						}),
						write(t) {
							for (let n of d4) t ? e.style.setProperty(`--segmented-control-indicator-${n}`, `${t[n]}px`) : e.style.removeProperty(`--segmented-control-indicator-${n}`);
						}
					});
				}
			})
		};
	},
	agent: {
		actions: ["setValue"],
		closed: !0
	}
});
// node_modules/@ui-sdk/react/dist/segmented-control.js
function m4({ value: e, defaultValue: t, onValueChange: n, disabled: r, readOnly: i, required: a, name: o, form: s, loop: c, orientation: l, controller: u, debug: d, render: f, ...p }) {
	let m = wg(K.useContext(bg));
	return vg(yh(p4, {
		value: e,
		defaultValue: t,
		onValueChange: n,
		disabled: r || m?.disabled,
		readOnly: i,
		required: a,
		name: o ?? m?.name,
		form: s,
		loop: c,
		orientation: l,
		controller: u,
		debug: d
	}), "root", {}, {
		...p,
		render: Tg(m, "div", f)
	});
}
function h4(e) {
	return vg(p4, "input", e, {}, "input");
}
function g4({ value: e, disabled: t, render: n, ...r }) {
	let i = /* @__PURE__ */ $.jsx(h4, {
		value: e,
		disabled: t
	});
	return vg(p4, "item", {
		value: e,
		disabled: t
	}, {
		...r,
		render: Tg(null, "button", n, i)
	}, "button");
}
yg(p4, { indicator: "span" }).Indicator;
function _4(e, t, n) {
	let r = getComputedStyle(e).borderTopLeftRadius;
	return r.endsWith("%") ? Math.min(t, n) * parseFloat(r) / 100 : parseFloat(r) || 0;
}
var v4 = /* @__PURE__ */ new WeakMap();
function y4(e, t, n, r, i, a, o, s) {
	let c = v4.get(t);
	c || v4.set(t, c = /* @__PURE__ */ new Map());
	let l = c.get(n);
	if (!l) {
		let e = t.cloneNode(!0);
		e.removeAttribute("class"), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(a)), e.setAttribute("height", String(o)), e.style.color = n, l = new Image(), l.onload = s, l.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, c.set(n, l);
	}
	l.complete && l.naturalWidth && e.drawImage(l, r, i, a, o);
}
var b4 = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function x4({ value: e, orientation: t, disabled: n = !1 }) {
	let r = K.useRef(null), i = K.useRef(null);
	return K.useEffect(() => {
		let e = r.current, a = e?.parentElement, o = e?.getContext("2d"), s = n ? null : _();
		if (!e || !a || !o || !s) return;
		let c = window.matchMedia("(prefers-reduced-motion: reduce)"), l = null, u = !1, d = !1, f = !1, p = -1, h = !1, g = null, v = null, y = !1, b = !1, x = 0, S = 0, C = null, T = [
			0,
			0,
			0
		], E = [
			1,
			1,
			1
		], D = "white", O = [
			1,
			1,
			1
		], A = (e) => {
			let [t, n, r] = e.map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
			return .2126 * t + .7152 * n + .0722 * r;
		}, j = (e) => {
			let t = s.resolveColor(e), n = A([
				0,
				1,
				2
			].map((e) => P(O[e], t[e], t[3]))), r = A(O);
			return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
		}, M = (e) => j(D) >= j(e) ? D : e, N = {
			x: 0,
			v: 0
		}, I = {
			x: 0,
			v: 0
		}, L = {
			x: 0,
			v: 0
		}, R = {
			x: 0,
			v: 0
		}, z = {
			x: 0,
			v: 0
		}, B = {
			x: 0,
			v: 0
		}, V = {
			x: 1,
			v: 0
		}, H = (e) => {
			N.x = e.x, I.x = e.y, L.x = e.w, R.x = e.h, z.x = e.r ?? Math.min(e.w, e.h) / 2, N.v = I.v = L.v = R.v = z.v = 0;
		}, ee = () => [...a.querySelectorAll("[role=\"radio\"], [role=\"tab\"]")].map((e) => {
			let t = a.getBoundingClientRect(), n = e.getBoundingClientRect();
			return {
				el: e,
				x: n.left - t.left + n.width / 2,
				y: n.top - t.top + n.height / 2,
				w: n.width,
				h: n.height
			};
		}), te = (e) => e.length >= 2 && Math.min(...e.map((e) => e.x + e.w / 2)) > Math.max(...e.map((e) => e.x - e.w / 2)) && Math.max(...e.map((e) => e.y)) - Math.min(...e.map((e) => e.y)) > .5, ne = () => {
			if (t === "vertical" || t === "horizontal") d = t === "vertical";
			else {
				let e = a.getAttribute("aria-orientation") ?? a.getAttribute("data-orientation");
				d = e === "vertical" || e === "horizontal" ? e === "vertical" : te(ee());
			}
			a.style.touchAction = d ? "pan-x" : "pan-y";
		}, U = (e, t, n, r, i) => {
			if (d) {
				let e = n.map((e) => e.y);
				return {
					x: r.x,
					y: w(t, Math.min(...e), Math.max(...e)),
					w: r.w,
					h: r.h,
					r: i
				};
			}
			let a = n.map((e) => e.x);
			return {
				x: w(e, Math.min(...a), Math.max(...a)),
				y: r.y,
				w: r.w,
				h: r.h,
				r: i
			};
		}, re = (e, t, n = ee()) => {
			let r = d && te(n), i = null, a = 1e400;
			for (let o of n) {
				let n = d ? Math.abs(o.y - t) + (r ? 0 : Math.max(0, Math.abs(o.x - e) - o.w / 2) * 4) : Math.abs(o.x - e) + Math.abs(o.y - t) * 4;
				n < a && (a = n, i = o);
			}
			return i;
		}, ie = () => {
			u = !1, B.x = B.v = 0, y = b = !1, V.x = 1, V.v = 0, C?.cancel(), C = null, l && H(l), delete a.dataset.glassMoving, delete a.dataset.glassTraveling, W.dirty = !0, setTimeout(() => {
				let e = a.querySelector("[data-glass-highlight]")?.parentElement;
				!u && e && (D = getComputedStyle(e).color);
			}, 400);
		}, ae = !1, oe = () => {
			!u && l && (H(l), u = !0);
		}, W = {
			canvas: e,
			ctx: o,
			dirty: !1,
			visible: !1,
			step: (e, t) => {
				if (!u || !l) return !1;
				if (t) return ie(), !1;
				let n = l, r = g !== null || v !== null;
				if (r) {
					let e = ee(), t = g ?? N.x, r = v ?? I.x, i = re(t, r, e);
					i && e.length && (n = U(t, r, e, i, l.r));
				} else y && (n = {
					x: N.x,
					y: I.x,
					w: L.x,
					h: R.x,
					r: l.r
				});
				let i = r ? k.drag : k.slide, o = m(N, n.x, i, e), c = m(I, n.y, i, e), p = m(L, n.w, i, e), h = m(R, n.h, i, e), _ = n.r !== null && m(z, n.r, i, e), x = !r && Math.hypot(N.x - n.x, I.x - n.y) > (d ? l.h : l.w) * .06;
				!ae || x || f || y || b || s.light(W, { brief: !0 }), ae = x;
				let S = f || x || y;
				!S || b ? delete a.dataset.glassTraveling : "glassMoving" in a.dataset && (a.dataset.glassTraveling = "");
				let C = m(B, +!!S, k.press, e), w = m(V, +!b, k.press, e);
				if (b && V.x < .02) return ie(), !1;
				let T = o || c || p || h || C || _ || w;
				return T || f || y || s.lit(W) || ie(), T;
			},
			lens: () => {
				if (!u || !l) return null;
				let t = w(V.x, 0, 1.15);
				if (t < .02) return null;
				let n = w(B.x, -.12, 1.15), r = w(B.x), i = 1 - r, o = Math.max(l.h, R.x), c = Math.round(o * .3 + 6), d = Math.round(o * 1.1 + 8), f = a.getBoundingClientRect(), p = R.x / 80 * t, m = 1 + .35 * n, h = L.x / 2 * (1 + .12 * n) * t, g = R.x / 2 * m * t, _ = P(33.6, 62 * .9, r), v = l.r === null, y = v ? 999 : Math.min(z.x * m * t, h, g);
				return {
					left: -16,
					top: -c,
					width: a.offsetWidth + 32,
					height: a.offsetHeight + c + d,
					unit: p,
					cx: 16 + N.x,
					cy: c + I.x,
					hx: h,
					hy: g,
					radius: y,
					bodyX: 0,
					bevel: v ? _ : Math.min(_, y / p * 1.2),
					band: v ? void 0 : _ * .35,
					shadow: .12 * P(.55, 1, r),
					shadowSoftness: 30.6 * P(.6, 1, r),
					shadowOffset: 19.8 * P(.5, 1, r),
					strength: r,
					color: T,
					surface: E,
					edgeClear: 0,
					refraction: {
						paint: (e, t) => {
							e.translate(16, c), t.translate(16, c), function(e, t, n, r, i, a) {
								let o = n.getBoundingClientRect(), s;
								try {
									s = Intl.getCanonicalLocales(document.documentElement.lang)[0];
								} catch {}
								let c = (n) => {
									if (n instanceof HTMLCanvasElement || n.hasAttribute("data-glass-highlight")) return;
									let l = getComputedStyle(n);
									if (l.display === "none" || l.visibility === "hidden") return;
									let u = n.getBoundingClientRect(), d = u.left - o.left, f = u.top - o.top;
									if (n instanceof SVGSVGElement) {
										if (u.width < 1 || u.height < 1) return;
										y4(e, n, i(l.color), d, f, u.width, u.height, a), y4(t, n, r, d, f, u.width, u.height, a);
									} else {
										if (l.display !== "contents" && u.width > 1 && u.height > 1) {
											let t = Math.min(parseFloat(l.borderTopLeftRadius) || 0, u.width / 2, u.height / 2);
											b4(l.backgroundColor) && (e.beginPath(), e.roundRect(d, f, u.width, u.height, t), e.fillStyle = l.backgroundColor, e.fill());
											let n = parseFloat(l.borderTopWidth) || 0;
											n > 0 && l.borderTopStyle !== "none" && b4(l.borderTopColor) && (e.beginPath(), e.roundRect(d + n / 2, f + n / 2, u.width - n, u.height - n, Math.max(0, t - n / 2)), e.lineWidth = n, e.strokeStyle = l.borderTopColor, e.stroke());
										}
										for (let a of n.childNodes) if (a instanceof Element) c(a);
										else if (a.nodeType === Node.TEXT_NODE && a.textContent?.trim()) {
											let n = document.createRange();
											n.selectNodeContents(a);
											let c = n.getBoundingClientRect();
											if (c.width < 1) continue;
											let u = a.textContent.trim(), d = l.textTransform === "uppercase" ? u.toLocaleUpperCase(s) : l.textTransform === "lowercase" ? u.toLocaleLowerCase(s) : u;
											for (let [n, a] of [[e, i(l.color)], [t, r]]) {
												n.font = `${l.fontStyle} ${l.fontWeight} ${l.fontSize} ${l.fontFamily}`, n.letterSpacing = l.letterSpacing === "normal" ? "0px" : l.letterSpacing, n.textAlign = "left", n.textBaseline = "alphabetic";
												let e = n.measureText(d);
												n.fillStyle = a, n.fillText(d, c.left - o.left, c.top - o.top + (c.height - e.fontBoundingBoxAscent - e.fontBoundingBoxDescent) / 2 + e.fontBoundingBoxAscent);
											}
										}
									}
								};
								c(n);
							}(e, t, a, D, M, () => {
								W.dirty = !0, s.wake();
							});
						},
						refract: P(6, 37, r) * .9 * P(.06, 1, r),
						magnify: .12 * r,
						dispersion: .12 * r,
						blurCenter: P(.35, 4, i),
						blurEdge: P(2.2, 4, i),
						frost: i
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: {
						height: o,
						paint: (t, n) => {
							l0(t, document.body, {
								left: f.left - 16,
								top: f.top - c,
								width: a.offsetWidth + 32,
								height: a.offsetHeight + c + d
							}, n, {
								skip: (t) => t === e || t.hasAttribute("data-glass-skip"),
								onStale: () => {
									W.dirty = !0, s.wake();
								}
							});
						}
					},
					screenX: f.left + N.x,
					screenY: f.top + I.x
				};
			},
			drawn: () => {
				!u || "glassMoving" in a.dataset || (a.dataset.glassMoving = "", a.dataset.glassTraveling = "");
			},
			lost: () => {
				clearTimeout(x), clearTimeout(S), f = !1, p = -1, g = v = null, ie();
			}
		}, G = () => {
			let e = a.querySelector("[data-glass-highlight]"), t = e?.parentElement;
			if (!e || !t) return null;
			let n = a.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.width < 2 || r.height < 2) return null;
			let i = s.resolveColor(getComputedStyle(e).backgroundColor);
			T = [
				i[0],
				i[1],
				i[2]
			];
			let o = s.resolveColor(F(a.parentElement));
			E = [
				o[0],
				o[1],
				o[2]
			];
			let c = s.resolveColor(getComputedStyle(a).backgroundColor);
			O = [
				P(o[0], c[0], c[3]),
				P(o[1], c[1], c[3]),
				P(o[2], c[2], c[3])
			];
			let l = getComputedStyle(t);
			u || (D = l.color);
			let d = _4(e, r.width, r.height);
			(l.overflowX !== "visible" || l.overflowY !== "visible") && (d = Math.max(d, _4(t, r.width, r.height)));
			let f = r.width, p = r.height;
			return {
				x: r.left - n.left + f / 2,
				y: r.top - n.top + p / 2,
				w: f,
				h: p,
				r: d >= Math.min(f, p) / 2 - .5 ? null : d
			};
		}, se = (e) => {
			let t = D, n = l, r = G();
			r && n && Math.abs(r.x - n.x) < .5 && Math.abs(r.y - n.y) < .5 && Math.abs(r.w - n.w) < .5 && Math.abs(r.h - n.h) < .5 && r.r === n.r || (y && (y = b = !1, clearTimeout(S), C?.cancel(), C = null), !e || h || !r || !n || !W.visible || c.matches ? (l = r, u && !f && ie()) : (D = t, oe(), l = r, s.wake()));
		};
		i.current = se, se(!1);
		let ce = 0, K = 0, le = !1, ue = (e) => e.clientX - a.getBoundingClientRect().left, q = (e) => e.clientY - a.getBoundingClientRect().top, de = () => {
			if (x = 0, !f || u || !l || !W.visible) return;
			let e = ee();
			if (!e.length) return;
			let t = g ?? ce, n = v ?? K, r = re(t, n, e);
			if (!r) return;
			H(U(t, n, e, r, l.r)), V.x = V.v = 0, B.x = 1, B.v = 0, y = u = !0, g = t, v = n;
			let i = a.querySelector("[data-glass-highlight]");
			C = i?.animate([{ opacity: getComputedStyle(i).opacity }, { opacity: 0 }], {
				duration: 140,
				easing: "ease-out",
				fill: "both"
			}) ?? null, s.wake();
		}, fe = () => {
			S = 0, y && !f && (b = !0, C?.reverse(), s.wake());
		}, pe = (e) => {
			if (e.pointerId !== p) return;
			let t = ue(e), n = q(e);
			!le && Math.abs(d ? n - K : t - ce) < 4 || (le = !0, d ? v = n : g = t, x && (clearTimeout(x), de()), s.wake());
		}, me = (e) => {
			if (e.pointerId === p) {
				if (p = -1, removeEventListener("pointermove", pe), removeEventListener("pointerup", me), removeEventListener("pointercancel", me), clearTimeout(x), x = 0, f = !1, le && (g !== null || v !== null) && e.type === "pointerup") {
					let e = re(g ?? N.x, v ?? I.x);
					e && !e.el.querySelector("[data-glass-highlight]") ? (e.el.dispatchEvent(new MouseEvent("mousedown", {
						bubbles: !0,
						cancelable: !0,
						button: 0
					})), e.el.click()) : y = !1;
				}
				y && (e.type === "pointercancel" ? fe() : S = window.setTimeout(fe, 80)), g = v = null, s.wake();
			}
		}, he = (e) => {
			if (h = !1, e.button !== 0 || p !== -1 || c.matches || !l || !W.visible) return;
			let t = e.target instanceof Element ? e.target.closest("[role=\"radio\"], [role=\"tab\"]") : null;
			t && (clearTimeout(x), clearTimeout(S), b && ie(), ne(), f = !0, p = e.pointerId, le = !1, ce = ue(e), K = q(e), !u && !t.querySelector("[data-glass-highlight]") && !t.matches(":disabled, [aria-disabled=\"true\"], [data-disabled]") ? x = window.setTimeout(de, 100) : oe(), addEventListener("pointermove", pe), addEventListener("pointerup", me), addEventListener("pointercancel", me), s.wake());
		}, ge = () => {
			h = !0;
		}, _e = (e) => {
			p !== -1 && e.preventDefault();
		};
		a.addEventListener("pointerdown", he), a.addEventListener("keydown", ge, { capture: !0 }), a.addEventListener("dragstart", _e);
		let ve = a.style.touchAction;
		ne();
		let ye = new MutationObserver(() => ne());
		ye.observe(a, {
			attributes: !0,
			attributeFilter: ["aria-orientation", "data-orientation"]
		});
		let J = new IntersectionObserver(([e]) => {
			W.visible = e.isIntersecting;
		});
		J.observe(a);
		let be = new ResizeObserver(() => {
			ne(), u || se(!1);
		});
		return be.observe(a), s.add(W), () => {
			s.remove(W), o.clearRect(0, 0, e.width, e.height), J.disconnect(), be.disconnect(), ye.disconnect(), a.removeEventListener("pointerdown", he), a.removeEventListener("keydown", ge, { capture: !0 }), a.removeEventListener("dragstart", _e), removeEventListener("pointermove", pe), removeEventListener("pointerup", me), removeEventListener("pointercancel", me), clearTimeout(x), clearTimeout(S), C?.cancel(), a.style.touchAction = ve, i.current = null, delete a.dataset.glassMoving, delete a.dataset.glassTraveling;
		};
	}, [n, t]), K.useEffect(() => {
		i.current?.(!0);
	}, [e]), /* @__PURE__ */ $.jsxs($.Fragment, { children: [/* @__PURE__ */ $.jsx(w0, {}), /* @__PURE__ */ $.jsx("canvas", {
		ref: r,
		"aria-hidden": !0,
		style: {
			position: "absolute",
			zIndex: 30,
			maxWidth: "none",
			pointerEvents: "none",
			width: 0,
			height: 0
		}
	})] });
}
// src/components/liquid-glass/glass-tabs.tsx
var S4 = {
	sm: "h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",
	md: "h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",
	lg: "h-10 px-4 text-sm gap-2 [&_svg]:size-4"
}, C4 = {
	sm: "rounded-[18px]",
	md: "rounded-[20px]",
	lg: "rounded-[24px]"
};
function w4({ options: e, value: t, onValueChange: n, orientation: r = "horizontal", name: i, size: a = "md", highlightClassName: o = "bg-white dark:bg-neutral-700", className: s = "", ...c }) {
	let l = r === "vertical", u = /(^|\s)!?rounded-/.test(s) ? "" : l ? C4[a] : "rounded-full";
	return /* @__PURE__ */ $.jsxs(m4, {
		"aria-label": c["aria-label"],
		value: t,
		onValueChange: (e) => {
			e !== null && n(e);
		},
		orientation: r,
		name: i,
		"data-glass-host": "",
		className: `relative isolate inline-flex ${l ? "flex-col items-stretch" : "items-center"} gap-1 ${u} bg-black/[0.05] p-1 dark:bg-white/[0.08] ${s}`,
		children: [/* @__PURE__ */ $.jsx(x4, {
			value: t,
			orientation: r
		}), e.map((e) => {
			let n = e.value === t;
			return /* @__PURE__ */ $.jsxs(g4, {
				value: e.value,
				"aria-label": e["aria-label"],
				className: `relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${S4[a]} ${n ? "text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400" : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`,
				children: [
					n && /* @__PURE__ */ $.jsx("span", {
						"aria-hidden": !0,
						"data-glass-highlight": "",
						className: `absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${o}`
					}),
					e.icon && /* @__PURE__ */ $.jsx("span", {
						className: "relative z-20 flex",
						children: e.icon
					}),
					e.label !== void 0 && e.label !== null && e.label !== "" && /* @__PURE__ */ $.jsx("span", {
						className: "relative z-20",
						children: e.label
					})
				]
			}, e.value);
		})]
	});
}
// src/components/liquid-glass/glass-card.tsx
var T4 = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: 0,
	borderWidth: .95,
	outlineColor: "#000000",
	outlineAlpha: 0,
	outlineWidth: .1,
	frostMix: 1,
	frostEdge: 1,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: !1,
	shadow: 0
}, E4 = {
	tintColor: "#282828",
	tint: .62,
	borderColor: "#ffffff",
	borderAlpha: .45,
	outlineColor: "#000000",
	outlineAlpha: .17
}, e3 = {
	clear: "border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function t3({ children: e, material: t = "clear", tint: n, blur: r = 3, live: i = !1, optics: a, className: o = "", style: s, ...c }) {
	let l = /(^|\s)!?rounded-/.test(o) ? "" : "rounded-[28px]", u = {
		"--glass-card-tint": `${Math.min(1, Math.max(0, n ?? .85)) * 100}%`,
		"--glass-card-tint-dark": `${Math.min(1, Math.max(0, n ?? E4.tint)) * 100}%`,
		"--glass-card-blur": `${Math.max(0, r)}px`
	}, d = K.useMemo(() => ({
		...T4,
		...a,
		dark: {
			tintColor: E4.tintColor,
			tint: n ?? E4.tint,
			borderColor: a?.borderColor ?? E4.borderColor,
			borderAlpha: a?.borderAlpha ?? E4.borderAlpha,
			outlineColor: a?.outlineColor ?? E4.outlineColor,
			outlineAlpha: a?.outlineAlpha ?? E4.outlineAlpha,
			...a?.dark
		}
	}), [a, n]);
	return /* @__PURE__ */ $.jsxs("div", {
		"data-glass-host": "",
		className: `${l} ${e3[t]} ${o}`,
		style: {
			...u,
			...s
		},
		...c,
		children: [
			/* @__PURE__ */ $.jsx(T0, {
				material: t,
				tint: n ?? .85,
				blur: r,
				live: i,
				swell: !1,
				optics: d
			}),
			/* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit]",
				style: {
					zIndex: -2,
					boxShadow: "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)"
				}
			}),
			e
		]
	});
}
// node_modules/@ui-sdk/core/dist/foundation/focus/roving-scope.js
var n3 = (e) => !!e.props.disabled?.(), r3 = (e) => e.props.focusable?.() ?? !0, i3 = { stop: !0 }, 
// node_modules/@ui-sdk/core/dist/components/toolbar/toolbar.js
a3 = (e, t) => e.elements[t] ?? (e.bound ? "button" : "unknown"), o3 = (e) => e === "horizontal" ? "vertical" : "horizontal", s3 = (e) => e.disabled || e.formDisabled, c3 = (e, t) => !!(t.disabled || t.groupDisabled || s3(e)), l3 = (e, t) => !c3(e, t) || (t.focusableWhenDisabled ?? !0), u3 = /* @__PURE__ */ new Set([
	"Enter",
	" ",
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
]);
function d3(e, t, n, r) {
	let i = c3(e, n), a = l3(e, n);
	return {
		disabled: i,
		focusable: a,
		tabindex: a ? r.internal.isStop(t, !i) ? "0" : "-1" : void 0,
		data: {
			"data-disabled": i ? "" : void 0,
			"data-orientation": e.orientation
		}
	};
}
var f3 = (e) => ({
	orientation: e.orientation === "vertical" ? "vertical" : "horizontal",
	disabled: !!e.disabled
}), p3 = /* @__PURE__ */ Ea({
	name: "toolbar",
	options: {
		orientation: "string",
		loop: "boolean",
		disabled: "boolean",
		controller: "value"
	},
	state: (e) => ({
		...f3(e),
		formDisabled: !1,
		stop: null,
		elements: {},
		bound: !1
	}),
	sync: f3,
	api: function(e) {
		let { store: t, options: n, props: r } = e, i = () => t.get().orientation, a = r4(e, {
			slot: "button",
			key: "stop",
			orientation: i,
			loop: () => n().loop ?? !0,
			disabled: n3,
			focusable: r3
		}), o = /* @__PURE__ */ new Map();
		function s(e, t) {
			if (e.shiftKey || o.get(t)?.(e)) return;
			let n = a.keydown(e, t), r = n && n.key !== n.from && a.items().find((e) => e.key === n.key);
			if (!r) return;
			let s = cs(e.key, i(), D(t));
			(
			// node_modules/@ui-sdk/core/dist/components/toolbar/toolbar-fields.js
			function(e, t) {
				if (!(e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement) || e.selectionStart === null) return;
				let n = t ? e.value.length : 0;
				e.setSelectionRange(n, n);
			})(r.el, s === "last" || typeof s == "number" && s > 0);
		}
		let c = {
			bind: a.bind,
			claim: (e) => a.tabIndex(t.get(), e) === "0",
			queueCheck: function(e) {
				let t = !1;
				return () => {
					t || (t = !0, queueMicrotask(() => {
						t = !1, e();
					}));
				};
			}(a.check),
			keydown: s,
			stop: () => t.get().stop,
			follow: (e, n) => function(e, t, n) {
				let r = [
					er(e, i3, n),
					ur(e, "stop", t, n),
					ur(e, "stop", null, n)
				];
				return () => r.forEach((e) => e());
			}(t, e, n),
			orientation: i,
			disabled: () => s3(t.get())
		}, l = {
			...c,
			disabled: () => !0
		}, u = (e, t) => r(e, t) ?? {};
		return {
			focus: () => a.focus(),
			internal: {
				orientation: i,
				scope: c,
				scopeIn: (e) => e ? l : c,
				join: function(e, n, r) {
					let { slot: i, key: l } = e, d = () => c3(t.get(), u(i, l)), f = () => l3(t.get(), u(i, l)), p = a.bind(n, {
						key: l,
						props: {
							disabled: d,
							focusable: f
						}
					}), m = [d(), f()], h = li(e, () => {
						(m[0] !== d() || m[1] !== f()) && (m = [d(), f()], c.queueCheck());
					});
					r && o.set(n, r);
					let g = (e) => {
						if (d()) {
							if (e instanceof KeyboardEvent) {
								if (!u3.has(e.key)) return;
								s(e, n), r?.(e) || e.preventDefault(), e.stopImmediatePropagation();
							} else e.type !== "pointerdown" && e.preventDefault(), e.stopImmediatePropagation();
						}
					}, _ = [
						"click",
						"pointerdown",
						"keydown"
					];
					for (let e of _) n.addEventListener(e, g, !0);
					return () => {
						h(), p(), o.get(n) === r && o.delete(n);
						for (let e of _) n.removeEventListener(e, g, !0);
					};
				},
				isStop: (e, n) => a.tabIndex(t.get(), {
					key: e,
					props: { disabled: () => !n }
				}) === "0",
				keydown: (e) => s(e, e.target),
				setElement(e, n) {
					let r = Tp(n), { elements: i } = t.get();
					(i[e] ?? "button") !== r && t.set({ elements: {
						...i,
						[e]: r
					} });
				}
			}
		};
	},
	slots: (e) => ({
		root: e({
			role: "toolbar",
			keys: (e) => [
				...e.orientation === "vertical" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"],
				"Home",
				"End"
			],
			state: (e) => ({
				orientation: e.orientation,
				disabled: s3(e)
			}),
			attrs: (e) => ({
				"aria-orientation": e.orientation,
				"data-orientation": e.orientation,
				"data-disabled": s3(e) ? "" : void 0
			}),
			on: { keydown: (e, { api: t }) => t.internal.keydown(e) },
			bind: (e, { store: t }) => {
				let n = [Su(t, "bound", { now: !0 }), tn(e, t)];
				return () => n.forEach((e) => e());
			}
		}),
		button: e({
			...Ep((e, { key: t }) => a3(e, t)),
			focus: "roving",
			press: { none: "The author's click does the work, and Enter and Space on other elements send one." },
			props: {
				id: "id",
				disabled: "boolean",
				focusableWhenDisabled: "boolean",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: lr({
				stop: ({ key: e }) => [e, null],
				elements: ({ key: e }) => [e]
			}),
			state: (e, { props: t }) => ({
				disabled: c3(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = d3(e, t, n, r);
				return {
					...em(a3(e, t), {
						type: "button",
						disabled: i.disabled,
						focusable: i.focusable,
						tabindex: i.tabindex
					}),
					...i.data
				};
			},
			on: {
				keydown: (e, { el: t }) => nm(e, t),
				keyup: (e, { el: t }) => rm(e, t)
			},
			bind(e, t) {
				return t.api.internal.setElement(t.key, e), t.api.internal.join(t, e);
			}
		}),
		link: e({
			props: {
				id: "id",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: lr({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: c3(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = d3(e, t, n, r);
				return {
					tabindex: i.tabindex,
					"aria-disabled": i.disabled ? "true" : void 0,
					...i.data
				};
			},
			bind: (e, t) => t.api.internal.join(t, e)
		}),
		input: e({
			props: {
				id: "id",
				disabled: "boolean",
				focusableWhenDisabled: "boolean",
				groupDisabled: {
					kind: "boolean",
					from: "group.disabled"
				}
			},
			selects: lr({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: c3(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = d3(e, t, n, r), a = i.disabled && !i.focusable;
				return {
					tabindex: i.tabindex,
					disabled: a ? "" : void 0,
					readonly: i.disabled && !a ? "" : void 0,
					"aria-disabled": i.disabled && !a ? "true" : void 0,
					...i.data
				};
			},
			bind: (e, t) => t.api.internal.join(t, e, (t) => function(e, t) {
				return t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement ? function(e, t) {
					return e === "Home" || e === "End" ? !0 : e === "ArrowUp" || e === "ArrowDown" ? t.usesUpDown : e !== "ArrowLeft" && e !== "ArrowRight" || t.start === null || t.end === null ? !1 : t.start === t.end ? e === (t.rtl ? "ArrowRight" : "ArrowLeft") ? t.start > 0 : t.end < t.length : !0;
				}(e.key, {
					start: t.selectionStart,
					end: t.selectionEnd,
					length: t.value.length,
					rtl: D(t),
					usesUpDown: t instanceof HTMLTextAreaElement || t.type === "number"
				}) : !1;
			}(t, e))
		}),
		group: e({
			role: "group",
			props: {
				id: "id",
				disabled: "boolean"
			},
			state: (e, { props: t }) => ({
				disabled: !!t.disabled || s3(e),
				orientation: e.orientation
			}),
			attrs: (e, { props: t }) => ({
				"data-disabled": t.disabled || s3(e) ? "" : void 0,
				"data-orientation": e.orientation
			})
		}),
		separator: e({
			role: "separator",
			state: (e) => ({ orientation: o3(e.orientation) }),
			attrs: (e) => ({
				"aria-orientation": o3(e.orientation),
				"data-orientation": o3(e.orientation)
			})
		})
	})
}), 
// node_modules/@ui-sdk/react/dist/toolbar-context.js
m3 = K.createContext(null), h3 = K.createContext(!1), 
// node_modules/@ui-sdk/react/dist/toolbar.js
g3 = yg(p3, {
	button: "button",
	link: "a",
	input: "input",
	separator: "div"
});
function _3({ orientation: e, loop: t, disabled: n, controller: r, debug: i, ...a }) {
	let o = yh(p3, {
		orientation: e,
		loop: t,
		disabled: n,
		controller: r,
		debug: i
	});
	return /* @__PURE__ */ $.jsx(m3.Provider, {
		value: o,
		children: vg(o, "root", {}, a)
	});
}
var v3 = g3.Button;
function y3({ disabled: e, children: t, ...n }) {
	let r = (e) => /* @__PURE__ */ $.jsx(h3.Provider, {
		value: e.disabled,
		children: typeof t == "function" ? t(e) : t
	});
	return vg(p3, "group", {
		id: K.useId(),
		disabled: e
	}, {
		...n,
		children: r
	});
}
g3.Link, g3.Input, g3.Separator;
var b3 = {
	tint: .6,
	darkTint: .6,
	dark: [
		0,
		0,
		0
	],
	blur: 10.25,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	bendCurve: 12,
	bendDepth: .7
}, x3 = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
};
b3.tint, b3.blur, x3.alpha, x3.width, b3.frostMix, b3.frostEdge, b3.saturation, b3.bendDepth, b3.bendCurve, x3.darkAlpha;
var S3 = e, C3 = ":is([role=option],[role=menuitem],[data-glass-item])", w3 = 7, T3 = (e) => Math.min(e, w3) * S3.itemsGap + Math.max(S3.itemsFade, .01), E3 = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", e6 = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], t6 = {
	omega: 28,
	zeta: 1
}, n6 = {
	omega: 16,
	zeta: 1
}, r6 = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, i6 = 1.06, a6 = 2, o6 = (e, t) => e * (window.devicePixelRatio || 1) >= a6 ? `blur(${e.toFixed(t)}px)` : "", s6 = `
${t}
${[...e6, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${w3}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,0.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * 0.01s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(10px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, c6 = () => ({
	canvas: document.createElement("canvas"),
	ctx: null,
	key: "",
	at: 0,
	stale: !0,
	fill: "",
	size: "",
	left: 0,
	top: 0,
	sx: 0,
	sy: 0,
	pinned: [],
	rigid: !1,
	scrolled: !1,
	timer: 0
}), l6 = K.createContext(null), u6 = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function d6({ popup: e }) {
	let t = K.useRef(null), n = K.useRef(null), r = K.useRef(null);
	return K.useEffect(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ $.jsxs($.Fragment, { children: [
		/* @__PURE__ */ $.jsx("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: u6
		}),
		/* @__PURE__ */ $.jsx("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ $.jsx("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function f6({ popup: e }) {
	let t = K.useRef(null);
	return K.useEffect(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ $.jsxs($.Fragment, { children: [
		/* @__PURE__ */ $.jsx(w0, {}),
		/* @__PURE__ */ $.jsx("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: s6
		}),
		/* @__PURE__ */ $.jsx("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: u6
		})
	] });
}
function p6({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = K.useMemo(() => function(e, t, n) {
		let r, i = () => g(r) === "quick", a = t === "morph", o = t === "grow", s = n === "bottom" ? -1 : 1, c = null, l = null, u = null, d = null, f = null, p = null, y = {
			x: 0,
			v: 0
		}, x = {
			x: 0,
			v: 0
		}, C = {
			x: 0,
			v: 0
		}, T = {
			x: 0,
			v: 0
		}, D = {
			x: 0,
			v: 0
		}, M = {
			x: 0,
			v: 0
		}, R = {
			x: 0,
			v: 0
		}, z = {
			x: 0,
			v: 0
		}, B = {
			x: 0,
			v: 0
		}, V = [
			M,
			R,
			z,
			B
		], H = 0, ee = {
			x: 0,
			v: 0
		}, te = 0, ne = !1, U = {
			x: 0,
			v: 0
		}, re = {
			x: 0,
			v: 0
		}, ie = {
			x: 0,
			v: 0
		}, ae = {
			x: 1,
			v: 0
		}, oe = {
			x: 0,
			v: 0
		}, W = {
			x: 0,
			v: 0
		}, G = {
			x: 0,
			y: 0
		}, se = 0, ce = !1, K = !1, le = "", ue = (e) => {
			le !== e && (le = e, l && (e ? l.dataset.glassLabel = e : delete l.dataset.glassLabel));
		}, q = 0, de = (e, t) => 1 - h(2, 2.4, e / Math.max(t, 1)), fe = () => {
			let e = a ? E : O, t = a ? N : A;
			if (q <= 0) return e;
			if (q >= 1) return t;
			let n = { ...e };
			for (let r of Object.keys(n)) n[r] = P(e[r], t[r], q);
			return n;
		}, pe = 0, me = !1, he = !1, ge = !1, _e = !1, ve = 0, ye = !0, J = !1, be = !1, xe = !1, Y = !1, Se = !1, Ce = [], we = 0, Te = null, Ee = !1, et = !1, X = 1, tt = [
			1,
			1,
			1
		], nt = [
			1,
			1,
			1
		], rt = .6, it = b3.tint, at = [
			1,
			1,
			1
		], ot = !0, st = 24, ct = () => !!u && u.hasAttribute("data-open") && !u.hasAttribute("data-ending-style"), lt = () => d?.getAnimations().forEach((e) => e.finish()), ut = 0, dt = 0, ft = -1, pt = -1, mt = (e, t, n, r) => {
			if (!u) return !1;
			if (o) {
				let r = n ? e : h(j.contentFrom, Math.max(j.contentTo, j.contentFrom + .01), w(y.x));
				dt = !n && !e ? Math.min(r, Math.max(0, dt - t / Math.max(j.closeFade, .01))) : r, ut = dt > 0 ? 99 : 0;
			} else if (a) {
				let r = n ? e : h(0, Math.max(b.contentFade, .01), w(D.x));
				dt = !n && !e && b.closeSoft > .5 ? Math.min(r, Math.max(0, dt - t / Math.max(b.closeFade, .01))) : r, ut = dt > 0 ? 99 : 0;
			} else r === void 0 ? n ? (ut = e ? 99 : 0, dt = e) : e ? (dt = 1, y.x > S3.itemsAt && (ut = Math.min(ut + t, 99))) : (dt = Math.max(0, dt - t / .07)) || (ut = 0) : (ut = r, dt = Math.max(0, dt - t / .07));
			let i = u.style, s = (e, t) => {
				i.getPropertyValue(e) !== t && i.setProperty(e, t);
			}, c = u.querySelectorAll(C3), l = c.length;
			if (ut === 0) ft = -1;
			else if (ft < 0 || l !== pt) {
				ft = 0, pt = l;
				for (let e of c) ft = Math.max(ft, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
			}
			let d = Math.max(S3.itemsFade, .01), f = T3(Math.max(ft, l));
			s("--glass-items", (ft < 0 ? ut : Math.min(ut, f)).toFixed(3)), s("--glass-out", dt.toFixed(3)), s("--glass-gap", String(S3.itemsGap)), s("--glass-fade", String(d));
			let p = !a && !o && (!!e || r !== void 0) && ut < f;
			return p !== "glassArriving" in u.dataset && (p ? u.dataset.glassArriving = "" : delete u.dataset.glassArriving), a || o ? !1 : e ? p : dt > 0;
		}, ht = /* @__PURE__ */ new WeakMap(), gt = (e, t, n) => {
			let r = ht.get(e);
			r || ht.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
		}, _t = null, vt = () => _t?.isConnected && u?.contains(_t) ? _t : _t = u?.querySelector(":is([role=listbox],[role=menu],[data-glass-list])") ?? null, yt = () => {
			let e = u?.getBoundingClientRect();
			return e && e.width > 2 && e.height > 2 ? e : null;
		}, bt = !1, xt = () => {
			if (!a || !l || b.closeSoft > .5) return;
			let e = yt(), t = l.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
			C.x = 0, C.v = (n < -4 ? 1 : -1) * b.kick * b.closeKick / Math.max(b.weight, .1), bt = C.v !== 0;
		}, St = () => {
			f && (f.dirty = !0), p && (p.dirty = !0), c?.wake();
		}, Ct = (e, t, n = 1, r = !1, i = !r && !ct()) => {
			if (!l || o && r) return;
			o && (i = !1);
			let a = l.getBoundingClientRect();
			oe.x < .08 && (W.x = W.v = 0);
			let s = r ? 1e400 : .5;
			G.x = e === void 0 ? 0 : w(e - (a.left + a.width / 2), -a.width * s, a.width * s), G.y = t === void 0 ? 0 : w(t - (a.top + a.height / 2), -a.height * s, a.height * s), q = de(l.offsetWidth, l.offsetHeight);
			let c = fe();
			pe = Math.min(Math.max(oe.x, 0) + n * (r ? c.select : 1), c.stack), ce = i, K = r, se = c.hold;
		}, wt = (e) => {
			let t = ce && ct(), n = fe(), r = t ? y.x < n.coverUntil : he || f?.held === !0 || se > 0;
			se = Math.max(0, se - e);
			let i = m(oe, r ? pe : 0, {
				omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
				zeta: 1
			}, e), a = m(W, r || oe.x > .004 ? 1 : 0, {
				omega: n.spreadSpeed,
				zeta: 1
			}, e);
			return se > 0 || i || a && oe.x > .004;
		}, Tt = () => 1 + 12 / Math.max(l?.offsetWidth ?? 1, 1), Et = (e, t) => {
			if (!l) return !1;
			let n = !ct() && y.x < .004;
			if (t) return U.x = re.x = ie.x = U.v = re.v = ie.v = ae.v = 0, ae.x = 1, oe.x = oe.v = W.x = W.v = se = 0, f && (f.grow = 1), ve = 0, ye = n, ue(""), !1;
			n && !ye && (a && b.closeSoft > .5 || (ve = .16), a && b.closeSoft <= .5 && oe.x < .7 && Ct(void 0, void 0, .7 - Math.max(oe.x, 0), !1, !1), a && ue("in")), n || ue(""), ye = n;
			let r = ve > 0;
			ve = Math.max(0, ve - e);
			let i = (me || r) && n ? 1 : 0;
			f && (f.pull = n);
			let o = (he || f?.held === !0) && n, s = o ? Math.min(1.08, Tt()) : i ? Math.min(1.04, Tt()) : 1, c = m(U, +!!o, k.press, e), u = m(re, i, k.hoverX, e), d = m(ie, i, k.hoverY, e), p = m(ae, s, k.press, e);
			f && (f.grow = ae.x);
			let h = wt(e);
			return c || u || d || p || h || r;
		}, en = () => ({
			frost: it,
			blur: b3.blur,
			bendCurve: b3.bendCurve,
			bendDepth: b3.bendDepth,
			borderAlpha: ot ? x3.alpha : x3.darkAlpha,
			borderWidth: x3.width,
			color: at,
			saturation: b3.saturation,
			borderShade: +!ot
		}), Z = () => {
			if (!l) return null;
			let e = l.getBoundingClientRect(), t = Math.max(.5, Number(ae.x.toFixed(4))), n = {
				x: f?.pulled?.sx ?? 1,
				y: f?.pulled?.sy ?? 1
			}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - l.offsetWidth) / 2, e.top + (e.height - l.offsetHeight) / 2, l.offsetWidth, l.offsetHeight);
			if (r.width < 2 || r.height < 2) return null;
			q = de(r.width, r.height);
			let i = P(1, Math.min(1.08, Tt()), w(U.x, -.12, 1.15)), c = r.height * .08, d = yt(), p = w(x.x, 0, 1.1), m = Math.round(C.x * 128) / 128, g = a ? 0 : m;
			d && (X = d.top < r.top ? -1 : 1);
			let _ = d ? p * h(0, .6, w(y.x)) : 0, v = {
				cx: r.left + r.width / 2,
				cy: r.top + r.height / 2 + X * (S3.triggerSag * _ - S3.triggerJolt * g) + (a ? s * b.throw * m : 0),
				hx: (r.width / 2 * i + c * re.x) * n.x - 1.5 * _ + 3.2 * g,
				hy: (r.height / 2 * i + c * ie.x) * n.y + _ - 2 * g
			}, S, E = 0, O, k;
			if (be = !1, d && !a && !o) {
				let e = w(y.x, -.04, 1.08), t = w(e), n = X < 0 ? r.top : r.bottom, i = X < 0 ? d.bottom : d.top, a = X < 0 ? d.top : d.bottom, o = X * S3.panelJolt * g * h(0, .35, t), s = P(n - X * 6, i - X * S3.neckPull * p, h(0, .3, t)) + o, c = P(n - X, a, e) + o * .5, l = P(r.width * .3, d.width / 2, e) * (1 - .012 * g), u = Math.max(Math.abs(c - s) / 2, .5);
				E = h(0, 48, X * (c - n));
				let f = 1 - h(2, 2.4, r.width / r.height), m = Math.max(P(S3.neckSoftness, S3.smallNeckSoftness, f) * p * h(0, 90, X * (c - n)), .05);
				be = m > 2 * Math.max(X * (s - (v.cy + X * v.hy)), 0), S = {
					x: P(v.cx, d.left + d.width / 2, t) - v.cx,
					y: (s + c) / 2 - v.cy,
					hx: l,
					hy: u,
					r: Math.min(P(st, st * 1.8, p), l, u),
					k: m,
					neck: {
						x: 0,
						w: Math.max(r.width * P(.2, .6, w(p)), f * r.height * P(S3.smallNeck, S3.smallNeckWide, w(p)))
					},
					fade: {
						amount: w(S3.smallEdgeFade) * f,
						reach: S3.smallEdgeReach
					},
					material: en()
				};
			}
			if (d && a && u) {
				let e = Math.abs(d.height - r.height) >= Math.abs(d.width - r.width), t = y.x, n = T.x, i = w(1 - b.pinch * (t - n), .5, 1.3), a = Math.max(P(P(Math.min(v.hx, v.hy), v.hx, w(b.seed)), d.width / 2, e ? n : t) * (e ? i : 1), 1), o = Math.max(P(v.hy, d.height / 2, e ? t : n) * (e ? 1 : i), 1), c = P(v.cx, d.left + d.width / 2, e ? n : t), l = P(v.cy, d.top + d.height / 2, e ? t : n) - s * b.drop * (w(t) - Math.min(ee.x, w(t))), f = Math.min(P(Math.min(a, o), st, h(Math.min(b.cornersFrom, .99), 1, w(D.x))), a, o), p = vt();
				E = h(0, 48, 2 * Math.max(a - v.hx, o - v.hy)), S = {
					x: c - v.cx,
					y: l - v.cy,
					hx: a,
					hy: o,
					r: f,
					k: b.gooey > .5 ? Math.max(b.softness, .05) : .05,
					material: en()
				};
				let m = a / (d.width / 2), g = o / (d.height / 2), _ = Math.sqrt(m * g);
				O = {
					cx: c,
					cy: l,
					hx: a,
					hy: o,
					r: f,
					zoomX: P(1, w(_ * w(m / _, 1 / i6, i6), .1, 1.5), w(b.zoom)),
					zoomY: P(1, w(_ * w(g / _, 1 / i6, i6), .1, 1.5), w(b.zoom)),
					list: p && {
						L: d.left + u.clientLeft + p.offsetLeft,
						T: d.top + u.clientTop + p.offsetTop,
						W: p.offsetWidth,
						H: p.offsetHeight
					}
				};
			}
			if (d && o && u) {
				let e = y.x, t = d.top >= r.bottom - .5 || d.bottom <= r.top + .5, n = d.left >= r.right - .5 || d.right <= r.left + .5, i = Math.abs(d.left + d.width / 2 - v.cx) / Math.max(d.width, 1), a = Math.abs(d.top + d.height / 2 - v.cy) / Math.max(d.height, 1), o = t === n ? a >= i : t, s = (e, t, n, r, i, a) => {
					let o = r - t, s = w(Math.abs(n - e) / Math.max(Math.abs(o), 1)), c = P(i, a, s);
					return {
						half: Math.max(t + o * c, .5),
						mid: e + (n - e) * i + s * Math.sign(n - e) * o * (i - c)
					};
				}, c = s(v.cx, v.hx, d.left + d.width / 2, d.width / 2, o ? z.x : M.x, o ? B.x : R.x), l = s(v.cy, v.hy, d.top + d.height / 2, d.height / 2, o ? M.x : z.x, o ? R.x : B.x), f = c.half, p = l.half, m = c.mid, g = l.mid, _ = Math.min(f, p), b = w(e), x = P(Math.min(v.hx, v.hy), Math.min(st, _), b), C = Math.min(_, Math.max(x, 2 * j.round * _)), T = Math.min(_, P(x, C, 1 - h(j.roundFrom, Math.max(j.roundUntil, j.roundFrom + .01), b))), D = vt();
				E = h(0, 48, 2 * Math.max(f - v.hx, p - v.hy)), S = {
					x: m - v.cx,
					y: g - v.cy,
					hx: f,
					hy: p,
					r: T,
					k: .05,
					material: en()
				}, k = {
					cx: m,
					cy: g,
					hx: f,
					hy: p,
					r: T,
					alongY: o,
					dir: Math.sign(o ? d.top + d.height / 2 - v.cy : d.left + d.width / 2 - v.cx) || 1,
					list: D && {
						L: d.left + u.clientLeft + D.offsetLeft,
						T: d.top + u.clientTop + D.offsetTop,
						W: D.offsetWidth,
						H: D.offsetHeight
					}
				};
			}
			let A = w(y.x), N = d ? o ? h(j.frostFrom, Math.max(j.frostTo, j.frostFrom + .01), A) : a ? h(b.frostFrom, Math.max(b.frostTo, b.frostFrom + .01), w(D.x)) : (1 - h(0, .35, w(p))) * h(.35, .8, A) : 0, F = {
				y: v.cy - (r.top + r.height / 2),
				sx: 1 + (3.2 * g - 1.5 * _) / (r.width / 2),
				sy: 1 + (_ - 2 * g) / (r.height / 2)
			}, I = d ? .75 * X * S3.panelJolt * g * h(0, .35, w(y.x)) : 0, L = fe(), V = ce && S && L.cover > 0 ? h(0, 1, A) : 0, H = w(W.x), te = a && K && b.closeSoft > .5 && !ct(), ne = te ? 1 - h(0, 1, A) : 0, se = r.height * t * (K ? L.selectReach + L.selectSpread * H : L.reach + L.spread * H), le = oe.x > .004 ? {
				x: P(P(G.x, 0, ne), S?.x ?? 0, V),
				y: P(P(G.y - F.y, 0, ne), S?.y ?? 0, V),
				r: P(P(se, Math.min(se, r.height * t * b.closeGlowReach), ne), Math.max(se, 2 * L.cover * Math.hypot(S?.hx ?? 0, S?.hy ?? 0)), V),
				amount: Math.max(0, oe.x) * L.amount * (K && !te ? h(Math.min(L.selectLeave, .99), 1, A) : 1),
				blob: ce || K ? 1 : 0,
				spill: L.halo
			} : void 0, ue = {
				hostLeft: l.clientLeft,
				hostTop: l.clientTop,
				left: u?.clientLeft ?? 0,
				top: u?.clientTop ?? 0
			}, pe = !!O && Ee && (A >= .004 || ct()), me = window.devicePixelRatio || 1, he = (e) => Math.round(e * me) / me, ge = {
				left: he(r.left),
				top: he(r.top),
				right: he(r.right),
				bottom: he(r.bottom)
			}, _e = !!k && N >= .999 && A >= j.labelTo;
			return {
				a: r,
				c: d,
				sc: t,
				stretch: n,
				seam: ge,
				body: v,
				blob: S,
				t: A,
				card: N,
				out: E,
				sway: F,
				ride: I,
				lit: le,
				edge: ue,
				morph: O,
				grow: k,
				onPanel: pe,
				parted: o ? _e : a ? !!S && N >= .999 : N > 0 && !be
			};
		}, tn = null, nn = !1, rn = () => (nn || (nn = !0, tn = Z(), queueMicrotask(() => nn = !1)), tn), an = (e) => {
			let t = (e, t, n, r) => {
				e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
			}, n = vt();
			if (t(l, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(l, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(l, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), o) {
				let r = e.grow ? h(j.labelFrom, Math.max(j.labelTo, j.labelFrom + .01), e.t) : 0;
				l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(j.labelBlur * r).toFixed(2)}px`, "0.00px");
				let i = e.grow, a = i?.list, o = w((e.t - j.contentZoomFrom) / Math.max(1 - j.contentZoomFrom, .01)), s = i && a && dt > 0 ? 1 + j.contentZoom * (1 - o) ** 1.5 : 1, c = Math.abs(s - 1) > 5e-4, u = i && a && c && !i.alongY ? i.dir * (s - 1) * a.W / 2 : 0, d = i && a && c && i.alongY ? i.dir * (s - 1) * a.H / 2 : 0;
				t(n, "--glass-zoom", c ? s.toFixed(4) : "", ""), t(n, "--glass-ride-x", u ? `${u.toFixed(2)}px` : "", ""), t(n, "--glass-ride-y", d ? `${d.toFixed(2)}px` : "", "");
				let f = a ? a.L + a.W / 2 : 0, p = a ? a.T + a.H / 2 : 0, m = i && a ? [
					a.H / 2 + (i.cy - i.hy - d - p) / s,
					a.W / 2 - (i.cx + i.hx - u - f) / s,
					a.H / 2 - (i.cy + i.hy - d - p) / s,
					a.W / 2 + (i.cx - i.hx - u - f) / s
				] : null;
				t(n, "--glass-clip", i && m && dt > 0 && m.some((e) => e > .5) ? `inset(${m.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / s).toFixed(1)}px)` : "", ""), t(n, "--glass-soft", o6(dt > 0 && dt < 1 ? j.contentBlur * (1 - dt) : 0, 1), "");
				return;
			}
			if (!a) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
			let r = h(0, b.labelOut, e.t);
			l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(b.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.morph, s = i?.list, c = (t, n) => {
				if (!e.lit) return "";
				let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
				return i < .02 ? "" : `brightness(${(1 + i * r6.lift).toFixed(3)}) drop-shadow(0 0 ${(r6.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(r6.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
			};
			if (t(l, "--glass-lit", c(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? c(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !s || !e.c || Math.abs(y.x - 1) < .001 && Math.abs(T.x - 1) < .001 && D.x > .999 && ee.x > .9995) {
				for (let e of e6) t(n, e, "", "");
				return;
			}
			let u = function(e, t, n, r, i) {
				let a = Math.min(e.r, e.hx, e.hy), o = (o) => {
					let s = Math.abs(t * o) + r * o, c = Math.abs(n * o) + i * o;
					if (s > e.hx + .5 || c > e.hy + .5) return !1;
					let l = s - (e.hx - a), u = c - (e.hy - a);
					return l <= 0 || u <= 0 || l * l + u * u <= (a + .5) * (a + .5);
				};
				if (o(1)) return 1;
				let s = .2, c = 1;
				for (let e = 0; e < 12; e++) {
					let e = (s + c) / 2;
					o(e) ? s = e : c = e;
				}
				return s;
			}(i, (s.L + s.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (s.T + s.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, s.W / 2 * i.zoomX, s.H / 2 * i.zoomY), d = i.zoomX * u, f = i.zoomY * u, p = s.L + s.W / 2, m = s.T + s.H / 2, g = i.cx + (p - (e.c.left + e.c.width / 2)) * d, _ = i.cy + (m - (e.c.top + e.c.height / 2)) * f, v = [
				s.H / 2 + (i.cy - i.hy - _) / f,
				s.W / 2 - (i.cx + i.hx - g) / d,
				s.H / 2 - (i.cy + i.hy - _) / f,
				s.W / 2 + (i.cx - i.hx - g) / d
			], x = b.contentBlur * (1 - h(0, 1, w(D.x)));
			t(n, "--glass-ride-x", `${(g - p).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(_ - m).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${d.toFixed(4)} ${f.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${v.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / d).toFixed(1)}px / ${(i.r / f).toFixed(1)}px)`, ""), t(n, "--glass-soft", o6(x, 2), "");
		}, on = (e, t, n, r, i = 0) => {
			let a = t.a.height * t.sc / 120;
			return {
				width: e.W,
				height: e.H,
				unit: a,
				cx: t.body.cx - e.L,
				cy: t.body.cy - e.T,
				hx: t.body.hx,
				hy: t.body.hy,
				radius: 999,
				bodyX: 0,
				blob: t.blob,
				bevel: 50.4,
				shadow: .12 * P(.55, 1, t.t),
				shadowSoftness: 34 * P(.6, 1, t.t),
				shadowOffset: 22 * P(.5, 1, t.t),
				strength: 1 - i,
				tune: {
					bendCurve: P(1.6, b3.bendCurve, i),
					bendDepth: P(1, b3.bendDepth, i),
					saturation: P(1, b3.saturation, i),
					frostEdge: b3.frostEdge,
					fresnel: 1 - i
				},
				color: i > 0 ? L(nt, at, i) : nt,
				border: i > 0 ? ot ? [
					0,
					0,
					0
				] : [
					1,
					1,
					1
				] : void 0,
				borderAlpha: i > 0 ? i * (ot ? x3.alpha : x3.darkAlpha) : void 0,
				borderWidth: i > 0 ? x3.width : void 0,
				surface: tt,
				edgeClear: .2,
				cursorLight: i < .5,
				glow: t.lit && (t.blob && !t.parted && t.lit.blob ? {
					...t.lit,
					halo: {
						around: "blob",
						amount: t.out * t.lit.spill
					}
				} : t.lit),
				refraction: {
					paint: (t) => {
						let i = I(tt), a = i !== n.fill;
						n.fill = i, t.fillStyle = i, t.fillRect(0, 0, e.W, e.H);
						let o = t.canvas, s = `${o.width}:${o.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, d = performance.now();
						n.ctx ||= n.canvas.getContext("2d");
						let m = {
							left: e.L,
							top: e.T,
							right: e.L + e.W,
							bottom: e.T + e.H
						}, h = n.rigid && n.size === `${o.width}:${o.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
							let t = e.getBoundingClientRect();
							return t.width > 0 && t.height > 0 && t.right > m.left && t.left < m.right && t.bottom > m.top && t.top < m.bottom;
						}), g = d - n.at > 120, _ = h && n.scrolled;
						n.scrolled = !1;
						let v = !!n.ctx && (n.stale || s !== n.key && !h || !J && g && !_);
						if (clearTimeout(n.timer), n.timer = 0, _ && g && !v && !J && _0((e) => n.timer = e, () => {
							n.stale = !0, f && (f.repaint = !0), p && (p.repaint = !0), c?.wake();
						}), n.ctx && v) {
							n.stale = !1, n.key = s, n.at = d, n.size = `${o.width}:${o.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== o.width || n.canvas.height !== o.height) && (n.canvas.width = o.width, n.canvas.height = o.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, o.width, o.height), n.ctx.setTransform(t.getTransform());
							let i = {
								pinned: [],
								touched: !1,
								loose: !1
							};
							c0(n.ctx, document.body, {
								origin: {
									left: e.L,
									top: e.T
								},
								region: m,
								skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
								onStale: () => {
									n.stale = !0, r();
								},
								found: i
							}), n.pinned = i.pinned, n.rigid = !i.loose && !i.touched;
						}
						return t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(n.canvas, 0, 0), t.restore(), v || a;
					},
					refract: 44,
					magnify: 0,
					dispersion: P(.12, 0, i),
					blurCenter: .35,
					blurEdge: 2.2,
					frost: P(rt, it, i),
					blur: b3.blur * i,
					blurMix: b3.frostMix
				},
				screenX: t.body.cx,
				screenY: t.body.cy
			};
		}, sn = (e, t) => ({
			height: t,
			paint: (t, n) => {
				l0(t, document.body, {
					left: e.L,
					top: e.T,
					width: e.W,
					height: e.H
				}, n, {
					skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
					onStale: St
				});
			}
		}), cn = (e, t) => e.grow && e.blob ? {
			cx: e.grow.cx - t.L,
			cy: e.grow.cy - t.T,
			hx: e.grow.hx,
			hy: e.grow.hy,
			radius: e.grow.r,
			blob: void 0,
			glow: e.lit && {
				...e.lit,
				x: e.lit.x - e.blob.x,
				y: e.lit.y - e.blob.y,
				halo: void 0
			},
			screenX: e.grow.cx,
			screenY: e.grow.cy
		} : null, ln = () => {
			if (!l || !c) return;
			let t = c.resolveColor(F(l.parentElement));
			tt = [
				t[0],
				t[1],
				t[2]
			];
			let n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .5;
			if (nt = n ? [
				1,
				1,
				1
			] : [
				0,
				0,
				0
			], rt = .6, it = n ? b3.tint : b3.darkTint, at = n ? [
				1,
				1,
				1
			] : b3.dark, "glassFill" in l.dataset) {
				let e = "glassReady" in l.dataset;
				e && delete l.dataset.glassReady;
				let t = c.resolveColor(getComputedStyle(l).backgroundColor);
				e && (l.dataset.glassReady = ""), t[3] > .02 && (nt = [
					t[0],
					t[1],
					t[2]
				], rt = 1, it = .92, at = nt, n = .2126 * nt[0] + .7152 * nt[1] + .0722 * nt[2] > .5);
			}
			ot = n;
			let r = n ? "light" : "dark";
			if (l.dataset.glassTone !== r && (l.dataset.glassTone = r), u) {
				u.dataset.glassTone !== r && (u.dataset.glassTone = r), st = parseFloat(getComputedStyle(u).borderTopLeftRadius) || 24;
				let t = `${l.offsetWidth}px`;
				e && u.style.width !== t && (u.style.width = t);
			}
		}, un = (e) => {
			let t = e?.parentElement, n = e?.getContext("2d");
			if (c = _(), !e || !t || !n || !c) return () => {};
			let s = c;
			l = t, t.dataset.glassAnchor = "", r && (t.dataset.glassTempo = r);
			let d = c6(), h = [d], g = (e, t) => {
				let n = +!!ct(), r = !!yt();
				if (t) {
					y.x = T.x = D.x = ee.x = n, y.v = T.v = D.v = ee.v = x.x = x.v = C.x = C.v = 0;
					for (let e of V) e.x = n, e.v = 0;
					return bt = !1, mt(n, e, !0), Ce = [], Te = null, n || lt(), J = !1;
				}
				if (n && y.x === 0 && !Y) {
					!he && !se && oe.x < .08 && Ct(void 0, void 0, 1, !1, !0);
					for (let e of [...h, dn]) e && (e.stale = !0);
					Ce = [], we = 0;
				}
				if (o) {
					if (Y = !!n, n && !r) return J = !0;
					let t = n ? {
						omega: 2 * Math.PI / Math.max(i() ? S.menu.open : j.open, .05),
						zeta: 1 - w(j.openBounce, 0, .95)
					} : {
						omega: 2 * Math.PI / Math.max(i() ? S.menu.close : j.close, .05),
						zeta: 1 - w(j.closeBounce, 0, .95)
					};
					J = m(y, n, t, e);
					let a = i() ? S.menu.open / Math.max(j.open, .05) : 1, o = (e, r) => n ? {
						omega: 2 * Math.PI / Math.max(e * a, .05),
						zeta: 1 - w(r, 0, .95)
					} : t, s = m(M, n, o(j.reach, j.reachBounce), e), c = m(R, n, o(j.size, j.sizeBounce), e), l = m(z, n, o(j.reachAcross, j.reachAcrossBounce), e), u = m(B, n, o(j.sizeAcross, j.sizeAcrossBounce), e);
					if (J = J || s || c || l || u, mt(n, e, !1), !n && y.x <= .012 && Math.abs(y.v) <= .15) {
						y.x = y.v = 0;
						for (let e of V) e.x = e.v = 0;
						ne || (ne = !0, mt(0, e, !0), lt(), St()), J = !1;
					} else ne = !1;
					return J;
				}
				if (i()) {
					let t = a ? S.morph : S.stretch;
					e *= n ? t.open : t.close;
				}
				if (n) te = 0, bt = !1;
				else if (a && Te === null && y.x > .004 && te < b.closeDelay) return te += e, J = !0;
				let s = a && b.closeSoft > .5;
				if (!n && Te === null && Ce.length > 1 && y.x > .004 && !s) {
					let e = T3(Math.max(ft, u?.querySelectorAll(C3).length ?? 0)), t = Ce.length - 1, n = (t) => a ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
					for (; t > 0 && n(Ce[t]);) t--;
					Te = Ce[Math.min(t + 1, Ce.length - 1)].t;
				}
				if (n && Te !== null) {
					let e = Te;
					Ce = Ce.filter((t) => t.t <= e), we = e, Te = null, y.v = T.v = D.v = x.v = C.v = 0, Y = y.x > .02;
				}
				if (Te !== null) {
					if ((Te -= e * (a ? b.closePace : S3.closeSpeed / Math.max(S3.openSpeed, .1))) <= 0) return Te = null, Ce = [], y.x = y.v = T.x = T.v = D.x = D.v = ee.x = ee.v = x.x = x.v = C.x = C.v = 0, Y = Se = xe = !1, mt(0, e, !0), xt(), lt(), St(), J = bt;
					let t = Ce.length - 2;
					for (; t > 0 && Ce[t].t > Te;) t--;
					let n = Ce[t], r = Ce[t + 1], i = w((Te - n.t) / Math.max(r.t - n.t, 1e-4));
					return y.x = P(n.open, r.open, i), x.x = P(n.bridge, r.bridge, i), C.x = P(n.rc, r.rc, i), T.x = P(n.cross, r.cross, i), D.x = P(n.calm, r.calm, i), ee.x = P(n.drop, r.drop, i), ee.v = 0, y.v = T.v = D.v = x.v = C.v = 0, Se = n.snapped, xe = be, mt(0, e, !1, P(n.reveal, r.reveal, i)), J = !0;
				}
				if (a) {
					let t = {
						omega: s ? b.closeSpeed : b.openSpeed * 1.5,
						zeta: 1
					}, r = Math.max(b.weight, .1);
					n && !Y && (Y = !0, y.x > .02 ? H = Math.max(b.openDelay, b.dropDelay) : (H = 0, C.v += b.kick / r)), n || (Y = !1);
					let i = n === 1 && H < b.openDelay;
					n && (H += e);
					let a = i || m(y, n, n ? {
						omega: b.openSpeed,
						zeta: b.openDamping
					} : t, e), o = i || m(T, n, n ? {
						omega: b.crossSpeed,
						zeta: b.crossDamping
					} : t, e), c = i || m(D, n, n ? {
						omega: b.calmSpeed,
						zeta: 1
					} : t, e), l = n === 1 && H >= b.dropDelay, u = n === 1 && !l || m(ee, l ? 1 : n, n ? {
						omega: b.dropSpeed,
						zeta: Math.min(b.dropDamping, 1)
					} : t, e), d = m(C, 0, n || bt ? {
						omega: b.swingSpeed / Math.sqrt(r),
						zeta: Math.min(b.swingDamping, .999)
					} : t, e);
					return d && Math.abs(C.x) < .006 && Math.abs(C.v) < .02 && (C.x = C.v = 0, d = !1), mt(n, e, !1), !n && Math.max(y.x, T.x, D.x) < .004 ? ((y.x || T.x || D.x) && (xt(), d = bt), y.x = y.v = T.x = T.v = D.x = D.v = ee.x = ee.v = 0, d || (C.x = C.v = 0, bt = !1), (bt || !ne) && (lt(), St()), ne = !bt, J = bt) : (ne = !1, J = a || o || c || d || u, n && J && Ce.length < 1500 && (we += e, Ce.push({
						t: we,
						open: y.x,
						bridge: 0,
						rc: C.x,
						reveal: ut,
						snapped: !1,
						cross: T.x,
						calm: D.x,
						drop: ee.x
					})), J);
				}
				let c = Math.max(S3.weight, .1), l = S3.kick / c, d = m(y, n, n ? {
					omega: S3.openSpeed,
					zeta: S3.openDamping
				} : {
					omega: S3.closeSpeed,
					zeta: .7
				}, e), f = r && (!n || y.x < S3.detachAt), p = m(x, +!!f, f || !n ? t6 : Se ? n6 : {
					omega: S3.snapSpeed,
					zeta: 1
				}, e);
				n && !Y && y.x > .02 && (Y = !0, C.v += l * .5), n || (Y = Se = !1), xe && !be && n && !Se && (Se = !0, C.v += l), !xe && be && !n && (C.v += l * .5), xe = be;
				let g = m(C, 0, {
					omega: S3.recoilSpeed / Math.sqrt(c),
					zeta: Math.min(S3.recoilDamping, .999)
				}, e);
				g && Math.abs(C.x) < .006 && Math.abs(C.v) < .02 && (C.x = C.v = 0, g = !1);
				let _ = mt(n, e, !1);
				return !n && y.x < .004 && lt(), J = d || p || g || _, n && J && Ce.length < 1500 && (we += e, Ce.push({
					t: we,
					open: y.x,
					bridge: x.x,
					rc: C.x,
					reveal: ut,
					snapped: Se,
					cross: 0,
					calm: 0,
					drop: 0
				})), J;
			}, E = {
				canvas: e,
				ctx: n,
				dirty: !0,
				visible: !1,
				choices: o,
				pull: !0,
				grow: 1,
				step: (e, t) => {
					let n = ct(), r = t || n !== _e && ge;
					_e = n;
					let i = g(e, r);
					return Et(e, r) || i;
				},
				lens: (t) => {
					t && ln();
					let n = rn();
					if (!n || (an(n), n.onPanel || n.grow && n.parted && Ee)) return null;
					let { a: r } = n, i = a ? Math.ceil(Math.abs(b.throw) * b.kick / (Math.sqrt(Math.max(b.weight, .1)) * Math.max(b.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
						L: Math.floor(r.left - 16 - o),
						T: Math.floor(r.top - 16 - i - s),
						W: Math.ceil(r.width + 2 * (16 + o)) + 1,
						H: Math.ceil(r.height * 1.8 + 2 * (16 + s) + i) + 1
					}, l = n.sc * n.stretch.x, u = n.sc * n.stretch.y;
					return gt(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), gt(e, "scale", l === 1 && u === 1 ? "" : l === u ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / u).toFixed(6)}`), gt(e, "clip-path", n.c && Ee && !n.parted ? `inset(${n.seam.top - c.T - 1}px ${c.L + c.W - n.seam.right - 1}px ${c.T + c.H - n.seam.bottom - 1}px ${n.seam.left - c.L - 1}px)` : ""), {
						...on(c, n, d, St, n.grow ? n.card : 0),
						reflection: sn(c, r.height),
						blob: n.parted ? void 0 : n.blob,
						...cn(n, c),
						left: c.L - r.left - n.edge.hostLeft,
						top: c.T - r.top - n.edge.hostTop
					};
				},
				drawn: () => {
					et || (et = !0, t.dataset.glassReady = "");
				},
				lost: () => {
					et = !1, delete t.dataset.glassReady, E.grow = 1, delete t.dataset.glassMorphing, u && (u.dataset.glassOff = ""), lt();
				}
			};
			f = E;
			let O = () => t.matches(":disabled, [aria-disabled='true']"), k = (e) => {
				O() || e.button > 0 || v.has(e) || (he = !0, Ct(e.clientX, e.clientY), St());
			}, A = () => {
				he = !1, St();
			}, N = null, F = (e) => {
				if (v.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
				let n = e.target.closest("[aria-haspopup]");
				n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || ct() || (e.stopPropagation(), N = {
					id: e.pointerId,
					control: n
				}, k(e)));
			}, I = (e) => {
				let t = N;
				if (!t || e.pointerId !== t.id || (N = null, he = !1, St(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
				let n = new PointerEvent("pointerdown", {
					bubbles: !0,
					cancelable: !0,
					composed: !0,
					view: window,
					pointerId: e.pointerId,
					pointerType: e.pointerType,
					isPrimary: e.isPrimary,
					button: 0,
					buttons: 1,
					pressure: .5,
					width: e.width,
					height: e.height,
					clientX: e.clientX,
					clientY: e.clientY,
					screenX: e.screenX,
					screenY: e.screenY,
					ctrlKey: e.ctrlKey,
					shiftKey: e.shiftKey,
					altKey: e.altKey,
					metaKey: e.metaKey
				});
				v.add(n), t.control.dispatchEvent(n), St();
			}, L = (e) => {
				e.pointerType !== "mouse" || O() || (me = !0, St());
			}, U = () => {
				he = me = !1, St();
			}, re = () => {
				ge = !0;
			}, ie = () => {
				ge = !1;
			};
			addEventListener("keydown", re, { capture: !0 }), addEventListener("pointerdown", ie, { capture: !0 }), t.addEventListener("pointerdown", F, { capture: !0 }), addEventListener("pointerup", I, { capture: !0 }), addEventListener("pointercancel", I, { capture: !0 }), t.addEventListener("pointerdown", k), t.addEventListener("pointerup", A), t.addEventListener("pointercancel", A), t.addEventListener("pointerenter", L), t.addEventListener("pointerleave", U);
			let ae = new IntersectionObserver(([e]) => {
				E.visible = e.isIntersecting, St();
			});
			ae.observe(t);
			let W = new ResizeObserver(St);
			W.observe(t);
			let G = (e) => {
				if (!(e.target instanceof Element)) for (let e of [...h, dn]) e && (e.scrolled = !0);
				f && (f.repaint = !0), p && (p.repaint = !0), s.wake();
			};
			return addEventListener("scroll", G, {
				passive: !0,
				capture: !0
			}), s.add(E), () => {
				removeEventListener("keydown", re, { capture: !0 }), removeEventListener("pointerdown", ie, { capture: !0 }), t.removeEventListener("pointerdown", F, { capture: !0 }), removeEventListener("pointerup", I, { capture: !0 }), removeEventListener("pointercancel", I, { capture: !0 }), t.removeEventListener("pointerdown", k), t.removeEventListener("pointerup", A), t.removeEventListener("pointercancel", A), t.removeEventListener("pointerenter", L), t.removeEventListener("pointerleave", U);
				for (let e of [
					"--glass-sway-y",
					"--glass-sway-sx",
					"--glass-sway-sy",
					"--glass-label",
					"--glass-label-blur",
					"--glass-lit"
				]) t.style.removeProperty(e);
				delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, ue(""), he = me = !1, s.remove(E), n.clearRect(0, 0, e.width, e.height), ae.disconnect(), W.disconnect(), removeEventListener("scroll", G, { capture: !0 });
				for (let e of h) clearTimeout(e.timer);
				delete t.dataset.glassReady, delete t.dataset.glassTone, f = null, l = null;
			};
		}, dn = null;
		return {
			setTrigger: un,
			setPanel: (e, t, n) => {
				let r = e?.parentElement, i = e?.getContext("2d");
				if (!e || !r || !i) return () => {};
				let l = _();
				if (!l) return r.dataset.glassOff = "", () => {};
				c = l, u = r, d = t;
				let m = dn = c6(), h = {
					canvas: e,
					ctx: i,
					dirty: !0,
					visible: r.hasAttribute("data-open"),
					choices: o,
					step: () => J,
					lens: (t) => {
						t && ln();
						let r = rn();
						if (!r?.c || r.t < .004 && !ct()) return Ee = !1, null;
						let { a: i, c: o } = r, c = Math.floor(Math.min(i.left, o.left) - 28), l = a ? s * b.drop : 0, u = Math.floor(Math.min(i.top, o.top) - 28 - Math.max(l, 0)), d = {
							L: c,
							T: u,
							W: Math.ceil(Math.max(i.right, o.right) + 28 - c),
							H: Math.ceil(Math.max(i.bottom, o.bottom) + 56 + Math.max(-l, 0) - u)
						}, p = r.seam.left - c, h = r.seam.top - u;
						if (gt(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${d.W}V${d.H}H0Z M${p} ${h}H${r.seam.right - c}V${r.seam.bottom - u}H${p}Z")`), n && r.blob) {
							let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
							gt(n, "inset", `${(t - r.blob.hy - o.top - r.edge.top).toFixed(1)}px ${(o.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(o.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - o.left - r.edge.left).toFixed(1)}px`), gt(n, "border-radius", `${r.blob.r.toFixed(1)}px`), gt(n, "opacity", r.out.toFixed(3));
						}
						let g = r.parted && r.blob && !r.grow ? {
							cx: r.body.cx + r.blob.x - d.L,
							cy: r.body.cy + r.blob.y - d.T,
							hx: r.blob.hx,
							hy: r.blob.hy,
							radius: r.blob.r,
							blob: void 0,
							glow: r.lit && r.lit.blob ? {
								...r.lit,
								x: r.lit.x - r.blob.x,
								y: r.lit.y - r.blob.y,
								halo: {
									around: "body",
									amount: r.out * r.lit.spill
								}
							} : void 0,
							screenX: r.body.cx + r.blob.x,
							screenY: r.body.cy + r.blob.y
						} : {}, _ = !r.parted && !r.morph && f ? f : void 0;
						return r.grow ? {
							...on(d, r, m, St, r.card),
							...cn(r, d),
							reflection: r.parted ? void 0 : sn(d, i.height),
							lightOf: _,
							left: c - o.left - r.edge.left,
							top: u - o.top - r.edge.top
						} : {
							...on(d, r, m, St, r.parted ? 1 : r.morph ? r.card : 0),
							...g,
							lightOf: _,
							left: c - o.left - r.edge.left,
							top: u - o.top - r.edge.top
						};
					},
					drawn: () => {
						Ee || (Ee = !0, f && (f.dirty = !0));
					},
					lost: () => {
						r.dataset.glassOff = "";
					}
				};
				p = h;
				let g = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), v = (e) => {
					e.button > 0 || !(e.target instanceof Element) || !g(e.target.closest(E3)) || (Ct(e.clientX, e.clientY, 1, !0), St());
				}, y = (e) => {
					if (e.key !== "Enter" && e.key !== " ") return;
					let t = document.activeElement?.closest(E3) ?? r.querySelector(`${C3}[data-highlighted]`);
					if (!g(t) || !r.contains(t)) return;
					let n = t.getBoundingClientRect();
					Ct(n.left + n.width / 2, n.top + n.height / 2, 1, !0), St();
				};
				r.addEventListener("pointerdown", v), r.addEventListener("keydown", y);
				let x = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, S = new MutationObserver((e) => {
					let t = (r.getAttribute("style") ?? "").replace(x, "");
					e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(x, "") !== t) && (f && (f.repaint = !0), h.repaint = !0, l.wake()) : (ct() && (h.visible = !0), St());
				});
				S.observe(r, {
					attributes: !0,
					attributeOldValue: !0,
					attributeFilter: [
						"data-open",
						"data-closed",
						"data-ending-style",
						"data-side",
						"style"
					]
				});
				let C = new ResizeObserver(St);
				C.observe(r);
				let w = new IntersectionObserver(([e]) => {
					h.visible = e.isIntersecting, St();
				});
				return w.observe(r), l.add(h), St(), () => {
					l.remove(h), r.removeEventListener("pointerdown", v), r.removeEventListener("keydown", y), i.clearRect(0, 0, e.width, e.height), S.disconnect(), C.disconnect(), w.disconnect(), delete r.dataset.glassTone, p = null, clearTimeout(m.timer), dn = null, Ee = !1, u = null, d = null, St();
				};
			},
			setTempo: (e) => {
				r = e, l && (e ? l.dataset.glassTempo = e : delete l.dataset.glassTempo);
			}
		};
	}(e, t, n), [
		e,
		t,
		n
	]);
	return i.setTempo(r), i;
}
// src/components/liquid-glass/glass-button-group.tsx
var m6 = K.createContext({
	size: "md",
	vertical: !1
}), h6 = K.createContext(!1);
function g6({ children: e, orientation: t, disabled: n, loop: r, ...i }) {
	return K.useContext(h6) ? /* @__PURE__ */ $.jsx(y3, {
		disabled: n,
		...i,
		children: e
	}) : /* @__PURE__ */ $.jsx(_3, {
		orientation: t,
		disabled: n,
		loop: r,
		...i,
		children: /* @__PURE__ */ $.jsx(h6.Provider, {
			value: !0,
			children: e
		})
	});
}
var _6 = {
	sm: {
		pad: "p-0.5",
		stacked: "rounded-[16px]"
	},
	md: {
		pad: "p-1",
		stacked: "rounded-[20px]"
	},
	lg: {
		pad: "p-1",
		stacked: "rounded-[24px]"
	}
}, v6 = {
	sm: "h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
	md: "h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
	lg: "h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"
}, y6 = {
	sm: 12,
	md: 14,
	lg: 18
}, b6 = {
	sm: 6,
	md: 8,
	lg: 8
}, x6 = {
	shadowOffset: .35,
	shadowSoftness: .35
}, S6 = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function C6({ children: e, orientation: t = "horizontal", size: n = "md", material: r = "tinted", tint: i, disabled: a, loop: o, tempo: s, className: c = "", ...l }) {
	let u = t === "vertical", d = K.useContext(l6);
	if (K.Children.toArray(e).some((e) => K.isValidElement(e) && e.type === C6)) return /* @__PURE__ */ $.jsx(g6, {
		orientation: t,
		disabled: a,
		loop: o,
		"data-glass-tempo": s,
		className: `inline-flex shrink-0 gap-2 ${u ? "flex-col items-stretch" : "items-center"} ${c}`,
		...l,
		children: e
	});
	let f = r === "tinted" && !/(^|\s)!?bg-/.test(c) ? "bg-white text-neutral-900" : "", p = /(^|\s)!?rounded-/.test(c) ? "" : u ? _6[n].stacked : "rounded-full";
	return /* @__PURE__ */ $.jsxs(g6, {
		orientation: t,
		disabled: a,
		loop: o,
		"data-glass-host": "",
		"data-glass-tempo": s,
		"data-glass-fill": d && r === "tinted" ? "" : void 0,
		className: `inline-flex shrink-0 ${u ? "flex-col items-stretch" : "items-center"} ${p} ${_6[n].pad} font-semibold whitespace-nowrap select-none ${S6[r]} ${f} ${c}`,
		...l,
		children: [d ? /* @__PURE__ */ $.jsx(f6, { popup: d }) : /* @__PURE__ */ $.jsx(T0, {
			material: r,
			tint: i,
			optics: u ? x6 : void 0
		}), /* @__PURE__ */ $.jsx(m6.Provider, {
			value: {
				size: n,
				vertical: u
			},
			children: e
		})]
	});
}
function w6({ children: e, asChild: t = !1, reveal: n, className: r = "", type: i = "button", ...a }) {
	let { size: o } = K.useContext(m6), s = K.useContext(h6), c = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${v6[o]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`, [l, u] = K.useState(!1), d = K.useRef(0);
	K.useEffect(() => () => clearTimeout(d.current), []);
	let f = n !== void 0 && !t, p = (e, t, n = 0) => {
		clearTimeout(d.current);
		let r = () => {
			u(t), function(e) {
				let t = _();
				if (!t || C0.has(e)) return;
				C0.add(e);
				let n = /* @__PURE__ */ new Map(), r = 0;
				t.drive((t) => {
					let i = !1, a = e.querySelectorAll("[data-glass-host]");
					for (let t of e.matches("[data-glass-host]") ? [e, ...a] : a) {
						let e = t.getBoundingClientRect(), r = `${e.left.toFixed(2)}|${e.top.toFixed(2)}|${e.width.toFixed(2)}|${e.height.toFixed(2)}`;
						r !== n.get(t) && (n.set(t, r), t.dispatchEvent(new Event("glass-measure")), i = !0);
					}
					return (r = i ? 0 : r + t) < .25 && e.isConnected ? !0 : (C0.delete(e), !1);
				});
			}(e.closest("[role=\"toolbar\"]") ?? e.closest("[data-glass-host]") ?? e);
		};
		n ? d.current = window.setTimeout(r, n) : r();
	}, { onPointerEnter: m, onPointerLeave: h, onFocus: g, onBlur: v, style: y, ...b } = a, x = f ? {
		"aria-label": n,
		...b,
		style: {
			"--glass-gap": `${b6[o]}px`,
			...y,
			paddingInline: `calc(${y6[o]}px * max(var(--glass-open, 0), ${+!!l}))`
		},
		onPointerEnter: (e) => (m?.(e), p(e.currentTarget, !0)),
		onPointerLeave: (e) => (h?.(e), p(e.currentTarget, !1, e.pointerType === "touch" ? 1200 : 0)),
		onFocus: (e) => (g?.(e), e.currentTarget.matches(":focus-visible") && p(e.currentTarget, !0)),
		onBlur: (e) => (v?.(e), p(e.currentTarget, !1))
	} : a, S = f ? `transition-[padding] ${x0}` : "", C = f ? /* @__PURE__ */ $.jsx(S0, {
		word: n,
		shown: l,
		keep: !0,
		children: e
	}) : /* @__PURE__ */ $.jsx(b0, { children: e });
	if (s) return /* @__PURE__ */ $.jsx(v3, {
		render: t ? K.Children.only(e) : void 0,
		type: i,
		className: `${c} ${S} ${r}`,
		...x,
		children: t ? void 0 : C
	});
	if (t) {
		let t = K.Children.only(e);
		return K.cloneElement(t, {
			...a,
			className: `${c} ${t.props.className ?? ""} ${r}`
		});
	}
	return /* @__PURE__ */ $.jsx("button", {
		type: i,
		className: `${c} ${S} ${r}`,
		...x,
		children: C
	});
}
// src/components/liquid-glass/glass-counter.tsx
var T6 = {
	stepDur: 130,
	stagger: 90,
	ease: [
		.35,
		-.02,
		.43,
		1
	],
	sideScale: .7,
	sideOffset: .52,
	sideOpacity: .17,
	centerScale: .9,
	centerBlur: .042,
	anticDur: 100,
	anticScale: .94,
	anticLift: .125,
	landDur: 740,
	landPeak: 1.03
}, E6 = (e) => Math.max(.067 * e, .171 * e - 2.1), eb = 50 * Math.PI / 180, tb = function([e, t, n, r]) {
	let i = (e, t, n) => 3 * e * n * (1 - n) * (1 - n) + 3 * t * n * n * (1 - n) + n * n * n;
	return (a) => {
		if (a <= 0) return 0;
		if (a >= 1) return 1;
		let o = 0, s = 1, c = a;
		for (let t = 0; t < 20; t++) i(e, n, c) < a ? o = c : s = c, c = (o + s) / 2;
		return i(t, r, c);
	};
}(T6.ease);
function nb(e) {
	return (e = Math.max(0, Math.min(1, e))) * e * (3 - 2 * e);
}
function rb(e) {
	return e >= 1 ? 0 : Math.exp(-3 * e) * Math.cos(3 * Math.PI * e) * (1 - e);
}
var ib = (() => {
	let e = 0;
	for (let t = 1; t < 400; t++) e = Math.min(e, rb(t / 400));
	return -e;
})(), ab = (e) => e >= "0" && e <= "9";
function ob(e, t) {
	e.pos = t, e.cells.forEach((e, n) => {
		e.style.transform = "none", e.style.filter = "none", e.style.zIndex = "", e.style.opacity = n === t ? "1" : "0";
	});
}
function sb(e, t) {
	let n = Math.min(e * eb, Math.PI / 2), r = (Math.cos(n) - Math.cos(eb)) / (1 - Math.cos(eb));
	return {
		angle: n,
		scale: T6.sideScale + (t - T6.sideScale) * r,
		back: e <= 1 ? 1 + (T6.sideOpacity - 1) * e : T6.sideOpacity * (1 - (e - 1) / .8)
	};
}
function cb(e, t, n) {
	if (e.done) return !1;
	let r = t - e.start;
	if (r <= 0) return !0;
	let i = e.total > 0 ? r / (e.total * T6.stepDur) : 1, a = e.total * (1 - (e.carried ? Math.min(1, i) : tb(i))), o = e.from + e.dir * (e.total - a);
	e.pos = o;
	let s = e.carried ? 1 : Math.min(1, r / 120);
	e.landAt === void 0 && a < .6 && (e.landAt = t);
	let c = e.landAt === void 0 ? -1 : t - e.landAt;
	if (c >= T6.anticDur + T6.landDur) return ob(e, e.digit), e.done = !0, !1;
	let l = 1 + (T6.centerScale - 1) * s, u = s, d = null;
	if (c >= 0) {
		e.landFrom ||= sb(a, l);
		let t = 1 - nb(c / (T6.anticDur + T6.landDur * .29));
		if (c < T6.anticDur) {
			let r = nb(c / T6.anticDur);
			d = {
				scale: e.landFrom.scale + (T6.anticScale - e.landFrom.scale) * r,
				lift: -n.anticLift * r,
				opacity: e.landFrom.back + (1 - e.landFrom.back) * r,
				arrive: t
			};
		} else {
			let e = c - T6.anticDur, r = e / T6.landDur, i = rb(r);
			d = {
				scale: r < 1 / 6 ? 1 + (T6.anticScale - 1) * i : 1 - (T6.landPeak - 1) * i / ib,
				lift: -n.anticLift * i,
				opacity: 1,
				arrive: t
			}, u = 1 - Math.min(1, e / 200);
		}
	}
	return function(e, t, n, r, i, a) {
		let o = i.offset / Math.sin(eb);
		e.cells.forEach((s, c) => {
			let l = ((c - t) % 10 + 10) % 10;
			l > 5 && (l -= 10);
			let u = Math.abs(l);
			if (u >= 1.8) {
				s.style.opacity = "0";
				return;
			}
			let d = sb(u, r), f = (l < 0 ? 1 : -1) * o * Math.sin(d.angle), p = (i.centerBlur + (i.sideBlur - i.centerBlur) * Math.min(u, 1)) * n, m = Math.max(0, Math.min(1, (u - .3) / .5)), h = d.back * (1 - (1 - n) * m), g = d.scale, _ = 100 - Math.round(u * 10);
			a && c === e.digit && (f = f * a.arrive + a.lift, g = a.scale, h = a.opacity, _ = 200), s.style.transform = `translateY(${f.toFixed(2)}px) scale(${g.toFixed(4)})`, s.style.filter = p > .01 ? `blur(${p.toFixed(2)}px)` : "none", s.style.opacity = h.toFixed(3), s.style.zIndex = String(_);
		});
	}(e, o, u, l, n, d), !0;
}
function lb({ value: e, follow: t = !1, locales: n, format: r, className: i }) {
	let a = new Intl.NumberFormat(n, r).format(e), o = K.useRef(null), s = K.useRef(a).current, c = K.useRef({
		text: a,
		value: e,
		cols: null,
		raf: 0
	});
	return K.useEffect(() => {
		let n = o.current;
		if (!n) return;
		let r = c.current;
		if (r.cols && a === r.text) {
			r.value = e;
			return;
		}
		cancelAnimationFrame(r.raf);
		let i = r.cols, s = function(e, t) {
			e.replaceChildren();
			let n = [];
			for (let r of t) {
				if (!ab(r)) {
					let t = document.createElement("span");
					t.className = "t-reel-sep", t.textContent = r, e.appendChild(t);
					continue;
				}
				let t = document.createElement("span");
				t.className = "t-reel-col";
				let i = document.createElement("span");
				i.className = "t-reel-sizer", i.textContent = "0", t.appendChild(i);
				let a = [];
				for (let e = 0; e < 10; e++) {
					let n = document.createElement("span");
					n.className = "t-reel-digit", n.textContent = String(e), t.appendChild(n), a.push(n);
				}
				e.appendChild(t), n.push({
					cells: a,
					digit: +r,
					pos: +r,
					from: +r,
					total: 0,
					dir: 1,
					start: 0,
					carried: !1,
					done: !0
				});
			}
			return n;
		}(n, a), l = t && e < r.value ? -1 : 1, u = r.text.replace(/\D/g, "");
		if (r.cols = s, r.text = a, r.value = e, !i || matchMedia("(prefers-reduced-motion: reduce)").matches) {
			s.forEach((e) => ob(e, e.digit));
			return;
		}
		let d = parseFloat(getComputedStyle(n).fontSize) || 16, f = {
			offset: T6.sideOffset * d,
			sideBlur: E6(d),
			centerBlur: T6.centerBlur * d,
			anticLift: T6.anticLift * d
		}, p = performance.now();
		s.forEach((e, t) => {
			let n = s.length - 1 - t, r = i[i.length - 1 - n];
			e.carried = !!r && !r.done, r && e.carried && r.digit === e.digit && r.start <= p ? (Object.assign(e, {
				from: r.from,
				total: r.total,
				dir: r.dir,
				start: r.start,
				carried: r.carried,
				landAt: r.landAt,
				landFrom: r.landFrom,
				done: !1
			}), cb(e, p, f)) : (e.from = e.carried ? (r.pos % 10 + 10) % 10 : +(u[u.length - 1 - n] ?? 0), e.dir = l, e.total = ((e.digit - e.from) * l % 10 + 10) % 10, e.carried && e.total > 9.5 && (e.dir = -l, e.total = 10 - e.total), e.start = e.carried ? p : p + t * T6.stagger, e.done = !e.carried && e.from === e.digit, e.done ? ob(e, e.digit) : e.carried ? cb(e, p + .01, f) : ob(e, e.from));
		});
		let m = () => {
			let e = performance.now(), t = !1;
			for (let n of s) cb(n, e, f) && (t = !0);
			t && (r.raf = requestAnimationFrame(m));
		};
		m();
	}, [
		a,
		e,
		t
	]), K.useEffect(() => () => cancelAnimationFrame(c.current.raf), []), /* @__PURE__ */ $.jsxs("span", {
		className: i,
		children: [
			/* @__PURE__ */ $.jsx("style", {
				href: "glass-counter",
				precedence: "default",
				children: "\n.t-reel{--reel-cell:1.2em;display:inline-flex;align-items:center;height:var(--reel-cell);font-variant-numeric:tabular-nums;white-space:pre}\n.t-reel-col{position:relative;display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}\n.t-reel-sizer{visibility:hidden}\n.t-reel-digit{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;will-change:transform,filter,opacity}\n.t-reel-sep{display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}\n@media (prefers-reduced-motion:reduce){.t-reel-digit{filter:none!important}}\n"
			}),
			/* @__PURE__ */ $.jsx("span", {
				ref: o,
				"aria-hidden": !0,
				className: "t-reel",
				suppressHydrationWarning: !0,
				children: s
			}),
			/* @__PURE__ */ $.jsx("span", {
				className: "sr-only",
				children: a
			})
		]
	});
}
function ub(e, t) {
	return !e.multiple && !e.collapsible && e.value.includes(t);
}
var db = (e, t, n, r) => !!r || Z(e) || n.internal.itemDisabled(t), fb = (e, t) => t.hiddenUntilFound ?? e.hiddenUntilFound, pb = (e, t, n, r) => ({
	open: e.value.includes(t),
	disabled: db(e, t, n, r),
	index: e.items.indexOf(t)
}), 
// node_modules/@ui-sdk/react/dist/accordion.js
mb = yg(/* @__PURE__ */ Ea({
	name: "accordion",
	options: {
		value: "list",
		defaultValue: "list",
		onValueChange: "callback",
		multiple: "boolean",
		collapsible: "boolean",
		disabled: "boolean",
		keepMounted: "boolean",
		hiddenUntilFound: "boolean",
		controller: "value"
	},
	state: (e) => ({
		value: e.defaultValue ?? [],
		multiple: !1,
		collapsible: !0,
		disabled: !1,
		formDisabled: !1,
		keepMounted: !1,
		hiddenUntilFound: !1,
		exiting: [],
		panels: [],
		items: []
	}),
	live: ["panels", "items"],
	sync: (e) => ({
		multiple: e.multiple ?? !1,
		collapsible: e.collapsible ?? !0,
		disabled: e.disabled ?? !1,
		keepMounted: e.keepMounted ?? !1,
		hiddenUntilFound: e.hiddenUntilFound ?? !1,
		...e.value === void 0 ? {} : { value: e.value }
	}),
	api: function(e) {
		let { id: t, store: n, options: r, element: i, props: a } = e, o = Eu(e), s = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), d = (
		// node_modules/@ui-sdk/core/dist/foundation/disclosure/disclosure.js
		function(e) {
			let t = e, n = 0;
			return {
				set(e) {
					t = e, n = Date.now();
				},
				take() {
					let r = Date.now() - n < 100 ? t : e;
					return t = e, r;
				}
			};
		})("imperative"), f = (e) => n.get().value.includes(e), p = (e) => a("item", e), m = (e) => Z(n.get()) || !!p(e)?.disabled;
		function h(e, { reason: t = "imperative", event: r } = {}) {
			let i = n.get(), a = i.multiple ? e : e.slice(0, 1);
			for (let e of /* @__PURE__ */ new Set([...i.value, ...a])) {
				let n = a.includes(e);
				if (n === i.value.includes(e)) continue;
				let o = p(e)?.onOpenChange;
				if (!o) continue;
				let s = Sa({
					reason: t,
					event: r
				}, wu(t, r));
				if (o(n, s), s.canceled) return !1;
			}
			d.set(t);
			let s = o("value", a, {
				reason: t,
				event: r
			});
			return s || d.take(), s;
		}
		function g(e, t, r = {}) {
			let i = n.get();
			return f(e) === t || !t && ub(i, e) ? !1 : h(function(e, t, n, r) {
				return n ? e.includes(t) ? e : r ? [...e, t] : [t] : e.filter((e) => e !== t);
			}(i.value, e, t, i.multiple), r);
		}
		function _(e, t, n) {
			let r = e.filter((e) => !t.includes(e) && s.has(e) && !n.includes(e));
			return [...n.filter((e) => !t.includes(e)), ...r];
		}
		ha(e, ["exiting"], (e, t) => "value" in e && e.value !== t.value ? { exiting: _(t.value, e.value, t.exiting) } : void 0);
		let v = n.get().value;
		n.subscribe(() => {
			let { value: e, exiting: t } = n.get();
			if (e === v) return;
			let r = v, i = d.take();
			for (let t of e) r.includes(t) || u.set(t, i);
			for (let t of r) e.includes(t) || u.delete(t);
			v = e, n.set({ exiting: _(r, e, t) });
		});
		function y() {
			x = !1;
			let t = td(e, "item").map((e) => e.key).filter((e) => c.has(e));
			n.set({ items: [...t, ...[...c].filter((e) => !t.includes(e))] });
		}
		let b = !1, x = !1;
		function S(e = !1) {
			x ||= e, b || (b = !0, queueMicrotask(() => {
				b = !1, n.set({ panels: [...s] }), x && y();
			}));
		}
		return {
			id: t,
			options: r,
			getValue: () => n.get().value,
			setValue: h,
			isOpen: f,
			open: (e, t) => g(e, !0, t),
			close: (e, t) => g(e, !1, t),
			toggle: (e, t) => g(e, !f(e), t),
			openAll(e) {
				if (!n.get().multiple) return !1;
				x && y();
				let t = n.get().items.filter((e) => !m(e));
				return h([.../* @__PURE__ */ new Set([...n.get().value, ...t])], e);
			},
			closeAll(e) {
				let t = n.get();
				return h(t.value.filter((e) => ub(t, e) || m(e)), e);
			},
			focus(t) {
				(t === void 0 ? td(e, "trigger")[0]?.el : i("trigger", t))?.focus();
			},
			internal: {
				itemDisabled: m,
				syncItems: y,
				triggerElement: (e) => i("trigger", e),
				opening: (e) => {
					let t = u.get(e);
					return t === void 0 ? "mount" : t === "find-in-page" ? "instant" : "animate";
				},
				settled(e, t) {
					u.delete(e), p(e)?.onOpenChangeComplete?.(t);
				},
				registerItem(e, t) {
					return c.add(e), l.add(t), S(!0), () => {
						c.delete(e), l.delete(t), S(!0);
					};
				},
				insideItem(e, t) {
					for (; e && e !== t; e = e.parentNode) if (l.has(e)) return !0;
					return !1;
				},
				registerPanel(e) {
					return s.add(e), S(), () => {
						s.delete(e), S();
						let { exiting: t } = n.get();
						t.includes(e) && n.set({ exiting: t.filter((t) => t !== e) });
					};
				},
				finishExit(e) {
					n.set({ exiting: n.get().exiting.filter((t) => t !== e) });
				}
			}
		};
	},
	slots: (e) => ({
		root: e({
			state: (e) => ({
				value: e.value,
				disabled: Z(e),
				multiple: e.multiple
			}),
			attrs: (e) => ({ "data-disabled": Z(e) ? "" : void 0 }),
			bind(e, { api: t, store: n }) {
				let r = tn(e, n);
				if (typeof MutationObserver > "u") return r;
				let i = new MutationObserver((n) => {
					n.some((n) => !t.internal.insideItem(n.target, e)) && t.internal.syncItems();
				});
				return i.observe(e, {
					childList: !0,
					subtree: !0
				}), () => {
					i.disconnect(), r();
				};
			}
		}),
		item: e({
			props: {
				value: "id",
				disabled: "boolean",
				onOpenChange: "callback",
				onOpenChangeComplete: "callback"
			},
			selects: lr({
				value: ({ key: e }) => [e],
				exiting: [],
				panels: []
			}),
			state: (e, { key: t, props: n, api: r }) => pb(e, t, r, n.disabled),
			attrs: (e, { key: t, props: n, api: r }) => ({
				...ws(e.value.includes(t)),
				"data-disabled": db(e, t, r, n.disabled) ? "" : void 0
			}),
			live: hp((e, { key: t }) => {
				let n = e.items.indexOf(t);
				return { "data-index": n === -1 ? void 0 : String(n) };
			}),
			bind: (e, { api: t, key: n }) => t.internal.registerItem(n, e)
		}),
		header: e({
			props: { value: {
				kind: "string",
				from: "item"
			} },
			selects: lr({
				value: ({ key: e }) => [e],
				exiting: [],
				panels: []
			}),
			state: (e, { key: t, api: n }) => pb(e, t, n),
			attrs: (e, { key: t, api: n }) => ({
				...ws(e.value.includes(t)),
				"data-disabled": db(e, t, n) ? "" : void 0
			})
		}),
		trigger: e({
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				disabled: "boolean"
			},
			selects: lr({
				value: ({ key: e }) => [e],
				exiting: [],
				panels: ({ key: e }) => [e]
			}),
			state: (e, { key: t, props: n, api: r }) => pb(e, t, r, n.disabled),
			attrs: (e, { id: t, key: n, props: r, api: i }) => {
				let a = e.value.includes(n), o = db(e, n, i, r.disabled);
				return {
					id: `${t}-trigger-${Ts(n)}`,
					type: "button",
					"aria-expanded": String(a),
					"aria-disabled": o || ub(e, n) ? "true" : void 0,
					...ws(a),
					"data-disabled": o ? "" : void 0
				};
			},
			live: hp((e, { id: t, key: n }) => ({ "aria-controls": e.panels.includes(n) ? `${t}-panel-${Ts(n)}` : void 0 })),
			press({ api: e, el: t, key: n, props: r, store: i }, a) {
				db(i.get(), n, e, r.disabled) ? a?.preventDefault() : (function(e) {
					e && typeof document < "u" && document.activeElement !== e && e.focus({ preventScroll: !0 });
				}(t), e.toggle(n, {
					reason: "trigger-press",
					event: a
				}));
			},
			on: { keydown: (e, { el: t }) => (t && t.tagName !== "BUTTON" && e.target === t && (!t.matches("a[href]") || e.key === " " && t.getAttribute("role") === "button") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), t.click()), void 0) },
			bind: (e) => function(e) {
				e.tagName !== "BUTTON" && (e.hasAttribute("role") || e.setAttribute("role", "button"), !e.matches("a[href]") && !e.hasAttribute("tabindex") && e.setAttribute("tabindex", "0"));
			}(e)
		}),
		panel: e({
			role: "region",
			props: {
				value: {
					kind: "string",
					from: "item"
				},
				keepMounted: "boolean",
				hiddenUntilFound: "boolean"
			},
			selects: lr({
				value: ({ key: e }) => [e],
				exiting: ({ key: e }) => [e],
				panels: []
			}),
			present: (e, { key: t, props: n }) => e.value.includes(t) || e.exiting.includes(t) || (n.keepMounted ?? e.keepMounted) || fb(e, n),
			state: (e, { key: t, api: n }) => pb(e, t, n),
			attrs: (e, { id: t, key: n, props: r, api: i }) => {
				let a = e.value.includes(n);
				return {
					id: `${t}-panel-${Ts(n)}`,
					"aria-labelledby": `${t}-trigger-${Ts(n)}`,
					...(
					// node_modules/@ui-sdk/core/dist/foundation/motion/panel.js
					function(e, t) {
						return { hidden: e ? void 0 : t ? "until-found" : "" };
					})(a || e.exiting.includes(n), fb(e, r)),
					...ws(a),
					"data-disabled": db(e, n, i) ? "" : void 0
				};
			},
			bind(e, t) {
				let { api: n, key: r, store: i } = t, a = n.internal.registerPanel(r), o = function(e, t) {
					let n = [], r = (n, r = n) => t.size(e, n, r), i = function(e, t) {
						let n = () => {
							if (t.shown()) return;
							let n = e.getAttribute("hidden");
							t.findable() ? n !== "until-found" && e.setAttribute("hidden", "until-found") : n === "until-found" && e.setAttribute("hidden", "");
						};
						n();
						let r = typeof MutationObserver > "u" ? void 0 : new MutationObserver(n);
						return r?.observe(e, {
							attributes: !0,
							attributeFilter: ["hidden"]
						}), e.addEventListener("beforematch", t.reveal), Object.assign(() => {
							r?.disconnect(), e.removeEventListener("beforematch", t.reveal);
						}, { check: n });
					}(e, {
						shown: () => t.isOpen() || t.isExiting(),
						findable: t.isFindable,
						reveal: t.reveal
					});
					n.push(i);
					let a, o = () => {
						a?.(), a = void 0;
					}, s = () => {
						o();
						let n = t.opening();
						if (n !== "animate") {
							let i = () => {
								for (let t of e.getAnimations()) t.finish();
							};
							if (n === "mount") {
								let e = requestAnimationFrame(i);
								a = () => cancelAnimationFrame(e);
							} else i();
							r("auto"), n === "instant" && t.settled(!0);
						} else e.removeAttribute("hidden"), e.removeAttribute("data-closed"), e.setAttribute("data-open", ""), a = Sl(e, () => {
							a = void 0, r("auto"), t.settled(!0);
						}), r(`${e.scrollHeight}px`, `${e.scrollWidth}px`);
					}, c = () => {
						if (o(), e.contains(document.activeElement) && t.trigger()?.focus({ preventScroll: !0 }), !t.isExiting()) {
							r("0px"), t.settled(!1);
							return;
						}
						e.removeAttribute("data-open"), e.setAttribute("data-closed", "");
						let n = getComputedStyle(e);
						r(n.height, n.width), e.offsetHeight, a = ru(e, () => {
							r("0px"), t.exited(), t.settled(!1);
						});
					}, l = t.isOpen();
					return l ? s() : r("0px"), n.push(t.subscribe(() => {
						i.check(), t.isOpen() !== l && ((l = !l) ? s() : c());
					})), n.push(o), () => n.forEach((e) => e());
				}(e, {
					size(e, t, n) {
						e.style.setProperty("--accordion-panel-height", t), e.style.setProperty("--accordion-panel-width", n);
					},
					isOpen: () => n.isOpen(r),
					isExiting: () => i.get().exiting.includes(r),
					isFindable: () => fb(i.get(), t.props),
					opening: () => n.internal.opening(r),
					reveal: (e) => n.open(r, {
						reason: "find-in-page",
						event: e
					}),
					trigger: () => n.internal.triggerElement(r),
					subscribe: function(e, t) {
						return (n) => {
							let r = e.subscribe(n), i = li(t, n);
							return () => {
								r(), i();
							};
						};
					}(i, t),
					settled: (e) => n.internal.settled(r, e),
					exited: () => n.internal.finishExit(r)
				});
				return () => {
					o(), a();
				};
			}
		})
	}),
	agent: {
		actions: [
			"setValue",
			"open",
			"close",
			"toggle",
			"openAll",
			"closeAll"
		],
		closed: !0,
		reveals: !0
	}
}), {
	root: "div",
	item: "div",
	header: "h3",
	trigger: "button",
	panel: "div"
}), hb = mb.Root, gb = mb.Item, _b = mb.Header, vb = mb.Trigger, yb = mb.Panel, 
// src/components/liquid-glass/glass-accordion.tsx
bb = {
	seconds: .45,
	closeSeconds: .45,
	ease: [
		.645,
		.045,
		.355,
		1
	]
}, xb = {
	seconds: .3,
	closeSeconds: .25
}, Sb = {
	bounce: 20,
	flat: 35
}, Cb = {
	stiffness: 545,
	bounce: 35,
	flat: 47
}, wb = {
	bendMode: "radial",
	borderColor: "#000000",
	borderAlpha: .08,
	borderWidth: .3,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	refraction: 1,
	bendDepth: .7,
	bendCurve: 12,
	dispersion: 0,
	magnify: 0,
	light: 0,
	cursorLight: !1,
	shadow: 0
}, Tb = {
	tintColor: "#000000",
	borderColor: "#ffffff",
	borderAlpha: .79
}, Eb = { y: 256 }, e8 = "[data-glass-accordion-item]", t8 = {
	x: 320,
	y: 256
}, n8 = "[data-glass-accordion-item],[data-glass-accordion-control]", r8 = K.createContext(null), i8 = K.createContext(null), a8 = (e) => `${e.toFixed(2)}px`;
function o8(e) {
	let t = !1, n = null, r = 0, i = 0, a = (n) => {
		let o = Math.min(.064, Math.max(0, (n - i) / 1e3));
		i = n, t = e(o), r = t ? requestAnimationFrame(a) : 0;
	};
	return {
		run() {
			if (t) return;
			t = !0;
			let o = _();
			o ? n = o.drive((n) => t = e(n)) : (i = performance.now(), r = requestAnimationFrame(a));
		},
		stop() {
			n?.(), cancelAnimationFrame(r);
		}
	};
}
function s8(e, t, n) {
	for (let r of e) {
		let e = r.getBoundingClientRect(), i = `${e.left.toFixed(2)}|${e.top.toFixed(2)}|${e.width.toFixed(2)}|${e.height.toFixed(2)}`;
		(t.has(r) || i !== n.get(r)) && (n.set(r, i), r.dispatchEvent(new Event("glass-measure")));
	}
}
var c8 = function(e, t, n, r) {
	let i = (e, t, n) => 3 * e * n * (1 - n) ** 2 + 3 * t * n * n * (1 - n) + n ** 3, a = (e, t, n) => 3 * e * (1 - n) ** 2 + 6 * (t - e) * n * (1 - n) + 3 * (1 - t) * n * n;
	return (o) => {
		if (o <= 0) return 0;
		if (o >= 1) return 1;
		let s = o;
		for (let t = 0; t < 8; t++) {
			let t = a(e, n, s);
			if (Math.abs(t) < 1e-6) break;
			s = Math.min(1, Math.max(0, s - (i(e, n, s) - o) / t));
		}
		return i(t, r, s);
	};
}(...bb.ease), l8 = () => ({
	from: 0,
	to: 0,
	x: 0,
	t: 0,
	d: 0,
	k: 1
});
function u8(e, t, n, r) {
	let i = e.t < e.d && Math.abs(n - e.from) < .5, a = e.d > 0 ? c8(Math.min(1, e.t / e.d)) : 1;
	e.k = i ? Math.min(1, Math.max(0, a * e.k + (1 - e.k))) : 1, e.from = e.x = t, e.to = n, e.t = 0, e.d = (n >= t ? r.seconds : r.closeSeconds) * e.k;
}
function d8(e, t) {
	return e.t += t, e.t >= e.d ? (e.x = e.to, !1) : (e.x = e.from + (e.to - e.from) * c8(e.t / e.d), !0);
}
var f8 = (e) => ({
	x: e,
	v: 0,
	to: e
});
function p8(e, t, n, r) {
	if (e.x === e.to && e.v === 0) return !1;
	let i = Math.max(1, Math.ceil(r / 25e-5)), a = r / i;
	for (let r = 0; r < i; r++) e.v += (-t * (e.x - e.to) - n * e.v) * a, e.x += e.v * a;
	return Math.abs(e.x - e.to) < .05 && Math.abs(e.v) < .5 ? (e.x = e.to, e.v = 0, !1) : !0;
}
function m8({ children: e, className: t = "", variant: n = "pills", bounce: r = !0, tint: i = .6, blur: a = 10.25, optics: o, tempo: s, controller: c, onKeyDown: l, ...u }) {
	let d = K.useRef(null), f = function(e) {
		return K.useSyncExternalStore(y, () => g(e), () => e ?? "default");
	}(s) === "quick", p = K.useRef({
		k: 300,
		c: Sb.bounce
	});
	p.current = f ? {
		k: Cb.stiffness,
		c: r ? Cb.bounce : Cb.flat
	} : {
		k: 300,
		c: r ? Sb.bounce : Sb.flat
	};
	let m = K.useRef(f);
	m.current = f;
	let [h, _] = K.useState([]);
	K.useEffect(() => {
		if (d.current) return n === "tiles" ? function(e, t) {
			let n = /* @__PURE__ */ new WeakMap(), r = /* @__PURE__ */ new WeakMap(), i = window.matchMedia("(prefers-reduced-motion: reduce)"), a = () => [...e.children].filter((e) => e.hasAttribute("data-glass-accordion-item")), o = (e) => [...e.children].find((e) => e.hasAttribute("data-glass-accordion-panel")), s = (e, t) => {
				let n = e.style;
				if (t.marginTop.x !== t.marginTop.to || t.marginBottom.x !== t.marginBottom.to || t.top.x !== t.top.to || t.bottom.x !== t.bottom.to) {
					let e = a8(Math.max(0, t.top.x)), r = a8(Math.max(0, t.bottom.x));
					n.marginTop = a8(t.marginTop.x), n.marginBottom = a8(t.marginBottom.x), n.borderTopLeftRadius = n.borderTopRightRadius = e, n.borderBottomLeftRadius = n.borderBottomRightRadius = r;
				} else n.marginTop = n.marginBottom = n.borderTopLeftRadius = n.borderTopRightRadius = n.borderBottomLeftRadius = n.borderBottomRightRadius = "";
				let r = o(e);
				r && (r.style.height = t.settled ? "" : a8(Math.max(0, t.height.x)), r.style.marginBottom = t.settled || t.height.x >= 0 ? "" : a8(t.height.x));
			}, c = o8((e) => {
				let { k: i, c: o } = t(), c = a(), l = /* @__PURE__ */ new Set(), u = !1;
				for (let t of c) {
					let r = n.get(t);
					if (!r) continue;
					let a = [
						r.height,
						r.marginTop,
						r.marginBottom,
						r.top,
						r.bottom
					], c = a.map((e) => e.x), d = p8(r.height, i, o, e), f = [
						r.marginTop,
						r.marginBottom,
						r.top,
						r.bottom
					].map((t) => p8(t, i, o, e)).some(Boolean), p = !d && r.height.to > 0 && !r.settled;
					p && (r.settled = !0), s(t, r), (p || a.some((e, t) => e.x !== c[t])) && l.add(t), u ||= d || f;
				}
				return s8(c, l, r), u;
			}), l = (e) => {
				let t = a(), l = t.map((e) => e.hasAttribute("data-open")), u = /* @__PURE__ */ new Set(), d = !1;
				t.forEach((r, a) => {
					let c = a > 0 && l[a - 1], f = a < t.length - 1 && l[a + 1], p = {
						marginTop: l[a] ? 10 : a === 0 || c ? 0 : -1,
						marginBottom: l[a] ? 10 : 0,
						top: l[a] || a === 0 || c ? 18 : 0,
						bottom: l[a] || a === t.length - 1 || f ? 18 : 0
					}, m = o(r), h = n.get(r);
					if (!h) {
						h = {
							height: f8(0),
							settled: l[a],
							open: l[a],
							marginTop: f8(p.marginTop),
							marginBottom: f8(p.marginBottom),
							top: f8(p.top),
							bottom: f8(p.bottom)
						}, n.set(r, h);
						return;
					}
					l[a] && !h.open && !e && !i.matches && d0(r), h.open = l[a], h.marginTop.to = p.marginTop, h.marginBottom.to = p.marginBottom, h.top.to = p.top, h.bottom.to = p.bottom, l[a] ? h.settled || (h.height.to = m?.firstElementChild?.offsetHeight ?? 0) : (h.settled && (h.height.x = m?.offsetHeight ?? 0, h.height.v = 0, h.settled = !1), h.height.to = 0);
					let g = [
						h.height,
						h.marginTop,
						h.marginBottom,
						h.top,
						h.bottom
					], _ = e || i.matches;
					if (_) {
						for (let e of g) e.x = e.to, e.v = 0;
						l[a] && (h.settled = !0);
					}
					let v = g.some((e) => e.x !== e.to || e.v !== 0);
					s(r, h), (v || _) && u.add(r), d ||= v;
				}), s8(t, u, r), d && c.run();
			};
			l(!0);
			let u = new MutationObserver((e) => {
				e.some((e) => e.type === "attributes" || [...e.addedNodes, ...e.removedNodes].some((e) => e instanceof HTMLElement && (e.hasAttribute("data-glass-accordion-item") || e.hasAttribute("data-glass-accordion-panel")))) && l(!1);
			});
			return u.observe(e, {
				subtree: !0,
				childList: !0,
				attributes: !0,
				attributeFilter: ["data-open"]
			}), () => {
				u.disconnect(), c.stop();
			};
		}(d.current, () => p.current) : function(e, t, n) {
			let r = /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new WeakMap(), a = window.matchMedia("(prefers-reduced-motion: reduce)"), o = "", s = (t) => [...e.querySelectorAll(t)].filter((t) => t.closest("[data-glass-accordion]") === e), c = (e, t) => e.querySelector(`:scope > [data-glass-accordion-clip] > [data-glass-accordion-${t}]`), l = (e, t) => {
				e.style.width = t.moving ? a8(t.width.x) : "", e.style.height = t.moving ? a8(t.height.x) : "";
			}, u = o8((e) => {
				let t = s(n8), n = /* @__PURE__ */ new Set(), a = !1;
				for (let i of t) {
					let t = r.get(i);
					if (!t?.moving) continue;
					let o = d8(t.width, e), s = d8(t.height, e);
					t.moving = o || s, l(i, t), n.add(i), a ||= t.moving;
				}
				return s8(t, n, i), a;
			}), d = (d) => {
				let f = s(e8), p = f.map((e) => ({
					value: e.getAttribute("data-glass-accordion-item") ?? "",
					disabled: e.hasAttribute("data-disabled")
				})).filter((e) => e.value), m = JSON.stringify(p);
				m !== o && (o = m, t(p));
				let h = /* @__PURE__ */ new Set(), g = null, _ = null, v = !1;
				for (let e of f) {
					let t = e.hasAttribute("data-open"), i = r.get(e);
					if (!i) {
						r.set(e, {
							open: t,
							width: l8(),
							height: l8(),
							moving: !1
						});
						continue;
					}
					if (t === i.open) continue;
					i.open = t, t ? g = e : _ = e, t && d0(e);
					let o = c(e, "heading"), s = c(e, "panel"), u = t ? o : s, f = t ? s : o, p = !!f && !d && !a.matches;
					if (f && p) {
						let e = u ?? f, t = i.moving ? {
							width: i.width.x,
							height: i.height.x
						} : {
							width: e.offsetWidth,
							height: e.offsetHeight
						}, r = n() ? xb : bb;
						u8(i.width, t.width, f.offsetWidth, r), u8(i.height, t.height, f.offsetHeight, r);
					}
					i.moving = p, l(e, i), h.add(e), v ||= i.moving;
				}
				s8(s(n8), h, i), v && u.run();
				let y = document.activeElement;
				if (!(y instanceof HTMLElement) || !e.contains(y)) return;
				let b = !!y.closest("[data-glass-accordion-heading]");
				g && b ? c(g, "panel")?.focus({ preventScroll: !0 }) : _ && !b && !f.some((e) => e.hasAttribute("data-open")) && c(_, "heading")?.querySelector("button")?.focus({ preventScroll: !0 });
			};
			d(!0);
			let f = (e) => e instanceof HTMLElement && (e.matches("[data-glass-accordion-item],[data-glass-accordion-panel]") || !!e.querySelector(e8)), p = new MutationObserver((e) => {
				e.some((e) => e.type === "attributes" || [...e.addedNodes, ...e.removedNodes].some(f)) && d(!1);
			});
			return p.observe(e, {
				subtree: !0,
				childList: !0,
				attributes: !0,
				attributeFilter: ["data-open", "data-disabled"]
			}), () => {
				p.disconnect(), u.stop();
			};
		}(d.current, _, () => m.current);
	}, [n]);
	let v = K.useMemo(() => fa(), []), b = c ?? v, x = K.useMemo(() => ({
		variant: n,
		quick: f,
		tint: i,
		blur: a,
		optics: {
			...wb,
			...o,
			dark: {
				...Tb,
				tint: i,
				...o?.borderColor ? { borderColor: o.borderColor } : null,
				...o?.borderAlpha === void 0 ? null : { borderAlpha: o.borderAlpha },
				...o?.dark
			}
		},
		look: {
			"--glass-accordion-tint": `${Math.min(1, Math.max(0, i)) * 100}%`,
			"--glass-accordion-blur": `${Math.max(0, a)}px`
		}
	}), [
		n,
		f,
		i,
		a,
		o
	]);
	if (n === "tiles") return /* @__PURE__ */ $.jsx(r8.Provider, {
		value: x,
		children: /* @__PURE__ */ $.jsx(hb, {
			ref: d,
			className: `flex w-full flex-col ${t}`,
			controller: c,
			onKeyDown: l,
			...u,
			children: e
		})
	});
	let S = (e, t) => {
		let n = h.findIndex((t) => e.includes(t.value));
		if (n !== -1) {
			do
				n += t;
			while (h[n]?.disabled);
			return h[n];
		}
	};
	return /* @__PURE__ */ $.jsx(r8.Provider, {
		value: x,
		children: /* @__PURE__ */ $.jsx(hb, {
			ref: d,
			"data-glass-accordion": "",
			className: `@container relative isolate w-full ${t}`,
			controller: b,
			onKeyDown: (e) => {
				l?.(e), e.key === "Escape" && !e.defaultPrevented && b.getValue().length && b.closeAll() && e.preventDefault();
			},
			...u,
			children: (t) => /* @__PURE__ */ $.jsx(i8.Provider, {
				value: {
					open: t.value.length > 0,
					next: (e) => S(t.value, e),
					step: (e) => {
						let t = S(b.getValue(), e);
						t && b.setValue([t.value]);
					},
					close: () => void b.closeAll()
				},
				children: e
			})
		})
	});
}
function h8({ children: e, className: t = "", style: n, value: r, ...i }) {
	let a = K.useContext(r8);
	return a?.variant === "tiles" ? /* @__PURE__ */ $.jsxs(gb, {
		"data-glass-host": "",
		"data-glass-accordion-item": "",
		className: `px-6 rounded-none first:rounded-t-[18px] last:rounded-b-[18px] data-[open]:my-[10px] data-[open]:rounded-[18px] [[data-open]+&]:rounded-t-[18px] has-[+[data-open]]:rounded-b-[18px] [[data-closed]+&]:data-[closed]:-mt-px border border-black/8 bg-white/(--glass-accordion-tint) text-neutral-900 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:border-white/8 dark:bg-black/(--glass-accordion-tint) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${t}`,
		style: {
			...a?.look,
			...n
		},
		value: r,
		...i,
		children: [
			/* @__PURE__ */ $.jsx(T0, {
				material: "clear",
				tint: a?.tint ?? .6,
				blur: a?.blur ?? 10.25,
				swell: !1,
				slack: Eb,
				except: e8,
				optics: a?.optics ?? wb
			}),
			/* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
				style: { zIndex: -2 }
			}),
			e
		]
	}) : /* @__PURE__ */ $.jsxs(gb, {
		role: "listitem",
		"data-glass-host": "",
		"data-glass-accordion-item": r ?? "",
		className: `group/item w-fit rounded-[28px] bg-white/(--glass-accordion-tint) text-neutral-900 ring-1 ring-black/8 backdrop-blur-(--glass-accordion-blur) backdrop-saturate-150 dark:bg-black/(--glass-accordion-tint) dark:text-white dark:ring-white/8 data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${t}`,
		style: {
			...a?.look,
			...n
		},
		value: r,
		...i,
		children: [
			/* @__PURE__ */ $.jsx(T0, {
				material: "clear",
				tint: a?.tint ?? .6,
				blur: a?.blur ?? 10.25,
				swell: !1,
				slack: t8,
				except: n8,
				optics: a?.optics ?? wb
			}),
			/* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !0,
				className: "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[0_1px_2px_rgb(0_0_0/0.05)]",
				style: { zIndex: -2 }
			}),
			/* @__PURE__ */ $.jsx("div", {
				"data-glass-accordion-clip": "",
				className: "relative size-full overflow-hidden rounded-[inherit]",
				children: e
			})
		]
	});
}
function g8({ children: e, className: t = "", ...n }) {
	let r = K.useContext(r8);
	return r?.variant === "tiles" ? /* @__PURE__ */ $.jsx(_b, {
		className: "flex",
		children: /* @__PURE__ */ $.jsxs(vb, {
			className: `group/trigger flex flex-1 cursor-pointer items-start justify-between gap-4 rounded-lg py-2.5 text-left text-base font-semibold outline-none hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] data-[disabled]:cursor-not-allowed data-[disabled]:no-underline data-[disabled]:opacity-40 ${t}`,
			...n,
			children: [e, /* @__PURE__ */ $.jsx("svg", {
				"aria-hidden": !0,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 2,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "pointer-events-none mt-1 size-4 shrink-0 opacity-60 transition-transform duration-200 group-aria-expanded/trigger:rotate-180 motion-reduce:transition-none",
				children: /* @__PURE__ */ $.jsx("path", { d: "m6 9 6 6 6-6" })
			})]
		})
	}) : /* @__PURE__ */ $.jsx(_b, {
		"data-glass-accordion-heading": "",
		className: "flex rounded-[inherit] group-data-[open]/item:absolute group-data-[open]/item:start-0 group-data-[open]/item:top-0",
		children: /* @__PURE__ */ $.jsxs(vb, {
			className: `${r?.quick ? "flex h-14 w-max origin-left cursor-pointer items-center gap-3 rounded-[inherit] ps-3.5 pe-8 text-left text-base font-medium whitespace-nowrap outline-none transition-[opacity,scale,visibility] delay-[150ms,150ms,0s] duration-[150ms,150ms,0s] ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right" : "flex h-14 w-max origin-left cursor-pointer items-center gap-3 rounded-[inherit] ps-3.5 pe-8 text-left text-base font-medium whitespace-nowrap outline-none transition-[opacity,scale,visibility] delay-[200ms,200ms,0s] duration-[300ms,300ms,0s] ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] group-data-[open]/item:invisible group-data-[open]/item:scale-90 group-data-[open]/item:opacity-0 group-data-[open]/item:delay-[0s,0s,150ms] group-data-[open]/item:duration-[150ms,150ms,0s] data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 motion-reduce:group-data-[open]/item:scale-100 rtl:origin-right"} ${t}`,
			...n,
			children: [/* @__PURE__ */ $.jsxs("svg", {
				"aria-hidden": !0,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.5,
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: "pointer-events-none size-7 shrink-0",
				children: [/* @__PURE__ */ $.jsx("circle", {
					cx: "12",
					cy: "12",
					r: "10"
				}), /* @__PURE__ */ $.jsx("path", { d: "M8 12h8M12 8v8" })]
			}), e]
		})
	});
}
function _8({ children: e, className: t = "", ...n }) {
	let r = K.useContext(r8);
	return r?.variant === "tiles" ? /* @__PURE__ */ $.jsx(yb, {
		"data-glass-accordion-panel": "",
		className: `group/panel overflow-hidden transition-[visibility] ${r.quick ? "duration-400" : "duration-700"} data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none`,
		...n,
		children: /* @__PURE__ */ $.jsx("div", {
			className: `pb-2.5 text-base leading-relaxed text-current/70 transition-[opacity,filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:blur-[2px] group-data-[starting-style]/panel:opacity-0 group-data-[starting-style]/panel:blur-[2px] motion-reduce:blur-none! motion-reduce:transition-none ${t}`,
			children: e
		})
	}) : /* @__PURE__ */ $.jsx(yb, {
		"data-glass-accordion-panel": "",
		tabIndex: -1,
		className: r?.quick ? "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[250ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none" : "group/panel absolute start-0 top-0 w-max max-w-[min(25rem,100cqw-5rem)] rounded-[inherit] outline-none transition-[visibility] duration-[450ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] data-[open]:relative data-[closed]:not-[[hidden=until-found]]:invisible motion-reduce:transition-none",
		...n,
		children: /* @__PURE__ */ $.jsx("div", {
			className: `${r?.quick ? "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-100 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-[120ms] group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0" : "flex flex-col gap-3 p-7 text-base text-pretty transition-[opacity,translate] delay-150 duration-[400ms] ease-out group-data-[closed]/panel:translate-y-4 group-data-[closed]/panel:opacity-0 group-data-[closed]/panel:delay-0 group-data-[closed]/panel:duration-150 group-data-[starting-style]/panel:translate-y-4 group-data-[starting-style]/panel:opacity-0 motion-reduce:group-data-[closed]/panel:translate-y-0 motion-reduce:group-data-[starting-style]/panel:translate-y-0"} ${t}`,
			children: e
		})
	});
}
// node_modules/@ui-sdk/core/dist/foundation/forms/text-field.js
var v8 = /* @__PURE__ */ new WeakMap(), y8 = (e) => {
	let t = e.value ?? e.defaultValue ?? "";
	return {
		value: t,
		filled: t !== ""
	};
};
function b8({ store: e, options: t, element: n }, r, i) {
	let a = () => n(i), o = () => t().value !== void 0, s = !1, c = (t) => e.set({
		value: t,
		filled: t !== ""
	});
	function l(e, t, n) {
		if (!r("value", e, {
			reason: t,
			event: n
		})) return !1;
		o() || c(e);
		let i = a();
		return !i || i.value === e || (s = !0, rt(i, e, { asUser: !0 }), s = !1), !0;
	}
	function u(t, n) {
		if (s) return;
		let i = e.get().value, a = t.value;
		if (a === i) return;
		if (r("value", a, {
			reason: "input-change",
			event: n
		})) {
			o() || c(a);
			return;
		}
		if (n.isComposing) return;
		let l = a.length - i.length, u = Math.max(0, (t.selectionStart ?? a.length) - l);
		t.value = i, t.setSelectionRange?.(u, u);
	}
	let d = {
		getValue: () => e.get().value,
		setValue: (e, { reason: t = "imperative", event: n } = {}) => l(e, t, n),
		clear: ({ reason: e = "imperative", event: t } = {}) => l("", e, t),
		focus: () => a()?.focus(),
		internal: {
			clearPress: (e) => l("", "clear-press", e),
			bind(n) {
				v8.set(n, d), o() || (n.value === "" && n.defaultValue === "" && rt(n, e.get().value), c(n.value));
				let i = [
					at(n, (e) => {
						e === "write" && !o() && c(n.value);
					}),
					p(n, "input", (e) => u(n, e)),
					p(n, "compositionend", (e) => u(n, e)),
					p(n.ownerDocument, "reset", (i) => {
						i.target === n.form && X(i, () => {
							let i = t().defaultValue ?? n.value, a = (e) => {
								n.value !== e && (n.value = e);
							};
							i === e.get().value ? a(i) : r("value", i, { reason: "reset" }) ? o() || (a(i), c(i)) : a(e.get().value);
						});
					}, { capture: !0 })
				];
				return () => {
					v8.delete(n), i.forEach((e) => e());
				};
			}
		}
	};
	return d;
}
// node_modules/@ui-sdk/core/dist/components/input/input.js
function x8() {
	return fa();
}
var S8 = /* @__PURE__ */ Ea({
	name: "input",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		controller: "value"
	},
	state: (e) => y8(e),
	live: ["value"],
	sync: (e) => e.value === void 0 ? {} : {
		value: e.value,
		filled: e.value !== ""
	},
	api: (e) => b8(e, Eu(e), "root"),
	slots: (e) => ({ root: e({
		props: {
			disabled: "boolean",
			readOnly: "boolean",
			required: "boolean"
		},
		state: (e, { props: t }) => ({
			filled: e.filled,
			disabled: !!t.disabled,
			readOnly: !!t.readOnly,
			required: !!t.required
		}),
		attrs: (e, { props: t }) => ({
			"data-filled": e.filled ? "" : void 0,
			"data-disabled": t.disabled ? "" : void 0,
			"data-readonly": t.readOnly ? "" : void 0,
			"data-required": t.required ? "" : void 0
		}),
		bind: (e, { api: t }) => t.internal.bind(e)
	}) }),
	agent: { actions: ["setValue", "clear"] }
}), C8 = "input:not([type=\"hidden\"]), textarea";
function w8(e) {
	return {
		"data-filled": e.filled ? "" : void 0,
		"data-disabled": e.disabled ? "" : void 0,
		"data-readonly": e.readOnly ? "" : void 0
	};
}
var T8 = /* @__PURE__ */ Ea({
	name: "input",
	state: (e) => ({
		filled: !1,
		disabled: !1,
		readOnly: !1
	}),
	api: ({ store: e, element: t }) => {
		Tu();
		let n = () => t("group")?.querySelector(C8) ?? void 0;
		return {
			control: n,
			clear(t) {
				let r = n();
				if (!r || e.get().disabled || e.get().readOnly) return;
				let i = v8.get(r);
				i ? i.internal.clearPress(t) : rt(r, "", { asUser: !0 }), r.focus();
			},
			internal: { update: (t) => e.set(t) }
		};
	},
	slots: (e) => ({
		group: e({
			state: (e) => e,
			attrs: (e) => w8(e),
			press: ({ api: e, el: t }, n) => function(e, t, n) {
				let r = e?.target;
				if (!(r instanceof Element) || !t || !n) return;
				let i = r.closest("button, a[href], input, textarea, select, label, [tabindex]");
				i && t.contains(i) || n.focus();
			}(n, t, e.control()),
			bind: (e, { store: t, api: n }) => {
				let r, i = !1, a = [], o = !0, s = () => {
					r && t.set({
						filled: r.value !== "",
						disabled: r.disabled || i,
						readOnly: r.readOnly
					});
				}, c = () => {
					if (!o) return;
					let e = n.control();
					if (e === r || (a.forEach((e) => e()), a = [], !(r = e))) return;
					let t = new MutationObserver(s);
					t.observe(r, { attributeFilter: ["disabled", "readonly"] }), a = [
						at(r, s),
						en(r, (e) => {
							i = e, s();
						}),
						() => t.disconnect()
					], s();
				};
				queueMicrotask(c);
				let l = new MutationObserver(c);
				return l.observe(e, {
					childList: !0,
					subtree: !0
				}), () => {
					o = !1, l.disconnect(), a.forEach((e) => e());
				};
			}
		}),
		clear: e({
			present: (e) => e.filled && !e.disabled && !e.readOnly,
			state: (e) => e,
			attrs: (e) => ({
				type: "button",
				...w8(e)
			}),
			press: ({ api: e }, t) => e.clear(t)
		})
	}),
	agent: { shown: () => !1 }
}), 
// node_modules/@ui-sdk/react/dist/text-control.js
E8 = () => {};
// node_modules/@ui-sdk/react/dist/input.js
function ex({ value: e, defaultValue: t, onValueChange: n, controller: r, debug: i, render: a, ...o }) {
	let s = Cg(), c = yh(S8, {
		value: e,
		defaultValue: t,
		onValueChange: n,
		controller: r,
		debug: i
	}), l = {
		name: s?.name,
		...o,
		value: e,
		defaultValue: t,
		onChange: o.onChange ?? (e === void 0 ? void 0 : E8),
		render: Tg(s, "input", a)
	};
	return vg(c, "root", {
		disabled: o.disabled || s?.disabled,
		readOnly: o.readOnly,
		required: o.required
	}, l, "input");
}
function tx({ debug: e, ...t }) {
	return vg(yh(T8, { debug: e }), "group", {}, t, "div");
}
yg(T8, { clear: "button" }).Clear;
// src/components/liquid-glass/glass-input.tsx
var nx = {
	sm: {
		h: 32,
		pad: 12,
		text: "text-[16px] sm:text-[13px]",
		icon: "[&_svg]:size-3.5"
	},
	md: {
		h: 40,
		pad: 16,
		text: "text-[16px] sm:text-sm",
		icon: "[&_svg]:size-4"
	},
	lg: {
		h: 48,
		pad: 18,
		text: "text-[16px]",
		icon: "[&_svg]:size-[18px]"
	}
}, rx = {
	outlineColor: "#000000",
	outlineAlpha: .13,
	outlineWidth: .85,
	inner: .25,
	reflection: .25,
	caustic: .25,
	rim: .75,
	mirror: .25,
	saturation: 2,
	shadow: 1.74,
	shadowSoftness: 4.17,
	shadowOffset: 1.82,
	shadowFlush: !0
}, ix = {
	clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
}, ax = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", ox = {
	x: [
		0,
		-2,
		2,
		-2,
		2,
		0
	],
	ms: 200,
	ease: "cubic-bezier(.42,0,1,1)"
}, sx = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, cx = () => /* @__PURE__ */ $.jsx("svg", {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2.25,
	strokeLinecap: "round",
	"aria-hidden": !0,
	children: /* @__PURE__ */ $.jsx("path", { d: "M7 7l10 10M17 7 7 17" })
});
function lx({ size: e = "md", start: t, end: n, clearable: r = !0, clearLabel: i = "Clear", shake: a = !0, material: o = "clear", tint: s = .74, blur: c = 3.5, optics: l, className: u = "", inputClassName: d = "", controller: f, value: p, defaultValue: m, onValueChange: h, disabled: g, readOnly: _, ...v }) {
	let y = nx[e], b = K.useMemo(() => ({
		...rx,
		...l,
		dark: {
			...rx.dark,
			...l?.dark
		}
	}), [l]), [x] = K.useState(x8), S = f ?? x, [C, w] = K.useState(() => (m ?? "") !== ""), T = r && (p === void 0 ? C : p !== "") && !g && !_, E = (e) => {
		S.clear({
			reason: "clear-press",
			event: e.nativeEvent
		}), S.focus();
	}, D = K.useRef(null);
	K.useEffect(() => {
		let e = D.current, t = e?.querySelector("input"), n = e?.closest("[data-slot=\"field\"]") ?? e;
		if (!n || !t || !a) return;
		let r, i = () => {
			var e, t;
			sx() || r?.playState === "running" && Number(r.currentTime ?? 0) < 60 || (r?.cancel(), r = (e = n.animate(ox.x.map((e) => ({
				transform: `translateX(${e}px)`,
				easing: ox.ease
			})), { duration: ox.ms }), (t = document.timeline.currentTime) !== null && (e.startTime = t), e));
		}, o = t.getAttribute("aria-invalid") === "true", s = new MutationObserver(() => {
			let e = t.getAttribute("aria-invalid") === "true";
			e && !o && i(), o = e;
		});
		return s.observe(t, {
			attributes: !0,
			attributeFilter: ["aria-invalid"]
		}), t.addEventListener("invalid", i), () => {
			s.disconnect(), t.removeEventListener("invalid", i), r?.cancel();
		};
	}, [a]);
	let O = /(^|\s)!?(w-|max-w-full)/.test(u) ? "" : "w-72 max-w-full";
	return /* @__PURE__ */ $.jsxs(tx, {
		ref: D,
		"data-glass-host": "",
		style: {
			height: y.h,
			paddingLeft: y.pad,
			paddingRight: y.pad
		},
		className: `group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${y.text} ${y.icon} ${O} ${ix[o]} ${u}`,
		children: [
			/* @__PURE__ */ $.jsx(T0, {
				material: o,
				tint: s,
				blur: c,
				swell: !1,
				droplet: r ? T ? "apart" : "merged" : "none",
				optics: b
			}),
			t && /* @__PURE__ */ $.jsx("span", {
				className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",
				children: t
			}),
			/* @__PURE__ */ $.jsx(ex, {
				controller: S,
				value: p,
				defaultValue: m,
				disabled: g,
				readOnly: _,
				onValueChange: (e, t) => {
					h?.(e, t), queueMicrotask(() => w(S.getValue() !== ""));
				},
				className: `h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${d}`,
				...v
			}),
			n && /* @__PURE__ */ $.jsx("span", {
				className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",
				children: n
			}),
			r && /* @__PURE__ */ $.jsxs($.Fragment, { children: [/* @__PURE__ */ $.jsx("span", {
				"aria-hidden": !0,
				className: `-ml-2 shrink-0 transition-[width] duration-300 ${ax}`,
				style: { width: T ? y.h * 1.25 - y.pad / 2 : 0 }
			}), /* @__PURE__ */ $.jsx("button", {
				type: "button",
				"data-glass-drop": "",
				"aria-label": i,
				"aria-hidden": !T || void 0,
				tabIndex: T ? 0 : -1,
				onClick: E,
				style: {
					width: y.h,
					height: y.h
				},
				className: `absolute top-1/2 -translate-y-1/2 ${o === "clear" ? "-right-px" : "right-0"} grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${T ? "" : "pointer-events-none"}`,
				children: /* @__PURE__ */ $.jsx("span", {
					"aria-hidden": !0,
					className: `grid place-items-center transition-[opacity,scale,filter] ${ax} ${T ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,
					children: /* @__PURE__ */ $.jsx(cx, {})
				})
			})] })
		]
	});
}
// node_modules/@ui-sdk/core/dist/components/select/select.js
var ux = /* @__PURE__ */ Ea({
	name: "select",
	options: {
		container: "value",
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		open: "boolean",
		defaultOpen: "boolean",
		onOpenChange: "callback",
		onOpenChangeComplete: "callback",
		multiple: "boolean",
		items: "value",
		emptyItems: "value",
		query: "string",
		defaultQuery: "string",
		onQueryChange: "callback",
		filter: function(e, t) {
			return (n) => {
				if (n !== null) return n === "false" ? !1 : e.includes(n) ? n : t;
			};
		}(["contains", "startsWith"], "contains"),
		status: "string",
		onLoadMore: "callback",
		announcement: "value",
		placeholder: "string",
		itemToValue: "value",
		itemToLabel: "value",
		isItemEqualToValue: "value",
		onHighlight: "callback",
		loop: "boolean",
		virtualFocus: "boolean",
		modal: 
		// node_modules/@ui-sdk/core/dist/foundation/popups/modal-attribute.js
		function(e) {
			if (e !== null) return e === "false" ? !1 : e !== "pointer" || "pointer";
		},
		presentation: "string",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		autoComplete: "string",
		controller: "value",
		dismissible: "boolean",
		onDismissAttempt: "callback"
	},
	state: function(e) {
		let t = () => e.multiple ? [] : null;
		return {
			open: e.defaultOpen ?? !1,
			mounted: e.open ?? e.defaultOpen ?? !1,
			payload: void 0,
			titled: !1,
			described: !1,
			modal: !1,
			value: e.value === void 0 ? e.defaultValue ?? t() : e.value,
			initial: e.defaultValue ?? t(),
			highlighted: null,
			trigger: null,
			prepared: !1,
			listed: !1,
			labeled: null,
			multiple: !!e.multiple,
			disabled: !!e.disabled,
			readOnly: !!e.readOnly,
			required: !!e.required,
			name: e.name,
			form: e.form,
			autoComplete: e.autoComplete,
			formDisabled: !1,
			placeholder: e.placeholder,
			items: e.items,
			labels: 0,
			icons: 0,
			pageLocale: null,
			query: e.query ?? e.defaultQuery ?? "",
			searchable: !1,
			focusInList: !1,
			virtualFocus: !!e.virtualFocus,
			status: e.status ?? "idle",
			mounts: 0,
			settled: !1,
			presentation: "popover",
			groupLabels: [],
			listing: Sf
		};
	},
	live: ["highlighted", "labels"],
	controlled: [
		"open",
		"value",
		"query"
	],
	sync: function(e) {
		return {
			multiple: !!e.multiple,
			disabled: !!e.disabled,
			readOnly: !!e.readOnly,
			required: !!e.required,
			virtualFocus: !!e.virtualFocus,
			name: e.name,
			form: e.form,
			autoComplete: e.autoComplete,
			placeholder: e.placeholder,
			items: e.items,
			status: e.status ?? "idle",
			...e.defaultValue === void 0 ? {} : { initial: e.defaultValue },
			...e.open === void 0 ? {} : { open: e.open },
			...e.value === void 0 ? {} : { value: e.value },
			...e.query === void 0 ? {} : { query: e.query }
		};
	},
	api: function(e) {
		let { id: t, store: n, options: r, element: i } = e;
		su(e, ["highlighted", "prepared"], (e) => e ? void 0 : {
			highlighted: null,
			prepared: !0
		});
		let a = Eu(e), o = "selected", s, c = "imperative", u = !1, d = (e) => (
		// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-engine.js
		function(e, t) {
			if (e == null) return "";
			if (t) return t(e);
			if (typeof e == "string") return e;
			if (typeof e == "object") {
				let t = e.value ?? e.id;
				if (t != null && typeof t != "object") return String(t);
			}
			return String(e);
		})(e, r().itemToValue), f = () => i("trigger"), m = (e) => f()?.focus(e), h = () => T.element() ?? i("content"), g = () => i("input"), _ = () => om(n.get()), v = () => {
			let { searchable: e, mounted: t, query: r } = n.get();
			return e && t ? r : "";
		}, y = up({
			count: () => b.count(),
			status: () => n.get().status,
			onLoadMore: () => r().onLoadMore
		}), b = function(e) {
			return function(e, t) {
				let { store: n } = e, r = typeof e.focus == "function" ? e.focus : () => e.focus, i = we(), a = /* @__PURE__ */ new Map(), o = os(), s = /* @__PURE__ */ new Set(), c, l, u, d, f = 0, p = 0, m = (t, n) => {
					if (n?.data === t) return n;
					let r = gs(t, e.toKey);
					return {
						data: t,
						flat: r,
						byKey: new Map(r.map((e) => [e.key, e]))
					};
				};
				function h() {
					let t = e.items();
					if (t) return c = m(t, c);
				}
				function g() {
					let t = e.emptyItems?.();
					return t && (l = m(t, l));
				}
				function _(e) {
					return h()?.byKey.get(e) ?? g()?.byKey.get(e);
				}
				function v() {
					let n = function() {
						if (e.items() && (e.showEmpty?.() ?? !e.query().trim())) return g();
					}() ?? h();
					if (!n) return;
					let r = e.query(), i = e.filter(), a = e.rank?.() ?? !1;
					if (u?.data !== n.data || u.query !== r || u.filter !== i || u.rank !== a) {
						let o = t.data(n.data, r, i, { rank: a });
						u = {
							data: n.data,
							query: r,
							filter: i,
							rank: a,
							list: o,
							flat: gs(o, e.toKey)
						};
					}
					return u;
				}
				function y(e, t) {
					var n;
					let r = t.meta(), i = r.label ?? (n = t.el, function(e) {
						let t = "", n = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
						for (; n.nextNode();) {
							let r = n.currentNode, i = r.parentElement?.closest("[aria-hidden=\"true\"], [hidden]");
							(!i || !e.contains(i) || i === e && i.getAttribute("aria-hidden") !== "true") && (t += r.textContent);
						}
						return t;
					}(n).replace(/\s+/g, " ").trim() || (n.getAttribute("aria-label") ?? ""));
					if (r.pinned) return i;
					let o = a.get(e);
					return o?.label !== i && (a.set(e, {
						...o,
						label: i,
						value: r.value
					}), f++), i;
				}
				function b(e, t) {
					let n = t.meta();
					return {
						key: e,
						value: n.value,
						label: y(e, t),
						keywords: n.keywords,
						get disabled() {
							return !!t.meta().disabled;
						},
						group: n.group,
						pinned: n.pinned
					};
				}
				let x = /* @__PURE__ */ new Map();
				function S(n, r) {
					let o = i.get(n), s = r.label ?? (o ? y(n, o) : a.get(n)?.label) ?? (typeof r.value == "string" ? r.value : "");
					return t.matches({
						value: r.value,
						label: s,
						keywords: r.keywords
					}, e.query(), e.filter());
				}
				function C() {
					let t = i.list(), n = e.query(), r = e.filter();
					if (d?.order === t && d.query === n && d.filter === r && d.version === f) return d.list;
					let a = t.map((e) => b(e.key, e)).filter((e, n) => t[n].meta().pinned || S(e.key, e));
					return d = {
						order: t,
						query: n,
						filter: r,
						version: f,
						list: a
					}, a;
				}
				function w() {
					let e = v();
					return e ? function(e) {
						if (!s.size) return e;
						let t = e.length ? i.get(e[0].key)?.el : void 0, n = [], r = [];
						for (let e of s) {
							let a = i.get(e);
							a?.el.isConnected && (t?.isConnected && Y(a.el, t) ? n : r).push(b(e, a));
						}
						return n.length || r.length ? [
							...n,
							...e,
							...r
						] : e;
					}(e.flat) : C();
				}
				let T = (t) => t.disabled || !!e.blocked?.(t);
				function E(e) {
					if (e === null) return;
					let t = _(e);
					if (t) return t;
					let n = i.get(e);
					if (n) return b(e, n);
					let r = a.get(e);
					if (r) return {
						key: e,
						value: r.value,
						label: r.label,
						disabled: !1
					};
				}
				function D(t, n) {
					r() === "real" && n && e.active() && t.focus({ preventScroll: !0 }), e.keepInView?.() !== !1 && vs(t, (e.scrollRoot ?? e.container)?.());
				}
				function O(t, { focus: r = !0, event: a } = {}) {
					n.set({ highlighted: t });
					let o = w(), s = t === null ? -1 : o.findIndex((e) => e.key === t);
					e.onHighlight?.(t, s, a);
					let c = o.length - 1;
					if (e.skipDisabled) for (; c > 0 && o[c].disabled;) c--;
					if (s !== -1 && s === c && e.onLastReached?.(), t === null) return;
					let l = i.get(t)?.el;
					l?.isConnected && D(l, r);
				}
				function k(t, { loop: r = e.loop() && Math.abs(Number(t)) === 1 } = {}) {
					let i = w(), a = e.skipDisabled ? i.filter((e) => !e.disabled) : i;
					if (!a.length) return;
					let o = n.get().highlighted, s = a.findIndex((e) => e.key === o);
					if (s !== -1 || typeof t != "number") return a[ds(s, t, a.length, r)].key;
					let c = i.findIndex((e) => e.key === o);
					if (c !== -1) {
						let e = i.slice(0, c).filter((e) => !e.disabled).length;
						return a[ds(t > 0 ? e - 1 : e, t, a.length, r)].key;
					}
					return a[t > 0 ? 0 : a.length - 1].key;
				}
				function A(e) {
					let t = e.ownerDocument;
					return !t.activeElement || t.activeElement === t.body;
				}
				let j = typeof MutationObserver > "u" ? void 0 : new MutationObserver(function() {
					let e = n.get().highlighted, t = e === null ? void 0 : i.get(e)?.el;
					t?.isConnected && A(t) && D(t, !0);
				});
				return {
					entries: w,
					visibleData: v,
					dataItems: () => h()?.flat,
					find: E,
					disabled: T,
					isItemDisabled: (e) => !!E(e)?.disabled,
					highlight: O,
					move: function(e, t) {
						let n = k(e);
						n !== void 0 && O(n, { event: t });
					},
					stepKey: k,
					firstEnabled: () => w().find((e) => !e.pinned && !T(e))?.key,
					search: function(e, t) {
						let n = w().filter((e) => !e.pinned), r = o(e, n.map((e) => T(e) ? "" : e.label), n.findIndex((e) => e.key === t));
						return r === -1 ? void 0 : n[r];
					},
					register: function(t, o, c) {
						p++;
						let l = {
							key: t,
							el: o,
							meta: c
						}, u = i.add(l), d = c();
						if (d.pinned) s.add(t);
						else {
							let e = a.get(t);
							d.label !== void 0 && e?.label !== d.label && f++, a.set(t, {
								...e,
								label: d.label ?? e?.label ?? "",
								value: d.value,
								keywords: d.keywords,
								group: d.group
							});
						}
						return queueMicrotask(() => {
							i.get(t) === l && l.el.isConnected && (y(t, l), l.el.parentNode && j?.observe(l.el.parentNode, { childList: !0 }));
						}), e.onRegister?.(t), function(t, i) {
							let a = () => n.get().highlighted === t && e.active();
							r() === "real" && a() && i.ownerDocument.activeElement !== i && queueMicrotask(() => {
								a() && i.isConnected && D(i, !0);
							});
						}(t, o), () => {
							i.get(t) === l && (u(), p++, s.delete(t), i.size() || j?.disconnect(), e.onRegister?.(t), queueMicrotask(() => function(t, a) {
								i.get(t) || _(t) || n.get().highlighted !== t || (n.set({ highlighted: null }), e.onHighlight?.(null, -1), r() === "real" && e.active() && A(a) && e.container?.()?.focus({ preventScroll: !0 }));
							}(t, o)));
						};
					},
					typing: () => o.active(),
					resetTyping: () => o.reset(),
					labelOf(e) {
						let t = _(e);
						if (t) return t.label;
						let n = i.get(e);
						return n ? y(e, n) : a.get(e)?.label;
					},
					valueOf(e) {
						let t = _(e);
						return t ? t.value : i.get(e)?.meta().value ?? a.get(e)?.value;
					},
					matches: function(e, t) {
						return x.set(e, t), !!h() || S(e, t);
					},
					listing(t) {
						let n = {}, r, o = !h() && e.query().trim() ? new Set(C().map((e) => e.key)) : void 0, s = (e, a, s) => {
							if (typeof n[e] == "string") return;
							let c = i.get(e), l = s ? a : c?.meta() ?? a, u = !o || o.has(e) || !c?.el.isConnected && S(e, l) ? "" : "-";
							l.index !== void 0 && (u += r ??= w().length), t && (u += t(e, l.value)), n[e] = u;
						};
						for (let [e, t] of x) s(e, t, !0);
						for (let [e, t] of a) s(e, t, !1);
						for (let e of h()?.flat ?? []) s(e.key, e, !1);
						for (let e of g()?.flat ?? []) s(e.key, e, !1);
						return n;
					},
					listingInputs: () => [
						e.items() ? s.size : p,
						e.items() ? 0 : f,
						e.query(),
						e.filter(),
						e.items(),
						e.emptyItems?.(),
						e.showEmpty?.(),
						e.rank?.()
					],
					selectable(e) {
						let t = [];
						for (let n of w()) n.pinned || n.disabled || (e === void 0 || (i.get(n.key)?.meta().group ?? n.group) === e) && t.push(n.key);
						return t;
					},
					count() {
						let e = 0;
						for (let t of w()) t.pinned || e++;
						return e;
					},
					groupMatches(e) {
						return h() ? !0 : i.list().some((t) => t.meta().group === e && S(t.key, t.meta()));
					},
					element: (e) => i.get(e)?.el,
					labelsVersion: () => f,
					remember(e, t, n, r) {
						let i = a.get(e), o = i?.keywords, s = i?.label === t && (!r || o?.length === r.length && r.every((e, t) => e === o[t]));
						i && s ? i.value !== n && a.set(e, {
							...i,
							value: n
						}) : (a.set(e, {
							...i,
							label: t,
							value: n,
							...r && { keywords: r }
						}), f++);
					}
				};
			}(e, Ss);
		}({
			store: n,
			focus: () => _() ? "virtual" : "real",
			items: () => n.get().items,
			emptyItems: () => r().emptyItems,
			showEmpty: () => n.get().searchable && n.get().mounted && !n.get().query.trim(),
			toKey: d,
			filter: () => n.get().searchable ? r().filter ?? "contains" : void 0,
			rank: () => typeof r().filter == "function",
			query: v,
			loop: () => r().loop ?? !0,
			skipDisabled: !0,
			active: () => n.get().open,
			onHighlight: (e, t, n) => r().onHighlight?.(e === null || fp(e) ? null : b.valueOf(e) ?? null, {
				index: t,
				event: n
			}),
			onLastReached: y.reached,
			container: () => i("list") ?? h(),
			scrollRoot: h,
			onRegister() {
				u || (u = !0, be(() => {
					u = !1, n.set({ mounts: n.get().mounts + 1 });
				}));
			}
		}), x = function(e) {
			let { store: t, options: n, listbox: r, toKey: i, onDestroy: a } = e, o, s = !1, c = !1, l = [], u, d, f = !1;
			a(m), ha({ store: t }, ["value", "initial"], (e, t, n) => {
				if (e.multiple === void 0 || e.multiple === t.multiple) return;
				let r = (t) => e.multiple ? yu(t) : Array.isArray(t) ? t[0] ?? null : t;
				return {
					initial: r(t.initial),
					...n.value === void 0 && { value: r(t.value) }
				};
			});
			function p(e) {
				let t = n(), { itemToValue: r } = t, a = u?.value === e ? u : void 0, s = o?.restoring === a ? o : void 0;
				if (s && s.value === e && s.options === t) return s;
				if (s && s.itemToValue === r && (Array.isArray(e) ? Sn(s.values, e) : s.value === e)) return s.value = e, s.options = t, s;
				let c = [...yu(e)], l = c.map((e, t) => a?.keys.get(t) ?? i(e));
				return o = {
					value: e,
					options: t,
					itemToValue: r,
					values: c,
					keys: l,
					set: new Set(l),
					restoring: a
				};
			}
			function m() {
				d?.(), d = u = void 0;
			}
			function h() {
				let e = u;
				if (!e) return;
				if (t.get().value !== e.value) return m();
				let n = [...yu(e.value)], i = new Map(e.keys);
				for (let [t, a] of e.keys) {
					let e = r.valueOf(a);
					e !== void 0 && (n[t] = e, i.delete(t));
				}
				if (i.size === e.keys.size) return;
				let a = Array.isArray(e.value) ? n : n[0];
				i.size ? u = {
					value: a,
					keys: i
				} : m(), f = !0;
				try {
					t.set({ value: a });
				} finally {
					f = !1;
				}
			}
			let g = () => p(t.get().value).values, _ = () => p(t.get().value).keys;
			function v(e, r) {
				let i = n().isItemEqualToValue;
				return i && r !== void 0 ? g().some((e) => i(r, e)) : p(t.get().value).set.has(e);
			}
			function y(e) {
				let t = n().itemToLabel;
				if (t) return t(e);
				let a = r.labelOf(i(e));
				return a === void 0 ? typeof e == "string" ? e : i(e) : a;
			}
			function b() {
				s || (s = !0, queueMicrotask(() => {
					s = !1, t.set({ labels: r.labelsVersion() });
				}));
			}
			return {
				values: g,
				keys: _,
				keysOf: (e) => p(e).keys,
				isSelected: v,
				labelOf: y,
				labels() {
					let e = g().map(y);
					return (e.length !== l.length || e.some((e, t) => e !== l[t])) && (l = e), l;
				},
				queueLabels: b,
				learn(e) {
					if (n().itemToLabel) return !1;
					let t = new Set(_().filter((e) => !r.element(e)));
					if (!t.size) return !1;
					let a = r.labelsVersion();
					for (let { value: n, label: a } of e(t)) r.remember(i(n), a, n);
					let o = r.labelsVersion() !== a;
					return o && c && b(), c = !0, o;
				},
				needsItems: (e) => _().filter((e) => r.labelOf(e) === void 0).length > 0 || e && _().length > 0,
				toggled(e, t) {
					return v(e, t) ? g().filter((t) => i(t) !== e) : [...g(), t];
				},
				without: (e) => g().filter((t) => i(t) !== e),
				empty: () => t.get().multiple ? [] : null,
				restore(e, n) {
					m();
					let i = [];
					try {
						let t = JSON.parse(e);
						Array.isArray(t) && (i = t);
					} catch {}
					let { multiple: a } = t.get();
					a || (i = i.slice(0, 1));
					let o = /* @__PURE__ */ new Map(), s = i.map((e, t) => {
						let n = r.valueOf(e);
						return n === void 0 && o.set(t, e), n ?? e;
					}), c = a ? s : s[0] ?? null;
					if (!o.size) return n(c);
					let l = {
						value: c,
						keys: o
					};
					if (u = l, n(c), u !== l) return;
					let f = t.get().value;
					if (!Sn(f, c)) return m();
					u = {
						value: f,
						keys: o
					}, d = t.subscribe(h);
				},
				stopRestoring: m,
				isFilling: () => f
			};
		}({
			store: n,
			options: r,
			listbox: b,
			toKey: d,
			onDestroy: e.onDestroy
		});
		{
			let e = n, t = b, r = {
				entry: (e, t) => x.isSelected(e, t) ? "s" : "",
				inputs: () => [n.get().value]
			}, i;
			ga({ store: e }, ["listing"], (e) => {
				let n = [...t.listingInputs(), ...r?.inputs() ?? []];
				if (!i || !Sn(n, i.inputs)) {
					let a = t.listing(r?.entry);
					i = {
						inputs: n,
						listing: function(e, t) {
							for (let n in e) if (e[n] !== t[n]) return !1;
							for (let n in t) if (typeof e[n] != "string") return !1;
							return !0;
						}(e.listing, a) ? e.listing : a
					};
				}
				return { listing: i.listing };
			}, { live: !1 });
		}
		let S = {}, C = (
		// node_modules/@ui-sdk/core/dist/foundation/popups/create-popup.js
		function(e, t) {
			let n = e, { store: r, element: i, options: a } = n, { preset: o } = t, s = t.slot ?? "content", c = t.trigger ?? "trigger", u = Eu(n), d = (e) => e !== void 0 && n.props(s, e) || td(n, s)[0]?.props || n.props(s) || {}, f = () => {
				if (y?.trigger) return y.trigger();
				let e = r.get().trigger;
				return e !== null && i(c, e) || i(c);
			}, m = null, h, g = () => {
				let e = r.get().trigger;
				if (y?.trigger || e === null || e === m) return f();
				let t = h ?? td(n, c).length <= 1;
				return i(c, e) ?? (t ? i(c) : void 0);
			}, _ = r.get().open;
			r.subscribe(() => {
				let { open: e, trigger: t } = r.get();
				e !== _ && (_ = e, e && (m = t !== null && !i(c, t) ? t : null, h = td(n, c).length <= 1));
			});
			let v = {
				label: n.label,
				role: t.role ?? o.role,
				store: r,
				options: a,
				onOptions: n.onOptions,
				onDestroy: n.onDestroy,
				element: i,
				parts: n.parts,
				preset: o,
				get popup() {
					return A;
				},
				get control() {
					return j;
				},
				triggerElement: f,
				triggerSlot: c,
				triggerDisabled: (e) => !!n.props(c, e)?.disabled,
				contentProps: d
			}, y = v.rules = t.rules?.(v), b = o.dismissal?.(a, y), x = o.presentation?.(v, b), S = o.press?.(v), C = o.group?.(v), w = o.hover?.(v, C), T = o.focus?.(v), E = o.triggerName?.(v);
			o.resetStyles?.prepare(n.label, s), o.placement?.prepare();
			function D(e, t) {
				if (o.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || o.modal) };
			}
			function O() {
				let e = D(a(), r.get());
				e && r.set(e);
			}
			function k(e, t) {
				y?.dismiss ? y.dismiss(e, t) : j.hide({
					reason: e,
					...t
				});
			}
			let A = function(e) {
				let t = function(e, t) {
					let n = { ...fl[e] };
					for (let e of Object.keys(ul)) {
						let r = t[e];
						r !== void 0 && Object.assign(n, { [e]: r });
					}
					return n;
				}(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, a, o, s, c, u, d = r.get().open ? "initial" : "imperative", f = t.focusOnMount && r.get().open, m = !1, h = !1, g = !1, _ = !0, v, y, b = r.get().open, x = () => void 0, S = [], C = e.returnTrigger ?? e.trigger, w, T, E, D, O = (t, n) => e.onOpenChangeComplete?.(t, n), k = (e) => e || !!a?.el && l;
				su({ store: r }, ["mounted"], (e) => k(e) === e ? { mounted: e } : void 0);
				function A(e) {
					v = e;
					let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
					y = t?.rangeCount && e.contains(t.anchorNode) ? lu(t) : void 0;
					let n = v && sc(v), r = n ? void 0 : cc();
					x = n?.returnTarget ?? (() => r);
				}
				let j = r.get().open;
				r.subscribe(() => {
					let { open: n } = r.get();
					if (n === j) return;
					if (j = n, n) {
						if (D?.(!0), e.onOpenChange?.(!0), s?.(), s = void 0, a) for (let e of [a.el, a.backdrop]) e && nu(e, !0);
						f = !0, m = !0, _ = !0;
						let t = l ? uo() : null;
						A(t && t !== t.ownerDocument.body ? t : void 0);
						let n = C();
						b = d === "imperative" || g && !!v && !sc(v) && !cc() && !(n && po(n, v));
						let o = !!a;
						r.set({ mounted: !0 }), i ? (o && V(), R()) : l || (m = !1, O(!0));
						return;
					}
					let h = t.movesFocus && _;
					_ = !0, f = !1, m = !1, d = "imperative", g = !1;
					let S = D?.(!1), w = a?.el;
					o && function(e) {
						Es.closed = e, setTimeout(() => {
							Es.closed === e && (Es.closed = void 0);
						});
					}(P());
					let T = x, E = y;
					if (y = void 0, !w || !l) {
						e.onOpenChange?.(!1, S), r.set({ mounted: !1 }), O(!1, S);
						return;
					}
					let k = uo(), M = e.trigger(), N = !k || k === w.ownerDocument.body || po(w, k) || !!o && oc(o, k) && !(M && po(M, k));
					e.onOpenChange?.(!1, S), i?.config.onClose?.();
					let F = Es.pushed ?? 0, L = [w, ...a?.backdrop ? [a.backdrop] : []], z = L.length, B = L.map((e) => (nu(e, !1), ru(e, () => {
						--z > 0 || (s = void 0, r.set({ mounted: !1 }), V(), O(!1, S));
					})));
					if (z > 0 && (s = () => B.forEach((e) => e())), c?.(), c = void 0, u?.(), u = void 0, !h || !N) return;
					if (h === !0) {
						I(w, T, !1, E);
						let e = uo();
						setTimeout(() => {
							e && !e.isConnected && uu() && !tc(F) && I(w, T);
						});
						return;
					}
					if (h === "unless-moved") {
						queueMicrotask(() => {
							let e = uo();
							e && e !== w.ownerDocument.body && !po(w, e) || tc(F) || I(w, T, !1, E);
						});
						return;
					}
					let H = () => {
						ee(), clearTimeout(te), setTimeout(() => {
							let e = uo();
							e && e !== w.ownerDocument.body || I(w, T, !1, E);
						});
					}, ee = p(window, "pointerup", H, { capture: !0 }), te = setTimeout(H, 1e3);
				});
				function M(t, n, r = x, i = !1) {
					let a = () => r(n, i), o = () => F(t, i);
					return b ? [
						() => v,
						a,
						C,
						o,
						e.trigger
					] : [
						C,
						() => v,
						a,
						o,
						e.trigger
					];
				}
				let N = !1;
				function P(e = cu, t = !1) {
					if (!N) {
						N = !0;
						try {
							return ou(M(a?.el, e, x, t), e);
						} finally {
							N = !1;
						}
					}
				}
				function F(e, t = !1) {
					let n = S[0]?.node;
					if (n?.isConnected && !e?.contains(n)) {
						for (let t of [...S.slice(1).map((e) => e.node), n.ownerDocument.body]) {
							let r = yl(t).filter((t) => !e?.contains(t)), i = r.find((e) => Y(n, e) && !n.contains(e)) ?? r.filter((e) => Y(e, n)).pop();
							if (i) return i;
						}
						return;
					}
					let r = S.findIndex((e, t) => !e.node.isConnected && S[t + 1]?.node.isConnected);
					if (r === -1) return;
					let { next: i, previous: a } = S[r], o = S[r + 1].node, s = (e) => !!e?.isConnected && e.parentNode === o, c = s(i) ? i.previousElementSibling === a : !i && (a ? s(a) && !a.nextElementSibling : !o.firstElementChild);
					if (t && !c) return;
					let l = (e, t) => e.contains(t) || Y(e, t), u = s(i) ? (e) => l(i, e) : s(a) ? (e) => Y(a, e) && !a.contains(e) : (e) => l(o, e);
					for (let { node: t } of S.slice(r + 1)) {
						let n = yl(t).filter((t) => !e?.contains(t)), r = s(a) ? n.filter((e) => !l(a, e) || a.contains(e)).pop() : void 0, i = n.find(u) ?? r ?? n[0];
						if (i) return i;
					}
				}
				function I(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
					if (a === "none") return;
					let o = (e) => {
						if (!cu(e) || t.contains(e)) return !1;
						let n = e.ownerDocument.getSelection(), r = i && e === v ? n?.rangeCount && e.contains(n.anchorNode) ? lu(n) : i : void 0;
						if (function(e) {
							il(), e.focus({ preventScroll: !0 });
						}(e), uo() !== e) return !1;
						if (r && e.contains(r.range.startContainer)) {
							let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
							r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
						}
						return !0;
					}, s = M(t, o, n, r);
					a !== "trigger" && s.unshift(() => function(e, t) {
						return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
					}(a, t.ownerDocument)), ou(s, o);
				}
				function L(e) {
					var n;
					if (!f || !a || !r.get().open || !t.movesFocus) return;
					f = !1;
					let i = d === "initial" && t.focusOnMount ? "auto" : (n = d) === "initial" || n === "hover" ? "none" : n === "touch" ? "popup" : "auto";
					if (i === "none") return;
					let o = () => {
						if (!a || !r.get().open) return;
						let t = i === "popup" ? a.el : e?.();
						t && (function(e) {
							il(), e.focus({ preventScroll: !0 });
						}(t), function(e) {
							e.localName === "input" && au.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
						}(t));
					};
					h ? requestAnimationFrame(() => {
						let e = uo();
						a && e && po(a.el, e) || o();
					}) : o();
				}
				function R() {
					if (!i || a) return;
					let { el: s, config: l } = i;
					a = {
						el: s,
						cleanup: () => {},
						backdrop: l.backdrop?.()
					}, a.cleanup = function(i, s) {
						let l = [], h = e.trigger(), g = s.host?.() ?? i;
						if (d === "initial" && !v) {
							let e = uo();
							A(e && e !== e.ownerDocument.body && !po(i, e) ? e : void 0);
						}
						i.removeAttribute("hidden"), g.removeAttribute("hidden");
						let _ = a?.backdrop;
						if (_) {
							let e = z(_, s.inline);
							l.push(() => {
								e(), B(_);
							});
						}
						if (!s.inline) {
							g.setAttribute("popover", "manual");
							try {
								g.showPopover();
							} catch {}
						}
						if (s.position && e.position) {
							let t = e.position(() => s.anchor?.() ?? e.trigger(), i, s.position);
							w = t.place, T = t.follow, l.push(t, () => w = T = void 0), s.rendered && l.push(s.rendered(t.follow));
						}
						s.inline || lo() || g.style.zIndex || (g.style.zIndex = "2147483000"), l.push(Sl(i, m ? () => {
							m = !1, O(!0);
						} : void 0)), al();
						let y = e.modal(), b = t.blur, x = e.persistent?.() ?? [], D = C() ?? (!h && v?.isConnected ? v : void 0);
						(D || !h) && (S = []);
						for (let e = D ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) S.push({
							node: e,
							next: e.nextElementSibling,
							previous: e.previousElementSibling
						});
						let k = {
							parent: e.parent?.() ?? (h && sc(h)),
							active: () => r.get().open,
							exiting: () => !r.get().open && r.get().mounted,
							modal: y.consumeOutsidePress,
							blocking: typeof t.blocking == "function" ? t.blocking(y) : t.blocking,
							outsidePress: t.outsidePress,
							shield: t.shield,
							component: e.owner?.component,
							id: e.owner?.id,
							el: i,
							contains: (t, n) => i.contains(t) && !(t === i && n && "clientX" in n && du({
								x: n.clientX,
								y: n.clientY
							}, i.getBoundingClientRect())) || x.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
							overBackdrop: (e, t) => !!a?.backdrop && !du({
								x: e,
								y: t
							}, a.backdrop.getBoundingClientRect()) && du({
								x: e,
								y: t
							}, i.getBoundingClientRect()),
							returnTarget: P,
							onOutsidePress: (t) => {
								var n;
								let r = t.composedPath()[0];
								e.close("outside-press", {
									event: t,
									focus: (n = {
										type: t.type,
										focusable: !!r?.closest?.("a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]"),
										consumed: y.consumeOutsidePress
									}).focusable && !n.consumed ? !1 : n.type !== "pointerdown" || "later"
								});
							},
							onEscape: (t) => {
								t.preventDefault(), e.onEscape ? e.onEscape(t) : e.close("escape-key", {
									event: t,
									focus: !0
								});
							},
							onBlur: b === "never" ? void 0 : b === "always" ? (t) => e.close("window-blur", {
								event: t,
								focus: !1
							}) : ((t) => setTimeout(() => {
								let n = fu(i) ?? i.ownerDocument.activeElement;
								n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
									event: t,
									focus: !1
								});
							}))
						};
						o = k, pu.set(k, [i, ..._ ? [_] : []]), l.push(dc(k)), hu.set(k, {
							inside: (e) => e.contains(i) || !!h && e.contains(h),
							again: () => {
								let e = uo();
								V();
								for (let e of [g, _]) try {
									e?.hidePopover();
								} catch {}
								R(), e && e !== uo() && e.focus({ preventScroll: !0 });
							}
						}), y.inertAndLock && mu.add(k);
						for (let t of [e.onShow, s.onShow]) {
							let e = t?.(k);
							e && l.push(e);
						}
						let j, M, N, F = () => {
							let e = [
								i,
								...a?.backdrop ? [a.backdrop] : [],
								...x
							];
							h && t.keepTrigger && e.push(h);
							for (let t of rc()) t !== k && gu(t, k) && e.push(...pu.get(t) ?? []);
							j = pc(i.ownerDocument, i);
							let n = function(e) {
								let t = e, n = yc(t), r = !1, i = (e) => {
									let r = n;
									t = e, n = yc(e), r();
								};
								return Object.assign(() => {
									r || (r = !0, n());
								}, { keep(e) {
									return r ? () => {} : (i([...t, e]), () => {
										r || i(t.filter((t) => t !== e));
									});
								} });
							}(e);
							k.keep = n.keep, c = M = n;
						}, I = () => {
							N?.(), M?.(), j?.(), c === M && (c = void 0), M = j = k.keep = void 0;
						};
						y.inertAndLock && (N = te(() => {
							if (N = void 0, !r.get().open) return;
							let e = uo();
							F(), n() === "trap" && e && !cu(e) && (f = !0, L(s.initialFocus));
						})), E = () => {
							let n = e.modal();
							k.modal = n.consumeOutsidePress, k.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? mu.add(k) : mu.delete(k), n.inertAndLock && !y.inertAndLock && r.get().open ? F() : !n.inertAndLock && y.inertAndLock && I(), y = n;
						}, l.push(I, () => E = void 0);
						let H = new Set(rc());
						for (let e = k.parent; e; e = e.parent) H.add(e);
						H.delete(k);
						for (let e of H) if (e.keep && gu(k, e)) for (let t of [i, ..._ ? [_] : []]) l.push(e.keep(t));
						if (n() === "flow" && t.dismissOnFocusLoss) {
							let t;
							l.push(p(i.ownerDocument, "mousedown", (e) => {
								t = e, setTimeout(() => {
									t === e && (t = void 0);
								});
							}, { capture: !0 }), p(i.ownerDocument, "focusin", (n) => {
								let a = fu(i) ?? n.target;
								r.get().open && !oc(k, a) && (t && k.contains(a, t) || e.close("focus-out", {
									event: n,
									focus: !1
								}));
							}));
						}
						if (l.push(function(e, t) {
							let n = e.ownerDocument, r, i = [], a = () => {
								i.forEach((e) => e.remove()), i = [], r = void 0;
							}, o = () => {
								let e = n.createElement("span");
								return e.tabIndex = 0, e.setAttribute("aria-hidden", "true"), e.style.cssText = "position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none", e;
							}, s = () => {
								let a = n.activeElement;
								!i.length && t() && a instanceof HTMLIFrameElement && e.contains(a) && (r = a, i = [o(), o()], a.before(i[0]), a.after(i[1]));
							}, c = () => {
								s(), setTimeout(s);
							}, l = p(n.defaultView ?? window, "blur", c), u = p(n, "focusout", c), d = p(n, "focusin", (t) => {
								let n = i.indexOf(t.target), o = r;
								if (a(), n < 0 || !o) return;
								let s = yl(e), c = n === 0 ? -1 : 1;
								(s.at((s.indexOf(o) + c) % s.length) ?? e).focus({ preventScroll: !0 });
							});
							return () => {
								l(), u(), d(), a();
							};
						}(i, () => n() === "trap")), t.closeWatcher) {
							let t = function(e) {
								let t = globalThis.CloseWatcher;
								if (!t || !/Android/.test(navigator.userAgent)) return;
								let n;
								try {
									n = new t();
								} catch {
									return;
								}
								return n.addEventListener("close", (t) => {
									performance.now() - (Es.escapeAt ?? -1e400) < 100 || e(t);
								}), () => n?.destroy();
							}((t) => e.close("back", {
								event: t,
								focus: !0
							}));
							t && (u = t, l.push(() => {
								t(), u === t && (u = void 0);
							}));
						}
						let ee = (t) => {
							let n = t.target, r = t.submitter;
							(r?.getAttribute("formmethod") ?? n.getAttribute("method"))?.toLowerCase() === "dialog" && sc(n) === k && (t.preventDefault(), e.close("close-press", {
								event: t,
								focus: !0,
								returnValue: r?.value || void 0
							}));
						};
						i.addEventListener("submit", ee), l.push(() => i.removeEventListener("submit", ee)), r.get().open && !f && n() === "trap" && uu() && (f = !0);
						for (let e of rc()) {
							let t = hu.get(e);
							e !== k && t?.inside(i) && t.again();
						}
						return queueMicrotask(() => L(s.initialFocus)), () => {
							if (l.forEach((e) => e()), o === k && (o = void 0), !r.get().mounted && !s.inline) try {
								g.hidePopover();
							} catch {}
						};
					}(s, l);
				}
				function z(e, t = !1) {
					if (e.removeAttribute("hidden"), t) return Sl(e);
					e.setAttribute("popover", "manual");
					try {
						e.showPopover();
					} catch {}
					return !lo() && !e.style.zIndex && (e.style.zIndex = "2147483000"), Sl(e);
				}
				function B(e) {
					if (!r.get().mounted) try {
						e.hidePopover();
					} catch {}
				}
				function V() {
					if (!a) return;
					let { cleanup: e } = a;
					a = void 0, e();
				}
				return {
					bind(n, o = {}) {
						let s = !1, c = ml(n), l = () => {
							i = {
								el: n,
								config: o
							}, r.get().mounted && (a && a.el !== n && V(), R());
						};
						return n.isConnected ? l() : queueMicrotask(() => {
							!s && n.isConnected && l();
						}), () => {
							s = !0;
							let o = e.finalFocus?.() ?? "trigger";
							if (c(), i?.el === n && (i = void 0, a?.el === n)) {
								let e = uo(), a = r.get().open && t.movesFocus && (!e || e === n.ownerDocument.body || po(n, e)), s = x;
								if (V(), a) {
									let e = y;
									y = void 0, queueMicrotask(() => {
										!i && !n.isConnected && uu() && I(n, s, !0, e, o);
									});
								}
							}
						};
					},
					keydown: function(t) {
						if (t.key === "Escape" && o) return function(e, t) {
							uc(lc(e), t, e);
						}(o, t);
						let r = a?.el;
						if (t.key !== "Tab" || !r) return;
						let i = n();
						if (i === "native") return;
						if (i === "close") return e.close("focus-out", {
							event: t,
							focus: !1
						});
						let s = yl(r), c = bl(r), l = c[0], u = c.at(-1), d = uo(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? function(e, t) {
							let n = (e) => {
								for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
								return !1;
							};
							return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
						}(s, r) : [];
						if (m.length) {
							let e = [...m, ...s.filter((e) => !m.includes(e))], n = e.indexOf(d), i = d === r ? e.at(t.shiftKey ? -1 : 0) : e.at((n + (t.shiftKey ? -1 : 1)) % e.length), a = m.includes(d) || !!i && m.includes(i), o = d?.shadowRoot, c = !t.shiftKey && !!o && yl(o).length > 0;
							if (d !== r && (n < 0 || !a || c)) return;
							t.preventDefault(), i?.focus({ preventScroll: !0 });
							return;
						}
						if (i === "trap") {
							if (t.shiftKey ? f : p) {
								t.preventDefault(), ((t.shiftKey ? u : l) ?? r).focus({ preventScroll: !0 });
								return;
							}
							let e = s.indexOf(d), n = e < 0 ? void 0 : s[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? vl(n) : [];
							i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
							return;
						}
						let h = e.trigger();
						if (h) {
							if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
							else if (!t.shiftKey && p) {
								let e = function(e, t) {
									return yl((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && Y(e, n));
								}(h, r);
								if (!e) return;
								t.preventDefault(), e.focus();
							}
						}
					},
					triggerKeydown(e) {
						let t = a?.el;
						e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (bl(t)[0] ?? t).focus({ preventScroll: !0 }));
					},
					opening(e, t) {
						d = e, h = t?.type === "pointerdown", g = t?.type === "keydown";
					},
					opener: () => d,
					observe(e) {
						D = e;
					},
					requestClose: (t, n) => e.close(t, {
						event: n,
						focus: !0
					}),
					returnFocus(e) {
						_ = e;
					},
					initialFocus: L,
					place: () => w?.(),
					checkPlacement: () => T?.(),
					updateModal: () => E?.(),
					layer: () => o,
					element: () => a?.el,
					mountedAs: k,
					backdrop(e) {
						if (!a || a.backdrop === e) return () => {};
						let { el: t } = a, n = i?.config.host?.() ?? t, r = !!i?.config.inline;
						a.backdrop = e;
						let s = z(e, r), c = uo();
						if (!r) try {
							n.hidePopover(), n.showPopover();
						} catch {}
						c && c !== uo() && c.focus({ preventScroll: !0 });
						let l = o?.keep?.(e);
						return () => {
							l?.(), s(), a?.backdrop === e && (a.backdrop = void 0), B(e);
						};
					}
				};
			}({
				...t.behavior,
				preset: o.behavior,
				position: o.placement?.position,
				owner: {
					component: n.label,
					id: n.id
				},
				store: r,
				trigger: f,
				returnTrigger: g,
				contains: (e, t) => y?.contains ? y.contains(e, t) : !!f()?.contains(e) || !!S?.contains(e, t),
				close: k,
				modal: () => {
					var e;
					return y?.modal?.() ?? (e = r.get().modal, {
						consumeOutsidePress: e === !0 || e === "pointer",
						trapFocus: e === !0 || e === "trap-focus",
						inertAndLock: e === !0
					});
				},
				parent: () => y?.parent?.(),
				persistent: () => y?.persistent?.() ?? [],
				finalFocus: () => d().finalFocus,
				onEscape: (e) => y?.onEscape ? y.onEscape(e) : k("escape-key", {
					event: e,
					focus: !0
				}),
				onShow: (e) => y?.onShow?.(e),
				onOpenChange(e, t) {
					y?.onOpenChange?.(e, t), C?.change(e), e ? (x?.open(), O()) : (w?.clear(), T?.clear());
				},
				onOpenChangeComplete(e, t) {
					y?.onOpenChangeComplete?.(e, t), a().onOpenChangeComplete?.(e);
				}
			}), j = function(e) {
				let { popup: t, store: n, rules: r = {} } = e, i = "imperative", a, o, s;
				t.observe((e) => {
					let t = e ? void 0 : o ?? {
						reason: i,
						source: "programmatic"
					};
					if (o = void 0, t) return a?.resolve(t), a = void 0, t;
				}), e.onDestroy(() => {
					a?.resolve({
						reason: "unmount",
						source: "programmatic"
					}), a = void 0;
				});
				function c(e) {
					if (!a) {
						let e;
						a = {
							promise: rd(new Promise((t) => e = t)),
							resolve: e
						};
					}
					if (e && !e.aborted) {
						let n = () => t.requestClose("imperative");
						e.addEventListener("abort", n, { once: !0 }), a.promise.then(() => e.removeEventListener("abort", n));
					}
					return a.promise;
				}
				function l(e = {}, t) {
					return u(e, t).result;
				}
				function u(a, o) {
					let { event: l, signal: u } = a;
					if (u?.aborted) return {
						opened: !1,
						result: ad(i)
					};
					let d = a.reason ?? (l ? "trigger-press" : i), f = o ?? d, p = {
						...a,
						reason: f,
						payloadReason: d
					}, m = !1, h = (n = a.by ?? "imperative") => {
						s = a.anchor;
						let r = e.payload?.opening(a.trigger, a.payload, {
							reason: d,
							event: l
						});
						return t.opening(n, l), (m = e.change(!0, {
							reason: f,
							event: l
						})) || r?.(), m;
					};
					return n.get().open ? (t.opener() === "hover" && a.by !== "hover" && t.opening(a.by ?? "imperative", l), a.trigger === void 0 && e.payload?.reopening(a, { reason: d }) && a.anchor && (s = a.anchor), r.reopen?.(p, h), {
						opened: m,
						result: c(u)
					}) : (r.open ? r.open(p, h) : h(), {
						opened: m,
						result: m ? c(u) : ad(f, l)
					});
				}
				function d(a = {}) {
					if (!n.get().open) return !1;
					let { event: s, returnValue: c } = a, l = a.reason ?? i;
					if (e.dismissal && !e.dismissal.allows(l, s)) return !1;
					let u = !1, d = () => {
						o = {
							reason: l,
							source: wu(l, s),
							returnValue: c
						}, t.returnFocus(a.focus ?? e.returnFocus ?? !0);
						let n = e.change(!1, {
							reason: l,
							event: s,
							...c !== void 0 && { returnValue: c }
						});
						return n || (t.returnFocus(!0), o = void 0), u = n, n;
					};
					return r.close ? r.close({
						...a,
						reason: l
					}, d) : d(), u;
				}
				let f = (e, t) => u({
					reason: i,
					event: t
				}, e).opened;
				return {
					api: {
						isOpen: () => n.get().open,
						setOpen: (e, { reason: t, event: n } = {}) => e ? f(t, n) : d({
							reason: t,
							event: n
						}),
						open: (e = {}) => l({
							...e,
							reason: e.reason ?? i
						}),
						close: ({ reason: e, event: t, returnValue: n } = {}) => d({
							reason: e,
							event: t,
							returnValue: n
						}),
						toggle: ({ reason: e, event: t } = {}) => n.get().open ? d({
							reason: e,
							event: t
						}) : f(e, t)
					},
					show: l,
					attempt: u,
					hide: d,
					takeOver: function({ trigger: t, payload: n, anchor: r, reason: i, event: a }) {
						s = r, e.payload?.handOver(t, n, {
							reason: i,
							event: a
						});
					},
					result: c,
					anchor: () => s
				};
			}({
				dismissal: b,
				popup: A,
				store: r,
				payload: o.payload?.(r, (e, t) => u("payload", e, t)),
				change: (e, t) => u("open", e, {
					...t,
					...y?.details?.()
				}),
				onDestroy: n.onDestroy,
				get returnFocus() {
					return y?.returnFocus;
				},
				rules: {
					open(e, t) {
						w?.clear(), C?.opening(e.event), y?.open ? y.open(e, t) : t();
					},
					reopen(e) {
						if (w?.clear(), y?.reopen) return y.reopen(e);
						let { trigger: t, payload: n, payloadReason: i, event: a } = e;
						t !== void 0 && t !== r.get().trigger && j.takeOver({
							trigger: t,
							payload: n,
							reason: i,
							event: a
						});
					},
					close: (e, t) => y?.close ? y.close(e, t) : t()
				}
			});
			O(), ha(n, ["modal"], (e, t, n) => D(n, {
				...t,
				...e
			}));
			let M = r.get().modal;
			r.subscribe(() => {
				let { modal: e } = r.get();
				e !== M && (M = e, A.updateModal());
			});
			let N = {
				dismissal: b,
				presentation: x,
				press: S,
				group: C,
				hover: w,
				focus: T,
				triggerName: E,
				rules: y
			};
			return {
				...j.api,
				getPayload: () => r.get().payload,
				focus: () => f()?.focus(),
				internal: Object.assign(v, N)
			};
		})(e, {
			preset: xf,
			rules: () => ({
				dismiss(e, { event: t, focus: n }) {
					if (e === "focus-out") return f()?.focus({ preventScroll: !0 }), O({
						reason: e,
						event: t,
						focus: !1
					});
					O({
						reason: e,
						event: t,
						focus: n
					});
				},
				onOpenChange(e) {
					e || (s = void 0, b.resetTyping(), n.set({ highlighted: null }));
				},
				onOpenChangeComplete(e, t) {
					t && (n.set({ focusInList: !1 }), n.get().query && A("", t.reason));
				},
				onShow() {
					n.get().presentation === "sheet" && queueMicrotask(k);
					let e = i("content");
					if (e) return ll(e, ((e) => e === "pointer" || e === "touch" ? "pointer" : "keyboard")(c), () => n.get().virtualFocus ? [f()] : []);
				},
				open(e, t) {
					let { event: r, by: i } = e;
					if (Z(n.get())) return;
					o = e.focus ?? "selected";
					let a = ((e) => !!e && Te(e) && cl(e) === "virtual")(r);
					n.set({ focusInList: a }), c = a ? "keyboard" : i ?? ((e) => e ? iu[cl(e)] : "imperative")(r), t(c);
				}
			})
		}), { control: w, popup: T } = C.internal, E = C.internal.presentation, { show: D, hide: O } = w;
		function k() {
			let e = b.entries().find((e) => x.isSelected(e.key, e.value)), t = e && b.element(e.key);
			t && vs(t, h());
		}
		function A(e, t, r) {
			if (!a("query", e, {
				reason: t,
				event: r
			})) return !1;
			if (!n.get().open) return !0;
			let i = b.firstEnabled() ?? null;
			return n.get().highlighted !== i && b.highlight(i, {
				focus: !1,
				event: r
			}), !0;
		}
		let j = () => {
			let e = i("root");
			return ft(e) ? e : i("form-input");
		};
		function M(e, { reason: t = "imperative", event: r } = {}) {
			let i = n.get();
			if (t !== "reset" && (Z(i) || i.readOnly)) return !1;
			x.stopRestoring();
			let o = a("value", e, {
				reason: t,
				event: r
			});
			return o && t !== "reset" && t !== "restore" && Ct(j()), o;
		}
		function N(e, t) {
			let r = n.get();
			if (fp(e)) {
				!Z(r) && !r.readOnly && S.choose?.(e, t);
				return;
			}
			let i = b.find(e);
			!i || b.disabled(i) || Z(r) || r.readOnly || (b.remember(e, i.label, i.value), r.multiple ? M(x.toggled(e, i.value), {
				reason: "item-press",
				event: t
			}) : (M(i.value, {
				reason: "item-press",
				event: t
			}), O({
				reason: "item-press",
				event: t
			})));
		}
		function P() {
			n.get().prepared || n.set({ prepared: !0 });
		}
		let F = im({
			store: n,
			listbox: b,
			selection: x,
			show: D,
			hide: O,
			choose: N,
			setValue: M,
			prepare: P,
			searchElement: g,
			popupKeyDown: (e) => T.keydown(e)
		});
		lp({
			store: n,
			query: v,
			count: () => b.count(),
			loading: () => n.get().status === "loading",
			shown: () => n.get().open && n.get().searchable,
			silent: () => td(e, "status").length > 0,
			announcement: () => r().announcement
		});
		let I = n.get().value;
		return n.subscribe(() => {
			let { value: e, items: t, prepared: i } = n.get();
			e !== I && (I = e, i || t || r().itemToLabel || x.needsItems(!1) && n.set({ prepared: !0 }));
		}), {
			id: t,
			...C,
			getValue: () => n.get().value,
			setValue: (e, { reason: t, event: n } = {}) => M(e, {
				reason: t,
				event: n
			}),
			clear: ({ reason: e, event: t } = {}) => M(x.empty(), {
				reason: e,
				event: t
			}),
			getQuery: () => n.get().query,
			setQuery: (e, { reason: t = "imperative", event: n } = {}) => A(e, t, n),
			focus: () => m(),
			internal: {
				focusTrigger: m,
				options: r,
				listbox: b,
				selection: x,
				hooks: S,
				store: n,
				get icons() {
					return S.icons;
				},
				changeValue: M,
				popup: T,
				presentation: E,
				show: D,
				hide: O,
				choose: N,
				hasValueIcon: () => e.props("value-icon") !== void 0,
				prepare: P,
				initialFocus: function() {
					let e = b.entries().filter((e) => !e.pinned && !b.disabled(e)), t = e.find((e) => x.isSelected(e.key, e.value)), r = o === "last" ? e.at(-1) : o === "first" ? e[0] : t ?? e[0];
					return o = "selected", r && b.highlight(r.key, { focus: !1 }), _() ? g() ?? (n.get().virtualFocus ? f() : void 0) ?? h() : r ? b.element(r.key) ?? h() : h();
				},
				loadMore: y,
				searchElement: g,
				filterQuery: v,
				matchQuery: v,
				matchMode: () => {
					var e = r().filter ?? "contains";
					return e === "contains" || e === "startsWith" || e === "fuzzy" ? e : void 0;
				},
				typed: (e) => A(e.target.value, "input-change", e),
				hover(e, t) {
					let { open: r, highlighted: i } = n.get();
					if (t.pointerType === "touch" || !r || b.isItemDisabled(e)) return;
					let a = b.element(e), o = _() || a?.ownerDocument.activeElement === a;
					i === e && o || b.highlight(e, { event: t });
				},
				isEmpty: (e) => (!!e.items || e.settled) && b.count() === 0,
				itemCount: () => b.count(),
				activeDescendant(e) {
					let { highlighted: n } = e;
					if (e.open && !e.focusInList && n !== null && b.element(n)?.isConnected) return function(e, t) {
						return t.startsWith("\0") ? `${e}-${t.slice(1).replace(/[^\w-]/g, "-")}` : `${e}-option-${Ts(t)}`;
					}(t, n);
				},
				alignedAnchor: function(e) {
					let t = f();
					if (!t || T.opener() === "touch") return null;
					let n = b.entries().find((e) => x.isSelected(e.key, e.value)), r = n && b.element(n.key);
					if (!r) return null;
					let i = t.getBoundingClientRect(), a = e.getBoundingClientRect(), o = r.getBoundingClientRect();
					s ??= o.top - a.top + o.height / 2;
					let c = i.top + i.height / 2 - s, l = e.ownerDocument.documentElement;
					return c < 8 || c + a.height > l.clientHeight - 8 ? null : { getBoundingClientRect: () => ({
						x: i.x,
						y: c,
						width: i.width,
						height: 0
					}) };
				},
				triggerElement: f,
				controlElement: f,
				formElement: j,
				onContentKeyDown: F.onContentKeyDown,
				onTriggerKeyDown: F.onTriggerKeyDown,
				pointerPress: F.pointerPress,
				consumePressClick: F.consumePressClick,
				keyOf: d,
				isSelected: x.isSelected,
				labels: x.labels,
				queueLabels: x.queueLabels,
				learnLabels: x.learn,
				serialized: x.keys,
				arrowElement: () => i("arrow"),
				itemProps: (t) => e.props("item", t),
				contentProps: (e) => C.internal.contentProps(e),
				adoptValue: (e) => n.set({ value: e }),
				reset() {
					ct(r().value, r().defaultValue) || M(n.get().initial, { reason: "reset" });
				},
				setFormDisabled(e) {
					n.set({ formDisabled: e });
				},
				autofill(e) {
					let t = e.toLowerCase(), r = b.entries().find((e) => e.key.toLowerCase() === t || e.label.toLowerCase() === t);
					r && !n.get().multiple && M(r.value, { reason: "item-press" });
				},
				restore(e) {
					x.restore(e, (e) => a("value", e, { reason: "restore" }));
				}
			}
		};
	},
	slots: (e) => ({
		root: e(np({ focusOnSelfClick: !0 })),
		label: e({
			attrs: (e, { id: t }) => ({
				id: `${t}-label`,
				...Ef(e)
			}),
			press: ({ api: e }) => e.focus(),
			bind: (e, { store: t }) => Su(t, "labeled")
		}),
		trigger: e({
			role: "combobox",
			focus: "native",
			keys: (e) => e.virtualFocus ? [
				...wf,
				"Home",
				"End",
				"Enter",
				" ",
				"Tab",
				"typeahead"
			] : [
				"ArrowDown",
				"ArrowUp",
				"Home",
				"End",
				"Enter",
				" ",
				"typeahead"
			],
			props: {
				disabled: "boolean",
				named: {
					kind: "boolean",
					from: "field"
				}
			},
			state: (e, { props: t }) => cm(e, t),
			attrs: (e, { id: t, props: n }) => {
				let { disabled: r, placeholder: i } = cm(e, n);
				return {
					id: `${t}-trigger`,
					type: "button",
					"aria-haspopup": "listbox",
					"aria-expanded": String(e.open),
					"aria-controls": e.mounted ? `${t}-${e.listed ? "list" : "content"}` : void 0,
					"aria-labelledby": e.labeled || e.labeled === null && !n.named ? `${t}-label` : void 0,
					"aria-readonly": e.readOnly ? "true" : void 0,
					"aria-required": e.required ? "true" : void 0,
					disabled: r ? "" : void 0,
					"data-placeholder": i ? "" : void 0,
					...ws(e.open),
					...Ef(e),
					"data-disabled": r ? "" : void 0
				};
			},
			direct: gp(["aria-labelledby"]),
			live: hp((e, { api: t }) => ({ "aria-activedescendant": e.virtualFocus && !e.searchable ? t.internal.activeDescendant(e) : void 0 })),
			on: {
				keydown: (e, { api: t, el: n }) => t.internal.onTriggerKeyDown(e, n),
				pointerdown(e, { api: t, el: n, props: r, store: i }) {
					e.button !== 0 || e.pointerType === "touch" || r.disabled || Z(i.get()) || t.internal.pointerPress(n, e);
				},
				pointerenter: (e, { api: t }) => t.internal.prepare(),
				focusin: (e, { api: t }) => t.internal.prepare()
			},
			press({ api: e, props: t, store: n }, r) {
				t.disabled || e.internal.consumePressClick() || (n.get().open ? e.internal.hide({
					reason: "trigger-press",
					event: r
				}) : e.internal.show({
					event: r,
					reason: "trigger-press"
				}));
			},
			bind(e, { api: t, id: n, store: r }) {
				(function(e, t) {
					xu(e, (n) => {
						n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
					});
				})(r, "labeled"), _o(e, (e) => r.set({ pageLocale: e })), !r.get().items && !t.internal.options().itemToLabel && queueMicrotask(() => t.internal.selection.needsItems(t.internal.hasValueIcon()) && t.internal.prepare());
			}
		}),
		value: e({
			props: {
				placeholder: "string",
				maxLabels: "number",
				getMoreLabel: "value",
				text: "boolean"
			},
			state: (e, { api: t, props: n }) => {
				let r = t.internal.selection.labels();
				return {
					value: e.value,
					label: vu(r, n, vo(e)),
					labels: r,
					placeholder: r.length === 0
				};
			},
			attrs: (e, { id: t }) => ({
				id: `${t}-value`,
				"data-placeholder": sm(e) ? void 0 : ""
			}),
			bind(e, { api: t, store: n, props: r }) {
				if (!r.text) return;
				let i = () => {
					let i = t.internal.selection.labels(), a = i.length ? vu(i, r, vo(n.get())) : r.placeholder ?? n.get().placeholder ?? "";
					e.textContent !== a && (e.textContent = a);
				};
				return i(), n.subscribe(i);
			}
		}),
		content: e({
			props: {
				side: "string",
				align: "string",
				sideOffset: "number",
				alignOffset: "number",
				collisionPadding: "number",
				arrowPadding: "number",
				container: "value",
				anchor: "string",
				alignItemWithTrigger: "boolean",
				keepMounted: "boolean"
			},
			connect: ml,
			state: um,
			present: (e, { props: t }) => e.mounted || !!t.keepMounted || e.prepared,
			role: (e) => e.listed ? void 0 : "listbox",
			roles: ["listbox"],
			keys: (e) => e.searchable && !e.focusInList ? [
				...wf,
				"Enter",
				"Tab"
			] : [
				...wf,
				"Home",
				"End",
				"Enter",
				" ",
				"Tab",
				"typeahead"
			],
			attrs: (e, { id: t, api: n }) => ({
				id: `${t}-content`,
				tabindex: "-1",
				hidden: e.mounted ? void 0 : "",
				...ws(e.open),
				"aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
				...e.listed ? void 0 : dm(e, t, n),
				"aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
				"data-presentation": e.presentation
			}),
			on: { keydown(e, { api: t, el: n }) {
				hl(n, e) && t.internal.onContentKeyDown(e);
			} },
			bind(e, t) {
				let { internal: n } = t.api;
				return (
				// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-popup.js
				function(e, t, n, r, i) {
					let { aligned: a } = i, o = !0;
					be(() => o && n.set({ settled: !0 }));
					let s = r.loadMore.bind(e), c = r.presentation.bind(e, {
						snapPoints: i.snapPoints,
						anchor: () => hf(e, r.contentProps(t).anchor, () => a?.() || i.anchor()),
						position: () => {
							let e = r.contentProps(t);
							return gf(a?.() ? {
								...e,
								side: "bottom",
								align: "start",
								sideOffset: 0
							} : e, { align: "start" }, r.arrowElement());
						},
						rendered: (e) => li(i.part, e),
						initialFocus: r.initialFocus
					});
					return () => {
						o = !1, s(), c(), n.set({ settled: !1 });
					};
				})(e, t.key, t.store, n, {
					part: t,
					anchor: n.triggerElement,
					aligned: () => !!n.contentProps(t.key).alignItemWithTrigger && n.alignedAnchor(e)
				});
			}
		}),
		viewport: e({ present: (e) => e.presentation === "sheet" }),
		list: e({
			role: "listbox",
			keys: { none: "The content around it handles them." },
			state: um,
			attrs: (e, { id: t, api: n }) => ({
				id: `${t}-list`,
				"aria-multiselectable": e.multiple ? "true" : void 0,
				...dm(e, t, n),
				"aria-busy": e.status === "loading" ? "true" : void 0
			}),
			bind: (e, { store: t }) => Su(t, "listed")
		}),
		input: e({
			role: "combobox",
			focus: "native",
			keys: { none: "The content around it handles them as they bubble from the field." },
			state: (e) => ({
				open: e.open,
				disabled: Z(e)
			}),
			attrs: (e, { id: t }) => ({
				id: `${t}-input`,
				type: "text",
				value: e.query,
				autocomplete: "off",
				autocapitalize: "none",
				spellcheck: "false",
				"aria-autocomplete": "list",
				"aria-expanded": String(e.open),
				"aria-controls": `${t}-list`,
				disabled: Z(e) ? "" : void 0
			}),
			live: hp((e, { api: t }) => ({ "aria-activedescendant": t.internal.activeDescendant(e) })),
			on: { input: (e, { api: t }) => t.internal.typed(e) },
			bind(e, { api: t, id: n, store: r }) {
				r.set({ searchable: !0 });
				let i = e, a = () => {
					i.value !== r.get().query && (i.value = r.get().query);
				};
				a();
				let o = r.subscribe(a);
				return () => {
					o(), queueMicrotask(() => !t.internal.searchElement() && r.set({ searchable: !1 }));
				};
			}
		}),
		item: e({
			role: "option",
			focus: (e) => om(e) ? "active-descendant" : "roving",
			props: {
				label: "string",
				disabled: "boolean",
				index: "number",
				value: "key",
				group: {
					kind: "string",
					from: "group.id"
				}
			},
			selects: lr({
				highlighted: ({ key: e }) => [e],
				listing: ({ key: e }) => [e],
				...fm
			}),
			state: (e, { key: t, props: n, api: r }) => lm(e, t, n, r),
			attrs: (e, { id: t, key: n, props: r, api: i }) => {
				let { selected: a, disabled: o } = lm(e, n, r, i);
				return {
					id: `${t}-option-${Ts(n)}`,
					tabindex: "-1",
					"aria-selected": String(a),
					"aria-disabled": o ? "true" : void 0,
					...function(e, t) {
						return e === void 0 ? {} : {
							"aria-posinset": String(e + 1),
							"aria-setsize": String(t.entries().length)
						};
					}(r.index, i.internal.listbox),
					hidden: i.internal.listbox.matches(n, r) ? void 0 : "",
					"data-selected": a ? "" : void 0,
					"data-disabled": o ? "" : void 0
				};
			},
			direct: gp(["hidden"]),
			live: hp((e, { key: t }) => ({ "data-highlighted": e.highlighted === t ? "" : void 0 })),
			on: {
				pointermove: (e, { api: t, key: n }) => t.internal.hover(n, e),
				pointerdown: (e, t) => om(t.store.get()) && mp(e, t),
				mousedown: (e, t) => om(t.store.get()) && mp(e, t)
			},
			press: ({ api: e, key: t }, n) => e.internal.choose(t, n),
			bind(e, t) {
				return tp(e, t);
			}
		}),
		"item-text": e(function() {
			let e = /* @__PURE__ */ new WeakMap(), t = (t, n, r) => {
				let { matchQuery: i, matchMode: a } = t.internal, o = a() ? i() : "", s = e.get(t);
				s || e.set(t, s = /* @__PURE__ */ new Map());
				let c = s.get(n);
				if (c && c.text === r && c.query === o) return c.state;
				let l = o.trim() ? function(e, t, n) {
					let r = Eo(t.trim());
					if (!r) return [];
					let i = Eo(e), a = i.indexOf(r);
					if (n === "startsWith") {
						let e = es(i);
						return i.startsWith(r, e) ? [{
							start: e,
							end: e + r.length
						}] : [];
					}
					if (a !== -1) {
						let e = n === "fuzzy" ? function(e, t, n) {
							for (let r = n; r !== -1; r = e.indexOf(t, r + 1)) if (ns(e, r)) return r;
							return n;
						}(i, r, a) : a;
						return [{
							start: e,
							end: e + r.length
						}];
					}
					return n === "fuzzy" ? function(e, t) {
						let n = [], r = 0;
						for (let i of t) {
							if (i === " ") continue;
							let t = e.indexOf(i, r);
							if (t === -1) return [];
							let a = n.at(-1);
							a && a.end === t ? a.end = t + 1 : n.push({
								start: t,
								end: t + 1
							}), r = t + 1;
						}
						return n;
					}(i, r) : [];
				}(r, o, a()) : [], u = l.length ? {
					segments: function(e, t) {
						if (!t.length) return [{
							text: e,
							match: !1
						}];
						let n = [], r = 0;
						for (let { start: i, end: a } of t) i > r && n.push({
							text: e.slice(r, i),
							match: !1
						}), n.push({
							text: e.slice(i, a),
							match: !0
						}), r = a;
						return r < e.length && n.push({
							text: e.slice(r),
							match: !1
						}), n;
					}(r, l),
					matched: !0
				} : c && !c.state.matched && c.text === r ? c.state : ((e) => ({
					segments: [{
						text: e,
						match: !1
					}],
					matched: !1
				}))(r);
				return s.set(n, {
					text: r,
					query: o,
					state: u
				}), u;
			};
			return {
				props: {
					text: "string",
					write: "boolean",
					id: "id"
				},
				state: (e, { api: n, key: r, props: i }) => t(n, r, i.text),
				attrs: (e, { api: n, key: r, props: i }) => ({ "data-matched": t(n, r, i.text).matched ? "" : void 0 }),
				bind(e, { api: n, key: r, props: i, store: a }) {
					if (!i.write) return;
					let o, s = () => {
						let a = t(n, r, i.text);
						a !== o && (o = a, e.replaceChildren(...a.segments.map(({ text: t, match: n }) => {
							if (!n) return t;
							let r = e.ownerDocument.createElement("mark");
							return r.textContent = t, r;
						})));
					};
					s();
					let c = a.subscribe(s);
					return () => {
						c(), e.textContent = i.text;
					};
				}
			};
		}()),
		"item-indicator": e({
			props: {
				item: {
					kind: "string",
					from: "item.value",
					required: !0
				},
				keepMounted: "boolean",
				id: "id"
			},
			present: (e, { props: t, api: n }) => !!t.keepMounted || n.internal.selection.isSelected(t.item),
			state: (e, { props: t, api: n }) => ({ selected: n.internal.selection.isSelected(t.item) }),
			attrs: (e, { props: t, api: n }) => ({
				"aria-hidden": "true",
				"data-selected": n.internal.selection.isSelected(t.item) ? "" : void 0
			}),
			bind: (e, { api: t, props: n }) => t.internal.selection.isSelected(n.item) ? Sl(e) : void 0
		}),
		group: e({
			props: { id: "id" },
			role: "group",
			attrs: (e, { id: t, key: n, api: r }) => ({
				"aria-labelledby": e.groupLabels.includes(n) ? `${t}-group-${Ts(n)}` : void 0,
				hidden: r.internal.listbox.groupMatches(n) ? void 0 : ""
			})
		}),
		"group-label": e({
			props: {
				id: {
					kind: "string",
					from: "group.id",
					required: !0
				},
				group: {
					kind: "string",
					from: "group.id",
					required: !0
				}
			},
			attrs: (e, { id: t, props: n }) => ({ id: `${t}-group-${Ts(n.group)}` }),
			bind: (e, { store: t, props: n }) => function(e, t, n) {
				let r = (n) => xu(e, (r) => {
					r[t] = n(r[t] ?? e.get()[t]);
				}), i = !0, a = !1;
				return r((e) => i ? (a = !0, [...e, n]) : e), () => {
					i = !1, r((e) => {
						if (!a) return e;
						let t = e.indexOf(n);
						return t === -1 ? e : e.filter((e, n) => n !== t);
					});
				};
			}(t, "groupLabels", n.group)
		}),
		separator: e({
			role: "none",
			attrs: (e, { api: t }) => ({
				"aria-hidden": "true",
				hidden: t.internal.filterQuery() && !e.items ? "" : void 0
			})
		}),
		empty: e(function() {
			let e = (e, t) => t.internal.isEmpty(e);
			return {
				props: { stash: "boolean" },
				state: (t, { api: n }) => ({
					loading: t.status === "loading",
					empty: e(t, n),
					query: t.query
				}),
				role: "status",
				attrs: (t, { api: n }) => ({
					"aria-live": "polite",
					"aria-atomic": "true",
					"data-empty": e(t, n) ? "" : void 0,
					"data-loading": t.status === "loading" ? "" : void 0
				}),
				bind(t, { api: n, store: r, props: i }) {
					if (i.stash) return function(e, t, n) {
						let r = e.ownerDocument.createDocumentFragment(), i = () => {
							t() && r.childNodes.length ? e.append(r) : !t() && e.childNodes.length && r.append(...Array.from(e.childNodes));
						};
						i();
						let a = n(i);
						return () => {
							a(), r.childNodes.length && e.append(r);
						};
					}(t, () => e(r.get(), n), r.subscribe);
				}
			};
		}()),
		status: e({
			state: (e, { api: t }) => ({
				status: e.status,
				loading: e.status === "loading",
				count: t.internal.itemCount()
			}),
			role: "status",
			attrs: (e) => ({
				"aria-live": "polite",
				"aria-atomic": "true",
				"data-loading": e.status === "loading" ? "" : void 0
			})
		}),
		clear: e({
			props: { keepMounted: "boolean" },
			present: (e, { props: t }) => !!t.keepMounted || sm(e) && !Tf(e),
			state: (e) => ({ disabled: Tf(e) }),
			attrs: (e) => ({
				type: "button",
				disabled: Z(e) ? "" : void 0,
				"data-disabled": Tf(e) ? "" : void 0
			}),
			press({ api: e }) {
				e.internal.focusTrigger({ preventScroll: !0 }), e.clear({ reason: "clear-press" });
			}
		}),
		arrow: e({
			state: (e) => ({ open: e.open }),
			attrs: (e) => ({
				"aria-hidden": "true",
				...ws(e.open)
			}),
			bind(e, { api: t }) {
				t.internal.popup.checkPlacement();
			}
		}),
		"form-input": e(function(e) {
			return {
				attrs: (t, { id: n, api: r }) => {
					let i = r.internal.selection.keysOf(t.value);
					return {
						id: `${n}-${e}`,
						name: t.multiple ? void 0 : t.name,
						value: t.multiple ? i.join(",") : i[0] ?? "",
						form: t.form,
						autocomplete: t.autoComplete,
						required: t.required ? "" : void 0,
						disabled: t.disabled ? "" : void 0,
						"aria-hidden": "true",
						tabindex: "-1",
						style: wt
					};
				},
				bind: (e, { api: t, store: n }) => rn(e, {
					value: () => {
						let e = t.internal.selection.keys();
						return n.get().multiple ? e.join(",") : e[0] ?? "";
					},
					subscribe: n.subscribe,
					focus: t.focus,
					autofill: t.internal.autofill,
					reset: t.internal.reset,
					disabled: t.internal.setFormDisabled
				})
			};
		}("form-input")),
		"value-input": e({
			props: { value: "string" },
			attrs: (e, { props: t }) => ({
				type: "hidden",
				name: e.name,
				value: t.value,
				form: e.form,
				disabled: Z(e) ? "" : void 0
			})
		})
	}),
	agent: {
		actions: [
			"setOpen",
			"setValue",
			"clear",
			"setQuery"
		],
		closed: !0
	}
});
// node_modules/@ui-sdk/react/dist/children.js
function dx(e, t) {
	for (let n of K.Children.toArray(e)) if (K.isValidElement(n) && (n.type === t || dx(n.props.children, t))) return !0;
	return !1;
}
var fx = K.createContext(null), px = fx.Provider, mx = /* @__PURE__ */ Symbol.for("ui-sdk.not-label"), 
// node_modules/@ui-sdk/react/dist/controller-target.js
hx = /* @__PURE__ */ new WeakMap();
function gx(e) {
	let t = hx.get(e);
	return t || hx.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var _x = () => () => {}, 
// node_modules/@ui-sdk/react/dist/popup.js
vx = K.createContext(void 0);
function yx({ element: e, container: t }) {
	let n = t || (l && !lo() ? document.body : null), [r] = K.useState(bx);
	K.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = K.cloneElement(e, { ref: ch(e.props.ref ?? null, r.track) }), a = t ? /* @__PURE__ */ $.jsx(vx.Provider, {
		value: t,
		children: i
	}) : i;
	return /* @__PURE__ */ $.jsxs($.Fragment, { children: [/* @__PURE__ */ $.jsx(xx, {
		tree: r,
		target: n
	}), n ? co.createPortal(a, n) : a] });
}
function bx() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(Sx);
		r.length && (n = () => r.forEach((e) => e()));
	}), a = (t) => {
		t instanceof HTMLElement && !e.includes(t) && (e = [...e.filter((e) => e.isConnected), t]);
	};
	return {
		track: a,
		placing(e) {
			r = e.lastChild;
		},
		placed(e) {
			if (e.lastChild === r) return;
			let n = r ? r.parentNode === e ? r.nextSibling : e.lastChild : e.firstChild;
			for (let e = n; e; e = e.nextSibling) a(e);
			t || i();
		},
		shown() {
			t = !0, n?.(), n = void 0;
		},
		hidden() {
			t = !1, i();
		}
	};
}
function xx({ tree: e, target: t }) {
	return K.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), K.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function Sx(e) {
	let t = e.ownerDocument;
	e.contains(t.activeElement) && t.activeElement.blur();
	for (let t of [e, ...e.querySelectorAll("[popover]")]) try {
		t.hidePopover();
	} catch {}
	let { style: n } = e;
	if (n.display === "none") return () => {};
	let r = n.getPropertyValue("display"), i = n.getPropertyPriority("display");
	return n.setProperty("display", "none", "important"), () => n.setProperty("display", r, i);
}
function Cx({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = function(e, t) {
		let n = K.useCallback((t) => {
			if (!e) return () => {};
			let { listeners: n } = gx(e);
			return n.add(t), () => {
				n.delete(t);
			};
		}, [e]);
		return K.useSyncExternalStore(e ? n : _x, () => e ? hx.get(e)?.value : void 0, () => void 0) ?? t;
	}(t, _g(e));
	return i ? t ? /* @__PURE__ */ $.jsx(gg, {
		handle: i,
		children: r
	}) : r : n();
}
// node_modules/@ui-sdk/react/dist/form-inputs.js
function wx({ handle: e }) {
	return vg(e, "form-input", {}, { render: ({ value: t, ...n }) => /* @__PURE__ */ $.jsxs($.Fragment, { children: [/* @__PURE__ */ $.jsx("textarea", {
		...n,
		defaultValue: t
	}), e.state.multiple && eg(e, () => e.api.internal.serialized()).map((t) => {
		let { value: n, ...r } = Th(e, "value-input", {
			id: t,
			value: t
		});
		return /* @__PURE__ */ $.jsx("input", {
			...r,
			defaultValue: n
		}, t);
	})] }) }, "textarea");
}
// node_modules/@ui-sdk/react/dist/list-items.js
function Tx({ items: e, parts: t, keyOf: n }) {
	let { Item: r, Group: i, GroupLabel: a, Separator: o } = t;
	return e.map((e, s) => {
		if (typeof e == "string") return /* @__PURE__ */ $.jsx(r, {
			value: e,
			children: e
		}, e);
		if ("type" in e && e.type === "separator") return /* @__PURE__ */ $.jsx(o, {}, `separator-${s}`);
		if ("type" in e && e.type === "group") return /* @__PURE__ */ $.jsxs(i, { children: [e.label && /* @__PURE__ */ $.jsx(a, { children: e.label }), /* @__PURE__ */ $.jsx(Tx, {
			items: e.items,
			parts: t,
			keyOf: n
		})] }, `group-${e.label ?? s}`);
		let { value: c, label: l, disabled: u, keywords: d } = e;
		return /* @__PURE__ */ $.jsx(r, {
			value: c,
			label: l,
			disabled: u,
			...d && { keywords: d },
			children: l
		}, n(c));
	});
}
// node_modules/@ui-sdk/react/dist/select.js
var Ex = yg(ux, {
	label: "div",
	input: "input",
	status: "div",
	item: "div",
	"item-indicator": "span",
	group: "div",
	"group-label": "div",
	separator: "div",
	clear: "button",
	arrow: "div"
}), e5 = K.createContext(void 0);
function t5() {
	return function(e) {
		let t = _g(e);
		if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
		return t;
	}(ux);
}
function n5({ children: e, container: t, ...n }) {
	let r = Cg(), i = yh(ux, {
		...n,
		name: n.name ?? r?.name,
		disabled: n.disabled || r?.disabled
	});
	(function(e, t) {
		K.useLayoutEffect(() => {
			if (!e) return;
			let n = gx(e);
			return n.value = t, n.listeners.forEach((e) => e()), () => {
				n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
			};
		}, [e, t]);
	})(n.controller, i), function(e, t, n) {
		e.learnLabels((r) => {
			let i = [], a = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(a).join("") : K.isValidElement(e) && !n.has(e.type) && !e.type[mx] && !e.props["aria-hidden"] ? a(e.props.children) : "", o = (t) => {
				if (Array.isArray(t)) return t.forEach(o);
				if (!K.isValidElement(t)) return;
				let { value: n, label: s, children: c } = t.props;
				if (n === void 0 || typeof t.type == "string" || !r.has(e.keyOf(n))) return o(c);
				let l = typeof s == "string" ? s : a(c).replace(/\s+/g, " ").trim();
				l && i.push({
					value: n,
					label: l
				});
			};
			return o(t), i;
		});
	}(i.api.internal, e, m5);
	let a = dx(e, l5), [o, s] = function(e) {
		let [t, n] = K.useState(0), r = K.useCallback(() => (n((e) => e + 1), () => n((e) => e - 1)), []);
		return [t > 0, e ? r : null];
	}(!!n.items && !a), c = o || a;
	return /* @__PURE__ */ $.jsx(gg, {
		handle: i,
		children: /* @__PURE__ */ $.jsxs(e5.Provider, {
			value: t,
			children: [
				/* @__PURE__ */ $.jsx(px, {
					value: s,
					children: e
				}),
				/* @__PURE__ */ $.jsx(px, {
					value: null,
					children: n.items && !c && /* @__PURE__ */ $.jsx(l5, {})
				}),
				/* @__PURE__ */ $.jsx(wx, { handle: i })
			]
		})
	});
}
var r5 = Ex.Label;
function i5({ disabled: e, controller: t, render: n, ...r }) {
	let i = Cg(r);
	return /* @__PURE__ */ $.jsx(Cx, {
		primitive: ux,
		controller: t,
		fallback: () => uh("button", {
			type: "button",
			disabled: e,
			...r
		}, Tg(i, "button", n), {
			open: !1,
			disabled: !!e,
			readOnly: !1,
			required: !1,
			placeholder: !0
		}),
		children: /* @__PURE__ */ $.jsx(a5, {
			field: i,
			disabled: e,
			render: n,
			...r
		})
	});
}
function a5({ field: e, disabled: t, render: n, children: r = /* @__PURE__ */ $.jsx(s5, {}), ...i }) {
	let a = {
		...i,
		children: r,
		render: Tg(e, "button", n)
	};
	return vg(ux, "trigger", {
		disabled: t,
		named: !!e || i["aria-labelledby"] != null
	}, a, "button");
}
var o5 = {
	value: null,
	label: "",
	labels: [],
	placeholder: !0
};
function s5({ placeholder: e, maxLabels: t, getMoreLabel: n, render: r, children: i, ...a }) {
	return _g(ux) ? /* @__PURE__ */ $.jsx(c5, {
		part: {
			placeholder: e,
			maxLabels: t,
			getMoreLabel: n
		},
		render: r,
		props: a,
		children: i
	}) : uh("span", {
		...a,
		children: i ?? e ?? null
	}, r, o5);
}
function c5({ part: e, render: t, props: n, children: r }) {
	let i = t5(), { placeholder: a } = e, o = (e) => typeof r == "function" ? r(e) : r ?? (e.placeholder ? a ?? i.state.placeholder ?? null : e.label);
	return vg(i, "value", e, {
		...n,
		children: o,
		render: t
	}, "span");
}
function l5({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, alignItemWithTrigger: s, keepMounted: c, container: l, render: u, children: d, ...f }) {
	{
		let e = K.useContext(fx);
		K.useLayoutEffect(() => e?.(), [e]);
	}
	let p = t5(), m = function(e) {
		let t = K.useContext(vx);
		return e ?? t;
	}(function(e, t) {
		let n = K.useContext(t);
		return e ?? n;
	}(l, e5)), h = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		alignItemWithTrigger: s,
		keepMounted: c
	}, g = (e) => typeof d == "function" ? d(e) : d ?? (e.items && p.state.items && /* @__PURE__ */ $.jsx(v5, { items: e.items })), _ = vg(p, "content", h, {
		...f,
		children: g,
		render: function(e, t) {
			return (n, r) => {
				let i = uh("div", n, t, r);
				return function(e, t, n) {
					let r = e.instance.part(t, n);
					return eg(e, (e) => ei(r, r.props, e));
				}(e, "viewport") ? /* @__PURE__ */ $.jsx("div", {
					...Th(e, "viewport", {}),
					children: i
				}) : i;
			};
		}(p, u)
	});
	return _ && function(e, t) {
		return /* @__PURE__ */ $.jsx(yx, {
			element: e,
			container: t
		});
	}(_, m);
}
function u5({ children: e = d5, ...t }) {
	return vg(ux, "list", {}, {
		...t,
		children: e
	});
}
var d5 = (e) => /* @__PURE__ */ $.jsx(v5, { items: e.items });
Ex.Input, Ex.Status;
var f5 = Ex.Item, p5 = Ex.ItemIndicator, m5 = /* @__PURE__ */ new Set([p5]), h5 = Ex.Group, g5 = Ex.GroupLabel, _5 = Ex.Separator;
Ex.Clear, Ex.Arrow;
function v5({ items: e }) {
	let t = t5();
	return /* @__PURE__ */ $.jsx(Tx, {
		items: e,
		parts: y5,
		keyOf: t.api.internal.keyOf
	});
}
var y5 = {
	Item: f5,
	Group: h5,
	GroupLabel: g5,
	Separator: _5
};
// src/components/liquid-glass/glass-select.tsx
function b5({ label: e, options: t, value: n, defaultValue: r, onValueChange: i, placeholder: a, disabled: o, name: s, tempo: c, className: l = "" }) {
	let u = p6({
		matchWidth: !0,
		tempo: c
	}), d = n === void 0 ? {} : { value: n }, f = r === void 0 ? {} : { defaultValue: r };
	return /* @__PURE__ */ $.jsxs(n5, {
		...d,
		...f,
		onValueChange: (e) => i?.(e ?? null),
		placeholder: a,
		disabled: o,
		name: s,
		children: [/* @__PURE__ */ $.jsxs("div", {
			className: `flex w-64 flex-col gap-2 ${l}`,
			children: [/* @__PURE__ */ $.jsx(r5, {
				className: "text-sm font-medium text-neutral-900 dark:text-white",
				children: e
			}), /* @__PURE__ */ $.jsxs(i5, {
				"data-glass-host": "",
				className: "flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
				children: [
					/* @__PURE__ */ $.jsx(f6, { popup: u }),
					/* @__PURE__ */ $.jsx(s5, {}),
					/* @__PURE__ */ $.jsx("svg", {
						"aria-hidden": !0,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: "size-4 shrink-0 opacity-60",
						children: /* @__PURE__ */ $.jsx("path", { d: "m6 9 6 6 6-6" })
					})
				]
			})]
		}), /* @__PURE__ */ $.jsxs(l5, {
			"data-glass-popup": "",
			"data-glass-skip": "",
			sideOffset: 12,
			className: "rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
			children: [/* @__PURE__ */ $.jsx(d6, { popup: u }), /* @__PURE__ */ $.jsx(u5, {
				className: "max-h-72 overflow-y-auto rounded-[18px] outline-none",
				children: t.map((e, t) => /* @__PURE__ */ $.jsx(f5, {
					value: e.value,
					disabled: e.disabled,
					style: { "--glass-i": t },
					className: "relative flex h-10 cursor-pointer items-center rounded-2xl px-3.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12",
					children: e.label
				}, e.value))
			})]
		})]
	});
}
// node_modules/@ui-sdk/core/dist/foundation/forms/toggle-control.js
function x5(e) {
	if (e !== null) return e === "indeterminate" ? "indeterminate" : e !== "false";
}
function S5(e) {
	let t = e.checked ?? e.defaultChecked ?? !1;
	return {
		checked: t,
		initial: t,
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		value: e.value ?? "on",
		form: e.form,
		formDisabled: !1
	};
}
function C5(e) {
	return {
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		value: e.value ?? "on",
		form: e.form,
		...e.defaultChecked === void 0 ? {} : { initial: e.defaultChecked },
		...e.checked === void 0 ? {} : { checked: e.checked }
	};
}
function w5({ store: e, element: t, options: n }, r, i) {
	let a = () => {
		let e = t("root");
		return ft(e) ? e : t("input");
	};
	function o(e, t) {
		let n = i?.owner();
		return i && n ? i.write(n, e, t) : r("checked", e, t);
	}
	function s(t, { reason: n = "imperative", event: r } = {}) {
		let i = e.get();
		if (Z(i) || i.readOnly) return !1;
		let s = o(t, {
			reason: n,
			event: r
		});
		return s && n !== "restore" && Ct(a()), s;
	}
	return {
		getChecked: () => e.get().checked,
		setChecked: (e, t) => s(e, t),
		toggle(t = {}) {
			return s(e.get().checked !== !0, t);
		},
		focus: () => t("root")?.focus(),
		form: () => ft(t("root"))?.form ?? t("input")?.form ?? i?.owner()?.formOwner(),
		internal: {
			restore(e) {
				o(e === "indeterminate" ? "indeterminate" : e === "true", { reason: "restore" });
			},
			reset() {
				i?.owner() || ct(n().checked, n().defaultChecked) || r("checked", e.get().initial, { reason: "reset" });
			},
			setFormDisabled(t) {
				e.set({ formDisabled: t });
			},
			root: () => t("root")
		}
	};
}
var T5 = (e) => e instanceof HTMLButtonElement, E5 = (e) => ({
	checked: e.checked === !0,
	disabled: Z(e),
	readOnly: e.readOnly,
	required: e.required
}), e7 = (e) => {
	var t;
	return {
		...(t = e.checked, {
			"data-checked": t === !0 ? "" : void 0,
			"data-unchecked": t === !1 ? "" : void 0,
			"data-indeterminate": t === "indeterminate" ? "" : void 0
		}),
		"data-disabled": Z(e) ? "" : void 0,
		"data-readonly": e.readOnly ? "" : void 0,
		"data-required": e.required ? "" : void 0
	};
};
function t7(e, t, n) {
	return {
		root: t({
			...e === "checkbox" ? { role: "checkbox" } : { role: "switch" },
			focus: "tab-stop",
			state: n,
			attrs: (e) => ({
				type: "button",
				"aria-checked": e.checked === "indeterminate" ? "mixed" : String(e.checked),
				"aria-readonly": e.readOnly ? "true" : void 0,
				"aria-required": e.required ? "true" : void 0,
				"aria-disabled": Z(e) ? "true" : void 0,
				disabled: e.disabled ? "" : void 0,
				tabindex: Z(e) ? void 0 : "0",
				...e7(e)
			}),
			press: ({ api: e }, t) => {
				t?.preventDefault(), e.toggle({
					reason: "press",
					event: t
				});
			},
			on: {
				keydown: (e, { api: t, el: n }) => {
					e.key === "Enter" ? (e.preventDefault(), e.repeat || St(t.form())) : e.key === " " && !T5(n) && e.preventDefault();
				},
				keyup: (e, { api: t, el: n }) => {
					e.key === " " && !T5(n) && t.toggle({
						reason: "press",
						event: e
					});
				}
			},
			bind: (e, { api: t, store: n }) => an(e, {
				value: () => n.get().checked === !0 && n.get().name !== void 0 ? n.get().value : null,
				state: () => String(n.get().checked),
				restore: t.internal.restore,
				valueMissing: () => n.get().required && n.get().checked !== !0,
				message: () => mt("checkbox"),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled,
				subscribe: n.subscribe
			})
		}),
		input: t({
			attrs: (e) => ({
				type: "checkbox",
				name: e.name,
				value: e.value,
				form: e.form,
				checked: e.initial === !0 ? "" : void 0,
				required: e.required ? "" : void 0,
				disabled: e.disabled ? "" : void 0,
				"aria-hidden": "true",
				tabindex: "-1",
				style: wt
			}),
			bind: (e, { api: t, store: n }) => nn(e, {
				checked: () => n.get().checked === !0,
				indeterminate: () => n.get().checked === "indeterminate",
				subscribe: n.subscribe,
				focus: t.focus,
				control: t.internal.root,
				activate: (e) => t.toggle({
					reason: "press",
					event: e
				}),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled
			})
		})
	};
}
// node_modules/@ui-sdk/core/dist/components/checkbox/checkbox.js
function n7(e) {
	let t = e.group?.();
	if (!t) return;
	let n = !!e.parent;
	return {
		checked: n ? t.parentChecked() : t.checked(e.value ?? "on"),
		name: n ? void 0 : e.name ?? t.name(),
		disabled: !!e.disabled || t.disabled(),
		readOnly: !!e.readOnly || t.readOnly(),
		form: e.form ?? t.form()
	};
}
var r7 = (e) => ({
	...E5(e),
	indeterminate: e.checked === "indeterminate"
}), i7 = /* @__PURE__ */ Ea({
	name: "checkbox",
	options: {
		checked: x5,
		defaultChecked: x5,
		onCheckedChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		value: "string",
		form: "string",
		controller: "value",
		parent: "boolean",
		group: "value"
	},
	state: (e) => {
		let t = n7(e);
		return {
			...S5(t ? {
				...e,
				...t
			} : e),
			exiting: !1,
			controls: void 0
		};
	},
	controlled: ["checked"],
	live: ["controls"],
	sync: function(e) {
		let t = n7(e);
		return t ? {
			...t,
			required: !!e.required,
			value: e.value ?? "on"
		} : C5(e);
	},
	api: function(e) {
		let { store: t, element: n, options: r } = e, i = Eu(e), a = () => r().group?.(), o = () => !!r().parent, s = w5(e, i, {
			owner: a,
			write(e, n, r) {
				let { reason: a, event: s } = r, c = {
					reason: a === "press" ? "item-press" : a,
					event: s
				};
				return (o() ? e.setAll(n === !0 && !e.allEnabledChecked(), c) : e.setChild(t.get().value, n === !0, c)) ? (i("checked", o() ? e.parentChecked() : e.checked(t.get().value), r), !0) : !1;
			}
		}), c = !1, l = (e, t) => t === !1 && e !== !1 && !!n("indicator");
		ha(e, ["exiting"], (e, t) => "checked" in e && e.checked !== t.checked ? { exiting: l(t.checked, e.checked) } : void 0);
		let u = t.get().checked;
		return t.subscribe(() => {
			let { checked: e } = t.get();
			if (e === u) return;
			let n = u;
			u = e, c = !0, t.set({ exiting: l(n, e) });
		}), {
			...s,
			isChanged: () => c,
			internal: {
				...s.internal,
				joinGroup(e) {
					let n = a();
					if (!n) return () => {};
					let i = () => {
						let { name: e, disabled: i, readOnly: a, form: s } = n7(r());
						t.set({
							checked: o() ? n.parentChecked() : n.checked(t.get().value),
							controls: o() && n.childIds() || void 0,
							name: e,
							disabled: i,
							readOnly: a,
							form: s
						});
					}, s = n.subscribe(i);
					if (i(), o()) return s;
					let c = () => n.register(t.get().value, e, () => Z(t.get())), l = c(), { value: u } = t.get(), d = Z(t.get()), f = t.subscribe(() => {
						let e = t.get();
						e.value === u ? Z(e) !== d && n.internal.refreshChildren() : (u = e.value, l(), l = c()), d = Z(e);
					});
					return () => {
						s(), f(), l();
					};
				},
				finishExit() {
					t.set({ exiting: !1 });
				}
			}
		};
	},
	slots: (e) => {
		let { root: t, input: n } = t7("checkbox", e, r7);
		return {
			root: e({
				...t,
				live: hp((e) => ({ "aria-controls": e.controls })),
				bind: (e, n) => {
					let r = n.api.internal.joinGroup(e), i = t.bind?.(e, n);
					return () => {
						i?.(), r();
					};
				}
			}),
			input: n,
			indicator: e({
				props: { keepMounted: "boolean" },
				present: (e, { props: t }) => !!t.keepMounted || e.checked !== !1 || e.exiting,
				state: r7,
				attrs: (e) => e7(e),
				bind(e, { api: t, store: n, props: r }) {
					let i, a = n.get().checked !== !1;
					a && t.isChanged() && (i = Sl(e));
					let o = n.subscribe(() => {
						let { checked: o, exiting: s } = n.get();
						e.toggleAttribute("data-checked", o === !0), e.toggleAttribute("data-unchecked", o === !1), e.toggleAttribute("data-indeterminate", o === "indeterminate"), o !== !1 !== a && (a = o !== !1, i?.(), i = void 0, a ? i = Sl(e) : (s || r.keepMounted) && (i = ru(e, () => {
							i = void 0, t.internal.finishExit();
						})));
					});
					return () => {
						o(), i?.();
					};
				}
			})
		};
	},
	agent: { actions: ["setChecked"] }
}), 
// node_modules/@ui-sdk/react/dist/checkbox.js
a7 = yg(i7, {
	root: "button",
	indicator: "span"
}), o7 = K.createContext(null);
function s7() {
	return vg(i7, "input", {}, {}, "input");
}
function c7({ disabled: e, name: t, render: n, ...r }) {
	let i = K.useContext(o7), a = Cg(), o = i ? null : a;
	return /* @__PURE__ */ $.jsx(a7.Root, {
		...r,
		disabled: e || o?.disabled,
		name: t ?? o?.name,
		group: i ? function(e, t) {
			return Sh.set(t, e), t;
		}(i, () => i.api) : void 0,
		render: Tg(o, "button", n, /* @__PURE__ */ $.jsx(s7, {}))
	});
}
a7.Indicator;
// src/components/liquid-glass/controls/glass/draw.ts
function l7(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(a, r / 2, i / 2));
	e.beginPath(), e.roundRect(t, n, Math.max(r, 0), Math.max(i, 0), o);
}
function u7(e, t) {
	let { x: n, y: r, length: i, height: a, fillEnd: o } = t;
	l7(e, n, r - a / 2, i, a, a / 2), e.fillStyle = t.track, e.fill();
	let s = Math.max(n + a, o);
	o <= n || (t.fillOpacity ?? 1) <= 0 || (e.save(), e.globalAlpha = t.fillOpacity ?? 1, l7(e, n, r - a / 2, s - n, a, a / 2), e.fillStyle = t.accent, e.fill(), e.restore());
}
function d7(e, t) {
	return {
		...e,
		refraction: e.refraction * t,
		restRefraction: e.restRefraction * t,
		bevelWidth: e.bevelWidth * t,
		shadowSoftness: e.shadowSoftness * t,
		shadowOffset: e.shadowOffset * t
	};
}
// src/components/liquid-glass/controls/glass/physics.ts
function f7(e, t, n, r, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.abs(e.x - t) < 5e-4 * Math.max(1, Math.abs(t)) && Math.abs(e.v) < .005;
	return o && (e.x = t, e.v = 0), !o;
}
var p7 = {
	omega: 16,
	zeta: .6
}, m7 = (e, t, n) => e + (t - e) * n, h7 = (e) => Math.max(0, Math.min(1, e)), g7 = {
	refraction: 37,
	restRefraction: 6,
	bevelWidth: 62,
	cornerRadius: 126,
	magnification: 0,
	dispersion: .12,
	blurCenter: .35,
	blurEdge: 2.2,
	frostBlur: 4,
	rimIntensity: .55,
	topReflection: .3,
	innerShading: .1,
	causticStrength: .08,
	shadowOpacity: .12,
	shadowSoftness: 34,
	shadowOffset: 22
};
function _7(e, t, n, r, i = g7) {
	let a = Math.max(-.12, Math.min(1.15, e)), o = h7(e), s = m7(t.w / 2, n.w / 2, a), c = m7(t.h / 2, n.h / 2, a), l = r * (1 - o), u = 1 - l;
	return {
		hx: s,
		hy: c,
		radius: Math.min(m7(t.h / 2, i.cornerRadius, o), Math.min(s, c) - 1),
		bevel: Math.max(m7(t.h * .42, i.bevelWidth, o), 2),
		refract: m7(i.restRefraction, i.refraction, o) * m7(.06, 1, u),
		mag: i.magnification * o,
		disp: i.dispersion * u,
		blurCenter: m7(i.blurCenter, i.frostBlur, l),
		blurEdge: m7(i.blurEdge, i.frostBlur, l),
		frost: l,
		rim: i.rimIntensity * m7(.04, 1, u),
		caustic: i.causticStrength * u,
		inner: i.innerShading * u,
		topRefl: i.topReflection * u,
		shadowOpacity: i.shadowOpacity * m7(.55, 1, o) * u,
		shadowSoftness: i.shadowSoftness * m7(.6, 1, o),
		shadowOffset: i.shadowOffset * m7(.5, 1, o)
	};
}
// src/components/liquid-glass/controls/glass/useGlassCanvas.ts
function v7(e) {
	let t = K.useRef(null), n = K.useRef(e);
	n.current = e;
	let r = K.useRef(null);
	return K.useEffect(() => {
		let e = t.current;
		if (!e) return;
		let i = !1;
		return import("./runtime-DD3X1X4j.js").then(({ getGlassRuntime: e }) => e()).then((t) => t.createView(e, () => n.current)).then((e) => {
			i ? e.dispose() : r.current = e;
		}).catch((e) => console.warn("Liquid glass renderer unavailable", e)), () => {
			i = !0, r.current?.dispose(), r.current = null;
		};
	}, []), K.useEffect(() => {
		r.current?.invalidate();
	}), {
		canvasRef: t,
		invalidate: K.useCallback(() => r.current?.invalidate(), []),
		stats: K.useCallback(() => r.current?.stats() ?? {
			renders: 0,
			ms: 0
		}, [])
	};
}
// src/components/liquid-glass/controls/shared.ts
function y7(e, t) {
	let [n, r] = K.useState(e);
	return K.useEffect(() => r(e), [e]), [n, (e) => {
		r(e), t?.(e);
	}];
}
var b7 = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", 
// src/components/liquid-glass/controls/Checkbox.tsx
x7 = {
	sm: 18,
	md: 22,
	lg: 28
}, S7 = {
	x: 40,
	top: 40,
	bottom: 120
};
function C7({ box: e, radius: t, on: n, pressed: r, swell: i, color: a, drawMark: o }) {
	let s = e / 100, c = K.useRef({
		fill: {
			x: +!!n,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		}
	}), l = {
		width: (100 + S7.x * 2) * s,
		height: (100 + S7.top + S7.bottom) * s
	}, { canvasRef: u } = v7({
		...l,
		unit: s,
		cursorLight: !0,
		step(e, t) {
			let i = c.current;
			if (t) return i.fill = {
				x: +!!n,
				v: 0
			}, i.press = {
				x: +!!r(),
				v: 0
			}, !1;
			let a = f7(i.fill, +!!n, 18, 1, e), o = f7(i.press, +!!r(), p7.omega, p7.zeta, e);
			return a || o;
		},
		draw(n, r, l) {
			let u = c.current, d = S7.x * s, f = S7.top * s, p = t / 100 * e;
			l7(n, d, f, e, e, p), n.fillStyle = l.well, n.fill();
			let m = h7(u.fill.x);
			m > 0 && (n.save(), n.globalAlpha = m, l7(n, d, f, e, e, p), n.fillStyle = a ?? l.accent, n.fill(), o(n, m, d + e / 2, f + e / 2, e, l), n.restore());
			let h = d7(g7, 120 * i / 120), g = {
				...h,
				restRefraction: h.refraction * .55,
				cornerRadius: t * 1.2 * i
			}, _ = _7(u.press.x, {
				w: 120,
				h: 120
			}, {
				w: 120 * i,
				h: 120 * i
			}, 0, g);
			return _.radius = t * (_.hy / 50), {
				..._,
				x: S7.x + 50,
				y: S7.top + 50,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0
			};
		}
	});
	return /* @__PURE__ */ $.jsx("canvas", {
		ref: u,
		"aria-hidden": "true",
		className: "pointer-events-none absolute",
		style: {
			left: -S7.x * s,
			top: -S7.top * s,
			...l
		}
	});
}
function w7({ checked: e = !0, onChange: t, label: n = "Remember this device", description: r, theme: i, color: a, shape: o = "rounded", size: s = "md", disabled: c = !1, name: l, swell: u = 1.18 }) {
	let d = K.useId(), [f, p] = y7(e, t), m = x7[s], h = K.useRef(!1), g = C7({
		box: m,
		radius: o === "circle" ? 50 : 30,
		on: f,
		pressed: () => h.current,
		swell: u,
		color: a,
		drawMark(e, t, n, r, i) {
			if (t <= .02) return;
			let a = [
				[-.27, .02],
				[-.08, .2],
				[.29, -.2]
			].map(([e, t]) => [n + e * i, r + t * i]), o = Math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]), s = Math.hypot(a[2][0] - a[1][0], a[2][1] - a[1][1]);
			e.save(), e.strokeStyle = "#ffffff", e.lineWidth = i * .13, e.lineCap = "round", e.lineJoin = "round", e.setLineDash([o + s, o + s]), e.lineDashOffset = (o + s) * (1 - t), e.beginPath(), e.moveTo(a[0][0], a[0][1]), e.lineTo(a[1][0], a[1][1]), e.lineTo(a[2][0], a[2][1]), e.stroke(), e.restore();
		}
	});
	return /* @__PURE__ */ $.jsxs("div", {
		"data-theme": i,
		className: "inline-flex items-start gap-3",
		children: [/* @__PURE__ */ $.jsx(c7, {
			id: d,
			checked: f,
			onCheckedChange: (e) => p(e === !0),
			disabled: c,
			name: l,
			onPointerDown: () => h.current = !0,
			onPointerUp: () => h.current = !1,
			onPointerLeave: () => h.current = !1,
			onPointerCancel: () => h.current = !1,
			className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${b7}`,
			style: {
				width: m,
				height: m,
				borderRadius: o === "circle" ? m / 2 : m * .3
			},
			children: g
		}), n && /* @__PURE__ */ $.jsxs("label", {
			htmlFor: d,
			className: "relative flex cursor-pointer flex-col justify-center select-none",
			style: { minHeight: m },
			children: [/* @__PURE__ */ $.jsx("span", {
				className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white",
				children: n
			}), r && /* @__PURE__ */ $.jsx("span", {
				className: "text-[12px] text-neutral-500",
				children: r
			})]
		})]
	});
}
// node_modules/@ui-sdk/core/dist/foundation/number/keys.js
function T7(e, { orientation: t = "horizontal", dir: n = "ltr", arrows: r = "all" } = {}) {
	if (s(e)) return null;
	if (e.key === "Home") return { bound: "min" };
	if (e.key === "End") return { bound: "max" };
	if (e.key === "PageUp" || e.key === "PageDown") return {
		direction: e.key === "PageUp" ? 1 : -1,
		size: "large"
	};
	let i = n === "rtl" && t === "horizontal" ? -1 : 1, a = r === "horizontal" ? 0 : e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0, o = r === "vertical" ? 0 : e.key === "ArrowRight" ? i : e.key === "ArrowLeft" ? -i : 0, c = a || o;
	return c ? {
		direction: c,
		size: e.shiftKey ? "large" : e.altKey ? "small" : "step"
	} : null;
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/inline-style.js
function E7(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t += `${t ? ";" : ""}${n}:${r}`);
	}
	return t;
}
// node_modules/@ui-sdk/core/dist/components/slider/slider-values.js
function e9(e, t, n) {
	return t9(t > 0 ? e[t - 1] : void 0, e[t + 1], n);
}
function t9(e, t, n) {
	let r = n.minStepsBetweenThumbs * n.step, i = xm(n), a = hm(e === void 0 ? n.min : e + r, n.min, i);
	return {
		lower: a,
		upper: hm(t === void 0 ? i : t - r, a, i)
	};
}
function n9(e, t, n, r) {
	let { lower: i, upper: a } = e9(e, t, r), o = hm(Cm(n, r), i, a);
	if (o === e[t]) return e;
	let s = e.slice();
	return s[t] = o, s;
}
function r9(e, { shiftKey: t = !1, rtl: n = !1, orientation: r = "horizontal" } = {}, i, a, o) {
	let s = T7({
		key: e,
		shiftKey: t
	}, {
		orientation: r,
		dir: n ? "rtl" : "ltr"
	});
	return s ? "bound" in s ? s.bound === "min" ? a.lower : a.upper : s.size === "large" ? Cm(hm(i + s.direction * (o.largeStep ?? o.step * 10), o.min, o.max), o) : s.size === "small" && o.smallStep ? wm(i, s.direction, {
		...o,
		step: o.smallStep
	}) : wm(i, s.direction, o) : null;
}
function i9(e, t) {
	let n = [];
	for (let r = 0; r < e.length; r++) e[r] === e[t] && n.push(r);
	return n;
}
function a9(e, t) {
	return t.max > t.min ? function(e) {
		return Math.round(e * 1e4) / 1e4;
	}((hm(e, t.min, t.max) - t.min) / (t.max - t.min) * 100) : 0;
}
function o9(e, t, { rtl: n = !1, vertical: r = !1 } = {}) {
	let i = r ? (t.top + t.height - e.y) / t.height : n ? (t.left + t.width - e.x) / t.width : (e.x - t.left) / t.width;
	return Number.isFinite(i) ? hm(i, 0, 1) : 0;
}
// node_modules/@ui-sdk/core/dist/components/slider/slider-api.js
var s9 = (e) => Z(e) || e.readOnly, c9 = (e) => Array.isArray(e) ? e : [e];
function l9(e) {
	let t = {};
	return c9(e).forEach((e, n) => t[n] = e), t;
}
var u9 = (e, t) => Array.isArray(t) ? e : e[0];
function d9(e) {
	return {
		min: e.min,
		max: e.max,
		step: e.step,
		largeStep: e.largeStep,
		minStepsBetweenThumbs: e.minStepsBetweenThumbs
	};
}
function f9(e) {
	return {
		min: e.min ?? 0,
		max: e.max ?? 100,
		step: e.step && e.step > 0 ? e.step : 1
	};
}
function p9(e, t) {
	let n = f9(t);
	return Array.isArray(e) ? function(e, t) {
		return e.map((e) => hm(e, t.min, t.max)).sort((e, t) => e - t);
	}(e, n) : hm(e, n.min, n.max);
}
function m9(e) {
	let t = f9(e);
	return {
		...t,
		largeStep: e.largeStep ?? t.step * 10,
		minStepsBetweenThumbs: e.minStepsBetweenThumbs ?? 0,
		orientation: ss(e.orientation, "horizontal"),
		disabled: !!e.disabled,
		readOnly: !!e.readOnly,
		required: !!e.required,
		name: e.name,
		form: e.form,
		format: e.format,
		locale: e.locale
	};
}
function h9(e, t) {
	let n = typeof t.format == "function" ? t.format : function(e, t) {
		let n = { ...e };
		if (n.maximumFractionDigits === void 0 && n.maximumSignificantDigits === void 0) {
			let r = gm(t) + (n.style === "percent" ? -2 : 0);
			n.maximumFractionDigits = Math.max(n.minimumFractionDigits ?? 0, r, function(e) {
				let t = eh(void 0, e), n = th.get(t);
				return n === void 0 && (n = t.resolvedOptions().maximumFractionDigits ?? 0, th.set(t, n)), n;
			}(e));
		}
		return n;
	}(t.format, t.step);
	return function(e, t, n) {
		if (e === null || !Number.isFinite(e)) return "";
		if (typeof n == "function") return n(e);
		let r = eh(t, n), i = r.format(e);
		if (e < 0 && !r.formatToParts(e).some((e) => e.type === "integer")) {
			let e = r.formatToParts(-3), t = e.findIndex((e) => e.type === "minusSign");
			return `${e.slice(0, t + 1).map((e) => e.value).join("")}${i}`;
		}
		return i;
	}(e, vo(t), n);
}
function g9(e) {
	return Array.isArray(e.value) ? e.value.join("/") : String(e.value);
}
// node_modules/@ui-sdk/core/dist/components/slider/slider.js
function _9(e) {
	let t = e === null ? null : nh(e);
	if (t) return t.length === 1 ? t[0] : t;
}
function v9(e) {
	return {
		value: e.value,
		...y9(e)
	};
}
function y9(e) {
	return {
		disabled: Z(e),
		readOnly: e.readOnly,
		required: e.required,
		dragging: e.active !== null,
		orientation: e.orientation
	};
}
var b9 = (e, t) => e.thumbValues[t] ?? e.min;
function x9(e) {
	return {
		"data-orientation": e.orientation,
		"data-disabled": Z(e) ? "" : void 0,
		"data-readonly": e.readOnly ? "" : void 0,
		"data-required": e.required ? "" : void 0,
		"data-dragging": e.active === null ? void 0 : ""
	};
}
var S9 = E7({
	position: "absolute",
	inset: 0,
	width: "100%",
	height: "100%",
	margin: 0,
	padding: 0,
	border: 0,
	opacity: 0,
	overflow: "hidden",
	"clip-path": "inset(50%)",
	"white-space": "nowrap",
	"pointer-events": "none"
}), C9 = (e, t, n) => n === 0 && e.thumbInputId || `${t}-thumb-${n}`, w9 = /* @__PURE__ */ Ea({
	name: "slider",
	options: {
		value: _9,
		defaultValue: _9,
		onValueChange: "callback",
		onValueCommit: "callback",
		min: "number",
		max: "number",
		step: "number",
		largeStep: "number",
		minStepsBetweenThumbs: "number",
		orientation: "string",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		form: "string",
		format: "value",
		locale: "string",
		controller: "value",
		thumbInputId: "string"
	},
	state: (e) => {
		let t = p9(e.value ?? e.defaultValue ?? e.min ?? 0, e);
		return {
			...m9(e),
			value: t,
			initial: p9(e.defaultValue ?? t, e),
			formDisabled: !1,
			pageLocale: null,
			active: null,
			last: null,
			thumbValues: l9(t),
			thumbInputId: e.thumbInputId ?? null
		};
	},
	sync: (e) => ({
		...m9(e),
		...e.defaultValue === void 0 ? {} : { initial: p9(e.defaultValue, e) },
		...e.value === void 0 ? {} : { value: p9(e.value, e) },
		...e.thumbInputId === void 0 ? {} : { thumbInputId: e.thumbInputId }
	}),
	commits: ["value"],
	api: function(e) {
		let { store: t, options: n, element: r } = e, i = Eu(e), a = ed(e), o = f(e.onDestroy), s, c, l = () => d9(t.get()), u = () => c9(t.get().value), d = () => {
			let e = r("root");
			return ft(e) ? e : r("input");
		};
		function p(e, n, r, a, o = !0) {
			if (e === u()) return !1;
			let s = i("value", u9(e, t.get().value), {
				reason: n,
				event: r,
				thumb: a
			});
			return s && (a !== null && t.set({ last: a }), o && Ct(d(), ["input"])), s;
		}
		function m(e, n, r, i = null, o = !0) {
			let s = t.get().value;
			Sn(e, s) || (a("value", s, {
				reason: n,
				event: r,
				thumb: i
			}), o && Ct(d(), ["change"]));
		}
		let h = (e) => r("thumb-input", String(e));
		function g(e, r, a) {
			let o = c9(p9(e, n())), s = o.reduce((e, t, n) => n9(e, n, t, l()), o);
			return !Sn(s, u()) && i("value", u9(s.slice(), t.get().value), {
				reason: r,
				event: a,
				thumb: null
			});
		}
		let _ = {
			getValue: () => t.get().value,
			setValue: (e, { reason: n = "imperative", event: r } = {}) => !s9(t.get()) && g(e, n, r),
			focus: (e = 0) => h(e)?.focus(),
			internal: {
				press(e, n) {
					if (!o.accepts(e) || s9(t.get()) || s) return;
					let i = (r("track") ?? n).getBoundingClientRect(), a = D(n), c = t.get().orientation === "vertical", u = (e, t) => function(e, t) {
						return t.min + hm(e, 0, 1) * (t.max - t.min);
					}(o9({
						x: e,
						y: t
					}, i, {
						rtl: a,
						vertical: c
					}), l()), d = e.target.closest("[data-slot=\"slider-thumb\"]"), f = d && n.contains(d) ? Number(d.getAttribute("data-index") ?? 0) : null;
					e.preventDefault();
					let p = _.internal.begin(u(e.clientX, e.clientY), f, e);
					h(p)?.focus({ preventScroll: !0 }), o.start(n, e, {
						onMove: (e) => _.internal.move(u(e.x, e.y), e.event),
						onEnd: (e) => _.internal.end(e)
					});
				},
				begin(e, n, r) {
					let i = t.get().value, a, o, c = 0;
					n === null ? ({index: a, stack: o} = function(e, t) {
						let n = 0;
						for (let r = 1; r < e.length; r++) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
						let r = i9(e, n);
						return r.length === 1 ? {
							index: n,
							stack: r
						} : t < e[n] ? {
							index: r[0],
							stack: r
						} : t > e[n] ? {
							index: r[r.length - 1],
							stack: r
						} : {
							index: null,
							stack: r
						};
					}(u(), e), a !== null && p(n9(u(), a, e, l()), "track-press", r, a)) : (o = i9(u(), n), a = o.length > 1 ? null : n, c = e - u()[n]);
					let d = a ?? o[0];
					return s = {
						index: a,
						stack: o,
						offset: c,
						start: i,
						reason: "track-press",
						event: r
					}, t.set({ active: d }), d;
				},
				move(e, n) {
					if (!s) return;
					let r = e - s.offset;
					if (s.index === null) {
						let e = Math.sign(r - u()[s.stack[0]]);
						if (e === 0) return;
						s.index = function(e, t) {
							return t < 0 ? e[0] : e[e.length - 1];
						}(s.stack, e), h(s.index)?.focus({ preventScroll: !0 }), t.set({ active: s.index });
					}
					p(n9(u(), s.index, r, l()), "drag", n, s.index) && (s.reason = "drag", s.event = n);
				},
				end(e) {
					let n = s;
					s = void 0, t.set({ active: null }), n && m(n.start, n.reason, e, n.index);
				},
				adjust(e, n, r) {
					if (t.get().readOnly) return;
					let i = t.get().value;
					p(n9(u(), e, n, l()), "accessibility-adjust", r, e, !1), m(i, "accessibility-adjust", r, e, !1);
				},
				keydown(e, n, r) {
					let i = t.get();
					if (Z(i)) return;
					let a = u()[n] ?? i.min, o = r9(e.key, {
						shiftKey: e.shiftKey,
						rtl: D(r),
						orientation: i.orientation
					}, a, e9(u(), n, l()), l());
					o !== null && (e.preventDefault(), i.readOnly || (c ??= {
						start: i.value,
						thumb: n
					}, c.event = e, p(n9(u(), n, o, l()), "step-key", e, n)));
				},
				commitKeys(e) {
					if (!c) return;
					let { start: t, thumb: n, event: r } = c;
					c = void 0, m(t, "step-key", e ?? r, n);
				},
				reset() {
					ct(n().value, n().defaultValue) || i("value", t.get().initial, {
						reason: "reset",
						thumb: null
					});
				},
				restore(e) {
					let n = nh(e);
					n && g(u9(n, t.get().value), "restore");
				},
				setFormDisabled(e) {
					t.set({ formDisabled: e });
				},
				submitted: () => t.get().name === void 0 ? null : g9(t.get()),
				syncInput(e, n) {
					let { lower: r, upper: i } = e9(u(), n, l()), a = String(r), o = String(i), s = String(u()[n] ?? t.get().min);
					e.min !== a && (e.min = a), e.max !== o && (e.max = o), e.value !== s && (e.value = s);
				}
			}
		};
		ha(e, ["value"], (e, t, n) => {
			let { min: r, max: i } = f9(n);
			if (n.value !== void 0 || !(r <= i)) return;
			let a = p9(t.value, n);
			if (!Sn(a, t.value)) return { value: a };
		});
		let v = {
			value: t.get().value,
			thumbValues: t.get().thumbValues
		};
		return ga(e, ["thumbValues"], ({ value: e }) => {
			if (!function(e, t) {
				return Array.isArray(t) ? e[t.length] === void 0 && t.every((t, n) => Object.is(e[n], t)) : Object.is(e[0], t) && e[1] === void 0;
			}(nr(t).thumbValues, e)) return Sn(e, v.value) || (v = {
				value: e,
				thumbValues: l9(e)
			}), { thumbValues: v.thumbValues };
		}), t.subscribe(() => {
			s && s9(t.get()) && (o.cancel(), _.internal.end());
		}), _;
	},
	slots: (e) => ({
		root: e({
			role: "group",
			state: v9,
			attrs: (e, { id: t }) => ({
				id: e.thumbInputId && c9(e.value).length > 1 ? `${t}-group` : void 0,
				...x9(e)
			}),
			bind: (e, { api: t, store: n }) => (_o(e, (e) => n.set({ pageLocale: e })), an(e, {
				value: t.internal.submitted,
				state: () => g9(n.get()),
				restore: t.internal.restore,
				valueMissing: () => !1,
				message: () => "",
				anchor: () => e.querySelector("[data-slot=\"slider-thumb-input\"]") ?? e,
				focus: () => t.focus(),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled,
				subscribe: n.subscribe
			}))
		}),
		control: e({
			state: v9,
			attrs: (e) => ({
				...x9(e),
				style: "touch-action:none"
			}),
			on: { pointerdown: (e, { api: t, el: n }) => n && t.internal.press(e, n) }
		}),
		track: e({
			state: v9,
			attrs: (e) => ({
				...x9(e),
				style: "position:relative"
			})
		}),
		indicator: e({
			state: v9,
			attrs: (e) => ({
				...x9(e),
				style: function(e) {
					let t = d9(e), n = c9(e.value), r = n.length > 1 ? a9(n[0], t) : 0, i = a9(n[n.length - 1], t), a = Math.round((i - r) * 1e4) / 1e4, o = e.orientation === "vertical";
					return E7({
						position: "absolute",
						[o ? "bottom" : "inset-inline-start"]: `${r}%`,
						[o ? "height" : "width"]: `${a}%`,
						...o ? {
							left: 0,
							right: 0
						} : {
							top: 0,
							bottom: 0
						},
						"--slider-indicator-start": `${r}%`,
						"--slider-indicator-size": `${a}%`
					});
				}(e)
			})
		}),
		thumb: e({
			props: { index: "number" },
			selects: lr({
				value: [],
				thumbValues: ({ props: e }) => [String(e.index ?? 0)],
				last: ({ props: e }) => [e.index ?? 0]
			}),
			state: (e, { props: t }) => {
				let n = t.index ?? 0, r = b9(e, n);
				return {
					...y9(e),
					index: n,
					thumbValue: r,
					percent: a9(r, d9(e))
				};
			},
			attrs: (e, { props: t }) => {
				let n = t.index ?? 0, r = a9(b9(e, n), d9(e));
				return {
					...x9(e),
					"data-index": String(n),
					"data-dragging": e.active === n ? "" : void 0,
					style: function(e, t, n) {
						return n ||= 0, E7({
							position: "absolute",
							...e.orientation === "vertical" ? {
								bottom: `${n}%`,
								left: "50%",
								translate: "-50% 50%"
							} : {
								"inset-inline": `calc(${n}% - 50%) calc(50% - ${n}%)`,
								"margin-inline": "auto",
								"justify-self": "center",
								top: "50%",
								translate: "0 -50%"
							},
							"z-index": e.active === t ? 2 : e.last === t ? 1 : void 0,
							"--slider-thumb-position": `${n}%`
						});
					}(e, n, r)
				};
			}
		}),
		"thumb-input": e({
			role: "slider",
			focus: "native",
			keys: [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"shift+ArrowUp",
				"shift+ArrowDown",
				"shift+ArrowLeft",
				"shift+ArrowRight",
				"PageUp",
				"PageDown",
				"Home",
				"End"
			],
			props: { index: {
				kind: "number",
				from: "thumb"
			} },
			selects: lr({
				value: [],
				thumbValues: ({ props: e }) => {
					let t = e.index ?? 0;
					return [
						String(t - 1),
						String(t),
						String(t + 1)
					];
				},
				active: [],
				last: []
			}),
			attrs: (e, { id: t, props: n }) => {
				let r = n.index ?? 0, i = b9(e, r), { lower: a, upper: o } = t9(e.thumbValues[r - 1], e.thumbValues[r + 1], d9(e));
				return {
					type: "range",
					id: C9(e, t, r),
					min: String(a),
					max: String(o),
					step: String(e.step),
					value: String(i),
					"aria-valuenow": void 0,
					"aria-valuetext": h9(i, e),
					"aria-orientation": e.orientation,
					disabled: Z(e) ? "" : void 0,
					"aria-readonly": e.readOnly ? "true" : void 0,
					"data-disabled": Z(e) ? "" : void 0,
					"data-readonly": e.readOnly ? "" : void 0,
					style: S9
				};
			},
			on: {
				keydown: (e, { api: t, el: n, props: r }) => n && t.internal.keydown(e, r.index ?? 0, n),
				keyup: (e, { api: t }) => t.internal.commitKeys(e),
				focusout: (e, { api: t }) => t.internal.commitKeys(),
				input: (e, { api: t, el: n, props: r }) => {
					t.internal.adjust(r.index ?? 0, n.valueAsNumber, e), t.internal.syncInput(n, r.index ?? 0);
				}
			},
			bind: (e, t) => {
				let { api: n, props: r } = t, i = e, a = r.index ?? 0, o = () => n.internal.syncInput(i, a);
				o();
				let s = [oi(t, o)];
				return () => s.forEach((e) => e());
			}
		}),
		value: e({
			role: "status",
			state: (e) => ({
				...v9(e),
				text: c9(e.value).map((t) => h9(t, e)).join(" – ")
			}),
			attrs: (e, { id: t }) => ({
				for: c9(e.value).map((n, r) => C9(e, t, r)).join(" "),
				"aria-live": "off",
				...x9(e)
			})
		}),
		input: e({
			attrs: (e) => ({
				type: "hidden",
				name: e.name,
				value: g9(e),
				form: e.form,
				disabled: e.disabled ? "" : void 0
			}),
			bind: (e, { api: t, store: n }) => rn(e, {
				value: () => g9(n.get()),
				subscribe: n.subscribe,
				focus: () => t.focus(),
				reset: t.internal.reset,
				disabled: t.internal.setFormDisabled
			})
		})
	}),
	agent: { actions: ["setValue"] }
}), 
// node_modules/@ui-sdk/react/dist/slider.js
T9 = yg(w9, {
	control: "div",
	track: "div",
	indicator: "div",
	value: "output"
}), E9 = K.createContext(null);
function eS(e, t) {
	return (n) => /* @__PURE__ */ $.jsxs($.Fragment, { children: [typeof e == "function" ? e(n) : e, t] });
}
function tS({ value: e, defaultValue: t, onValueChange: n, onValueCommit: r, min: i, max: a, step: o, largeStep: s, minStepsBetweenThumbs: c, orientation: l, disabled: u, readOnly: d, required: f, name: p, form: m, format: h, locale: g, controller: _, debug: v, render: y, children: b, ...x }) {
	let S = Cg(), C = function() {
		let e = K.useContext(bg);
		return e ? sn(e.api.id) : void 0;
	}(), w = yh(w9, {
		value: e,
		defaultValue: t,
		onValueChange: n,
		onValueCommit: r,
		min: i,
		max: a,
		step: o,
		largeStep: s,
		minStepsBetweenThumbs: c,
		orientation: l,
		disabled: u || S?.disabled,
		readOnly: d,
		required: f,
		name: p ?? S?.name,
		form: m,
		format: h,
		locale: g,
		controller: _,
		debug: v,
		thumbInputId: C
	}), T = e ?? t, E = Array.isArray(T) && T.length > 1, D = K.useMemo(() => wh(w, { field: E ? null : S }), [
		w,
		E,
		S
	]), O = {
		...x,
		children: eS(b, /* @__PURE__ */ $.jsx(nS, {})),
		render: Tg(E ? S : null, "div", y)
	};
	return /* @__PURE__ */ $.jsx(E9.Provider, {
		value: D,
		children: vg(w, "root", {}, O)
	});
}
function nS() {
	return vg(w9, "input", {}, {}, "input");
}
T9.Control;
var rS = T9.Track;
T9.Indicator;
function iS({ index: e = 0, children: t, "aria-label": n, "aria-labelledby": r, "aria-describedby": i, ...a }) {
	let o = {
		index: e,
		id: String(e)
	}, s = /* @__PURE__ */ $.jsx(aS, {
		...o,
		"aria-label": n,
		"aria-labelledby": r,
		"aria-describedby": i
	});
	return vg(w9, "thumb", o, {
		...a,
		children: eS(t, s)
	});
}
function aS({ index: e, id: t, ...n }) {
	let { field: r } = function(e) {
		let t = K.useContext(E9);
		if (!t) throw Error(`${e} must be used inside <Slider>.`);
		return t;
	}("SliderThumb"), i = (e) => {
		let { value: t, ...n } = r ? r.props(e) : e;
		return /* @__PURE__ */ $.jsx("input", {
			...n,
			defaultValue: t
		});
	};
	return vg(w9, "thumb-input", {
		index: e,
		id: t
	}, {
		...n,
		render: i
	}, "input");
}
// src/components/liquid-glass/controls/Icon.tsx
var oS = {
	sun: {
		circles: [[
			12,
			12,
			4
		]],
		paths: ["M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"]
	},
	moon: { paths: ["M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"] },
	plus: { paths: ["M12 5v14M5 12h14"] },
	minus: { paths: ["M5 12h14"] },
	check: { paths: ["m5 12.5 4.5 4.5L19 7.5"] },
	close: { paths: ["M6 6l12 12M18 6 6 18"] },
	search: {
		circles: [[
			11,
			11,
			6.5
		]],
		paths: ["m16 16 4.5 4.5"]
	},
	"arrow-right": { paths: ["M4.5 12h15M13.5 6l6 6-6 6"] },
	"chevron-down": { paths: ["m6 9 6 6 6-6"] },
	settings: {
		circles: [[
			12,
			12,
			3
		]],
		paths: ["M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"]
	},
	bell: { paths: ["M18 8.5a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5Z", "M13.7 20.5a2 2 0 0 1-3.4 0"] },
	volume: { paths: ["M11 5 6 9H2.5v6H6l5 4V5Z", "M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"] },
	sparkle: { paths: ["M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z"] }
};
function sS({ name: e = "sparkle", size: t = 15, strokeWidth: n = 2, className: r }) {
	let i = oS[e];
	return /* @__PURE__ */ $.jsxs("svg", {
		width: t,
		height: t,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: n,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true",
		className: r,
		children: [i.circles?.map(([e, t, n]) => /* @__PURE__ */ $.jsx("circle", {
			cx: e,
			cy: t,
			r: n
		}, `${e}-${t}-${n}`)), i.paths.map((e) => /* @__PURE__ */ $.jsx("path", { d: e }, e))]
	});
}
var cS = {
	w: 245,
	h: 120
}, lS = {
	w: 132,
	h: 68
}, uS = lS.h / cS.h, dS = {
	x: 80,
	top: 80,
	bottom: 220
}, fS = {
	sm: 8,
	md: 12,
	lg: 18,
	xl: 26
};
function pS({ value: e = 50, onChange: t, min: n = 0, max: r = 100, step: i = 1, label: a = "Volume", name: o, theme: s, color: c, size: l = "md", startIcon: u = "none", endIcon: d = "none", showValue: f = !0, restFrost: p = 1, lensScale: m = 1, refraction: h = 37, dispersion: g = .12, rimIntensity: _ = .55, magnification: v = 0, motionStretch: y = 3, motionSmoothing: b = 30, pressSpeed: x = p7.omega, pressBounce: S = 1 - p7.zeta }) {
	let [C, w] = y7(e, t), [T, { width: E }] = function() {
		let e = K.useRef(null), [t, n] = K.useState({
			width: 0,
			height: 0
		});
		return K.useEffect(() => {
			let t = e.current;
			if (!t) return;
			let r = () => n({
				width: t.offsetWidth,
				height: t.offsetHeight
			});
			r();
			let i = new ResizeObserver(r);
			return i.observe(t), () => i.disconnect();
		}, []), [e, t];
	}(), D = fS[l] / 32, O = Math.max(E / D, 1), k = lS.h * D + 8, A = r > n ? h7((C - n) / (r - n)) : 0, j = K.useRef({
		value: {
			x: A,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		},
		stretch: 0,
		pressed: !1
	}), M = K.useRef(null), N = Math.min(1, Math.max(uS, m)) || 1, P = {
		...g7,
		refraction: h,
		dispersion: g,
		rimIntensity: _,
		magnification: v
	}, F = N === 1 ? P : d7(P, N), I = N === 1 ? cS : {
		w: cS.w * N,
		h: cS.h * N
	}, L = () => {
		let e = j.current, t = _7(e.press.x, lS, I, p, F), n = h7(e.press.x), r = t.hx * (1 - .44 * n);
		return {
			lens: t,
			x: Math.min(O - r, Math.max(r, e.value.x * O - 22 * N * n))
		};
	}, { canvasRef: R } = v7({
		width: E + dS.x * 2 * D,
		height: (dS.top + dS.bottom) * D,
		unit: D,
		cursorLight: !0,
		step(e, t) {
			let n = j.current, r = +!!n.pressed;
			if (t) return n.value = {
				x: A,
				v: 0
			}, n.press = {
				x: r,
				v: 0
			}, n.stretch = 0, !1;
			let i = f7(n.value, A, Math.max(b, .01), 1, e), a = n.value.v * O, o = Math.max(-.04, Math.min(.04, a * 3e-5 * y));
			n.stretch += (o - n.stretch) * Math.min(1, e * 18);
			let s = Math.min(1, Math.max(.05, 1 - S)), c = f7(n.press, r, Math.max(x, .01), s, e);
			return i || c || Math.abs(n.stretch) > 1e-4;
		},
		draw(e, t, n) {
			let r = j.current;
			u7(e, {
				x: dS.x * D,
				y: dS.top * D,
				length: E,
				height: 32 * D,
				fillEnd: (dS.x + r.value.x * O) * D,
				track: n.track,
				accent: c ?? n.accent
			});
			let { lens: i, x: a } = L();
			return {
				...i,
				x: dS.x + a,
				y: dS.top,
				stretchX: 1 + Math.abs(r.stretch),
				stretchY: 1 - Math.abs(r.stretch) * .45,
				shiftX: r.stretch * -60,
				frostCenter: "#ffffff",
				frostEdge: "#e9ebef"
			};
		}
	}), z = (e) => {
		let t = n + h7(e) * (r - n);
		w(Tm(t, {
			min: n,
			max: r,
			step: i
		}).value);
	}, B = (e) => e.clientX - e.currentTarget.getBoundingClientRect().left, V = (e) => {
		if (e.button !== 0 || M.current) return;
		e.currentTarget.setPointerCapture(e.pointerId), j.current.pressed = !0;
		let t = B(e), { lens: n, x: r } = L(), i = A;
		Math.abs(t / D - r) > n.hx + 8 && (i = t / E, z(i)), M.current = {
			id: e.pointerId,
			startX: t,
			startFraction: i,
			before: C,
			moved: !1
		}, e.preventDefault();
	}, H = (e) => {
		let t = M.current;
		if (!t || e.pointerId !== t.id) return;
		let n = B(e) - t.startX;
		Math.abs(n) > 3 && (t.moved = !0), z(t.startFraction + n / E);
	}, ee = (e) => {
		let t = M.current;
		t && e.pointerId !== t.id || (t && e.type === "pointercancel" && !t.moved && w(t.before), M.current = null, j.current.pressed = !1);
	};
	return /* @__PURE__ */ $.jsxs(r_, {
		"data-theme": s,
		className: "flex w-full max-w-md flex-col gap-2",
		children: [(a || f) && /* @__PURE__ */ $.jsxs("div", {
			className: "flex items-center justify-between px-1 text-[13px] font-medium",
			children: [/* @__PURE__ */ $.jsx(i_, {
				className: "text-neutral-900 dark:text-white",
				children: a
			}), f && /* @__PURE__ */ $.jsx(lb, {
				value: C,
				format: { maximumFractionDigits: 20 },
				follow: !0,
				className: "text-neutral-500"
			})]
		}), /* @__PURE__ */ $.jsxs(tS, {
			value: C,
			onValueChange: (e) => w(e),
			min: n,
			max: r,
			step: i,
			largeStep: (r - n) / 10,
			name: o,
			className: "flex items-center gap-4 text-neutral-500",
			children: [
				u !== "none" && /* @__PURE__ */ $.jsx(sS, {
					name: u,
					size: Math.max(14, fS[l] + 4),
					className: "relative z-10"
				}),
				/* @__PURE__ */ $.jsxs(rS, {
					ref: T,
					onPointerDown: V,
					onPointerMove: H,
					onPointerUp: ee,
					onPointerCancel: ee,
					className: "relative flex-1 cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full select-none active:cursor-grabbing has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-[#3291FF]",
					style: { height: k },
					children: [/* @__PURE__ */ $.jsx("canvas", {
						ref: R,
						"aria-hidden": "true",
						className: "pointer-events-none absolute",
						style: {
							left: -dS.x * D,
							top: k / 2 - dS.top * D,
							width: E + dS.x * 2 * D,
							height: (dS.top + dS.bottom) * D
						}
					}), /* @__PURE__ */ $.jsx(iS, { className: "pointer-events-none size-px" })]
				}),
				d !== "none" && /* @__PURE__ */ $.jsx(sS, {
					name: d,
					size: Math.max(14, fS[l] + 4),
					className: "relative z-10"
				})
			]
		})]
	});
}
// node_modules/@ui-sdk/core/dist/components/switch/switch.js
var mS = /* @__PURE__ */ Ea({
	name: "switch",
	options: {
		checked: "boolean",
		defaultChecked: "boolean",
		onCheckedChange: "callback",
		disabled: "boolean",
		readOnly: "boolean",
		required: "boolean",
		name: "string",
		value: "string",
		form: "string",
		controller: "value"
	},
	state: (e) => S5(e),
	controlled: ["checked"],
	sync: C5,
	api: (e) => w5(e, Eu(e)),
	slots: (e) => ({
		...t7("switch", e, E5),
		thumb: e({
			state: E5,
			attrs: (e) => e7(e)
		})
	}),
	agent: { actions: ["setChecked"] }
}), 
// node_modules/@ui-sdk/react/dist/switch.js
hS = yg(mS, {
	root: "button",
	thumb: "span"
});
function gS() {
	return vg(mS, "input", {}, {}, "input");
}
function _S({ disabled: e, name: t, render: n, ...r }) {
	let i = Cg();
	return /* @__PURE__ */ $.jsx(hS.Root, {
		...r,
		disabled: e || i?.disabled,
		name: t ?? i?.name,
		render: Tg(i, "button", n, /* @__PURE__ */ $.jsx(gS, {}))
	});
}
hS.Thumb;
// src/components/liquid-glass/controls/Switch.tsx
var vS = {
	w: 137,
	h: 60
}, yS = {
	w: 81,
	h: 51
}, bS = (vS.h - yS.h) / 2, xS = {
	x: 60,
	top: 50,
	bottom: 130
}, SS = {
	sm: 22,
	md: 28,
	lg: 36
}, CS = {
	speed: .11,
	window: 80
};
function wS({ checked: e = !1, onChange: t, label: n = "Notifications", description: r, theme: i, color: a, size: o = "md", labelSide: s = "right", disabled: c = !1, name: l, lensScale: u = 1.55, refraction: d = 26, knobBounce: f = .3 }) {
	let p = K.useId(), [m, h] = y7(e, t), g = SS[o] / vS.h, _ = vS.w * g, v = vS.h * g, y = vS.w - yS.w - bS * 2, b = K.useRef({
		pos: {
			x: +!!m,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		},
		pressed: !1,
		dragPos: null
	}), x = K.useRef(null), S = K.useRef(!1), { canvasRef: C } = v7({
		width: (vS.w + xS.x * 2) * g,
		height: (vS.h + xS.top + xS.bottom) * g,
		unit: g,
		cursorLight: !0,
		step(e, t) {
			let n = b.current, r = n.dragPos ?? +!!m;
			if (t) return n.pos = {
				x: r,
				v: 0
			}, n.press = {
				x: +!!n.pressed,
				v: 0
			}, !1;
			let i = n.dragPos === null && Math.abs(n.pos.x - r) > .08, a = n.dragPos === null ? f7(n.pos, r, 15, 1 - f, e) : f7(n.pos, r, 40, 1, e), o = f7(n.press, n.pressed || i ? 1 : 0, p7.omega, p7.zeta, e);
			return a || o;
		},
		draw(e, t, n) {
			let r = b.current;
			u7(e, {
				x: xS.x * g,
				y: (xS.top + vS.h / 2) * g,
				length: _,
				height: v,
				fillEnd: (xS.x + vS.w) * g,
				track: n.track,
				accent: a ?? n.accent,
				fillOpacity: h7(r.pos.x)
			});
			let i = {
				...d7(g7, yS.h * u / 120),
				refraction: d,
				cornerRadius: 999
			};
			return {
				..._7(r.press.x, yS, {
					w: yS.w * u,
					h: yS.h * u
				}, 1, i),
				x: xS.x + bS + yS.w / 2 + r.pos.x * y,
				y: xS.top + vS.h / 2,
				stretchX: 1,
				stretchY: 1,
				shiftX: 0,
				frostCenter: "#ffffff",
				frostEdge: "#e9ebef"
			};
		}
	}), w = (e) => e.clientX - e.currentTarget.getBoundingClientRect().left, T = (e) => {
		c || e.button !== 0 || x.current || (e.currentTarget.setPointerCapture(e.pointerId), b.current.pressed = !0, x.current = {
			id: e.pointerId,
			startX: w(e),
			startPos: +!!m,
			moved: !1,
			trail: [{
				x: w(e),
				t: e.timeStamp
			}]
		});
	}, E = (e) => {
		let t = x.current;
		if (!t || e.pointerId !== t.id) return;
		for (t.trail.push({
			x: w(e),
			t: e.timeStamp
		}); t.trail.length > 2 && e.timeStamp - t.trail[0].t > CS.window;) t.trail.shift();
		let n = w(e) - t.startX;
		!t.moved && Math.abs(n) < 3 || (t.moved = !0, b.current.dragPos = h7(t.startPos + n / (y * g)));
	}, D = (e) => {
		let t = x.current;
		if (t && e.pointerId !== t.id) return;
		x.current = null;
		let n = b.current;
		if (n.pressed = !1, !t) return;
		if (e.type === "pointercancel") {
			n.dragPos = null;
			return;
		}
		let r = t.trail[0], i = e.timeStamp - r.t, a = i > 0 && i <= CS.window * 2 ? (w(e) - r.x) / i : 0, o = t.moved ? Math.abs(a) >= CS.speed ? a > 0 : (n.dragPos ?? 0) > .5 : !m;
		n.dragPos = null, S.current = !0, h(o);
	}, O = /* @__PURE__ */ $.jsx(_S, {
		id: p,
		checked: m,
		onCheckedChange: (e, t) => {
			if (!S.current) return h(e);
			S.current = !1, t.cancel();
		},
		disabled: c,
		name: l,
		onPointerDown: T,
		onPointerMove: E,
		onPointerUp: D,
		onPointerCancel: D,
		className: `relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 ${b7}`,
		style: {
			width: _,
			height: v
		},
		children: /* @__PURE__ */ $.jsx("canvas", {
			ref: C,
			"aria-hidden": "true",
			className: "pointer-events-none absolute",
			style: {
				left: -xS.x * g,
				top: -xS.top * g,
				width: (vS.w + xS.x * 2) * g,
				height: (vS.h + xS.top + xS.bottom) * g
			}
		})
	});
	return n ? /* @__PURE__ */ $.jsxs("div", {
		"data-theme": i,
		className: `inline-flex items-center gap-3 ${s === "left" ? "flex-row-reverse" : ""}`,
		children: [O, /* @__PURE__ */ $.jsxs("label", {
			htmlFor: p,
			className: "relative flex cursor-pointer flex-col select-none",
			children: [/* @__PURE__ */ $.jsx("span", {
				className: "text-[13px] font-medium text-neutral-900 dark:text-white",
				children: n
			}), r && /* @__PURE__ */ $.jsx("span", {
				className: "text-[12px] text-neutral-500",
				children: r
			})]
		})]
	}) : /* @__PURE__ */ $.jsx("span", {
		"data-theme": i,
		className: "inline-flex",
		children: O
	});
}
// src/music-panel/MusicPanel.tsx
function TS(e) {
	let t = Math.max(0, e || 0);
	return Math.floor(t / 60) + ":" + String(Math.floor(t) % 60).padStart(2, "0");
}
var ES = (e) => {
	let t = Math.abs(e) % 100, n = t % 10;
	return t > 10 && t < 20 ? "треков" : n > 1 && n < 5 ? "трека" : n === 1 ? "трек" : "треков";
};
function eC({ id: e, message: t, className: n = "" }) {
	return /* @__PURE__ */ $.jsx("p", {
		id: e,
		className: `feedback${t?.error ? " error" : ""}${n ? " " + n : ""}`,
		role: "status",
		"aria-live": "polite",
		children: t?.text || ""
	});
}
function tC() {
	let [e, t] = K.useState(null), n = K.useRef(null);
	return {
		busy: e,
		run: K.useCallback(async (e, r, i) => {
			if (n.current) return !1;
			n.current = e, t(e);
			try {
				return await r(), !0;
			} catch (e) {
				let t = e instanceof Error ? e.message : String(e);
				return i?.(t), !1;
			} finally {
				n.current = null, t(null);
			}
		}, [])
	};
}
function nC({ controller: e, snap: t }) {
	let n = t.state, r = n?.twitch, { busy: i, run: a } = tC(), o = !(!r?.connected || r?.error), s = n ? r?.connected ? r.error ? "Twitch: нужна проверка" : "Twitch · " + (r.login || "") : "Twitch не подключён" : "Проверяем Twitch…";
	return /* @__PURE__ */ $.jsxs($.Fragment, { children: [
		/* @__PURE__ */ $.jsxs("header", {
			className: "lgm-header",
			children: [/* @__PURE__ */ $.jsxs("a", {
				className: "lgm-wordmark",
				href: "/obs/",
				"aria-label": "Ankuzo — студия",
				children: ["Ankuzo", /* @__PURE__ */ $.jsx("span", { children: "." })]
			}), /* @__PURE__ */ $.jsxs("nav", {
				className: "lgm-nav",
				"aria-label": "Пульт стрима",
				children: [/* @__PURE__ */ $.jsx("a", {
					href: "/obs/",
					children: "OBS"
				}), /* @__PURE__ */ $.jsx("a", {
					href: "/obs/music/",
					"aria-current": "page",
					children: "Музыка"
				})]
			})]
		}),
		/* @__PURE__ */ $.jsxs("section", {
			className: "title-row mp-hero",
			"aria-labelledby": "mp-title",
			children: [/* @__PURE__ */ $.jsxs("div", {
				className: "mp-hero-copy",
				children: [
					/* @__PURE__ */ $.jsx("p", {
						className: "lgm-eyebrow",
						children: "Пульт музыки"
					}),
					/* @__PURE__ */ $.jsxs("h1", {
						className: "mp-title",
						id: "mp-title",
						children: ["Музыка ", /* @__PURE__ */ $.jsx("em", { children: "на стриме" })]
					}),
					/* @__PURE__ */ $.jsx("p", {
						className: "lgm-lede",
						children: "Очередь заказов, фоновая Яндекс Музыка и OBS-виджет в одном пульте."
					})
				]
			}), /* @__PURE__ */ $.jsxs(t3, {
				className: "mp-connection-card",
				tint: .5,
				blur: 2.2,
				children: [/* @__PURE__ */ $.jsxs("div", {
					className: `lgm-status${o ? " is-on" : ""}`,
					children: [/* @__PURE__ */ $.jsx("i", {
						className: "lgm-status-dot",
						"aria-hidden": "true"
					}), /* @__PURE__ */ $.jsx("span", {
						id: "twitch-status",
						children: s
					})]
				}), /* @__PURE__ */ $.jsx(tv, {
					id: "connect",
					size: "md",
					material: "tinted",
					className: "bg-[#d6215a] text-white",
					disabled: i === "connect",
					onClick: () => void a("connect", () => e.connectTwitch(), (t) => e.say("feedback", t, !0)),
					children: r?.connected ? "Переподключить" : "Подключить"
				})]
			})]
		}),
		/* @__PURE__ */ $.jsxs("section", {
			id: "device",
			className: "device mp-device",
			hidden: !r?.pending,
			"aria-label": "Подключение Twitch",
			children: [/* @__PURE__ */ $.jsx("p", { children: "Откройте Twitch и подтвердите подключение канала Ankuzo." }), /* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("strong", {
				id: "device-code",
				children: r?.pending?.userCode || ""
			}), /* @__PURE__ */ $.jsx("a", {
				id: "device-link",
				className: "lgm-button-link",
				href: r?.pending?.verificationUri || "#",
				target: "_blank",
				rel: "noopener noreferrer",
				children: "Открыть Twitch"
			})] })]
		})
	] });
}
function rC({ controller: e, snap: t, videoRef: n }) {
	let r = t.state, i = r?.current || null, a = r?.settings, o = (r?.items || []).filter((e) => ["ready", "resolving"].includes(e.status)), { busy: s, run: c } = tC(), [, l] = K.useState(0), [u, d] = K.useState(null), [f, p] = K.useState(Math.round((a?.volume ?? .7) * 100)), m = K.useRef(!1), h = K.useRef(void 0);
	K.useEffect(() => {
		let e = window.setInterval(() => l((e) => e + 1), 200);
		return () => clearInterval(e);
	}, []), K.useEffect(() => {
		m.current || p(Math.round((a?.volume ?? .7) * 100));
	}, [a?.volume]), K.useEffect(() => () => clearTimeout(h.current), []);
	let g = !!i && !!a?.showVideo && !["yandex", "vkAudio"].includes(i?.provider || ""), _ = e.progressValue(), v = Number(i?.duration) || 0, y = !!i?.coverFilename && u !== i?.id, b = i ? [
		i.lane === "background" ? "Фоновая музыка" : "Заказал " + (i.user || ""),
		ue[i.provider] || i.provider,
		i.substituted ? "версия YouTube" : null
	].filter(Boolean).join(" · ") : "", x = i ? [
		i.user,
		ue[i.provider] || i.provider,
		i.substituted ? "версия YouTube" : null
	].filter(Boolean).join(" · ") : "", S = !i && !o.length && !r?.background?.total, C = !i, w = (t) => {
		clearTimeout(h.current), h.current = window.setTimeout(() => {
			m.current = !1, e.updateSetting({ volume: Math.round(t) / 100 });
		}, 180);
	};
	return /* @__PURE__ */ $.jsxs("section", {
		className: "lgm-player player-column",
		"aria-label": "Текущий трек",
		children: [
			/* @__PURE__ */ $.jsxs("div", {
				className: "lgm-player-aura",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ $.jsx("div", { className: "lgm-aura-orb lgm-aura-a" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-aura-orb lgm-aura-b" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-aura-orb lgm-aura-c" }),
					/* @__PURE__ */ $.jsx("span", {
						className: "lgm-aura-ghost",
						children: "22"
					})
				]
			}),
			/* @__PURE__ */ $.jsx(t3, {
				className: "lgm-player-card mp-player-card",
				tint: .5,
				blur: 2.4,
				children: /* @__PURE__ */ $.jsxs("div", {
					id: "player-surface",
					className: "mp-player-surface",
					children: [
						/* @__PURE__ */ $.jsxs("div", {
							className: `preview mp-preview${i && !g ? " audio-only" : ""}`,
							children: [
								/* @__PURE__ */ $.jsx("video", {
									id: "preview-video",
									ref: n,
									muted: !0,
									playsInline: !0,
									preload: "metadata",
									hidden: !i || !g,
									className: "mp-video"
								}),
								/* @__PURE__ */ $.jsxs("div", {
									id: "empty-preview",
									className: "empty-preview mp-empty-preview",
									hidden: !!i,
									children: [
										/* @__PURE__ */ $.jsx("span", {
											className: "mp-empty-icon",
											"aria-hidden": "true",
											children: /* @__PURE__ */ $.jsx(y_, {})
										}),
										/* @__PURE__ */ $.jsx("strong", { children: "Очередь пока пуста" }),
										/* @__PURE__ */ $.jsx("span", { children: "Добавьте ссылку или подключите Twitch" })
									]
								}),
								/* @__PURE__ */ $.jsxs("div", {
									id: "compact-preview",
									className: "compact-preview mp-compact",
									hidden: !i || g,
									children: [
										/* @__PURE__ */ $.jsx("img", {
											id: "compact-cover",
											className: "compact-cover mp-compact-cover",
											width: 64,
											height: 64,
											alt: "",
											hidden: !y,
											src: y && i ? `cover/${i.id}` : void 0,
											onError: () => d(i?.id || null)
										}),
										/* @__PURE__ */ $.jsx("span", {
											id: "compact-mark",
											className: "music-mark mp-compact-mark",
											"aria-hidden": "true",
											hidden: y,
											children: "22"
										}),
										/* @__PURE__ */ $.jsxs("div", {
											className: "mp-compact-copy",
											children: [/* @__PURE__ */ $.jsx("strong", {
												id: "compact-title",
												children: i?.title || ""
											}), /* @__PURE__ */ $.jsx("span", {
												id: "compact-user",
												children: b
											})]
										})
									]
								})
							]
						}),
						/* @__PURE__ */ $.jsxs("div", {
							className: "mp-now-head",
							children: [/* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("p", {
								className: "mp-overline",
								children: "Сейчас в эфире"
							}), /* @__PURE__ */ $.jsxs("div", {
								id: "now-playing",
								className: "mp-now-playing",
								hidden: !i,
								children: [/* @__PURE__ */ $.jsx("strong", {
									id: "track-title",
									children: i?.title || ""
								}), /* @__PURE__ */ $.jsx("span", {
									id: "track-byline",
									children: x
								})]
							})] }), /* @__PURE__ */ $.jsx("span", {
								id: "play-state",
								className: `mp-state-badge${r?.playing ? " is-playing" : ""}`,
								role: "status",
								children: r?.playing ? "В эфире" : "Пауза"
							})]
						}),
						/* @__PURE__ */ $.jsxs("div", {
							className: "mp-seek",
							"data-disabled": !i || void 0,
							children: [
								/* @__PURE__ */ $.jsx("output", {
									id: "elapsed",
									className: "mp-time",
									children: TS(_)
								}),
								/* @__PURE__ */ $.jsx("div", {
									className: "mp-seek-slider",
									id: "seek",
									onPointerUp: () => e.commitScrub(),
									onPointerCancel: () => e.commitScrub(),
									onBlur: () => e.commitScrub(),
									onKeyUp: (t) => {
										[
											"ArrowLeft",
											"ArrowRight",
											"ArrowUp",
											"ArrowDown",
											"PageUp",
											"PageDown",
											"Home",
											"End"
										].includes(t.key) && e.commitScrub();
									},
									children: i ? /* @__PURE__ */ $.jsx(pS, {
										label: "",
										showValue: !1,
										value: Math.round(_ * 10) / 10,
										min: 0,
										max: Math.max(1, v),
										step: 1,
										onChange: (t) => e.scrub(Number(t)),
										color: "#ff6b93",
										size: "sm"
									}) : /* @__PURE__ */ $.jsx("span", {
										className: "mp-seek-empty",
										"aria-hidden": "true"
									})
								}),
								/* @__PURE__ */ $.jsx("output", {
									id: "duration",
									className: "mp-time",
									children: TS(v)
								})
							]
						}),
						/* @__PURE__ */ $.jsxs("div", {
							className: "mp-transport-row",
							children: [
								/* @__PURE__ */ $.jsxs(C6, {
									"aria-label": "Управление воспроизведением",
									size: "md",
									className: "mp-transport bg-[#d6215a] text-white",
									children: [/* @__PURE__ */ $.jsx(w6, {
										id: "play",
										"aria-label": r?.playing ? "Пауза" : "Воспроизвести",
										disabled: S || s === "play",
										onClick: () => void c("play", () => e.playPause(), (t) => e.say("feedback", t, !0)),
										children: r?.playing ? /* @__PURE__ */ $.jsx(b_, { "aria-hidden": "true" }) : /* @__PURE__ */ $.jsx(y_, { "aria-hidden": "true" })
									}), /* @__PURE__ */ $.jsx(w6, {
										id: "skip",
										"aria-label": "Следующий трек",
										disabled: C || s === "skip",
										onClick: () => void c("skip", () => e.skipTrack(), (t) => e.say("feedback", t, !0)),
										children: /* @__PURE__ */ $.jsx(g_, { "aria-hidden": "true" })
									})]
								}),
								/* @__PURE__ */ $.jsxs("p", {
									className: "mp-transport-meta",
									children: [
										"Очередь: ",
										o.length,
										" ",
										ES(o.length),
										" · ",
										r?.background?.enabled ? "фон включён" : "фон выключен"
									]
								}),
								/* @__PURE__ */ $.jsx(tv, {
									id: "current-refund",
									size: "sm",
									hidden: !i?.redemptionId || !!i?.settled,
									disabled: s === "refund-current" || i?.refund === "pending",
									onClick: () => {
										i && c("refund-current", () => e.itemAction("refund", i.id), (t) => e.say("feedback", t, !0));
									},
									children: "Вернуть баллы"
								})
							]
						}),
						/* @__PURE__ */ $.jsxs("div", {
							className: "mp-player-status-row",
							children: [/* @__PURE__ */ $.jsx("p", {
								id: "player-status",
								className: "hint mp-player-status",
								children: t.preview.status
							}), /* @__PURE__ */ $.jsx(tv, {
								id: "enable-preview",
								size: "sm",
								material: "tinted",
								className: "bg-[#d6215a] text-white",
								hidden: !t.preview.showUnlock,
								onClick: () => e.enablePreview(),
								children: "Включить звук в пульте"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ $.jsxs("div", {
				className: "mp-levels",
				"aria-label": "Громкость",
				children: [/* @__PURE__ */ $.jsxs(t3, {
					className: "mp-level-card",
					tint: .36,
					blur: 2,
					children: [
						/* @__PURE__ */ $.jsxs("div", {
							className: "mp-level-head",
							children: [/* @__PURE__ */ $.jsx("span", {
								className: "mp-level-title",
								children: "Личное прослушивание"
							}), /* @__PURE__ */ $.jsx(w7, {
								checked: t.monitor.enabled,
								onChange: (t) => e.setMonitorEnabled(t),
								label: "Для меня",
								size: "sm",
								shape: "rounded"
							})]
						}),
						/* @__PURE__ */ $.jsx(pS, {
							label: "Личная громкость",
							value: Math.round(t.monitor.volume * 100),
							min: 0,
							max: 100,
							step: 1,
							onChange: (t) => e.setMonitorVolume(Number(t) / 100),
							color: "#ff6b93",
							size: "md"
						}),
						/* @__PURE__ */ $.jsxs("p", {
							className: "lgm-hint",
							children: [/* @__PURE__ */ $.jsxs("span", {
								id: "local-volume-value",
								children: [Math.round(t.monitor.volume * 100), "%"]
							}), " · только в этом браузере"]
						})
					]
				}), /* @__PURE__ */ $.jsxs(t3, {
					className: "mp-level-card",
					tint: .36,
					blur: 2,
					children: [
						/* @__PURE__ */ $.jsxs("div", {
							className: "mp-level-head",
							children: [/* @__PURE__ */ $.jsx("span", {
								className: "mp-level-title",
								children: "Звук для OBS"
							}), /* @__PURE__ */ $.jsxs("span", {
								id: "obs-volume-value",
								className: "mp-level-value",
								children: [f, "%"]
							})]
						}),
						/* @__PURE__ */ $.jsx("div", {
							onPointerDown: () => {
								m.current = !0;
							},
							onPointerUp: () => {
								m.current = !1, clearTimeout(h.current), e.updateSetting({ volume: Math.round(f) / 100 });
							},
							onPointerCancel: () => {
								m.current = !1, clearTimeout(h.current), e.updateSetting({ volume: Math.round(f) / 100 });
							},
							onBlur: () => {
								m.current = !1, clearTimeout(h.current), e.updateSetting({ volume: Math.round(f) / 100 });
							},
							children: /* @__PURE__ */ $.jsx(pS, {
								label: "Громкость OBS",
								value: f,
								min: 0,
								max: 100,
								step: 1,
								onChange: (e) => {
									p(Number(e)), w(Number(e));
								},
								color: "#ffb45e",
								size: "md"
							})
						}),
						/* @__PURE__ */ $.jsx("p", {
							className: "lgm-hint",
							children: "Звук на трансляции"
						})
					]
				})]
			}),
			/* @__PURE__ */ $.jsx("div", {
				className: "mp-bg-quick-slot",
				"aria-hidden": "true",
				children: /* @__PURE__ */ $.jsx(aC, { controller: e })
			})
		]
	});
}
function iC({ controller: e }) {
	let t = K.useSyncExternalStore(e.subscribe, e.getSnapshot).state?.background, [n, r] = K.useState(null);
	if (!t?.total) return null;
	let i = async (t, i) => {
		if (!n) {
			r(t);
			try {
				await e.background(i);
			} catch (t) {
				e.say("bg", t instanceof Error ? t.message : String(t), !0);
			} finally {
				r(null);
			}
		}
	};
	return /* @__PURE__ */ $.jsxs("div", {
		id: "bg-quick",
		className: "bg-quick mp-bg-quick",
		children: [/* @__PURE__ */ $.jsxs("span", { children: [/* @__PURE__ */ $.jsx("span", {
			className: "hint",
			children: "Фон"
		}), /* @__PURE__ */ $.jsx("strong", {
			id: "bg-current-source",
			children: t.title || "Яндекс Музыка"
		})] }), /* @__PURE__ */ $.jsxs("div", { children: [
			/* @__PURE__ */ $.jsx(tv, {
				id: "bg-previous",
				size: "sm",
				"aria-label": "Предыдущий фоновый трек",
				disabled: !t.enabled || n !== null,
				onClick: () => void i("previous", "previous"),
				children: "‹"
			}),
			/* @__PURE__ */ $.jsx(tv, {
				id: "bg-next",
				size: "sm",
				"aria-label": "Следующий фоновый трек",
				disabled: !t.enabled || n !== null,
				onClick: () => void i("next", "next"),
				children: "›"
			}),
			/* @__PURE__ */ $.jsx(tv, {
				id: "bg-toggle",
				size: "sm",
				disabled: n !== null,
				onClick: () => void i("toggle", t.enabled ? "stop" : "resume"),
				children: t.enabled ? "Выключить фон" : "Включить фон"
			})
		] })]
	});
}
function aC({ controller: e }) {
	let t = K.useRef(null);
	return K.useEffect(() => {
		let n = t.current;
		if (!n) return;
		let r = document.createElement("div");
		r.id = "bg-quick", r.className = "bg-quick mp-bg-quick", n.appendChild(r);
		let i = le.createRoot(r);
		return i.render(/* @__PURE__ */ $.jsx(iC, { controller: e })), () => {
			i.unmount(), r.remove();
		};
	}, [e]), /* @__PURE__ */ $.jsx("div", {
		ref: t,
		className: "mp-bg-quick-host"
	});
}
function oC({ item: e, controller: t, draggable: n, first: r, last: i, onDragStart: a, onDragOver: o, onDrop: s, onDragEnd: c, dragging: l, over: u }) {
	let [d, f] = K.useState(null), [p, m] = K.useState(!1), h = async (e, n, r = "feedback") => {
		if (!d) {
			f(e);
			try {
				await n();
			} catch (e) {
				t.say(r, e instanceof Error ? e.message : String(e), !0);
			} finally {
				f(null);
			}
		}
	}, g = [
		e.user,
		ue[e.provider] || e.provider,
		e.substituted ? "версия YouTube" : null,
		e.duration ? TS(e.duration) : null,
		q[e.status] || e.status,
		e.refund === "returned" ? "Баллы возвращены" : e.settled ? "Закрыта" : null
	].filter(Boolean).join(" · "), _ = !(!e.redemptionId || e.settled);
	return /* @__PURE__ */ $.jsxs("li", {
		className: `mp-queue-item${l ? " dragging" : ""}${u ? " drop-before" : ""}`,
		"data-id": e.id,
		draggable: n,
		onDragStart: a,
		onDragOver: o,
		onDrop: s,
		onDragEnd: c,
		title: n ? "Перетащите трек или используйте стрелки" : void 0,
		children: [/* @__PURE__ */ $.jsxs("div", {
			className: `mp-queue-copy${e.coverFilename && !p ? " with-cover" : ""}`,
			children: [e.coverFilename && !p ? /* @__PURE__ */ $.jsx("img", {
				className: "mp-queue-cover",
				src: `cover/${e.id}`,
				alt: "",
				width: 36,
				height: 36,
				loading: "lazy",
				onError: () => m(!0)
			}) : null, /* @__PURE__ */ $.jsxs("div", { children: [
				/* @__PURE__ */ $.jsx("strong", { children: e.title }),
				/* @__PURE__ */ $.jsx("span", {
					className: "meta",
					children: g
				}),
				e.error || e.refundError ? /* @__PURE__ */ $.jsx("span", {
					className: "reason",
					children: e.refundError || e.error
				}) : null
			] })]
		}), /* @__PURE__ */ $.jsxs("div", {
			className: "mp-row-actions",
			children: [n ? /* @__PURE__ */ $.jsxs($.Fragment, { children: [/* @__PURE__ */ $.jsx(tv, {
				size: "sm",
				"aria-label": `Выше: ${e.title}`,
				disabled: r || d !== null,
				onClick: () => void h("up", () => t.moveTrack(e.id, -1)),
				children: "↑"
			}), /* @__PURE__ */ $.jsx(tv, {
				size: "sm",
				"aria-label": `Ниже: ${e.title}`,
				disabled: i || d !== null,
				onClick: () => void h("down", () => t.moveTrack(e.id, 1)),
				children: "↓"
			})] }) : null, _ ? /* @__PURE__ */ $.jsx(tv, {
				size: "sm",
				disabled: e.refund === "pending" || d !== null,
				onClick: () => void h("refund", () => t.itemAction("refund", e.id)),
				children: e.refund === "pending" ? "Возвращаем…" : e.refund === "retry" ? "Повторить возврат" : "Вернуть баллы"
			}) : n ? /* @__PURE__ */ $.jsx(tv, {
				size: "sm",
				"aria-label": `Убрать: ${e.title}`,
				disabled: d !== null,
				onClick: () => void h("remove", () => t.itemAction("remove", e.id)),
				children: /* @__PURE__ */ $.jsx(h_, { "aria-hidden": "true" })
			}) : null]
		})]
	});
}
function sC({ controller: e, snap: t }) {
	let n = t.state, [r, i] = K.useState(""), [a, o] = K.useState(null), [s, c] = K.useState(null), { run: l } = tC(), u = (n?.items || []).filter((e) => ["ready", "resolving"].includes(e.status)), d = async () => {
		await l("add", () => e.addTrack(r), (t) => e.say("add", t, !0)) && i("");
	};
	return /* @__PURE__ */ $.jsxs(t3, {
		className: "lgm-queue lgm-panel queue-column mp-queue-card",
		tint: .46,
		blur: 2.2,
		children: [
			/* @__PURE__ */ $.jsxs("div", {
				className: "lgm-panel-head mp-panel-head",
				children: [/* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("p", {
					className: "lgm-panel-kicker",
					children: "Заказ зрителя"
				}), /* @__PURE__ */ $.jsx("h2", {
					className: "lgm-panel-title",
					id: "queue-title",
					children: "Добавить трек"
				})] }), /* @__PURE__ */ $.jsx("span", {
					id: "queue-count",
					className: "mp-count-badge",
					children: u.length
				})]
			}),
			/* @__PURE__ */ $.jsx("p", {
				className: "lgm-panel-sub",
				children: "YouTube, VK, Spotify или Яндекс Музыка — одна ссылка."
			}),
			/* @__PURE__ */ $.jsxs("form", {
				id: "add-form",
				className: "lgm-add-form mp-add-form",
				onSubmit: (e) => {
					e.preventDefault(), d();
				},
				children: [
					/* @__PURE__ */ $.jsxs(r_, {
						name: "track-url",
						className: "lgm-field",
						children: [/* @__PURE__ */ $.jsx(i_, {
							className: "lgm-field-label",
							children: "Ссылка"
						}), /* @__PURE__ */ $.jsx(lx, {
							id: "url",
							size: "lg",
							type: "url",
							inputMode: "url",
							value: r,
							onValueChange: i,
							placeholder: "https://music.yandex.ru/...",
							required: !0,
							autoComplete: "off",
							spellCheck: !1,
							clearable: !0,
							clearLabel: "Очистить ссылку",
							className: "w-full"
						})]
					}),
					/* @__PURE__ */ $.jsx(T2, {
						id: "add",
						type: "submit",
						size: "lg",
						material: "tinted",
						className: "lgm-add-action w-full bg-[#d6215a] text-white",
						pendingLabel: "Добавляю",
						successLabel: "Добавлено",
						resetAfter: 1800,
						disabled: !r.trim(),
						onAction: d,
						children: "Добавить в очередь"
					}),
					/* @__PURE__ */ $.jsx(eC, {
						id: "add-feedback",
						message: t.messages.add
					})
				]
			}),
			/* @__PURE__ */ $.jsxs("div", {
				className: "lgm-switch-list mp-switch-list",
				children: [
					/* @__PURE__ */ $.jsx(wS, {
						label: "Показывать клип",
						checked: !!n?.settings.showVideo,
						onChange: (t) => void e.updateSetting({ showVideo: t }),
						size: "md",
						color: "#d6215a"
					}),
					/* @__PURE__ */ $.jsx(wS, {
						label: "Автовоспроизведение очереди",
						checked: !!n?.settings.autoPlay,
						onChange: (t) => void e.updateSetting({ autoPlay: t }),
						size: "md",
						color: "#d6215a"
					}),
					/* @__PURE__ */ $.jsx("p", {
						id: "autoplay-hint",
						className: "lgm-hint",
						children: "Выключите, чтобы каждый следующий трек ждал нажатия ▶."
					}),
					/* @__PURE__ */ $.jsx("p", {
						id: "source-hint",
						className: "lgm-hint",
						children: "Только один трек. Альбомы и плейлисты не принимаются."
					})
				]
			}),
			/* @__PURE__ */ $.jsxs("section", {
				className: "mp-queue-section",
				"aria-labelledby": "queue-heading",
				children: [
					/* @__PURE__ */ $.jsxs("div", {
						className: "mp-section-heading",
						children: [/* @__PURE__ */ $.jsx("h2", {
							id: "queue-heading",
							children: "Очередь"
						}), /* @__PURE__ */ $.jsx("span", { children: u.length })]
					}),
					/* @__PURE__ */ $.jsxs("div", {
						id: "empty-queue",
						className: "mp-empty-queue",
						hidden: u.length > 0,
						children: [/* @__PURE__ */ $.jsx("strong", { children: "Заказов пока нет" }), /* @__PURE__ */ $.jsx("p", { children: "Добавь ссылку выше или дождись заказа зрителя." })]
					}),
					/* @__PURE__ */ $.jsx("ol", {
						id: "queue",
						className: "mp-track-list",
						onDragOver: (e) => {
							a && e.preventDefault();
						},
						onDrop: (t) => {
							if (!a) return;
							t.preventDefault();
							let n = t.target.closest("li")?.dataset.id || null;
							n !== a && e.moveBefore(a, n), o(null), c(null);
						},
						children: u.map((t, n) => /* @__PURE__ */ $.jsx(oC, {
							item: t,
							controller: e,
							draggable: !0,
							first: n === 0,
							last: n === u.length - 1,
							dragging: a === t.id,
							over: s === t.id && a !== t.id,
							onDragStart: (e) => {
								o(t.id), e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", t.id);
							},
							onDragOver: (e) => {
								a && (e.preventDefault(), e.dataTransfer.dropEffect = "move", c(t.id));
							},
							onDrop: (n) => {
								n.preventDefault(), n.stopPropagation(), a && a !== t.id && e.moveBefore(a, t.id), o(null), c(null);
							},
							onDragEnd: () => {
								o(null), c(null);
							}
						}, t.id))
					})
				]
			})
		]
	});
}
function cC({ controller: e, snap: t }) {
	let n = t.state?.overlayUrl || "", r = n ? new URL(n, location.href).href : "", i = r ? new URL(n, location.href).origin + "/obs/view/music/…" : "Готовим ссылку…";
	return /* @__PURE__ */ $.jsxs(t3, {
		className: "lgm-obs obs-setup mp-obs-card",
		tint: .42,
		blur: 2,
		children: [
			/* @__PURE__ */ $.jsxs("div", {
				className: "mp-section-head",
				children: [/* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("p", {
					className: "lgm-panel-kicker",
					children: "OBS"
				}), /* @__PURE__ */ $.jsx("h2", {
					className: "lgm-section-title",
					id: "obs-heading",
					children: "Ссылка для OBS"
				})] }), /* @__PURE__ */ $.jsx("p", {
					className: "lgm-section-note",
					children: "960 × 640 · Управлять аудио через OBS"
				})]
			}),
			/* @__PURE__ */ $.jsxs("div", {
				className: "lgm-obs-row mp-obs-row",
				children: [
					/* @__PURE__ */ $.jsx("div", {
						className: "lgm-obs-field mp-obs-field",
						children: /* @__PURE__ */ $.jsx(lx, {
							id: "overlay-url",
							readOnly: !0,
							clearable: !1,
							value: i,
							"aria-label": "Личная ссылка для OBS",
							className: "w-full",
							inputClassName: "text-[13px]"
						})
					}),
					/* @__PURE__ */ $.jsxs(tv, {
						id: "copy",
						type: "button",
						size: "md",
						material: "tinted",
						className: "bg-[#d6215a] text-white",
						disabled: !n,
						onClick: () => void e.copyOverlayLink(),
						children: [/* @__PURE__ */ $.jsx(S_, { "aria-hidden": "true" }), " Копировать"]
					}),
					/* @__PURE__ */ $.jsx(tv, {
						asChild: !0,
						size: "md",
						children: /* @__PURE__ */ $.jsxs("a", {
							id: "open-overlay",
							href: r || "#",
							target: "_blank",
							rel: "noopener noreferrer",
							"aria-disabled": !n,
							onClick: (e) => {
								n || e.preventDefault();
							},
							children: [/* @__PURE__ */ $.jsx(x_, { "aria-hidden": "true" }), " Открыть"]
						})
					})
				]
			}),
			/* @__PURE__ */ $.jsx(eC, {
				id: "copy-feedback",
				message: t.messages.copy,
				className: "lgm-copy-note"
			})
		]
	});
}
function lC({ controller: e, snap: t }) {
	let n = t.state, r = n?.background, i = n?.yandex || {}, [a, o] = K.useState("likes"), [s, c] = K.useState(""), [l, u] = K.useState(null), d = t.search.scope, f = K.useMemo(() => [{
		value: "likes",
		label: `Любимые треки${Number.isFinite(t.library.likesCount) ? " · " + t.library.likesCount : ""}`
	}, ...t.library.playlists.map((e) => ({
		value: e.key,
		label: `${e.group === "saved" ? "Сохранённый · " : ""}${e.title}${Number.isFinite(e.count) ? " · " + e.count : ""}`
	}))], [t.library]), p = r?.enabled ? r.title || "Подготовка…" : r?.total ? "Выключена" : "Не включена", m = async (t, n, r = {}) => {
		if (!l) {
			u(t);
			try {
				await e.background(n, r);
			} catch (t) {
				e.say("bg", t instanceof Error ? t.message : String(t), !0);
			} finally {
				u(null);
			}
		}
	}, h = () => {
		e.search(s);
	};
	return /* @__PURE__ */ $.jsxs(t3, {
		className: "lgm-background lgm-panel mp-background-card",
		id: "background-panel",
		tint: .42,
		blur: 2,
		children: [
			/* @__PURE__ */ $.jsxs("div", {
				className: "mp-section-head",
				children: [/* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("p", {
					className: "lgm-panel-kicker",
					children: "Фоновая музыка"
				}), /* @__PURE__ */ $.jsx("h2", {
					className: "lgm-panel-title workspace-section-title",
					id: "bg-title",
					children: "Фоновая Яндекс Музыка"
				})] }), /* @__PURE__ */ $.jsx("span", {
					className: "mp-state-pill",
					id: "bg-state",
					children: p
				})]
			}),
			/* @__PURE__ */ $.jsxs("div", {
				className: "lgm-bg-grid mp-bg-grid",
				children: [/* @__PURE__ */ $.jsxs("section", {
					className: "lgm-bg-col mp-bg-col",
					"aria-label": "Моя музыка",
					children: [
						/* @__PURE__ */ $.jsx("h3", {
							className: "lgm-col-title",
							children: "Моя музыка"
						}),
						/* @__PURE__ */ $.jsxs("div", {
							className: "lgm-wave-row mp-wave-row",
							children: [/* @__PURE__ */ $.jsx(tv, {
								id: "bg-wave",
								size: "md",
								material: "tinted",
								className: "bg-[#d6215a] text-white",
								disabled: !i.connected || l !== null,
								onClick: () => void m("wave", "source", { kind: "wave" }),
								children: "Моя волна"
							}), /* @__PURE__ */ $.jsx("p", {
								className: "lgm-hint",
								children: "Поток по вашим вкусам"
							})]
						}),
						/* @__PURE__ */ $.jsxs("div", {
							className: "mp-library-block",
							children: [/* @__PURE__ */ $.jsx("span", {
								className: "mp-field-caption",
								children: "Моя коллекция"
							}), /* @__PURE__ */ $.jsxs("div", {
								className: "lgm-library-row mp-library-row",
								children: [/* @__PURE__ */ $.jsx("div", {
									className: "lgm-select-grow mp-select-grow",
									children: /* @__PURE__ */ $.jsx(b5, {
										label: "Коллекция",
										options: f,
										value: a,
										onValueChange: (e) => o(e || "likes"),
										disabled: !i.connected
									})
								}), /* @__PURE__ */ $.jsx(tv, {
									id: "bg-library-play",
									size: "md",
									material: "tinted",
									className: "bg-[#d6215a] text-white",
									disabled: !i.connected || l !== null,
									onClick: () => void m("library", "source", a === "likes" ? { kind: "likes" } : {
										kind: "playlist",
										key: a
									}),
									children: "Слушать"
								})]
							})]
						}),
						/* @__PURE__ */ $.jsx("p", {
							className: "lgm-hint lgm-bg-note",
							children: "Заказ дождётся конца фоновой песни. После очереди заказов продолжится выбранная музыка."
						}),
						/* @__PURE__ */ $.jsx("p", {
							className: "lgm-hint",
							children: "Смена источника и кнопки назад/вперёд не прерывают уже играющий заказ."
						})
					]
				}), /* @__PURE__ */ $.jsxs("section", {
					className: "lgm-bg-col mp-bg-col",
					"aria-label": "Поиск треков и плейлистов Яндекса",
					children: [
						/* @__PURE__ */ $.jsx("h3", {
							className: "lgm-col-title",
							children: "Поиск треков и плейлистов"
						}),
						/* @__PURE__ */ $.jsx(w4, {
							"aria-label": "Где искать",
							options: [{
								value: "track",
								label: "Треки"
							}, {
								value: "playlist",
								label: "Плейлисты"
							}],
							value: d,
							onValueChange: (t) => {
								e.setSearchScope(t), s.trim() && e.search(s);
							},
							size: "sm",
							className: "mp-search-tabs"
						}),
						/* @__PURE__ */ $.jsxs("form", {
							id: "bg-search-form",
							className: "lgm-search-form mp-search-form",
							onSubmit: (e) => {
								e.preventDefault(), h();
							},
							children: [/* @__PURE__ */ $.jsxs(r_, {
								name: "bg-search",
								className: "lgm-search-field mp-search-field",
								children: [/* @__PURE__ */ $.jsx(i_, {
									className: "mp-field-caption",
									children: de[d].label
								}), /* @__PURE__ */ $.jsx(lx, {
									id: "bg-query",
									type: "search",
									maxLength: 120,
									required: !0,
									value: s,
									onValueChange: (e) => c(e),
									placeholder: de[d].placeholder,
									"aria-label": de[d].label,
									clearable: !0,
									clearLabel: "Очистить поиск",
									className: "w-full"
								})]
							}), /* @__PURE__ */ $.jsxs(tv, {
								id: "bg-search",
								type: "submit",
								size: "md",
								material: "tinted",
								className: "bg-[#d6215a] text-white",
								disabled: !i.connected,
								children: [/* @__PURE__ */ $.jsx(__, { "aria-hidden": "true" }), " Найти"]
							})]
						}),
						/* @__PURE__ */ $.jsx("ol", {
							id: "bg-results",
							className: "mp-track-list mp-search-results",
							"aria-label": "Результаты поиска",
							children: t.search.results.map((e) => {
								let t = "key" in e, n = e;
								return /* @__PURE__ */ $.jsxs("li", {
									className: "mp-result",
									children: [/* @__PURE__ */ $.jsxs("div", {
										className: "mp-result-copy",
										children: [/* @__PURE__ */ $.jsx("strong", { children: n.title }), /* @__PURE__ */ $.jsx("span", {
											className: "meta",
											children: t ? [function(e) {
												if (!Number.isFinite(e)) return "Плейлист";
												let t = Math.max(0, Math.round(Number(e))), n = t % 10, r = t % 100;
												return t + " " + (n === 1 && r !== 11 ? "трек" : n >= 2 && n <= 4 && (r < 12 || r > 14) ? "трека" : "треков");
											}(n.count), n.owner].filter(Boolean).join(" · ") : TS(n.duration || 0)
										})]
									}), /* @__PURE__ */ $.jsx(tv, {
										size: "sm",
										"aria-label": t ? "Фоном плейлист: " + n.title : "Фоном: " + n.title,
										disabled: !i.connected || l !== null,
										onClick: () => void m(t ? "playlist-" + n.key : "track-" + n.trackId, "source", t ? {
											kind: "playlist",
											key: n.key
										} : {
											kind: "track",
											key: n.trackId + ":" + n.albumId
										}),
										children: "Слушать"
									})]
								}, t ? n.key : n.trackId + ":" + n.albumId);
							})
						}),
						/* @__PURE__ */ $.jsx(eC, {
							id: "bg-search-feedback",
							message: t.messages.bgSearch
						})
					]
				})]
			}),
			/* @__PURE__ */ $.jsx(eC, {
				id: "bg-feedback",
				message: t.messages.bg
			}),
			/* @__PURE__ */ $.jsx("p", {
				className: "lgm-hint lgm-bg-note",
				children: "«Для меня» меняет только ваше прослушивание. «Для OBS» — звук виджета. Личное прослушивание не должно повторно попадать в захват звука рабочего стола OBS."
			})
		]
	});
}
function uC({ controller: e, snap: t }) {
	let n = t.state, r = n?.settings, i = n?.yandex || {}, a = n?.vk || {}, { busy: o, run: s } = tC(), [c, l] = K.useState(String(r ? r.maxDuration / 60 : 10)), [u, d] = K.useState(String(r?.maxQueue ?? 40)), [f, p] = K.useState(!!r?.allowSearch);
	return K.useEffect(() => {
		l(String(r ? r.maxDuration / 60 : 10)), d(String(r?.maxQueue ?? 40)), p(!!r?.allowSearch);
	}, [
		r?.maxDuration,
		r?.maxQueue,
		r?.allowSearch
	]), /* @__PURE__ */ $.jsxs(t3, {
		className: "lgm-settings mp-settings-card",
		id: "settings",
		tint: .4,
		blur: 2,
		children: [
			/* @__PURE__ */ $.jsx("div", {
				className: "mp-section-head",
				children: /* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("p", {
					className: "lgm-panel-kicker",
					children: "Настройки"
				}), /* @__PURE__ */ $.jsx("h2", {
					className: "lgm-panel-title workspace-section-title",
					id: "settings-title",
					children: "Настройки и сервисы"
				})] })
			}),
			/* @__PURE__ */ $.jsxs(m8, {
				variant: "tiles",
				defaultValue: ["playback"],
				className: "lgm-accordion mp-accordion",
				children: [/* @__PURE__ */ $.jsxs(h8, {
					value: "playback",
					children: [/* @__PURE__ */ $.jsx(g8, { children: "Воспроизведение" }), /* @__PURE__ */ $.jsx(_8, { children: /* @__PURE__ */ $.jsxs("form", {
						id: "settings-form",
						className: "mp-form",
						onSubmit: (t) => {
							t.preventDefault(), s("settings", () => e.saveSettings({
								maxDuration: Number(c) * 60,
								maxQueue: Number(u),
								allowSearch: f
							}), (t) => e.say("settings", t, !0));
						},
						children: [
							/* @__PURE__ */ $.jsxs("div", {
								className: "mp-field-pair",
								children: [/* @__PURE__ */ $.jsxs(r_, {
									name: "max-duration",
									className: "mp-field",
									children: [/* @__PURE__ */ $.jsx(i_, {
										className: "mp-field-caption",
										children: "Лимит, мин"
									}), /* @__PURE__ */ $.jsx(lx, {
										id: "max-duration",
										type: "number",
										min: 1,
										max: 30,
										step: 1,
										value: c,
										onValueChange: (e) => l(e),
										required: !0,
										className: "w-full"
									})]
								}), /* @__PURE__ */ $.jsxs(r_, {
									name: "max-queue",
									className: "mp-field",
									children: [/* @__PURE__ */ $.jsx(i_, {
										className: "mp-field-caption",
										children: "Мест в очереди"
									}), /* @__PURE__ */ $.jsx(lx, {
										id: "max-queue",
										type: "number",
										min: 1,
										max: 100,
										value: u,
										onValueChange: (e) => d(e),
										required: !0,
										className: "w-full"
									})]
								})]
							}),
							/* @__PURE__ */ $.jsx(w7, {
								checked: f,
								onChange: p,
								label: "Искать версию Spotify на YouTube",
								size: "sm",
								shape: "rounded"
							}),
							/* @__PURE__ */ $.jsx("p", {
								className: "lgm-hint",
								children: "Найденная версия помечается в очереди. Яндекс Музыка и VK проверяются по исходной ссылке."
							}),
							/* @__PURE__ */ $.jsx(tv, {
								id: "save-settings",
								type: "submit",
								material: "tinted",
								className: "bg-[#d6215a] text-white",
								disabled: o === "settings",
								children: "Сохранить настройки"
							}),
							/* @__PURE__ */ $.jsx(eC, {
								id: "settings-feedback",
								message: t.messages.settings
							})
						]
					}) })]
				}), /* @__PURE__ */ $.jsxs(h8, {
					value: "accounts",
					children: [/* @__PURE__ */ $.jsx(g8, { children: "Аккаунты музыкальных сервисов" }), /* @__PURE__ */ $.jsx(_8, { children: /* @__PURE__ */ $.jsxs("section", {
						className: "mp-accounts",
						"aria-labelledby": "sources-heading",
						children: [
							/* @__PURE__ */ $.jsxs("div", {
								className: "mp-provider-row",
								children: [/* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("strong", { children: "Яндекс Музыка" }), /* @__PURE__ */ $.jsx("span", {
									id: "yandex-status",
									children: i.connected ? (i.login || "Аккаунт подключён") + (i.hasPlus ? " · Плюс" : "") : i.error || "Не подключена"
								})] }), /* @__PURE__ */ $.jsx(tv, {
									id: "connect-yandex",
									size: "sm",
									disabled: o === "yandex",
									onClick: () => void s("yandex", () => e.connectYandex(), (t) => e.say("yandex", t, !0)),
									children: i.connected ? "Переподключить" : "Подключить Яндекс"
								})]
							}),
							/* @__PURE__ */ $.jsx("p", {
								className: "lgm-hint",
								children: "Используется ваш аккаунт с Плюсом. Пароль вводится только на странице Яндекса."
							}),
							/* @__PURE__ */ $.jsxs("div", {
								id: "yandex-device",
								className: "device mp-device",
								hidden: !i.pending,
								children: [/* @__PURE__ */ $.jsx("p", { children: "Подтвердите вход для Ankuzo OBS на странице Яндекса." }), /* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("strong", {
									id: "yandex-code",
									children: i.pending?.userCode || ""
								}), /* @__PURE__ */ $.jsx("a", {
									id: "yandex-link",
									className: "lgm-button-link",
									href: i.pending?.verificationUri || "#",
									target: "_blank",
									rel: "noopener noreferrer",
									children: "Открыть Яндекс"
								})] })]
							}),
							/* @__PURE__ */ $.jsx(eC, {
								id: "yandex-feedback",
								message: t.messages.yandex
							}),
							/* @__PURE__ */ $.jsxs("div", {
								className: "mp-provider-row",
								children: [/* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("strong", { children: "VK Музыка" }), /* @__PURE__ */ $.jsx("span", {
									id: "vk-status",
									children: a.connected ? "Аккаунт подключён" : a.pending ? "Ожидаем подтверждение в VK" : "Для полных треков подключите аккаунт"
								})] }), /* @__PURE__ */ $.jsx(tv, {
									id: "connect-vk",
									size: "sm",
									disabled: o === "vk",
									onClick: () => void s("vk", () => e.connectVk(), (t) => e.say("vk", t, !0)),
									children: a.connected ? "Проверить подключение" : "Подключить VK"
								})]
							}),
							/* @__PURE__ */ $.jsxs("div", {
								id: "vk-device",
								className: "vk-device mp-vk-device",
								hidden: !a.pending,
								children: [a.pending ? /* @__PURE__ */ $.jsx("img", {
									id: "vk-qr",
									width: 250,
									height: 220,
									alt: "QR-код входа в VK на сервере Ankuzo",
									src: t.vkQrUrl
								}) : null, /* @__PURE__ */ $.jsxs("div", { children: [
									/* @__PURE__ */ $.jsx("strong", { children: "Вход в VK на сервере Ankuzo" }),
									/* @__PURE__ */ $.jsx("p", {
										className: "lgm-hint",
										children: "Отсканируйте код в приложении VK и подтвердите вход. Сеанс сохраняется только на вашем сервере."
									}),
									/* @__PURE__ */ $.jsxs(tv, {
										id: "refresh-vk",
										size: "sm",
										disabled: o === "vk",
										onClick: () => void s("vk", () => e.connectVk(), (t) => e.say("vk", t, !0)),
										children: [/* @__PURE__ */ $.jsx(v_, { "aria-hidden": "true" }), " Обновить QR-код"]
									})
								] })]
							}),
							/* @__PURE__ */ $.jsx(eC, {
								id: "vk-feedback",
								message: t.messages.vk
							})
						]
					}) })]
				})]
			}),
			/* @__PURE__ */ $.jsx("p", {
				className: "lgm-hint obs-help mp-obs-help",
				children: "В OBS добавьте источник «Браузер»: 960 × 640, ссылка выше. Включите «Управлять аудио через OBS». Галочка клипа меняет вид: видео или компактная карточка."
			})
		]
	});
}
function dC({ controller: e, snap: t }) {
	let n = t.state, r = n?.twitch, i = n?.settings, { busy: a, run: o } = tC(), [s, c] = K.useState(r?.rewardId || ""), [l, u] = K.useState(i?.rewardTitle || "Заказать музыку"), [d, f] = K.useState(String(i?.rewardCost ?? 500)), [p, m] = K.useState(!!i?.autoRefund);
	K.useEffect(() => c(r?.rewardId || ""), [r?.rewardId]), K.useEffect(() => {
		u(i?.rewardTitle || "Заказать музыку"), f(String(i?.rewardCost ?? 500)), m(!!i?.autoRefund);
	}, [
		i?.rewardTitle,
		i?.rewardCost,
		i?.autoRefund
	]);
	let h = r?.rewardId ? "Награда выбрана. Новые заказы проверяются автоматически." : r?.connected ? "Создайте награду с вводом ссылки или выберите существующую." : "Подключите канал кнопкой вверху страницы.";
	return /* @__PURE__ */ $.jsxs("section", {
		id: "points-settings",
		className: "mp-points",
		"aria-label": "Баллы и награды",
		children: [/* @__PURE__ */ $.jsxs(t3, {
			className: "mp-points-card",
			tint: .4,
			blur: 2,
			children: [
				/* @__PURE__ */ $.jsx("div", {
					className: "mp-section-head",
					children: /* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("p", {
						className: "lgm-panel-kicker",
						children: "Баллы"
					}), /* @__PURE__ */ $.jsx("h2", {
						className: "lgm-panel-title",
						id: "rewards-title",
						children: "Награда за музыку"
					})] })
				}),
				/* @__PURE__ */ $.jsx("p", {
					id: "reward-hint",
					className: "lgm-hint",
					children: h
				}),
				/* @__PURE__ */ $.jsxs("div", {
					id: "reward-select-wrap",
					className: "mp-reward-select",
					hidden: !r?.connected || !t.rewards.list.length,
					children: [/* @__PURE__ */ $.jsx(b5, {
						label: "Используемая награда приложения",
						options: t.rewards.list.map((e) => ({
							value: e.id,
							label: `${e.title} · ${e.cost} баллов`
						})),
						value: s,
						onValueChange: (e) => c(e || ""),
						placeholder: "Выберите награду",
						disabled: !r?.connected
					}), /* @__PURE__ */ $.jsx(tv, {
						id: "select-reward",
						size: "sm",
						disabled: a === "select-reward" || !r?.connected,
						onClick: () => void o("select-reward", () => e.selectReward(s || ""), (t) => e.say("reward", t, !0)),
						children: "Использовать награду"
					})]
				}),
				/* @__PURE__ */ $.jsx("h3", {
					className: "mp-subheading",
					children: "Создать новую награду"
				}),
				/* @__PURE__ */ $.jsx("p", {
					className: "lgm-hint",
					children: "Название и стоимость ниже применятся к новой награде."
				}),
				/* @__PURE__ */ $.jsxs("form", {
					id: "reward-form",
					className: "mp-form",
					onSubmit: (t) => {
						t.preventDefault(), o("create-reward", () => e.createReward(l, Number(d)), (t) => e.say("reward", t, !0));
					},
					children: [
						/* @__PURE__ */ $.jsxs(r_, {
							name: "reward-title",
							className: "mp-field",
							children: [/* @__PURE__ */ $.jsx(i_, {
								className: "mp-field-caption",
								children: "Название"
							}), /* @__PURE__ */ $.jsx(lx, {
								id: "reward-title",
								maxLength: 45,
								value: l,
								onValueChange: u,
								required: !0,
								className: "w-full"
							})]
						}),
						/* @__PURE__ */ $.jsxs(r_, {
							name: "reward-cost",
							className: "mp-field",
							children: [/* @__PURE__ */ $.jsx(i_, {
								className: "mp-field-caption",
								children: "Стоимость в баллах"
							}), /* @__PURE__ */ $.jsx(lx, {
								id: "reward-cost",
								type: "number",
								min: 1,
								max: 1e6,
								value: d,
								onValueChange: f,
								required: !0,
								className: "w-full"
							})]
						}),
						/* @__PURE__ */ $.jsx(tv, {
							id: "create-reward",
							type: "submit",
							material: "tinted",
							className: "bg-[#d6215a] text-white",
							disabled: !r?.connected || !r?.configured || a === "create-reward",
							children: "Создать новую награду"
						}),
						/* @__PURE__ */ $.jsx(eC, {
							id: "reward-feedback",
							message: t.messages.reward
						})
					]
				})
			]
		}), /* @__PURE__ */ $.jsx(t3, {
			className: "mp-points-card",
			tint: .4,
			blur: 2,
			children: /* @__PURE__ */ $.jsxs("form", {
				id: "refund-policy-form",
				className: "mp-form mp-refund-form",
				onSubmit: (t) => {
					t.preventDefault(), o("refund-policy", () => e.saveRefundPolicy(p), (t) => e.say("refund", t, !0));
				},
				children: [
					/* @__PURE__ */ $.jsx("h2", {
						className: "lgm-panel-title",
						children: "Возврат баллов"
					}),
					/* @__PURE__ */ $.jsx(w7, {
						checked: p,
						onChange: m,
						label: "Автовозврат за неподходящие заявки",
						size: "sm",
						shape: "rounded"
					}),
					/* @__PURE__ */ $.jsx("p", {
						className: "lgm-hint",
						children: "Ошибочная ссылка или недоступный трек — баллы за заявку вернутся зрителю."
					}),
					/* @__PURE__ */ $.jsx(tv, {
						id: "save-refund-policy",
						type: "submit",
						material: "tinted",
						className: "bg-[#d6215a] text-white",
						disabled: a === "refund-policy",
						children: "Сохранить правило возврата"
					}),
					/* @__PURE__ */ $.jsx(eC, {
						id: "refund-policy-feedback",
						message: t.messages.refund
					})
				]
			})
		})]
	});
}
function fC({ controller: e, snap: t }) {
	let n = (t.state?.items || []).filter((e) => [
		"played",
		"error",
		"rejected"
	].includes(e.status)).slice(-30).reverse(), [r, i] = K.useState(null), a = K.useMemo(() => new Intl.DateTimeFormat("ru-RU", {
		timeZone: "Europe/Moscow",
		day: "2-digit",
		month: "short",
		hour: "2-digit",
		minute: "2-digit"
	}), []), o = async (t, n) => {
		if (!r) {
			i(t);
			try {
				await n();
			} catch (t) {
				e.say("feedback", t instanceof Error ? t.message : String(t), !0);
			} finally {
				i(null);
			}
		}
	};
	return /* @__PURE__ */ $.jsxs(t3, {
		className: "mp-history-card",
		id: "history-details",
		tint: .36,
		blur: 2,
		hidden: n.length === 0,
		children: [
			/* @__PURE__ */ $.jsx("div", {
				className: "mp-section-head",
				children: /* @__PURE__ */ $.jsxs("div", { children: [/* @__PURE__ */ $.jsx("p", {
					className: "lgm-panel-kicker",
					children: "Архив заказов"
				}), /* @__PURE__ */ $.jsxs("h2", {
					className: "lgm-panel-title",
					children: ["История и возврат баллов ", /* @__PURE__ */ $.jsx("span", {
						id: "history-count",
						children: n.length
					})]
				})] })
			}),
			/* @__PURE__ */ $.jsx("p", {
				className: "lgm-hint mp-history-hint",
				children: "На узком экране таблицу можно прокрутить по горизонтали."
			}),
			/* @__PURE__ */ $.jsx("div", {
				className: "mp-history-wrap",
				tabIndex: 0,
				role: "region",
				"aria-label": "История музыкальных заказов",
				children: /* @__PURE__ */ $.jsxs("table", {
					className: "mp-history-table",
					children: [
						/* @__PURE__ */ $.jsx("caption", {
							className: "mp-sr-only",
							children: "Последние музыкальные заказы и возврат баллов"
						}),
						/* @__PURE__ */ $.jsx("thead", { children: /* @__PURE__ */ $.jsxs("tr", { children: [
							/* @__PURE__ */ $.jsx("th", {
								scope: "col",
								children: "Время, МСК"
							}),
							/* @__PURE__ */ $.jsx("th", {
								scope: "col",
								children: "Трек"
							}),
							/* @__PURE__ */ $.jsx("th", {
								scope: "col",
								children: "Зритель"
							}),
							/* @__PURE__ */ $.jsx("th", {
								scope: "col",
								children: "Статус"
							}),
							/* @__PURE__ */ $.jsx("th", {
								scope: "col",
								children: "Баллы"
							}),
							/* @__PURE__ */ $.jsx("th", {
								scope: "col",
								children: "Действия"
							})
						] }) }),
						/* @__PURE__ */ $.jsx("tbody", {
							id: "history",
							children: n.length === 0 ? /* @__PURE__ */ $.jsx("tr", { children: /* @__PURE__ */ $.jsx("td", {
								colSpan: 6,
								children: "Заказов пока нет. Здесь появятся прослушанные и отклонённые треки."
							}) }) : n.map((t) => {
								let n = t.createdAt ? new Date(t.createdAt) : null, i = !(!t.redemptionId || t.settled), s = t.redemptionId ? t.refund === "returned" ? "Возвращены" : t.refund === "pending" ? "Возвращаем…" : t.settled ? "Закрыты в Twitch" : "Возврат доступен" : "Не списывались";
								return /* @__PURE__ */ $.jsxs("tr", {
									"data-id": t.id,
									children: [
										/* @__PURE__ */ $.jsx("td", { children: n && Number.isFinite(n.getTime()) ? /* @__PURE__ */ $.jsx("time", {
											dateTime: n.toISOString(),
											children: a.format(n)
										}) : "—" }),
										/* @__PURE__ */ $.jsxs("td", { children: [
											/* @__PURE__ */ $.jsx("strong", { children: t.title }),
											/* @__PURE__ */ $.jsx("span", {
												className: "mp-history-meta",
												children: [
													ue[t.provider] || t.provider,
													t.duration ? TS(t.duration) : null,
													t.substituted ? "версия YouTube" : null
												].filter(Boolean).join(" · ")
											}),
											t.error || t.refundError ? /* @__PURE__ */ $.jsx("span", {
												className: "mp-history-reason",
												children: t.refundError || t.error
											}) : null
										] }),
										/* @__PURE__ */ $.jsx("td", { children: t.user || "—" }),
										/* @__PURE__ */ $.jsx("td", { children: /* @__PURE__ */ $.jsx("span", {
											className: `mp-history-status${["error", "rejected"].includes(t.status) ? " is-error" : ""}`,
											children: q[t.status] || "—"
										}) }),
										/* @__PURE__ */ $.jsx("td", { children: s }),
										/* @__PURE__ */ $.jsx("td", { children: i ? /* @__PURE__ */ $.jsxs("div", {
											className: "mp-history-actions",
											children: [/* @__PURE__ */ $.jsx(tv, {
												size: "sm",
												disabled: t.refund === "pending" || r !== null,
												onClick: () => void o("refund:" + t.id, () => e.itemAction("refund", t.id)),
												children: t.refund === "pending" ? "Возвращаем…" : t.refund === "retry" ? "Повторить возврат" : "Вернуть баллы"
											}), t.status === "played" ? /* @__PURE__ */ $.jsx(tv, {
												size: "sm",
												disabled: r !== null,
												onClick: () => void o("complete:" + t.id, () => e.itemAction("complete", t.id)),
												children: "Выполнено"
											}) : null]
										}) : "—" })
									]
								}, t.id);
							})
						})
					]
				})
			}),
			/* @__PURE__ */ $.jsx("p", {
				className: "lgm-hint",
				children: "Заказы остаются доступными для возврата, пока вы не нажмёте «Выполнено» или не завершите их в Twitch."
			})
		]
	});
}
function pC({ controller: e }) {
	let t = K.useSyncExternalStore(e.subscribe, e.getSnapshot), n = K.useCallback((t) => {
		e.attachVideo(t);
	}, [e]);
	return /* @__PURE__ */ $.jsxs("div", {
		className: "lgm-root mp-root",
		children: [
			/* @__PURE__ */ $.jsxs("div", {
				className: "lgm-backdrop",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ $.jsx("div", { className: "lgm-bg-base" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-orb lgm-orb-one" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-orb lgm-orb-two" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-orb lgm-orb-three" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-orb lgm-orb-four" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-beam lgm-beam-one" }),
					/* @__PURE__ */ $.jsx("div", { className: "lgm-beam lgm-beam-two" }),
					/* @__PURE__ */ $.jsx("span", {
						className: "lgm-bg-ghost",
						children: "22"
					})
				]
			}),
			/* @__PURE__ */ $.jsx("a", {
				className: "lgm-skip",
				href: "#main",
				children: "К управлению"
			}),
			/* @__PURE__ */ $.jsx(nC, {
				controller: e,
				snap: t
			}),
			/* @__PURE__ */ $.jsxs("main", {
				id: "main",
				className: "mp-main",
				children: [
					/* @__PURE__ */ $.jsx(eC, {
						id: "feedback",
						message: t.messages.feedback,
						className: "mp-feedback"
					}),
					/* @__PURE__ */ $.jsx(rC, {
						controller: e,
						snap: t,
						videoRef: n
					}),
					/* @__PURE__ */ $.jsx(sC, {
						controller: e,
						snap: t
					}),
					/* @__PURE__ */ $.jsx(cC, {
						controller: e,
						snap: t
					}),
					/* @__PURE__ */ $.jsx(lC, {
						controller: e,
						snap: t
					}),
					/* @__PURE__ */ $.jsx(uC, {
						controller: e,
						snap: t
					}),
					/* @__PURE__ */ $.jsx(dC, {
						controller: e,
						snap: t
					}),
					/* @__PURE__ */ $.jsx(fC, {
						controller: e,
						snap: t
					})
				]
			}),
			/* @__PURE__ */ $.jsxs("footer", {
				className: "lgm-footer",
				children: [/* @__PURE__ */ $.jsx("span", { children: "ANKUZO · музыка на стриме" }), /* @__PURE__ */ $.jsx("span", { children: t.preview.owner ? "Плеер: этот пульт" : "Плеер: OBS или другой пульт" })]
			})
		]
	});
}
window.top === window && !new URLSearchParams(location.search).has("workspace") ? location.replace("/obs/#music") : le.createRoot(document.getElementById("root")).render(/* @__PURE__ */ $.jsx(
	// src/music-panel/main.tsx
	function() {
		let [e] = K.useState(() => new ye());
		return K.useEffect(() => (e.start(), () => e.dispose()), [e]), /* @__PURE__ */ $.jsx(pC, { controller: e });
	},
	{}
));
