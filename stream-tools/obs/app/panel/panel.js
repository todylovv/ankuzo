import { a as C, c as T, d as B, f as ne, i, l as a, n as o, o as s, p as c, r as l, s as u, t as d, u as f } from "./sides-uci851mw.js";
import { C as p, S as m, _ as h, a as g, b as _, c as v, d as y, f as b, g as x, h as S, i as e, l as w, m as t, n as E, p as D, r as O, s as k, t as A, u as j, v as M, w as N, x as P, y as F } from "./engine-CTRvl1IO.js";
// \0rolldown/runtime.js
var I = Object.create, L = Object.defineProperty, R = Object.getOwnPropertyDescriptor, ee = Object.getOwnPropertyNames, te = Object.getPrototypeOf, z = Object.prototype.hasOwnProperty, n = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), r = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) L(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || L(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, re = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of ee(t)) !z.call(e, i) && i !== n && (r = R(t, i), L(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, 
// node_modules/scheduler/cjs/scheduler.production.js
ie = /* @__PURE__ */ n(((e) => {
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
V = /* @__PURE__ */ n(((e, t) => {
	t.exports = ie();
})), 
// node_modules/react/cjs/react.production.js
ae = /* @__PURE__ */ n(((e) => {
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
oe = /* @__PURE__ */ n(((e, t) => {
	t.exports = ae();
})), 
// node_modules/react-dom/cjs/react-dom.production.js
se = /* @__PURE__ */ n(((e) => {
	var t = oe();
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
// node_modules/react-dom/cjs/react-dom-client.production.js
le = /* @__PURE__ */ n(((e) => {
	var t = V(), n = oe(), r = ce();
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
	var ee = I(null), te = I(null), z = I(null), B = I(null);
	function ne(e, t) {
		switch (R(z, t), R(te, e), R(ee, null), t.nodeType) {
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
		L(ee), R(ee, e);
	}
	function re() {
		L(ee), L(te), L(z);
	}
	function ie(e) {
		e.memoizedState !== null && R(B, e);
		var t = ee.current, n = T2(t, e.type);
		t !== n && (R(te, e), R(ee, n));
	}
	function ae(e) {
		te.current === e && (L(ee), L(te)), B.current === e && (L(B), S3._currentValue = N);
	}
	var se, le;
	function H(e) {
		if (se === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			se = t && t[1] || "", le = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + se + e + le;
	}
	var U = !1;
	function ue(e, t) {
		if (!e || U) return "";
		U = !0;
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
			U = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? H(n) : "";
	}
	function de(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return H(e.type);
			case 16: return H("Lazy");
			case 13: return e.child !== t && t !== null ? H("Suspense Fallback") : H("Suspense");
			case 19: return H("SuspenseList");
			case 0:
			case 15: return ue(e.type, !1);
			case 11: return ue(e.type.render, !1);
			case 1: return ue(e.type, !0);
			case 31: return H("Activity");
			default: return "";
		}
	}
	function fe(e) {
		try {
			var t = "", n = null;
			do
				t += de(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var pe = Object.prototype.hasOwnProperty, me = t.unstable_scheduleCallback, he = t.unstable_cancelCallback, ge = t.unstable_shouldYield, _e = t.unstable_requestPaint, W = t.unstable_now, ve = t.unstable_getCurrentPriorityLevel, ye = t.unstable_ImmediatePriority, be = t.unstable_UserBlockingPriority, xe = t.unstable_NormalPriority, Se = t.unstable_LowPriority, G = t.unstable_IdlePriority, Ce = t.log, we = t.unstable_setDisableYieldValue, Te = null, Ee = null;
	function et(e) {
		if (typeof Ce == "function" && we(e), Ee && typeof Ee.setStrictMode == "function") try {
			Ee.setStrictMode(Te, e);
		} catch {}
	}
	var tt = Math.clz32 ? Math.clz32 : function(e) {
		return (e >>>= 0) == 0 ? 32 : 31 - (nt(e) / rt | 0) | 0;
	}, nt = Math.log, rt = Math.LN2, it = 256, K = 262144, at = 4194304;
	function ot(e) {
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
	function st(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 0x7ffffff;
		return s === 0 ? (s = r & ~a) === 0 ? o === 0 ? n || (n = r & ~e) !== 0 && (i = ot(n)) : i = ot(o) : i = ot(s) : (r = s & ~a) === 0 ? (o &= s) === 0 ? n || (n = s & ~e) !== 0 && (i = ot(n)) : i = ot(o) : i = ot(r), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function ct(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function lt(e, t) {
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
	function ut() {
		var e = at;
		return !((at <<= 1) & 62914560) && (at = 4194304), e;
	}
	function dt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function ft(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function pt(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - tt(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 0x40000000 | n & 261930;
	}
	function mt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - tt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function q(e, t) {
		var n = t & -t;
		return ((n = n & 42 ? 1 : ht(n)) & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ht(e) {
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
	function gt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 0x7ffffff ? 32 : 268435456 : 8 : 2;
	}
	function _t() {
		var e = M.p;
		return e === 0 ? (e = window.event) === void 0 ? 32 : l6(e.type) : e;
	}
	function vt(e, t) {
		var n = M.p;
		try {
			return M.p = e, t();
		} finally {
			M.p = n;
		}
	}
	var yt = Math.random().toString(36).slice(2), bt = "__reactFiber$" + yt, xt = "__reactProps$" + yt, St = "__reactContainer$" + yt, Ct = "__reactEvents$" + yt, wt = "__reactListeners$" + yt, Tt = "__reactHandles$" + yt, Et = "__reactResources$" + yt, J = "__reactMarker$" + yt;
	function en(e) {
		delete e[bt], delete e[xt], delete e[Ct], delete e[wt], delete e[Tt];
	}
	function tn(e) {
		var t = e[bt];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[St] || n[bt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = y4(e); e !== null;) {
					if (n = e[bt]) return n;
					e = y4(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function nn(e) {
		if (e = e[bt] || e[St]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function rn(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function an(e) {
		var t = e[Et];
		return t ||= e[Et] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		};
	}
	function on(e) {
		e[J] = !0;
	}
	var sn = /* @__PURE__ */ new Set(), cn = {};
	function ln(e, t) {
		un(e, t), un(e + "Capture", t);
	}
	function un(e, t) {
		for (cn[e] = t, e = 0; e < t.length; e++) sn.add(t[e]);
	}
	var dn = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), fn = {}, pn = {};
	function mn(e, t, n) {
		if (pe.call(pn, t) || !pe.call(fn, t) && (dn.test(t) ? pn[t] = !0 : (fn[t] = !0, 0))) {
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
	function hn(e, t, n) {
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
	function gn(e, t, n, r) {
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
	function _n(e) {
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
	function vn(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function yn(e) {
		if (!e._valueTracker) {
			var t = vn(e) ? "checked" : "value";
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
	function bn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = vn(e) ? e.checked ? "true" : "false" : e.value), (e = r) !== n && (t.setValue(e), !0);
	}
	function xn(e) {
		if ((e ||= typeof document < "u" ? document : void 0) === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Sn = /[\n"\\]/g;
	function Cn(e) {
		return e.replace(Sn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function wn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + _n(t)) : e.value !== "" + _n(t) && (e.value = "" + _n(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : En(e, o, _n(n)) : En(e, o, _n(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + _n(s) : e.removeAttribute("name");
	}
	function Tn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				yn(e);
				return;
			}
			n = n == null ? "" : "" + _n(n), t = t == null ? n : "" + _n(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), yn(e);
	}
	function En(e, t, n) {
		t === "number" && xn(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function er(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + _n(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function tr(e, t, n) {
		t != null && ((t = "" + _n(t)) !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + _n(n);
	}
	function nr(e, t, n, r) {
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
		n = _n(t), e.defaultValue = n, (r = e.textContent) === n && r !== "" && r !== null && (e.value = r), yn(e);
	}
	function rr(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var ir = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function ar(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || ir.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function or(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && ar(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && ar(e, o, t[o]);
	}
	function sr(e) {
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
	var cr = /* @__PURE__ */ new Map([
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
	]), lr = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function ur(e) {
		return lr.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function dr() {}
	var fr = null;
	function pr(e) {
		return (e = e.target || e.srcElement || window).correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var mr = null, hr = null;
	function gr(e) {
		var t = nn(e);
		if (t && (e = t.stateNode)) {
			var n = e[xt] || null;
			switch (e = t.stateNode, t.type) {
				case "input":
					if (wn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Cn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[xt] || null;
								if (!a) throw Error(i(90));
								wn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) (r = n[t]).form === e.form && bn(r);
					}
					break;
				case "textarea":
					tr(e, n.value, n.defaultValue);
					break;
				case "select": (t = n.value) != null && er(e, !!n.multiple, t, !1);
			}
		}
	}
	var _r = !1;
	function vr(e, t, n) {
		if (_r) return e(t, n);
		_r = !0;
		try {
			return e(t);
		} finally {
			if (_r = !1, (mr !== null || hr !== null) && (av(), mr && (t = mr, e = hr, hr = mr = null, gr(t), e))) for (t = 0; t < e.length; t++) gr(e[t]);
		}
	}
	function yr(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[xt] || null;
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
	var br = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, xr = !1;
	if (br) try {
		var Sr = {};
		Object.defineProperty(Sr, "passive", { get: function() {
			xr = !0;
		} }), window.addEventListener("test", Sr, Sr), window.removeEventListener("test", Sr, Sr);
	} catch {
		xr = !1;
	}
	var Cr = null, wr = null, Tr = null;
	function Er() {
		if (Tr) return Tr;
		var e, t = wr, n = t.length, r, i = "value" in Cr ? Cr.value : Cr.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Tr = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function ei(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode) === 0 && t === 13 && (e = 13) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function ti() {
		return !0;
	}
	function ni() {
		return !1;
	}
	function ri(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? ti : ni, this.isPropagationStopped = ni, this;
		}
		return u(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = ti);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = ti);
			},
			persist: function() {},
			isPersistent: ti
		}), t;
	}
	var ii = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, ai = ri(ii), oi = u({}, ii, {
		view: 0,
		detail: 0
	}), si = ri(oi), ci, li, ui, di = u({}, oi, {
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
		getModifierState: Si,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== ui && (ui && e.type === "mousemove" ? (ci = e.screenX - ui.screenX, li = e.screenY - ui.screenY) : li = ci = 0, ui = e), ci);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : li;
		}
	}), fi = ri(di), pi = ri(u({}, di, { dataTransfer: 0 })), mi = ri(u({}, oi, { relatedTarget: 0 })), hi = ri(u({}, ii, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), gi = ri(u({}, ii, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), _i = ri(u({}, ii, { data: 0 })), vi = {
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
	}, yi = {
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
	}, bi = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function xi(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = bi[e]) ? !!t[e] : !1;
	}
	function Si() {
		return xi;
	}
	var Ci = ri(u({}, oi, {
		key: function(e) {
			if (e.key) {
				var t = vi[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = ei(e)) === 13 ? "Enter" : String.fromCharCode(e) : e.type === "keydown" || e.type === "keyup" ? yi[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Si,
		charCode: function(e) {
			return e.type === "keypress" ? ei(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? ei(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), wi = ri(u({}, di, {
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
	})), Ti = ri(u({}, oi, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Si
	})), Ei = ri(u({}, ii, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), ea = ri(u({}, di, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), ta = ri(u({}, ii, {
		newState: 0,
		oldState: 0
	})), na = [
		9,
		13,
		27,
		32
	], ra = br && "CompositionEvent" in window, ia = null;
	br && "documentMode" in document && (ia = document.documentMode);
	var aa = br && "TextEvent" in window && !ia, oa = br && (!ra || ia && 8 < ia && 11 >= ia), sa = " ", ca = !1;
	function la(e, t) {
		switch (e) {
			case "keyup": return na.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function ua(e) {
		return typeof (e = e.detail) == "object" && "data" in e ? e.data : null;
	}
	var da = !1, fa = {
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
	function pa(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!fa[e.type] : t === "textarea";
	}
	function ma(e, t, n, r) {
		mr ? hr ? hr.push(r) : hr = [r] : mr = r, t = l2(t, "onChange"), 0 < t.length && (n = new ai("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var ha = null, ga = null;
	function _a(e) {
		t2(e, 0);
	}
	function va(e) {
		if (bn(rn(e))) return e;
	}
	function ya(e, t) {
		if (e === "change") return t;
	}
	var ba = !1;
	if (br) {
		var xa;
		if (br) {
			var Sa = "oninput" in document;
			if (!Sa) {
				var Ca = document.createElement("div");
				Ca.setAttribute("oninput", "return;"), Sa = typeof Ca.oninput == "function";
			}
			xa = Sa;
		} else xa = !1;
		ba = xa && (!document.documentMode || 9 < document.documentMode);
	}
	function wa() {
		ha && (ha.detachEvent("onpropertychange", Ta), ga = ha = null);
	}
	function Ta(e) {
		if (e.propertyName === "value" && va(ga)) {
			var t = [];
			ma(t, ga, e, pr(e)), vr(_a, t);
		}
	}
	function Ea(e, t, n) {
		e === "focusin" ? (wa(), ha = t, ga = n, ha.attachEvent("onpropertychange", Ta)) : e === "focusout" && wa();
	}
	function eo(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return va(ga);
	}
	function to(e, t) {
		if (e === "click") return va(t);
	}
	function no(e, t) {
		if (e === "input" || e === "change") return va(t);
	}
	var ro = typeof Object.is == "function" ? Object.is : function(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	};
	function io(e, t) {
		if (ro(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!pe.call(t, i) || !ro(e[i], t[i])) return !1;
		}
		return !0;
	}
	function ao(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function oo(e, t) {
		var n = ao(e);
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
			n = ao(n);
		}
	}
	function so(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? so(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function co(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = xn(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = xn(e.document);
		}
		return t;
	}
	function lo(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var uo = br && "documentMode" in document && 11 >= document.documentMode, fo = null, po = null, mo = null, ho = !1;
	function go(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		ho || fo == null || fo !== xn(r) || (r = fo, "selectionStart" in r && lo(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), mo && io(mo, r) || (mo = r, r = l2(po, "onSelect"), 0 < r.length && (t = new ai("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = fo)));
	}
	function _o(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var vo = {
		animationend: _o("Animation", "AnimationEnd"),
		animationiteration: _o("Animation", "AnimationIteration"),
		animationstart: _o("Animation", "AnimationStart"),
		transitionrun: _o("Transition", "TransitionRun"),
		transitionstart: _o("Transition", "TransitionStart"),
		transitioncancel: _o("Transition", "TransitionCancel"),
		transitionend: _o("Transition", "TransitionEnd")
	}, yo = {}, bo = {};
	br && (bo = document.createElement("div").style, "AnimationEvent" in window || (delete vo.animationend.animation, delete vo.animationiteration.animation, delete vo.animationstart.animation), "TransitionEvent" in window || delete vo.transitionend.transition);
	function xo(e) {
		if (yo[e]) return yo[e];
		if (!vo[e]) return e;
		var t = vo[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in bo) return yo[e] = t[n];
		return e;
	}
	var So = xo("animationend"), Co = xo("animationiteration"), wo = xo("animationstart"), To = xo("transitionrun"), Eo = xo("transitionstart"), es = xo("transitioncancel"), ts = xo("transitionend"), ns = /* @__PURE__ */ new Map(), rs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	rs.push("scrollEnd");
	function is(e, t) {
		ns.set(e, t), ln(t, [e]);
	}
	var as = typeof reportError == "function" ? reportError : function(e) {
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
	}, os = [], ss = 0, cs = 0;
	function ls() {
		for (var e = ss, t = cs = ss = 0; t < e;) {
			var n = os[t];
			os[t++] = null;
			var r = os[t];
			os[t++] = null;
			var i = os[t];
			os[t++] = null;
			var a = os[t];
			if (os[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && ps(n, i, a);
		}
	}
	function us(e, t, n, r) {
		os[ss++] = e, os[ss++] = t, os[ss++] = n, os[ss++] = r, cs |= r, e.lanes |= r, (e = e.alternate) !== null && (e.lanes |= r);
	}
	function ds(e, t, n, r) {
		return us(e, t, n, r), ms(e);
	}
	function fs(e, t) {
		return us(e, null, null, t), ms(e);
	}
	function ps(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, (r = a.alternate) !== null && (r.childLanes |= n), a.tag === 22 && ((e = a.stateNode) === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - tt(n), e = a.hiddenUpdates, (r = e[i]) === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ms(e) {
		if (50 < C0) throw C0 = 0, w0 = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var hs = {};
	function gs(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function _s(e, t, n, r) {
		return new gs(e, t, n, r);
	}
	function vs(e) {
		return !(!(e = e.prototype) || !e.isReactComponent);
	}
	function ys(e, t) {
		var n = e.alternate;
		return n === null ? (n = _s(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function bs(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function xs(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") vs(e) && (s = 1);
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
		}(e, n, ee.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else e: switch (e) {
			case w: return e = _s(31, n, t, a), e.elementType = w, e.lanes = o, e;
			case m: return Ss(n.children, a, o, t);
			case h:
				s = 8, a |= 24;
				break;
			case g: return e = _s(12, n, t, a | 2), e.elementType = g, e.lanes = o, e;
			case b: return e = _s(13, n, t, a), e.elementType = b, e.lanes = o, e;
			case x: return e = _s(19, n, t, a), e.elementType = x, e.lanes = o, e;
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
		return t = _s(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function Ss(e, t, n, r) {
		return e = _s(7, e, r, t), e.lanes = n, e;
	}
	function Cs(e, t, n) {
		return e = _s(6, e, null, t), e.lanes = n, e;
	}
	function ws(e) {
		var t = _s(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ts(e, t, n) {
		return t = _s(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Es = /* @__PURE__ */ new WeakMap();
	function ec(e, t) {
		if (typeof e == "object" && e) {
			var n = Es.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: fe(t)
			}, Es.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: fe(t)
		};
	}
	var tc = [], nc = 0, rc = null, ic = 0, ac = [], oc = 0, sc = null, cc = 1, lc = "";
	function uc(e, t) {
		tc[nc++] = ic, tc[nc++] = rc, rc = e, ic = t;
	}
	function dc(e, t, n) {
		ac[oc++] = cc, ac[oc++] = lc, ac[oc++] = sc, sc = e;
		var r = cc;
		e = lc;
		var i = 32 - tt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - tt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, cc = 1 << 32 - tt(t) + i | n << i | r, lc = a + e;
		} else cc = 1 << a | n << i | r, lc = e;
	}
	function fc(e) {
		e.return !== null && (uc(e, 1), dc(e, 1, 0));
	}
	function pc(e) {
		for (; e === rc;) rc = tc[--nc], tc[nc] = null, ic = tc[--nc], tc[nc] = null;
		for (; e === sc;) sc = ac[--oc], ac[oc] = null, lc = ac[--oc], ac[oc] = null, cc = ac[--oc], ac[oc] = null;
	}
	function mc(e, t) {
		ac[oc++] = cc, ac[oc++] = lc, ac[oc++] = sc, cc = t.id, lc = t.overflow, sc = e;
	}
	var hc = null, gc = null, _c = !1, vc = null, yc = !1, bc = Error(i(519));
	function xc(e) {
		throw el(ec(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), bc;
	}
	function Sc(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[bt] = e, t[xt] = r, n) {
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
				n2("invalid", t), Tn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				n2("invalid", t);
				break;
			case "textarea": n2("invalid", t), nr(t, r.value, r.defaultValue, r.children);
		}
		typeof (n = r.children) != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || h2(t.textContent, n) ? (r.popover != null && (n2("beforetoggle", t), n2("toggle", t)), r.onScroll != null && n2("scroll", t), r.onScrollEnd != null && n2("scrollend", t), r.onClick != null && (t.onclick = dr), t = !0) : t = !1, t || xc(e, !0);
	}
	function Cc(e) {
		for (hc = e.return; hc;) switch (hc.tag) {
			case 5:
			case 31:
			case 13:
				yc = !1;
				return;
			case 27:
			case 3:
				yc = !0;
				return;
			default: hc = hc.return;
		}
	}
	function wc(e) {
		if (e !== hc) return !1;
		if (!_c) return Cc(e), _c = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || E2(e.type, e.memoizedProps)), n = !n), n && gc && xc(e), Cc(e), t === 13) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			gc = v4(e);
		} else if (t === 31) {
			if (e = e.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(317));
			gc = v4(e);
		} else t === 27 ? (t = gc, o4(e.type) ? (e = _4, _4 = null, gc = e) : gc = t) : gc = hc ? g4(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Tc() {
		gc = hc = null, _c = !1;
	}
	function Ec() {
		var e = vc;
		return e !== null && ($ === null ? $ = e : $.push.apply($, e), vc = null), e;
	}
	function el(e) {
		vc === null ? vc = [e] : vc.push(e);
	}
	var tl = I(null), nl = null, rl = null;
	function il(e, t, n) {
		R(tl, t._currentValue), t._currentValue = n;
	}
	function al(e) {
		e._currentValue = tl.current, L(tl);
	}
	function ol(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function sl(e, t, n, r) {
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
						o.lanes |= n, (c = o.alternate) !== null && (c.lanes |= n), ol(o.return, n, e), r || (s = null);
						break e;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if ((s = a.return) === null) throw Error(i(341));
				s.lanes |= n, (o = s.alternate) !== null && (o.lanes |= n), ol(s, n, e), s = null;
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
	function cl(e, t, n, r) {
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
					ro(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === B.current) {
				if ((s = a.alternate) === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [S3] : e.push(S3));
			}
			a = a.return;
		}
		e !== null && sl(t, e, n, r), t.flags |= 262144;
	}
	function ll(e) {
		for (e = e.firstContext; e !== null;) {
			if (!ro(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function ul(e) {
		nl = e, rl = null, (e = e.dependencies) !== null && (e.firstContext = null);
	}
	function dl(e) {
		return pl(nl, e);
	}
	function fl(e, t) {
		return nl === null && ul(e), pl(e, t);
	}
	function pl(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, rl === null) {
			if (e === null) throw Error(i(308));
			rl = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else rl = rl.next = t;
		return n;
	}
	var ml = typeof AbortController < "u" ? AbortController : function() {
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
	}, hl = t.unstable_scheduleCallback, gl = t.unstable_NormalPriority, _l = {
		$$typeof: v,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function vl() {
		return {
			controller: new ml(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function yl(e) {
		e.refCount--, e.refCount === 0 && hl(gl, function() {
			e.controller.abort();
		});
	}
	var bl = null, xl = 0, Sl = 0, Cl = null;
	function wl() {
		if (--xl === 0 && bl !== null) {
			Cl !== null && (Cl.status = "fulfilled");
			var e = bl;
			bl = null, Sl = 0, Cl = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Tl(e, t) {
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
	var El = j.S;
	j.S = function(e, t) {
		f0 = W(), typeof t == "object" && t && typeof t.then == "function" && function(e, t) {
			if (bl === null) {
				var n = bl = [];
				xl = 0, Sl = xy(), Cl = {
					status: "pending",
					value: void 0,
					then: function(e) {
						n.push(e);
					}
				};
			}
			return xl++, t.then(wl, wl), t;
		}(e, t), El !== null && El(e, t);
	};
	var eu = I(null);
	function tu() {
		var e = eu.current;
		return e === null ? C1.pooledCache : e;
	}
	function nu(e, t) {
		t === null ? R(eu, eu.current) : R(eu, t.pool);
	}
	function ru() {
		var e = tu();
		return e === null ? null : {
			parent: _l._currentValue,
			pool: e
		};
	}
	var iu = Error(i(460)), au = Error(i(474)), ou = Error(i(542)), su = { then: function() {} };
	function cu(e) {
		return (e = e.status) === "fulfilled" || e === "rejected";
	}
	function lu(e, t, n) {
		switch ((n = e[n]) === void 0 ? e.push(t) : n !== t && (t.then(dr, dr), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, pu(e), e;
			default:
				if (typeof t.status == "string") t.then(dr, dr);
				else {
					if ((e = C1) !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, pu(e), e;
				}
				throw du = t, iu;
		}
	}
	function uu(e) {
		try {
			return (0, e._init)(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (du = e, iu) : e;
		}
	}
	var du = null;
	function fu() {
		if (du === null) throw Error(i(459));
		var e = du;
		return du = null, e;
	}
	function pu(e) {
		if (e === iu || e === ou) throw Error(i(483));
	}
	var mu = null, hu = 0;
	function gu(e) {
		var t = hu;
		return hu += 1, mu === null && (mu = []), lu(mu, e, t);
	}
	function _u(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function vu(e, t) {
		throw t.$$typeof === d ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function yu(e) {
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
			return e = ys(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate) === null || (r = r.index) < n ? (t.flags |= 67108866, n) : r : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t = t === null || t.tag !== 6 ? Cs(n, e.mode, r) : a(t, n), t.return = e, t;
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === m ? d(e, t, n.props.children, r, n.key) : (t = t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === C && uu(i) === t.type) ? a(t, n.props) : xs(n.type, n.key, n.props, null, e.mode, r), _u(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t = t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? Ts(n, e.mode, r) : a(t, n.children || []), t.return = e, t;
		}
		function d(e, t, n, r, i) {
			return t = t === null || t.tag !== 7 ? Ss(n, e.mode, r, i) : a(t, n), t.return = e, t;
		}
		function h(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Cs("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case f: return n = xs(t.type, t.key, t.props, null, e.mode, n), _u(n, t), n.return = e, n;
					case p: return t = Ts(t, e.mode, n), t.return = e, t;
					case C: return t = uu(t), h(e, t, n);
				}
				if (A(t) || D(t)) return t = Ss(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return h(e, gu(t), n);
				if (t.$$typeof === v) return h(e, fl(e, t), n);
				vu(e, t);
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
					case C: return n = uu(n), g(e, t, n, r);
				}
				if (A(n) || D(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return g(e, t, gu(n), r);
				if (n.$$typeof === v) return g(e, t, fl(e, n), r);
				vu(e, n);
			}
			return null;
		}
		function _(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case f: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case p: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case C: return r = uu(r), _(e, t, n, r, i);
				}
				if (A(r) || D(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return _(e, t, n, gu(r), i);
				if (r.$$typeof === v) return _(e, t, n, fl(t, r), i);
				vu(t, r);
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
									} else if (l.elementType === b || typeof b == "object" && b && b.$$typeof === C && uu(b) === l.type) {
										n(c, l.sibling), d = a(l, u.props), _u(d, u), d.return = c, c = d;
										break e;
									}
									n(c, l);
									break;
								}
								t(c, l), l = l.sibling;
							}
							u.type === m ? d = Ss(u.props.children, c.mode, d, u.key) : (d = xs(u.type, u.key, u.props, null, c.mode, d), _u(d, u)), d.return = c, c = d;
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
							d = Ts(u, c.mode, d), d.return = c, c = d;
						}
						return s(c);
					case C: return u = uu(u), y(c, l, u, d);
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
					if (f === s.length) return n(i, d), _c && uc(i, f), l;
					if (d === null) {
						for (; f < s.length; f++) (d = h(i, s[f], c)) !== null && (a = o(d, a, f), u === null ? l = d : u.sibling = d, u = d);
						return _c && uc(i, f), l;
					}
					for (d = r(d); f < s.length; f++) (p = _(d, i, f, s[f], c)) !== null && (e && p.alternate !== null && d.delete(p.key === null ? f : p.key), a = o(p, a, f), u === null ? l = p : u.sibling = p, u = p);
					return e && d.forEach(function(e) {
						return t(i, e);
					}), _c && uc(i, f), l;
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
						if (v.done) return n(a, f), _c && uc(a, p), u;
						if (f === null) {
							for (; !v.done; p++, v = c.next()) (v = h(a, v.value, l)) !== null && (s = o(v, s, p), d === null ? u = v : d.sibling = v, d = v);
							return _c && uc(a, p), u;
						}
						for (f = r(f); !v.done; p++, v = c.next()) (v = _(f, a, p, v.value, l)) !== null && (e && v.alternate !== null && f.delete(v.key === null ? p : v.key), s = o(v, s, p), d === null ? u = v : d.sibling = v, d = v);
						return e && f.forEach(function(e) {
							return t(a, e);
						}), _c && uc(a, p), u;
					}(c, l, u, d);
				}
				if (typeof u.then == "function") return y(c, l, gu(u), d);
				if (u.$$typeof === v) return y(c, l, fl(c, u), d);
				vu(c, u);
			}
			return typeof u == "string" && u !== "" || typeof u == "number" || typeof u == "bigint" ? (u = "" + u, l !== null && l.tag === 6 ? (n(c, l.sibling), d = a(l, u)) : (n(c, l), d = Cs(u, c.mode, d)), d.return = c, c = d, s(c)) : n(c, l);
		}
		return function(e, t, n, r) {
			try {
				hu = 0;
				var i = y(e, t, n, r);
				return mu = null, i;
			} catch (t) {
				if (t === iu || t === ou) throw t;
				var a = _s(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var bu = yu(!0), xu = yu(!1), Su = !1;
	function Cu(e) {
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
	function wu(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Tu(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Eu(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, S1 & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ms(e), ps(e, null, n), t;
		}
		return us(e, r, t, n), ms(e);
	}
	function ed(e, t, n) {
		if ((t = t.updateQueue) !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, mt(e, n);
		}
	}
	function td(e, t) {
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
	var nd = !1;
	function rd() {
		if (nd) {
			var e = Cl;
			if (e !== null) throw e;
		}
	}
	function id(e, t, n, r) {
		nd = !1;
		var i = e.updateQueue;
		Su = !1;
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
				if (m ? (Q & p) === p : (r & p) === p) {
					p !== 0 && p === Sl && (nd = !0), d !== null && (d = d.next = {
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
							case 2: Su = !0;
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
			d === null && (c = f), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = d, a === null && (i.shared.lanes = 0), i0 |= o, e.lanes = o, e.memoizedState = f;
		}
	}
	function ad(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function od(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) ad(n[e], t);
	}
	var sd = I(null), cd = I(0);
	function ld(e, t) {
		e = n0, R(cd, e), R(sd, t), n0 = e | t.baseLanes;
	}
	function ud() {
		R(cd, n0), R(sd, sd.current);
	}
	function dd() {
		n0 = cd.current, L(sd), L(cd);
	}
	var fd = I(null), pd = null;
	function md(e) {
		var t = e.alternate;
		R(yd, yd.current & 1), R(fd, e), pd === null && (t === null || sd.current !== null || t.memoizedState !== null) && (pd = e);
	}
	function hd(e) {
		R(yd, yd.current), R(fd, e), pd === null && (pd = e);
	}
	function gd(e) {
		e.tag === 22 ? (R(yd, yd.current), R(fd, e), pd === null && (pd = e)) : _d(e);
	}
	function _d() {
		R(yd, yd.current), R(fd, fd.current);
	}
	function vd(e) {
		L(fd), pd === e && (pd = null), L(yd);
	}
	var yd = I(0);
	function bd(e) {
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
	var xd = 0, Y = null, Sd = null, Cd = null, wd = !1, Td = !1, Ed = !1, ef = 0, tf = 0, nf = null, rf = 0;
	function af() {
		throw Error(i(321));
	}
	function of(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!ro(e[n], t[n])) return !1;
		return !0;
	}
	function sf(e, t, n, r, i, a) {
		return xd = a, Y = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? Sm : Cm, Ed = !1, a = n(r, i), Ed = !1, Td && (a = lf(t, n, r, i)), cf(e), a;
	}
	function cf(e) {
		j.H = xm;
		var t = Sd !== null && Sd.next !== null;
		if (xd = 0, Cd = Sd = Y = null, wd = !1, tf = 0, nf = null, t) throw Error(i(300));
		e === null || ph || (e = e.dependencies) !== null && ll(e) && (ph = !0);
	}
	function lf(e, t, n, r) {
		Y = e;
		var a = 0;
		do {
			if (Td && (nf = null), tf = 0, Td = !1, 25 <= a) throw Error(i(301));
			if (a += 1, Cd = Sd = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			j.H = wm, o = t(n, r);
		} while (Td);
		return o;
	}
	function uf() {
		var e = j.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? _f(t) : t, e = e.useState()[0], (Sd === null ? null : Sd.memoizedState) !== e && (Y.flags |= 1024), t;
	}
	function df() {
		var e = ef !== 0;
		return ef = 0, e;
	}
	function ff(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function pf(e) {
		if (wd) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			wd = !1;
		}
		xd = 0, Cd = Sd = Y = null, Td = !1, tf = ef = 0, nf = null;
	}
	function mf() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return Cd === null ? Y.memoizedState = Cd = e : Cd = Cd.next = e, Cd;
	}
	function hf() {
		if (Sd === null) {
			var e = Y.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Sd.next;
		var t = Cd === null ? Y.memoizedState : Cd.next;
		if (t !== null) Cd = t, Sd = e;
		else {
			if (e === null) throw Y.alternate === null ? Error(i(467)) : Error(i(310));
			Sd = e, e = {
				memoizedState: Sd.memoizedState,
				baseState: Sd.baseState,
				baseQueue: Sd.baseQueue,
				queue: Sd.queue,
				next: null
			}, Cd === null ? Y.memoizedState = Cd = e : Cd = Cd.next = e;
		}
		return Cd;
	}
	function gf() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function _f(e) {
		var t = tf;
		return tf += 1, nf === null && (nf = []), e = lu(nf, e, t), t = Y, (Cd === null ? t.memoizedState : Cd.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? Sm : Cm), e;
	}
	function vf(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return _f(e);
			if (e.$$typeof === v) return dl(e);
		}
		throw Error(i(438, String(e)));
	}
	function yf(e) {
		var t = null, n = Y.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = Y.alternate;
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
		}, n === null && (n = gf(), Y.updateQueue = n), n.memoCache = t, (n = t.data[t.index]) === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = T;
		return t.index++, n;
	}
	function bf(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function xf(e) {
		return Sf(hf(), Sd, e);
	}
	function Sf(e, t, n) {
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
				if (f === u.lane ? (xd & f) === f : (Q & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Sl && (d = !0);
					else if ((xd & p) === p) {
						u = u.next, p === Sl && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, Y.lanes |= p, i0 |= p;
					f = u.action, Ed && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, Y.lanes |= f, i0 |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !ro(o, e.memoizedState) && (ph = !0, d && (n = Cl) !== null)) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Cf(e) {
		var t = hf(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			ro(o, t.memoizedState) || (ph = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function wf(e, t, n) {
		var r = Y, a = hf(), o = _c;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !ro((Sd || a).memoizedState, n);
		if (s && (a.memoizedState = n, ph = !0), a = a.queue, Sp(ep.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || Cd !== null && Cd.memoizedState.tag & 1) {
			if (r.flags |= 2048, _p(9, { destroy: void 0 }, Ef.bind(null, r, a, n, t), null), C1 === null) throw Error(i(349));
			o || xd & 127 || Tf(r, t, n);
		}
		return n;
	}
	function Tf(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, (t = Y.updateQueue) === null ? (t = gf(), Y.updateQueue = t, t.stores = [e]) : (n = t.stores) === null ? t.stores = [e] : n.push(e);
	}
	function Ef(e, t, n, r) {
		t.value = n, t.getSnapshot = r, tp(t) && np(e);
	}
	function ep(e, t, n) {
		return n(function() {
			tp(t) && np(e);
		});
	}
	function tp(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !ro(e, n);
		} catch {
			return !0;
		}
	}
	function np(e) {
		var t = fs(e, 2);
		t !== null && ev(t, e, 2);
	}
	function rp(e) {
		var t = mf();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Ed) {
				et(!0);
				try {
					n();
				} finally {
					et(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: bf,
			lastRenderedState: e
		}, t;
	}
	function ip(e, t, n, r) {
		return e.baseState = n, Sf(e, Sd, typeof r == "function" ? r : bf);
	}
	function ap(e, t, n, r, a) {
		if (vm(e)) throw Error(i(485));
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
			j.T === null ? o.isTransition = !1 : n(!0), r(o), (n = t.pending) === null ? (o.next = t.pending = o, op(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function op(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = j.T, o = {};
			j.T = o;
			try {
				var s = n(i, r), c = j.S;
				c !== null && c(o, s), sp(e, t, s);
			} catch (n) {
				lp(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), j.T = a;
			}
		} else try {
			a = n(i, r), sp(e, t, a);
		} catch (n) {
			lp(e, t, n);
		}
	}
	function sp(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			cp(e, t, n);
		}, function(n) {
			return lp(e, t, n);
		}) : cp(e, t, n);
	}
	function cp(e, t, n) {
		t.status = "fulfilled", t.value = n, up(t), e.state = n, (t = e.pending) !== null && ((n = t.next) === t ? e.pending = null : (n = n.next, t.next = n, op(e, n)));
	}
	function lp(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, up(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function up(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function dp(e, t) {
		return t;
	}
	function fp(e, t) {
		if (_c) {
			var n = C1.formState;
			if (n !== null) {
				e: {
					var r = Y;
					if (_c) {
						if (gc) {
							t: {
								for (var i = gc, a = yc; i.nodeType !== 8;) if (!a || (i = g4(i.nextSibling)) === null) {
									i = null;
									break t;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								gc = g4(i.nextSibling), r = i.data === "F!";
								break e;
							}
						}
						xc(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = mf(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: dp,
			lastRenderedState: t
		}, n.queue = r, n = hm.bind(null, Y, r), r.dispatch = n, r = rp(!1), a = _m.bind(null, Y, !1, r.queue), r = mf(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = ap.bind(null, Y, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function pp(e) {
		return mp(hf(), Sd, e);
	}
	function mp(e, t, n) {
		if (t = Sf(e, t, dp)[0], e = xf(bf)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = _f(t);
		} catch (e) {
			throw e === iu ? ou : e;
		}
		else r = t;
		t = hf();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (Y.flags |= 2048, _p(9, { destroy: void 0 }, hp.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function hp(e, t) {
		e.action = t;
	}
	function gp(e) {
		var t = hf(), n = Sd;
		if (n !== null) return mp(t, n, e);
		hf(), t = t.memoizedState, n = hf();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function _p(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, (t = Y.updateQueue) === null && (t = gf(), Y.updateQueue = t), (n = t.lastEffect) === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function vp() {
		return hf().memoizedState;
	}
	function yp(e, t, n, r) {
		var i = mf();
		Y.flags |= e, i.memoizedState = _p(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function bp(e, t, n, r) {
		var i = hf();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		Sd !== null && r !== null && of(r, Sd.memoizedState.deps) ? i.memoizedState = _p(t, a, n, r) : (Y.flags |= e, i.memoizedState = _p(1 | t, a, n, r));
	}
	function xp(e, t) {
		yp(8390656, 8, e, t);
	}
	function Sp(e, t) {
		bp(2048, 8, e, t);
	}
	function Cp(e) {
		var t = hf().memoizedState;
		return function(e) {
			Y.flags |= 4;
			var t = Y.updateQueue;
			if (t === null) t = gf(), Y.updateQueue = t, t.events = [e];
			else {
				var n = t.events;
				n === null ? t.events = [e] : n.push(e);
			}
		}({
			ref: t,
			nextImpl: e
		}), function() {
			if (S1 & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function wp(e, t) {
		return bp(4, 2, e, t);
	}
	function Tp(e, t) {
		return bp(4, 4, e, t);
	}
	function X(e, t) {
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
	function Ep(e, t, n) {
		n = n == null ? null : n.concat([e]), bp(4, 4, X.bind(null, t, e), n);
	}
	function em() {}
	function tm(e, t) {
		var n = hf();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && of(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function nm(e, t) {
		var n = hf();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && of(t, r[1])) return r[0];
		if (r = e(), Ed) {
			et(!0);
			try {
				e();
			} finally {
				et(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function rm(e, t, n) {
		return n === void 0 || xd & 0x40000000 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = E0(), Y.lanes |= e, i0 |= e, n);
	}
	function im(e, t, n, r) {
		return ro(n, t) ? n : sd.current === null ? !(xd & 42) || xd & 0x40000000 && !(Q & 261930) ? (ph = !0, e.memoizedState = n) : (e = E0(), Y.lanes |= e, i0 |= e, t) : (e = rm(e, n, r), ro(e, t) || (ph = !0), e);
	}
	function am(e, t, n, r, i) {
		var a = M.p;
		M.p = a !== 0 && 8 > a ? a : 8;
		var o = j.T, s = {};
		j.T = s, _m(e, !1, t, n);
		try {
			var c = i(), l = j.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? gm(e, t, Tl(c, r), T0(e)) : gm(e, t, r, T0(e));
		} catch (n) {
			gm(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, T0());
		} finally {
			M.p = a, o !== null && s.types !== null && (o.types = s.types), j.T = o;
		}
	}
	function om() {}
	function sm(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		am(e, cm(e).queue, t, N, n === null ? om : function() {
			return lm(e), n(r);
		});
	}
	function cm(e) {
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
				lastRenderedReducer: bf,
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
				lastRenderedReducer: bf,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, (e = e.alternate) !== null && (e.memoizedState = t), t;
	}
	function lm(e) {
		var t = cm(e);
		t.next === null && (t = e.alternate.memoizedState), gm(e, t.next.queue, {}, T0());
	}
	function um() {
		return dl(S3);
	}
	function dm() {
		return hf().memoizedState;
	}
	function fm() {
		return hf().memoizedState;
	}
	function pm(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = T0();
					e = Tu(n);
					var r = Eu(t, e, n);
					r !== null && (ev(r, t, n), ed(r, t, n)), t = { cache: vl() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function mm(e, t, n) {
		var r = T0();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, vm(e) ? ym(t, n) : (n = ds(e, t, n, r)) !== null && (ev(n, e, r), bm(n, t, r));
	}
	function hm(e, t, n) {
		gm(e, t, n, T0());
	}
	function gm(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (vm(e)) ym(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer) !== null) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, ro(s, o)) return us(e, t, i, 0), C1 === null && ls(), !1;
			} catch {}
			if ((n = ds(e, t, i, r)) !== null) return ev(n, e, r), bm(n, t, r), !0;
		}
		return !1;
	}
	function _m(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: xy(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, vm(e)) {
			if (t) throw Error(i(479));
		} else (t = ds(e, n, r, 2)) !== null && ev(t, e, 2);
	}
	function vm(e) {
		var t = e.alternate;
		return e === Y || t !== null && t === Y;
	}
	function ym(e, t) {
		Td = wd = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function bm(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, mt(e, n);
		}
	}
	var xm = {
		readContext: dl,
		use: vf,
		useCallback: af,
		useContext: af,
		useEffect: af,
		useImperativeHandle: af,
		useLayoutEffect: af,
		useInsertionEffect: af,
		useMemo: af,
		useReducer: af,
		useRef: af,
		useState: af,
		useDebugValue: af,
		useDeferredValue: af,
		useTransition: af,
		useSyncExternalStore: af,
		useId: af,
		useHostTransitionStatus: af,
		useFormState: af,
		useActionState: af,
		useOptimistic: af,
		useMemoCache: af,
		useCacheRefresh: af
	};
	xm.useEffectEvent = af;
	var Sm = {
		readContext: dl,
		use: vf,
		useCallback: function(e, t) {
			return mf().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: dl,
		useEffect: xp,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), yp(4194308, 4, X.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return yp(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			yp(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = mf();
			t = t === void 0 ? null : t;
			var r = e();
			if (Ed) {
				et(!0);
				try {
					e();
				} finally {
					et(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = mf();
			if (n !== void 0) {
				var i = n(t);
				if (Ed) {
					et(!0);
					try {
						n(t);
					} finally {
						et(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = mm.bind(null, Y, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = mf();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = rp(e);
			var t = e.queue, n = hm.bind(null, Y, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: em,
		useDeferredValue: function(e, t) {
			return rm(mf(), e, t);
		},
		useTransition: function() {
			var e = rp(!1);
			return e = am.bind(null, Y, e.queue, !0, !1), mf().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = Y, a = mf();
			if (_c) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), C1 === null) throw Error(i(349));
				Q & 127 || Tf(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, xp(ep.bind(null, r, o, e), [e]), r.flags |= 2048, _p(9, { destroy: void 0 }, Ef.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = mf(), t = C1.identifierPrefix;
			if (_c) {
				var n = lc, r = cc;
				n = (r & ~(1 << 32 - tt(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = ef++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = rf++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: um,
		useFormState: fp,
		useActionState: fp,
		useOptimistic: function(e) {
			var t = mf();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = _m.bind(null, Y, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: yf,
		useCacheRefresh: function() {
			return mf().memoizedState = pm.bind(null, Y);
		},
		useEffectEvent: function(e) {
			var t = mf(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (S1 & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Cm = {
		readContext: dl,
		use: vf,
		useCallback: tm,
		useContext: dl,
		useEffect: Sp,
		useImperativeHandle: Ep,
		useInsertionEffect: wp,
		useLayoutEffect: Tp,
		useMemo: nm,
		useReducer: xf,
		useRef: vp,
		useState: function() {
			return xf(bf);
		},
		useDebugValue: em,
		useDeferredValue: function(e, t) {
			return im(hf(), Sd.memoizedState, e, t);
		},
		useTransition: function() {
			var e = xf(bf)[0], t = hf().memoizedState;
			return [typeof e == "boolean" ? e : _f(e), t];
		},
		useSyncExternalStore: wf,
		useId: dm,
		useHostTransitionStatus: um,
		useFormState: pp,
		useActionState: pp,
		useOptimistic: function(e, t) {
			return ip(hf(), Sd, e, t);
		},
		useMemoCache: yf,
		useCacheRefresh: fm
	};
	Cm.useEffectEvent = Cp;
	var wm = {
		readContext: dl,
		use: vf,
		useCallback: tm,
		useContext: dl,
		useEffect: Sp,
		useImperativeHandle: Ep,
		useInsertionEffect: wp,
		useLayoutEffect: Tp,
		useMemo: nm,
		useReducer: Cf,
		useRef: vp,
		useState: function() {
			return Cf(bf);
		},
		useDebugValue: em,
		useDeferredValue: function(e, t) {
			var n = hf();
			return Sd === null ? rm(n, e, t) : im(n, Sd.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Cf(bf)[0], t = hf().memoizedState;
			return [typeof e == "boolean" ? e : _f(e), t];
		},
		useSyncExternalStore: wf,
		useId: dm,
		useHostTransitionStatus: um,
		useFormState: gp,
		useActionState: gp,
		useOptimistic: function(e, t) {
			var n = hf();
			return Sd === null ? (n.baseState = e, [e, n.queue.dispatch]) : ip(n, Sd, e, t);
		},
		useMemoCache: yf,
		useCacheRefresh: fm
	};
	wm.useEffectEvent = Cp;
	function Tm(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : u({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Em = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = T0(), i = Tu(r);
			i.payload = t, n != null && (i.callback = n), (t = Eu(e, i, r)) !== null && (ev(t, e, r), ed(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = T0(), i = Tu(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), (t = Eu(e, i, r)) !== null && (ev(t, e, r), ed(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = T0(), r = Tu(n);
			r.tag = 2, t != null && (r.callback = t), (t = Eu(e, r, n)) !== null && (ev(t, e, n), ed(t, e, n));
		}
	};
	function eh(e, t, n, r, i, a, o) {
		return typeof (e = e.stateNode).shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !io(n, r) || !io(i, a) : !0;
	}
	function th(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Em.enqueueReplaceState(t, t.state, null);
	}
	function nh(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = u({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function rh(e) {
		as(e);
	}
	function ih(e) {
		console.error(e);
	}
	function ah(e) {
		as(e);
	}
	function oh(e, t) {
		try {
			(0, e.onUncaughtError)(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function sh(e, t, n) {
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
	function ch(e, t, n) {
		return n = Tu(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			oh(e, t);
		}, n;
	}
	function lh(e) {
		return e = Tu(e), e.tag = 3, e;
	}
	function uh(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				sh(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			sh(t, n, r), typeof i != "function" && (h0 === null ? h0 = /* @__PURE__ */ new Set([this]) : h0.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function dh(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if ((t = n.alternate) !== null && cl(t, n, a, !0), (n = fd.current) !== null) {
				switch (n.tag) {
					case 31:
					case 13: return pd === null ? fv() : n.alternate === null && r0 === 0 && (r0 = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === su ? n.flags |= 16384 : ((t = n.updateQueue) === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), ry(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === su ? n.flags |= 16384 : ((t = n.updateQueue) === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue) === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r), ry(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return ry(e, r, a), fv(), !1;
		}
		if (_c) return (t = fd.current) === null ? (r !== bc && (t = Error(i(423), { cause: r }), el(ec(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = ec(r, n), a = ch(e.stateNode, r, a), td(e, a), r0 !== 4 && (r0 = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== bc && (e = Error(i(422), { cause: r }), el(ec(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = ec(o, n), l0 === null ? l0 = [o] : l0.push(o), r0 !== 4 && (r0 = 2), t === null) return !0;
		r = ec(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = ch(n.stateNode, r, e), td(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (h0 === null || !h0.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = lh(a), uh(a, e, n, r), td(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var fh = Error(i(461)), ph = !1;
	function mh(e, t, n, r) {
		t.child = e === null ? xu(t, null, n, r) : bu(t, e.child, n, r);
	}
	function hh(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return ul(t), r = sf(e, t, n, o, a, i), s = df(), e !== null && !ph ? (ff(e, t, i), fg(e, t, i)) : (_c && s && fc(t), t.flags |= 1, mh(e, t, r, i), t.child);
	}
	function gh(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !vs(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, _h(e, t, a, r, i)) : (e = xs(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !pg(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? io : n, n(o, r) && e.ref === t.ref) return fg(e, t, i);
		}
		return t.flags |= 1, e = ys(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function _h(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (io(a, r) && e.ref === t.ref) {
				if (ph = !1, t.pendingProps = r = a, pg(e, i)) e.flags & 131072 && (ph = !0);
				else return t.lanes = e.lanes, fg(e, t, i);
			}
		}
		return Th(e, t, n, r, i);
	}
	function vh(e, t, n, r) {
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
				return bh(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && nu(t, a === null ? null : a.cachePool), a === null ? ud() : ld(t, a), gd(t);
			else return r = t.lanes = 536870912, bh(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && nu(t, null), ud(), _d(t)) : (nu(t, a.cachePool), ld(t, a), _d(t), t.memoizedState = null);
		return mh(e, t, i, n), t.child;
	}
	function yh(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function bh(e, t, n, r, i) {
		var a = tu();
		return a = a === null ? null : {
			parent: _l._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && nu(t, null), ud(), gd(t), e !== null && cl(e, t, r, !0), t.childLanes = i, null;
	}
	function xh(e, t) {
		return t = sg({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function Sh(e, t, n) {
		return bu(t, e.child, null, n), e = xh(t, t.pendingProps), e.flags |= 2, vd(t), t.memoizedState = null, e;
	}
	function Ch(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (_c) {
				if (r.mode === "hidden") return e = xh(t, r), t.lanes = 536870912, yh(null, e);
				if (hd(t), (e = gc) ? (e = f4(e, yc), (e = e !== null && e.data === "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: sc === null ? null : {
						id: cc,
						overflow: lc
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ws(e), n.return = t, t.child = n, hc = t, gc = null)) : e = null, e === null) throw xc(t);
				return t.lanes = 536870912, null;
			}
			return xh(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (hd(t), a) {
				if (t.flags & 256) t.flags &= -257, t = Sh(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (ph || cl(e, t, n, !1), a = (n & e.childLanes) !== 0, ph || a) {
				if ((r = C1) !== null && (s = q(r, n)) !== 0 && s !== o.retryLane) throw o.retryLane = s, fs(e, s), ev(r, e, s), fh;
				fv(), t = Sh(e, t, n);
			} else e = o.treeContext, gc = g4(s.nextSibling), hc = t, _c = !0, vc = null, yc = !1, e !== null && mc(t, e), t = xh(t, r), t.flags |= 4096;
			return t;
		}
		return e = ys(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function wh(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function Th(e, t, n, r, i) {
		return ul(t), n = sf(e, t, n, r, void 0, i), r = df(), e !== null && !ph ? (ff(e, t, i), fg(e, t, i)) : (_c && r && fc(t), t.flags |= 1, mh(e, t, n, i), t.child);
	}
	function Eh(e, t, n, r, i, a) {
		return ul(t), t.updateQueue = null, n = lf(t, r, n, i), cf(e), r = df(), e !== null && !ph ? (ff(e, t, a), fg(e, t, a)) : (_c && r && fc(t), t.flags |= 1, mh(e, t, n, a), t.child);
	}
	function eg(e, t, n, r, i) {
		if (ul(t), t.stateNode === null) {
			var a = hs, o = n.contextType;
			typeof o == "object" && o && (a = dl(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Em, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Cu(t), o = n.contextType, a.context = typeof o == "object" && o ? dl(o) : hs, a.state = t.memoizedState, typeof (o = n.getDerivedStateFromProps) == "function" && (Tm(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Em.enqueueReplaceState(a, a.state, null), id(t, r, a, i), rd(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = nh(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = hs, typeof u == "object" && u && (o = dl(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && th(t, a, r, o), Su = !1;
			var f = t.memoizedState;
			a.state = f, id(t, r, a, i), rd(), l = t.memoizedState, s || f !== l || Su ? (typeof d == "function" && (Tm(t, n, d, r), l = t.memoizedState), (c = Su || eh(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, wu(e, t), o = t.memoizedProps, u = nh(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = hs, typeof l == "object" && l && (c = dl(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && th(t, a, r, c), Su = !1, f = t.memoizedState, a.state = f, id(t, r, a, i), rd();
			var p = t.memoizedState;
			o !== d || f !== p || Su || e !== null && e.dependencies !== null && ll(e.dependencies) ? (typeof s == "function" && (Tm(t, n, s, r), p = t.memoizedState), (u = Su || eh(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ll(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, wh(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = bu(t, e.child, null, i), t.child = bu(t, null, n, i)) : mh(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = fg(e, t, i), e;
	}
	function tg(e, t, n, r) {
		return Tc(), t.flags |= 256, mh(e, t, n, r), t.child;
	}
	var ng = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function rg(e) {
		return {
			baseLanes: e,
			cachePool: ru()
		};
	}
	function ig(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= s0), e;
	}
	function ag(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(yd.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (_c) {
				if (a ? md(t) : _d(t), (e = gc) ? (e = f4(e, yc), (e = e !== null && e.data !== "&" ? e : null) !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: sc === null ? null : {
						id: cc,
						overflow: lc
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ws(e), n.return = t, t.child = n, hc = t, gc = null)) : e = null, e === null) throw xc(t);
				return m4(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (_d(t), a = t.mode, c = sg({
				mode: "hidden",
				children: c
			}, a), r = Ss(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = rg(n), r.childLanes = ig(e, s, n), t.memoizedState = ng, yh(null, r)) : (md(t), og(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated) !== null) {
			if (o) t.flags & 256 ? (md(t), t.flags &= -257, t = cg(e, t, n)) : t.memoizedState === null ? (_d(t), c = r.fallback, a = t.mode, r = sg({
				mode: "visible",
				children: r.children
			}, a), c = Ss(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, bu(t, e.child, null, n), r = t.child, r.memoizedState = rg(n), r.childLanes = ig(e, s, n), t.memoizedState = ng, t = yh(null, r)) : (_d(t), t.child = e.child, t.flags |= 128, t = null);
			else if (md(t), m4(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, el({
					value: r,
					source: null,
					stack: null
				}), t = cg(e, t, n);
			} else if (ph || cl(e, t, n, !1), s = (n & e.childLanes) !== 0, ph || s) {
				if ((s = C1) !== null && (r = q(s, n)) !== 0 && r !== l.retryLane) throw l.retryLane = r, fs(e, r), ev(s, e, r), fh;
				p4(c) || fv(), t = cg(e, t, n);
			} else p4(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, gc = g4(c.nextSibling), hc = t, _c = !0, vc = null, yc = !1, e !== null && mc(t, e), t = og(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (_d(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ys(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = Ss(c, a, n, null), c.flags |= 2) : c = ys(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, yh(null, r), r = t.child, (c = e.child.memoizedState) === null ? c = rg(n) : ((a = c.cachePool) === null ? a = ru() : (l = _l._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = ig(e, s, n), t.memoizedState = ng, yh(e.child, r)) : (md(t), n = e.child, e = n.sibling, n = ys(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && ((s = t.deletions) === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function og(e, t) {
		return t = sg({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function sg(e, t) {
		return e = _s(22, e, null, t), e.lanes = 0, e;
	}
	function cg(e, t, n) {
		return bu(t, e.child, null, n), e = og(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function lg(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ol(e.return, t, n);
	}
	function ug(e, t, n, r, i, a) {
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
	function dg(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = yd.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, R(yd, o), mh(e, t, r, n), r = _c ? ic : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && lg(e, n, t);
			else if (e.tag === 19) lg(e, n, t);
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
				for (n = t.child, i = null; n !== null;) (e = n.alternate) !== null && bd(e) === null && (i = n), n = n.sibling;
				(n = i) === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), ug(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if ((e = i.alternate) !== null && bd(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				ug(t, !0, n, null, a, r);
				break;
			case "together":
				ug(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function fg(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), i0 |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (cl(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ys(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ys(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function pg(e, t) {
		return (e.lanes & t) !== 0 || !!((e = e.dependencies) !== null && ll(e));
	}
	function mg(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) ph = !0;
			else {
				if (!pg(e, n) && !(t.flags & 128)) return ph = !1, function(e, t, n) {
					switch (t.tag) {
						case 3:
							ne(t, t.stateNode.containerInfo), il(t, _l, e.memoizedState.cache), Tc();
							break;
						case 27:
						case 5:
							ie(t);
							break;
						case 4:
							ne(t, t.stateNode.containerInfo);
							break;
						case 10:
							il(t, t.type, t.memoizedProps.value);
							break;
						case 31:
							if (t.memoizedState !== null) return t.flags |= 128, hd(t), null;
							break;
						case 13:
							var r = t.memoizedState;
							if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (md(t), (e = fg(e, t, n)) === null ? null : e.sibling) : ag(e, t, n) : (md(t), t.flags |= 128, null);
							md(t);
							break;
						case 19:
							var i = !!(e.flags & 128);
							if (r = (n & t.childLanes) !== 0, r ||= (cl(e, t, n, !1), (n & t.childLanes) !== 0), i) {
								if (r) return dg(e, t, n);
								t.flags |= 128;
							}
							if ((i = t.memoizedState) !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), R(yd, yd.current), r) break;
							return null;
						case 22: return t.lanes = 0, vh(e, t, n, t.pendingProps);
						case 24: il(t, _l, e.memoizedState.cache);
					}
					return fg(e, t, n);
				}(e, t, n);
				ph = !!(e.flags & 131072);
			}
		} else ph = !1, _c && t.flags & 1048576 && dc(t, ic, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				e: {
					var r = t.pendingProps;
					if (e = uu(t.elementType), t.type = e, typeof e == "function") vs(e) ? (r = nh(e, r), t.tag = 1, t = eg(null, t, e, r, n)) : (t.tag = 0, t = Th(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === y) {
								t.tag = 11, t = hh(null, t, e, r, n);
								break e;
							}
							if (a === S) {
								t.tag = 14, t = gh(null, t, e, r, n);
								break e;
							}
						}
						throw t = k(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return Th(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = nh(r, t.pendingProps), eg(e, t, r, a, n);
			case 3:
				e: {
					if (ne(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, wu(e, t), id(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, il(t, _l, r), r !== o.cache && sl(t, [_l], n, !0), rd(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = tg(e, t, r, n);
							break e;
						}
						if (r !== a) {
							a = ec(Error(i(424)), t), el(a), t = tg(e, t, r, n);
							break e;
						}
						for (e = (e = t.stateNode.containerInfo).nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, gc = g4(e.firstChild), hc = t, _c = !0, vc = null, yc = !0, n = xu(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Tc(), r === a) {
							t = fg(e, t, n);
							break e;
						}
						mh(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return wh(e, t), e === null ? (n = t3(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : _c || (n = t.type, e = t.pendingProps, r = C2(z.current).createElement(n), r[bt] = t, r[xt] = e, v2(r, n, e), on(r), t.stateNode = r) : t.memoizedState = t3(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ie(t), e === null && _c && (r = t.stateNode = b4(t.type, t.pendingProps, z.current), hc = t, yc = !0, a = gc, o4(t.type) ? (_4 = a, gc = g4(r.firstChild)) : gc = a), mh(e, t, t.pendingProps.children, n), wh(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && _c && ((a = r = gc) && ((r = u4(r, t.type, t.pendingProps, yc)) === null ? a = !1 : (t.stateNode = r, hc = t, gc = g4(r.firstChild), yc = !1, a = !0)), a || xc(t)), ie(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, E2(a, o) ? r = null : s !== null && E2(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = sf(e, t, uf, null, null, n), S3._currentValue = a), wh(e, t), mh(e, t, r, n), t.child;
			case 6: return e === null && _c && ((e = n = gc) && ((n = d4(n, t.pendingProps, yc)) === null ? e = !1 : (t.stateNode = n, hc = t, gc = null, e = !0)), e || xc(t)), null;
			case 13: return ag(e, t, n);
			case 4: return ne(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = bu(t, null, r, n) : mh(e, t, r, n), t.child;
			case 11: return hh(e, t, t.type, t.pendingProps, n);
			case 7: return mh(e, t, t.pendingProps, n), t.child;
			case 8:
			case 12: return mh(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, il(t, t.type, r.value), mh(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, ul(t), a = dl(a), r = r(a), t.flags |= 1, mh(e, t, r, n), t.child;
			case 14: return gh(e, t, t.type, t.pendingProps, n);
			case 15: return _h(e, t, t.type, t.pendingProps, n);
			case 19: return dg(e, t, n);
			case 31: return Ch(e, t, n);
			case 22: return vh(e, t, n, t.pendingProps);
			case 24: return ul(t), r = dl(_l), e === null ? ((a = tu()) === null && (a = C1, o = vl(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Cu(t), il(t, _l, a)) : ((e.lanes & n) !== 0 && (wu(e, t), id(t, null, null, n), rd()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, il(t, _l, r), r !== a.cache && sl(t, [_l], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), il(t, _l, r))), mh(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function hg(e) {
		e.flags |= 4;
	}
	function gg(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (lv()) e.flags |= 8192;
				else throw du = su, au;
			}
		} else e.flags &= -16777217;
	}
	function _g(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !h3(t)) {
			if (lv()) e.flags |= 8192;
			else throw du = su, au;
		}
	}
	function vg(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : ut(), e.lanes |= t, c0 |= t);
	}
	function yg(e, t) {
		if (!_c) switch (e.tailMode) {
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
	function bg(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function xg(e, t, n) {
		var r = t.pendingProps;
		switch (pc(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14:
			case 1: return bg(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), al(_l), re(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (wc(t) ? hg(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ec())), bg(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (hg(t), o === null ? (bg(t), gg(t, a, null, r, n)) : (bg(t), _g(t, o))) : o ? o === e.memoizedState ? (bg(t), t.flags &= -16777217) : (hg(t), bg(t), _g(t, o)) : ((e = e.memoizedProps) !== r && hg(t), bg(t), gg(t, a, e, r, n)), null;
			case 27:
				if (ae(t), n = z.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && hg(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return bg(t), null;
					}
					e = ee.current, wc(t) ? Sc(t, e) : (e = b4(a, r, n), t.stateNode = e, hg(t));
				}
				return bg(t), null;
			case 5:
				if (ae(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && hg(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return bg(t), null;
					}
					if (o = ee.current, wc(t)) Sc(t, o);
					else {
						var s = C2(z.current);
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
						o[bt] = t, o[xt] = r;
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
						r && hg(t);
					}
				}
				return bg(t), gg(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && hg(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = z.current, wc(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, (a = hc) !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[bt] = t, (e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || h2(e.nodeValue, n))) || xc(t, !0);
					} else e = C2(e).createTextNode(r), e[bt] = t, t.stateNode = e;
				}
				return bg(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = wc(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, !(e = e === null ? null : e.dehydrated)) throw Error(i(557));
							e[bt] = t;
						} else Tc(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						bg(t), e = !1;
					} else n = Ec(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (vd(t), t) : (vd(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return bg(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = wc(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, !(a = a === null ? null : a.dehydrated)) throw Error(i(317));
							a[bt] = t;
						} else Tc(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						bg(t), a = !1;
					} else a = Ec(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (vd(t), t) : (vd(t), null);
				}
				return vd(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), vg(t, t.updateQueue), bg(t), null);
			case 4: return re(), e === null && a2(t.stateNode.containerInfo), bg(t), null;
			case 10: return al(t.type), bg(t), null;
			case 19:
				if (L(yd), (r = t.memoizedState) === null) return bg(t), null;
				if (a = !!(t.flags & 128), (o = r.rendering) === null) {
					if (a) yg(r, !1);
					else {
						if (r0 !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if ((o = bd(e)) !== null) {
								for (t.flags |= 128, yg(r, !1), e = o.updateQueue, t.updateQueue = e, vg(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) bs(n, e), n = n.sibling;
								return R(yd, yd.current & 1 | 2), _c && uc(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && W() > p0 && (t.flags |= 128, a = !0, yg(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if ((e = bd(o)) !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, vg(t, e), yg(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !_c) return bg(t), null;
						} else 2 * W() - r.renderingStartTime > p0 && n !== 536870912 && (t.flags |= 128, a = !0, yg(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : ((e = r.last) === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (bg(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = W(), e.sibling = null, n = yd.current, R(yd, a ? n & 1 | 2 : n & 1), _c && uc(t, r.treeForkCount), e);
			case 22:
			case 23: return vd(t), dd(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (bg(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : bg(t), (n = t.updateQueue) !== null && vg(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && L(eu), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), al(_l), bg(t), null;
			case 25:
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Sg(e, t) {
		switch (pc(t), t.tag) {
			case 1: return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return al(_l), re(), (e = t.flags) & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return ae(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (vd(t), t.alternate === null) throw Error(i(340));
					Tc();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (vd(t), (e = t.memoizedState) !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Tc();
				}
				return (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return L(yd), null;
			case 4: return re(), null;
			case 10: return al(t.type), null;
			case 22:
			case 23: return vd(t), dd(), e !== null && L(eu), (e = t.flags) & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return al(_l), null;
			default: return null;
		}
	}
	function Cg(e, t) {
		switch (pc(t), t.tag) {
			case 3:
				al(_l), re();
				break;
			case 26:
			case 27:
			case 5:
				ae(t);
				break;
			case 4:
				re();
				break;
			case 31:
				t.memoizedState !== null && vd(t);
				break;
			case 13:
				vd(t);
				break;
			case 19:
				L(yd);
				break;
			case 10:
				al(t.type);
				break;
			case 22:
			case 23:
				vd(t), dd(), e !== null && L(eu);
				break;
			case 24: al(_l);
		}
	}
	function wg(e, t) {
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
	function Tg(e, t, n) {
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
	function Eg(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				od(t, n);
			} catch (t) {
				ny(e, e.return, t);
			}
		}
	}
	function e_(e, t, n) {
		n.props = nh(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			ny(e, t, n);
		}
	}
	function t_(e, t) {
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
	function n_(e, t) {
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
	function r_(e) {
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
	function i_(e, t, n) {
		try {
			var r = e.stateNode;
			y2(r, e.type, n, t), r[xt] = t;
		} catch (t) {
			ny(e, e.return, t);
		}
	}
	function a_(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && o4(e.type) || e.tag === 4;
	}
	function o_(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || a_(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && o4(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function s_(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : ((t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).appendChild(e), (n = n._reactRootContainer) != null || t.onclick !== null || (t.onclick = dr));
		else if (r !== 4 && (r === 27 && o4(e.type) && (n = e.stateNode, t = null), (e = e.child) !== null)) for (s_(e, t, n), e = e.sibling; e !== null;) s_(e, t, n), e = e.sibling;
	}
	function c_(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && o4(e.type) && (n = e.stateNode), (e = e.child) !== null)) for (c_(e, t, n), e = e.sibling; e !== null;) c_(e, t, n), e = e.sibling;
	}
	function l_(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			v2(t, r, n), t[bt] = e, t[xt] = n;
		} catch (t) {
			ny(e, e.return, t);
		}
	}
	var u_ = !1, d_ = !1, f_ = !1, p_ = typeof WeakSet == "function" ? WeakSet : Set, m_ = null;
	function h_(e, t) {
		if (e = e.containerInfo, x2 = n6, e = co(e), lo(e)) {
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
		}, n6 = !1, m_ = t; m_ !== null;) if (t = m_, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, m_ = e;
		else for (; m_ !== null;) {
			switch (t = m_, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, (e = e === null ? null : e.events) !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = nh(n.type, a);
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
				e.return = t.return, m_ = e;
				break;
			}
			m_ = t.return;
		}
	}
	function g_(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				r1(e, n), r & 4 && wg(5, n);
				break;
			case 1:
				if (r1(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						ny(n, n.return, e);
					}
					else {
						var i = nh(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							ny(n, n.return, e);
						}
					}
				}
				r & 64 && Eg(n), r & 512 && t_(n, n.return);
				break;
			case 3:
				if (r1(e, n), r & 64 && (e = n.updateQueue) !== null) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
						case 1: t = n.child.stateNode;
					}
					try {
						od(e, t);
					} catch (e) {
						ny(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && l_(n);
			case 26:
			case 5:
				r1(e, n), t === null && r & 4 && r_(n), r & 512 && t_(n, n.return);
				break;
			case 12:
				r1(e, n);
				break;
			case 31:
				r1(e, n), r & 4 && S_(e, n);
				break;
			case 13:
				r1(e, n), r & 4 && C_(e, n), r & 64 && (e = n.memoizedState) !== null && (e = e.dehydrated) !== null && (n = oy.bind(null, n), h4(e, n));
				break;
			case 22:
				if (!(r = n.memoizedState !== null || u_)) {
					t = t !== null && t.memoizedState !== null || d_, i = u_;
					var a = d_;
					u_ = r, (d_ = t) && !a ? a1(e, n, !!(n.subtreeFlags & 8772)) : r1(e, n), u_ = i, d_ = a;
				}
				break;
			case 30: break;
			default: r1(e, n);
		}
	}
	function __(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, __(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode) !== null && en(t), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var v_ = null, y_ = !1;
	function b_(e, t, n) {
		for (n = n.child; n !== null;) x_(e, t, n), n = n.sibling;
	}
	function x_(e, t, n) {
		if (Ee && typeof Ee.onCommitFiberUnmount == "function") try {
			Ee.onCommitFiberUnmount(Te, n);
		} catch {}
		switch (n.tag) {
			case 26:
				d_ || n_(n, t), b_(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode).parentNode.removeChild(n);
				break;
			case 27:
				d_ || n_(n, t);
				var r = v_, i = y_;
				o4(n.type) && (v_ = n.stateNode, y_ = !1), b_(e, t, n), x4(n.stateNode), v_ = r, y_ = i;
				break;
			case 5: d_ || n_(n, t);
			case 6:
				if (r = v_, i = y_, v_ = null, b_(e, t, n), v_ = r, y_ = i, v_ !== null) {
					if (y_) try {
						(v_.nodeType === 9 ? v_.body : v_.nodeName === "HTML" ? v_.ownerDocument.body : v_).removeChild(n.stateNode);
					} catch (e) {
						ny(n, t, e);
					}
					else try {
						v_.removeChild(n.stateNode);
					} catch (e) {
						ny(n, t, e);
					}
				}
				break;
			case 18:
				v_ !== null && (y_ ? (e = v_, s4(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), eb(e)) : s4(v_, n.stateNode));
				break;
			case 4:
				r = v_, i = y_, v_ = n.stateNode.containerInfo, y_ = !0, b_(e, t, n), v_ = r, y_ = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Tg(2, n, t), d_ || Tg(4, n, t), b_(e, t, n);
				break;
			case 1:
				d_ || (n_(n, t), typeof (r = n.stateNode).componentWillUnmount == "function" && e_(n, t, r)), b_(e, t, n);
				break;
			case 21:
				b_(e, t, n);
				break;
			case 22:
				d_ = (r = d_) || n.memoizedState !== null, b_(e, t, n), d_ = r;
				break;
			default: b_(e, t, n);
		}
	}
	function S_(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null) {
			e = e.dehydrated;
			try {
				eb(e);
			} catch (e) {
				ny(t, t.return, e);
			}
		}
	}
	function C_(e, t) {
		if (t.memoizedState === null && (e = t.alternate) !== null && (e = e.memoizedState) !== null && (e = e.dehydrated) !== null) try {
			eb(e);
		} catch (e) {
			ny(t, t.return, e);
		}
	}
	function w_(e, t) {
		var n = function(e) {
			switch (e.tag) {
				case 31:
				case 13:
				case 19:
					var t = e.stateNode;
					return t === null && (t = e.stateNode = new p_()), t;
				case 22: return e = e.stateNode, (t = e._retryCache) === null && (t = e._retryCache = new p_()), t;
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
	function T_(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			e: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (o4(c.type)) {
							v_ = c.stateNode, y_ = !1;
							break e;
						}
						break;
					case 5:
						v_ = c.stateNode, y_ = !1;
						break e;
					case 3:
					case 4:
						v_ = c.stateNode.containerInfo, y_ = !0;
						break e;
				}
				c = c.return;
			}
			if (v_ === null) throw Error(i(160));
			x_(o, s, a), v_ = null, y_ = !1, (o = a.alternate) !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) e1(t, e), t = t.sibling;
	}
	var E_ = null;
	function e1(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				T_(t, e), t1(e), r & 4 && (Tg(3, e, e.return), wg(3, e), Tg(5, e, e.return));
				break;
			case 1:
				T_(t, e), t1(e), r & 512 && (d_ || n === null || n_(n, n.return)), r & 64 && u_ && (e = e.updateQueue) !== null && (r = e.callbacks) !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r));
				break;
			case 26:
				var a = E_;
				if (T_(t, e), t1(e), r & 512 && (d_ || n === null || n_(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								e: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									t: switch (r) {
										case "title":
											(!(o = a.getElementsByTagName("title")[0]) || o[J] || o[bt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), v2(o, r, n), o[bt] = e, on(o), r = o;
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
									o[bt] = e, on(o), r = o;
								}
								e.stateNode = r;
							} else m3(a, e.type, e.stateNode);
						} else e.stateNode = c3(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && i_(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode).parentNode.removeChild(n) : o.count--, r === null ? m3(a, e.type, e.stateNode) : c3(a, r, e.memoizedProps));
				}
				break;
			case 27:
				T_(t, e), t1(e), r & 512 && (d_ || n === null || n_(n, n.return)), n !== null && r & 4 && i_(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (T_(t, e), t1(e), r & 512 && (d_ || n === null || n_(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						rr(a, "");
					} catch (t) {
						ny(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, i_(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (f_ = !0);
				break;
			case 6:
				if (T_(t, e), t1(e), r & 4) {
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
				if (f3 = null, a = E_, E_ = w4(t.containerInfo), T_(t, e), E_ = a, t1(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					eb(t.containerInfo);
				} catch (t) {
					ny(e, e.return, t);
				}
				f_ && (f_ = !1, n1(e));
				break;
			case 4:
				r = E_, E_ = w4(e.stateNode.containerInfo), T_(t, e), t1(e), E_ = r;
				break;
			case 12:
				T_(t, e), t1(e);
				break;
			case 31:
				T_(t, e), t1(e), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, w_(e, r));
				break;
			case 13:
				T_(t, e), t1(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (d0 = W()), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, w_(e, r));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = u_, d = d_;
				if (u_ = u || a, d_ = d || l, T_(t, e), d_ = d, u_ = u, t1(e), r & 8192) e: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || u_ || d_ || i1(e)), n = null, t = e;;) {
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
				r & 4 && (r = e.updateQueue) !== null && (n = r.retryQueue) !== null && (r.retryQueue = null, w_(e, n));
				break;
			case 19:
				T_(t, e), t1(e), r & 4 && (r = e.updateQueue) !== null && (e.updateQueue = null, w_(e, r));
				break;
			case 30:
			case 21: break;
			default: T_(t, e), t1(e);
		}
	}
	function t1(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (a_(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						c_(e, o_(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (rr(o, ""), n.flags &= -33), c_(e, o_(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						s_(e, o_(e), s);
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
	function n1(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			n1(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function r1(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) g_(e, t.alternate, t), t = t.sibling;
	}
	function i1(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Tg(4, t, t.return), i1(t);
					break;
				case 1:
					n_(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && e_(t, t.return, n), i1(t);
					break;
				case 27: x4(t.stateNode);
				case 26:
				case 5:
					n_(t, t.return), i1(t);
					break;
				case 22:
					t.memoizedState === null && i1(t);
					break;
				default: i1(t);
			}
			e = e.sibling;
		}
	}
	function a1(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					a1(i, a, n), wg(4, a);
					break;
				case 1:
					if (a1(i, a, n), r = a, typeof (i = r.stateNode).componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						ny(r, r.return, e);
					}
					if (r = a, (i = r.updateQueue) !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) ad(c[i], s);
						} catch (e) {
							ny(r, r.return, e);
						}
					}
					n && o & 64 && Eg(a), t_(a, a.return);
					break;
				case 27: l_(a);
				case 26:
				case 5:
					a1(i, a, n), n && r === null && o & 4 && r_(a), t_(a, a.return);
					break;
				case 12:
					a1(i, a, n);
					break;
				case 31:
					a1(i, a, n), n && o & 4 && S_(i, a);
					break;
				case 13:
					a1(i, a, n), n && o & 4 && C_(i, a);
					break;
				case 22:
					a.memoizedState === null && a1(i, a, n), t_(a, a.return);
					break;
				case 30: break;
				default: a1(i, a, n);
			}
			t = t.sibling;
		}
	}
	function o1(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && yl(n));
	}
	function s1(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && yl(e));
	}
	function c1(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) l1(e, t, n, r), t = t.sibling;
	}
	function l1(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				c1(e, t, n, r), i & 2048 && wg(9, t);
				break;
			case 1:
				c1(e, t, n, r);
				break;
			case 3:
				c1(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), (t = t.memoizedState.cache) !== e && (t.refCount++, e != null && yl(e)));
				break;
			case 12:
				if (i & 2048) {
					c1(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						ny(t, t.return, e);
					}
				} else c1(e, t, n, r);
				break;
			case 31:
			case 13:
				c1(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? c1(e, t, n, r) : (a._visibility |= 2, u1(e, t, n, r, !!(t.subtreeFlags & 10256))) : a._visibility & 2 ? c1(e, t, n, r) : d1(e, t), i & 2048 && o1(o, t);
				break;
			case 24:
				c1(e, t, n, r), i & 2048 && s1(t.alternate, t);
				break;
			default: c1(e, t, n, r);
		}
	}
	function u1(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256), t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					u1(a, o, s, c, i), wg(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, u1(a, o, s, c, i)) : u._visibility & 2 ? u1(a, o, s, c, i) : d1(a, o), i && l & 2048 && o1(o.alternate, o);
					break;
				case 24:
					u1(a, o, s, c, i), i && l & 2048 && s1(o.alternate, o);
					break;
				default: u1(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function d1(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					d1(n, r), i & 2048 && o1(r.alternate, r);
					break;
				case 24:
					d1(n, r), i & 2048 && s1(r.alternate, r);
					break;
				default: d1(n, r);
			}
			t = t.sibling;
		}
	}
	var f1 = 8192;
	function p1(e, t, n) {
		if (e.subtreeFlags & f1) for (e = e.child; e !== null;) m1(e, t, n), e = e.sibling;
	}
	function m1(e, t, n) {
		switch (e.tag) {
			case 26:
				p1(e, t, n), e.flags & f1 && e.memoizedState !== null && g3(n, E_, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				p1(e, t, n);
				break;
			case 3:
			case 4:
				var r = E_;
				E_ = w4(e.stateNode.containerInfo), p1(e, t, n), E_ = r;
				break;
			case 22:
				e.memoizedState === null && ((r = e.alternate) !== null && r.memoizedState !== null ? (r = f1, f1 = 16777216, p1(e, t, n), f1 = r) : p1(e, t, n));
				break;
			default: p1(e, t, n);
		}
	}
	function h1(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child) !== null) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function g1(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				m_ = r, y1(r, e);
			}
			h1(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) _1(e), e = e.sibling;
	}
	function _1(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				g1(e), e.flags & 2048 && Tg(9, e, e.return);
				break;
			case 3:
			case 12:
				g1(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, v1(e)) : g1(e);
				break;
			default: g1(e);
		}
	}
	function v1(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				m_ = r, y1(r, e);
			}
			h1(e);
		}
		for (e = e.child; e !== null;) {
			switch ((t = e).tag) {
				case 0:
				case 11:
				case 15:
					Tg(8, t, t.return), v1(t);
					break;
				case 22:
					(n = t.stateNode)._visibility & 2 && (n._visibility &= -3, v1(t));
					break;
				default: v1(t);
			}
			e = e.sibling;
		}
	}
	function y1(e, t) {
		for (; m_ !== null;) {
			var n = m_;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Tg(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: yl(n.memoizedState.cache);
			}
			if ((r = n.child) !== null) r.return = n, m_ = r;
			else for (n = e; m_ !== null;) {
				r = m_;
				var i = r.sibling, a = r.return;
				if (__(r), r === n) {
					m_ = null;
					break;
				}
				if (i !== null) {
					i.return = a, m_ = i;
					break;
				}
				m_ = a;
			}
		}
	}
	var b1 = {
		getCacheForType: function(e) {
			var t = dl(_l), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return dl(_l).controller.signal;
		}
	}, x1 = typeof WeakMap == "function" ? WeakMap : Map, S1 = 0, C1 = null, Z = null, Q = 0, w1 = 0, T1 = null, E1 = !1, e0 = !1, t0 = !1, n0 = 0, r0 = 0, i0 = 0, a0 = 0, o0 = 0, s0 = 0, c0 = 0, l0 = null, $ = null, u0 = !1, d0 = 0, f0 = 0, p0 = 1e400, m0 = null, h0 = null, g0 = 0, _0 = null, v0 = null, y0 = 0, b0 = 0, x0 = null, S0 = null, C0 = 0, w0 = null;
	function T0() {
		return S1 & 2 && Q !== 0 ? Q & -Q : j.T === null ? _t() : xy();
	}
	function E0() {
		if (s0 === 0) {
			if (!(Q & 536870912) || _c) {
				var e = K;
				!((K <<= 1) & 3932160) && (K = 262144), s0 = e;
			} else s0 = 536870912;
		}
		return (e = fd.current) !== null && (e.flags |= 32), s0;
	}
	function ev(e, t, n) {
		(e === C1 && (w1 === 2 || w1 === 9) || e.cancelPendingCommit !== null) && (sv(e, 0), iv(e, Q, s0, !1)), ft(e, n), S1 & 2 && e === C1 || (e === C1 && (!(S1 & 2) && (a0 |= n), r0 === 4 && iv(e, Q, s0, !1)), my(e));
	}
	function tv(e, t, n) {
		if (S1 & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || ct(e, t), a = r ? function(e, t) {
			var n = S1;
			S1 |= 2;
			var r = uv(), a = dv();
			C1 !== e || Q !== t ? (m0 = null, p0 = W() + 500, sv(e, t)) : e0 = ct(e, t);
			e: do
				try {
					if (w1 !== 0 && Z !== null) {
						t = Z;
						var o = T1;
						t: switch (w1) {
							case 1:
								w1 = 0, T1 = null, vv(e, t, o, 1);
								break;
							case 2:
							case 9:
								if (cu(o)) {
									w1 = 0, T1 = null, _v(t);
									break;
								}
								t = function() {
									w1 !== 2 && w1 !== 9 || C1 !== e || (w1 = 7), my(e);
								}, o.then(t, t);
								break e;
							case 3:
								w1 = 7;
								break e;
							case 4:
								w1 = 5;
								break e;
							case 7:
								cu(o) ? (w1 = 0, T1 = null, _v(t)) : (w1 = 0, T1 = null, vv(e, t, o, 7));
								break;
							case 5:
								var s = null;
								switch (Z.tag) {
									case 26: s = Z.memoizedState;
									case 5:
									case 27:
										var c = Z;
										if (s ? h3(s) : c.stateNode.complete) {
											w1 = 0, T1 = null;
											var l = c.sibling;
											if (l !== null) Z = l;
											else {
												var u = c.return;
												u === null ? Z = null : (Z = u, yv(u));
											}
											break t;
										}
								}
								w1 = 0, T1 = null, vv(e, t, o, 5);
								break;
							case 6:
								w1 = 0, T1 = null, vv(e, t, o, 6);
								break;
							case 8:
								ov(), r0 = 6;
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
			return rl = nl = null, j.H = r, j.A = a, S1 = n, Z === null ? (C1 = null, Q = 0, ls(), r0) : 0;
		}(e, t) : pv(e, t, !0), o = r;
		do {
			if (a === 0) {
				e0 && !r && iv(e, t, 0, !1);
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
							a = l0;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (sv(c, s).flags |= 256), (s = pv(c, s, !1)) !== 2) {
								if (t0 && !l) {
									c.errorRecoveryDisabledLanes |= o, a0 |= o, a = 4;
									break e;
								}
								o = $, $ = a, o !== null && ($ === null ? $ = o : $.push.apply($, o));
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
							iv(r, t, s0, !E1);
							break e;
						case 2:
							$ = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = d0 + 300 - W(), 10 < a)) {
						if (iv(r, t, s0, !E1), st(r, 0, !0) !== 0) break e;
						y0 = t, r.timeoutHandle = t4(nv.bind(null, r, n, $, m0, u0, t, s0, a0, c0, E1, o, "Throttled", -0, 0), a);
						break e;
					}
					nv(r, n, $, m0, u0, t, s0, a0, c0, E1, o, null, -0, 0);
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
				unsuspend: dr
			}, m1(t, a, d);
			var m = (a & 62914560) === a ? d0 - W() : (a & 4194048) === a ? f0 - W() : 0;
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
					if (!ro(a(), i)) return !1;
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
		t &= ~o0, t &= ~a0, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - tt(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && pt(e, n, t);
	}
	function av() {
		return S1 & 6 ? !0 : (hy(0, !1), !1);
	}
	function ov() {
		if (Z !== null) {
			if (w1 === 0) var e = Z.return;
			else e = Z, rl = nl = null, pf(e), mu = null, hu = 0, e = Z;
			for (; e !== null;) Cg(e.alternate, e), e = e.return;
			Z = null;
		}
	}
	function sv(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, n4(n)), (n = e.cancelPendingCommit) !== null && (e.cancelPendingCommit = null, n()), y0 = 0, ov(), C1 = e, Z = n = ys(e.current, null), Q = t, w1 = 0, T1 = null, E1 = !1, e0 = ct(e, t), t0 = !1, c0 = s0 = o0 = a0 = i0 = r0 = 0, $ = l0 = null, u0 = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - tt(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return n0 = t, ls(), n;
	}
	function cv(e, t) {
		Y = null, j.H = xm, t === iu || t === ou ? (t = fu(), w1 = 3) : t === au ? (t = fu(), w1 = 4) : w1 = t === fh ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, T1 = t, Z === null && (r0 = 1, oh(e, ec(t, e.current)));
	}
	function lv() {
		var e = fd.current;
		return e === null ? !0 : (Q & 4194048) === Q ? pd === null : (Q & 62914560) === Q || Q & 536870912 ? e === pd : !1;
	}
	function uv() {
		var e = j.H;
		return j.H = xm, e === null ? xm : e;
	}
	function dv() {
		var e = j.A;
		return j.A = b1, e;
	}
	function fv() {
		r0 = 4, E1 || (Q & 4194048) !== Q && fd.current !== null || (e0 = !0), !(i0 & 0x7ffffff) && !(a0 & 0x7ffffff) || C1 === null || iv(C1, Q, s0, !1);
	}
	function pv(e, t, n) {
		var r = S1;
		S1 |= 2;
		var i = uv(), a = dv();
		(C1 !== e || Q !== t) && (m0 = null, sv(e, t)), t = !1;
		var o = r0;
		e: do
			try {
				if (w1 !== 0 && Z !== null) {
					var s = Z, c = T1;
					switch (w1) {
						case 8:
							ov(), o = 6;
							break e;
						case 3:
						case 2:
						case 9:
						case 6:
							fd.current === null && (t = !0);
							var l = w1;
							if (w1 = 0, T1 = null, vv(e, s, c, l), n && e0) {
								o = 0;
								break e;
							}
							break;
						default: l = w1, w1 = 0, T1 = null, vv(e, s, c, l);
					}
				}
				mv(), o = r0;
				break;
			} catch (t) {
				cv(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, rl = nl = null, S1 = r, j.H = i, j.A = a, Z === null && (C1 = null, Q = 0, ls()), o;
	}
	function mv() {
		for (; Z !== null;) gv(Z);
	}
	function hv() {
		for (; Z !== null && !ge();) gv(Z);
	}
	function gv(e) {
		var t = mg(e.alternate, e, n0);
		e.memoizedProps = e.pendingProps, t === null ? yv(e) : Z = t;
	}
	function _v(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Eh(n, t, t.pendingProps, t.type, void 0, Q);
				break;
			case 11:
				t = Eh(n, t, t.pendingProps, t.type.render, t.ref, Q);
				break;
			case 5: pf(t);
			default: Cg(n, t), t = Z = bs(t, n0), t = mg(n, t, n0);
		}
		e.memoizedProps = e.pendingProps, t === null ? yv(e) : Z = t;
	}
	function vv(e, t, n, r) {
		rl = nl = null, pf(t), mu = null, hu = 0;
		var i = t.return;
		try {
			if (dh(e, i, t, n, Q)) {
				r0 = 1, oh(e, ec(n, e.current)), Z = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw Z = i, t;
			r0 = 1, oh(e, ec(n, e.current)), Z = null;
			return;
		}
		t.flags & 32768 ? (_c || r === 1 ? e = !0 : e0 || Q & 536870912 ? e = !1 : (E1 = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = fd.current) !== null && r.tag === 13 && (r.flags |= 16384)), bv(t, e)) : yv(t);
	}
	function yv(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				bv(t, E1);
				return;
			}
			e = t.return;
			var n = xg(t.alternate, t, n0);
			if (n !== null) {
				Z = n;
				return;
			}
			if ((t = t.sibling) !== null) {
				Z = t;
				return;
			}
			Z = t = e;
		} while (t !== null);
		r0 === 0 && (r0 = 5);
	}
	function bv(e, t) {
		do {
			var n = Sg(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, Z = n;
				return;
			}
			if ((n = e.return) !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling) !== null) {
				Z = e;
				return;
			}
			Z = e = n;
		} while (e !== null);
		r0 = 6, Z = null;
	}
	function xv(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Ev();
		while (g0 !== 0);
		if (S1 & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= cs, function(e, t, n, r, i, a) {
				var o = e.pendingLanes;
				e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
				var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
				for (n = o & ~n; 0 < n;) {
					var u = 31 - tt(n), d = 1 << u;
					s[u] = 0, c[u] = -1;
					var f = l[u];
					if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
						var p = f[u];
						p !== null && (p.lane &= -536870913);
					}
					n &= ~d;
				}
				r !== 0 && pt(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
			}(e, n, o, s, c, l), e === C1 && (Z = C1 = null, Q = 0), v0 = t, _0 = e, y0 = n, b0 = o, x0 = a, S0 = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, function(e, t) {
				return me(e, t);
			}(xe, function() {
				return ey(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = j.T, j.T = null, a = M.p, M.p = 2, s = S1, S1 |= 4;
				try {
					h_(e, t, n);
				} finally {
					S1 = s, M.p = a, j.T = r;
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
				var i = S1;
				S1 |= 4;
				try {
					e1(t, e);
					var a = S2, o = co(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && so(s.ownerDocument.documentElement, s)) {
						if (c !== null && lo(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = oo(s, h), v = oo(s, g);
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
					S1 = i, M.p = r, j.T = n;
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
				var i = S1;
				S1 |= 4;
				try {
					g_(e, t.alternate, t);
				} finally {
					S1 = i, M.p = r, j.T = n;
				}
			}
			g0 = 3;
		}
	}
	function wv() {
		if (g0 === 4 || g0 === 3) {
			g0 = 0, _e();
			var e = _0, t = v0, n = y0, r = S0;
			t.subtreeFlags & 10256 || t.flags & 10256 ? g0 = 5 : (g0 = 0, v0 = _0 = null, Tv(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (h0 = null), gt(n), t = t.stateNode, Ee && typeof Ee.onCommitFiberRoot == "function") try {
				Ee.onCommitFiberRoot(Te, t, void 0, (t.current.flags & 128) == 128);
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
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache) != null && (e.pooledCache = null, yl(t));
	}
	function Ev() {
		return Sv(), Cv(), wv(), ey();
	}
	function ey() {
		if (g0 !== 5) return !1;
		var e = _0, t = b0;
		b0 = 0;
		var n = gt(y0), r = j.T, a = M.p;
		try {
			M.p = 32 > n ? 32 : n, j.T = null, n = x0, x0 = null;
			var o = _0, s = y0;
			if (g0 = 0, v0 = _0 = null, y0 = 0, S1 & 6) throw Error(i(331));
			var c = S1;
			if (S1 |= 4, _1(o.current), l1(o, o.current, s, n), S1 = c, hy(0, !1), Ee && typeof Ee.onPostCommitFiberRoot == "function") try {
				Ee.onPostCommitFiberRoot(Te, o);
			} catch {}
			return !0;
		} finally {
			M.p = a, j.T = r, Tv(e, t);
		}
	}
	function ty(e, t, n) {
		t = ec(n, t), t = ch(e.stateNode, t, 2), (e = Eu(e, t, 2)) !== null && (ft(e, 2), my(e));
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
					e = ec(n, e), n = lh(2), (r = Eu(t, n, 2)) !== null && (uh(n, r, t, e), ft(r, 2), my(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function ry(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new x1();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else (i = r.get(t)) === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (t0 = !0, i.add(n), e = iy.bind(null, e, t, n), t.then(e, e));
	}
	function iy(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, C1 === e && (Q & n) === n && (r0 === 4 || r0 === 3 && (Q & 62914560) === Q && 300 > W() - d0 ? !(S1 & 2) && sv(e, 0) : o0 |= n, c0 === Q && (c0 = 0)), my(e);
	}
	function ay(e, t) {
		t === 0 && (t = ut()), (e = fs(e, t)) !== null && (ft(e, t), my(e));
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
			S1 & 6 ? me(ye, gy) : _y();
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
								a = (1 << 31 - tt(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 0xc000095 ? a & 0xc000095 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, by(r, a));
						} else a = Q, !((a = st(r, r === C1 ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1)) & 3) || ct(r, a) || (n = !0, by(r, a));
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
		for (var t = W(), n = null, r = cy; r !== null;) {
			var i = r.next, a = vy(r, t);
			a === 0 ? (r.next = null, n === null ? cy = i : n.next = i, i === null && (ly = n)) : (n = r, (e !== 0 || a & 3) && (dy = !0)), r = i;
		}
		g0 !== 0 && g0 !== 5 || hy(e, !1), py !== 0 && (py = 0);
	}
	function vy(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - tt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = lt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = C1, n = Q, n = st(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (w1 === 2 || w1 === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && he(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || ct(e, n)) {
			if ((t = n & -n) === e.callbackPriority) return t;
			switch (r !== null && he(r), gt(n)) {
				case 2:
				case 8:
					n = be;
					break;
				case 32:
					n = xe;
					break;
				case 268435456:
					n = G;
					break;
				default: n = xe;
			}
			return r = yy.bind(null, e), n = me(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && he(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function yy(e, t) {
		if (g0 !== 0 && g0 !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Ev() && e.callbackNode !== n) return null;
		var r = Q;
		return (r = st(e, e === C1 ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1)) === 0 ? null : (tv(e, r, t), vy(e, W()), e.callbackNode != null && e.callbackNode === n ? yy.bind(null, e) : null);
	}
	function by(e, t) {
		if (Ev()) return null;
		tv(e, t, !0);
	}
	function xy() {
		if (py === 0) {
			var e = Sl;
			e === 0 && (e = it, !((it <<= 1) & 261888) && (it = 256)), py = e;
		}
		return py;
	}
	function Sy(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ur("" + e);
	}
	function Cy(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	for (var wy = 0; wy < rs.length; wy++) {
		var Ty = rs[wy];
		is(Ty.toLowerCase(), "on" + (Ty[0].toUpperCase() + Ty.slice(1)));
	}
	is(So, "onAnimationEnd"), is(Co, "onAnimationIteration"), is(wo, "onAnimationStart"), is("dblclick", "onDoubleClick"), is("focusin", "onFocus"), is("focusout", "onBlur"), is(To, "onTransitionRun"), is(Eo, "onTransitionStart"), is(es, "onTransitionCancel"), is(ts, "onTransitionEnd"), un("onMouseEnter", ["mouseout", "mouseover"]), un("onMouseLeave", ["mouseout", "mouseover"]), un("onPointerEnter", ["pointerout", "pointerover"]), un("onPointerLeave", ["pointerout", "pointerover"]), ln("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), ln("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), ln("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), ln("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), ln("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), ln("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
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
						as(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						as(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function n2(e, t) {
		var n = t[Ct];
		n === void 0 && (n = t[Ct] = /* @__PURE__ */ new Set());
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
			e[i2] = !0, sn.forEach(function(t) {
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
		n = i.bind(null, t, n, e), i = void 0, !xr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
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
					if ((s = tn(c)) === null) return;
					if ((l = s.tag) === 5 || l === 6 || l === 26 || l === 27) {
						r = o = s;
						continue e;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		vr(function() {
			var r = o, i = pr(n), s = [];
			e: {
				var c = ns.get(e);
				if (c !== void 0) {
					var l = ai, u = e;
					switch (e) {
						case "keypress": if (ei(n) === 0) break e;
						case "keydown":
						case "keyup":
							l = Ci;
							break;
						case "focusin":
							u = "focus", l = mi;
							break;
						case "focusout":
							u = "blur", l = mi;
							break;
						case "beforeblur":
						case "afterblur":
							l = mi;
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
							l = fi;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = pi;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Ti;
							break;
						case So:
						case Co:
						case wo:
							l = hi;
							break;
						case ts:
							l = Ei;
							break;
						case "scroll":
						case "scrollend":
							l = si;
							break;
						case "wheel":
							l = ea;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = gi;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = wi;
							break;
						case "toggle":
						case "beforetoggle": l = ta;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, (g = g.tag) !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = yr(m, p)) != null && d.push(c2(m, g, h)), f) break;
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
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== fr && (u = n.relatedTarget || n.fromElement) && (tn(u) || u[St])) break e;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, (u = u ? tn(u) : null) !== null && (f = a(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = fi, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = wi, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : rn(l), h = u == null ? c : rn(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, tn(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) t: {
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
					if (c = r ? rn(r) : window, (l = c.nodeName && c.nodeName.toLowerCase()) === "select" || l === "input" && c.type === "file") var v = ya;
					else if (pa(c)) {
						if (ba) v = no;
						else {
							v = eo;
							var y = Ea;
						}
					} else !(l = c.nodeName) || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && sr(r.elementType) && (v = ya) : v = to;
					if (v &&= v(e, r)) {
						ma(s, v, n, i);
						break e;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && En(c, "number", c.value);
				}
				switch (y = r ? rn(r) : window, e) {
					case "focusin":
						(pa(y) || y.contentEditable === "true") && (fo = y, po = r, mo = null);
						break;
					case "focusout":
						mo = po = fo = null;
						break;
					case "mousedown":
						ho = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						ho = !1, go(s, n, i);
						break;
					case "selectionchange": if (uo) break;
					case "keydown":
					case "keyup": go(s, n, i);
				}
				var b;
				if (ra) e: {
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
				else da ? la(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (oa && n.locale !== "ko" && (da || x !== "onCompositionStart" ? x === "onCompositionEnd" && da && (b = Er()) : (Cr = i, wr = "value" in Cr ? Cr.value : Cr.textContent, da = !0)), y = l2(r, x), 0 < y.length && (x = new _i(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), (b || (b = ua(n)) !== null) && (x.data = b))), (b = aa ? function(e, t) {
					switch (e) {
						case "compositionend": return ua(t);
						case "keypress": return t.which === 32 ? (ca = !0, sa) : null;
						case "textInput": return (e = t.data) === sa && ca ? null : e;
						default: return null;
					}
				}(e, n) : function(e, t) {
					if (da) return e === "compositionend" || !ra && la(e, t) ? (e = Er(), Tr = wr = Cr = null, da = !1, e) : null;
					switch (e) {
						case "paste": return null;
						case "keypress":
							if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
								if (t.char && 1 < t.char.length) return t.char;
								if (t.which) return String.fromCharCode(t.which);
							}
							return null;
						case "compositionend": return oa && t.locale !== "ko" ? null : t.data;
						default: return null;
					}
				}(e, n)) && (x = l2(r, "onBeforeInput"), 0 < x.length && (y = new _i("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), function(e, t, n, r, i) {
					if (t === "submit" && n && n.stateNode === i) {
						var a = Sy((i[xt] || null).action), o = r.submitter;
						o && (t = (t = o[xt] || null) ? Sy(t.formAction) : o.getAttribute("formAction")) !== null && (a = t, o = null);
						var s = new ai("action", "action", null, r, i);
						e.push({
							event: s,
							listeners: [{
								instance: null,
								listener: function() {
									if (r.defaultPrevented) {
										if (py !== 0) {
											var e = o ? Cy(i, o) : new FormData(i);
											sm(n, {
												pending: !0,
												data: e,
												method: i.method,
												action: a
											}, null, e);
										}
									} else typeof a == "function" && (s.preventDefault(), e = o ? Cy(i, o) : new FormData(i), sm(n, {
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
			if ((i = i.tag) !== 5 && i !== 26 && i !== 27 || a === null || ((i = yr(e, n)) != null && r.unshift(c2(e, i, a)), (i = yr(e, t)) != null && r.push(c2(e, i, a))), e.tag === 3) return r;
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
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = yr(n, a)) != null && o.unshift(c2(n, l, c)) : i || (l = yr(n, a)) != null && o.push(c2(n, l, c))), n = n.return;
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
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || rr(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && rr(e, "" + r);
				break;
			case "className":
				hn(e, "class", r);
				break;
			case "tabIndex":
				hn(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				hn(e, n, r);
				break;
			case "style":
				or(e, r, o);
				break;
			case "data": if (t !== "object") {
				hn(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = ur("" + r), e.setAttribute(n, r);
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
				r = ur("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = dr);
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
				n = ur("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				n2("beforetoggle", e), n2("toggle", e), mn(e, "popover", r);
				break;
			case "xlinkActuate":
				gn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				gn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				gn(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				gn(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				gn(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				gn(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				gn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				gn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				gn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				mn(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = cr.get(n) || n, mn(e, n, r));
		}
	}
	function _2(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				or(e, r, o);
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
				typeof r == "string" ? rr(e, r) : (typeof r == "number" || typeof r == "bigint") && rr(e, "" + r);
				break;
			case "onScroll":
				r != null && n2("scroll", e);
				break;
			case "onScrollEnd":
				r != null && n2("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = dr);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref":
			case "innerText":
			case "textContent": break;
			default: if (!cn.hasOwnProperty(n)) e: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[xt] || null, typeof (o = o == null ? null : o[n]) == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break e;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : mn(e, n, r);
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
				Tn(e, o, c, l, u, s, a, !1);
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
				t = o, n = s, e.multiple = !!r, t == null ? n != null && er(e, !!r, n, !0) : er(e, !!r, t, !1);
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
				nr(e, r, a, o);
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
			default: if (sr(t)) {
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
				wn(e, s, c, l, u, d, o, a);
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
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? er(e, !!n, n ? [] : "", !1) : er(e, !!n, t, !0)) : er(e, !!n, p, !1);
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
				tr(e, p, m);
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
			default: if (sr(t)) {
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
						a[J] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
					l4(n), en(n);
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
			} else if (!e[J]) switch (t) {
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
		en(e);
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
			var t = nn(e);
			t !== null && t.tag === 5 && t.type === "form" ? lm(t) : T4.r(e);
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
				var i = "link[rel=\"preload\"][as=\"" + Cn(t) + "\"]";
				t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Cn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Cn(n.imageSizes) + "\"]")) : i += "[href=\"" + Cn(e) + "\"]";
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
				}, n), S4.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(r3(a)) || t === "script" && r.querySelector(s3(a)) || (t = r.createElement("link"), v2(t, "link", e), on(t), r.head.appendChild(t)));
			}
		},
		m: function(e, t) {
			T4.m(e, t);
			var n = E4;
			if (n && e) {
				var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Cn(r) + "\"][href=\"" + Cn(e) + "\"]", a = i;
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
					r = n.createElement("link"), v2(r, "link", e), on(r), n.head.appendChild(r);
				}
			}
		},
		X: function(e, t) {
			T4.X(e, t);
			var n = E4;
			if (n && e) {
				var r = an(n).hoistableScripts, i = o3(e), a = r.get(i);
				a || ((a = n.querySelector(s3(i))) || (e = u({
					src: e,
					async: !0
				}, t), (t = S4.get(i)) && d3(e, t), a = n.createElement("script"), on(a), v2(a, "link", e), n.head.appendChild(a)), a = {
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
				var i = an(r).hoistableStyles, a = n3(e);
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
						on(c), v2(c, "link", e), c._p = new Promise(function(e, t) {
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
				var r = an(n).hoistableScripts, i = o3(e), a = r.get(i);
				a || ((a = n.querySelector(s3(i))) || (e = u({
					src: e,
					async: !0,
					type: "module"
				}, t), (t = S4.get(i)) && d3(e, t), a = n.createElement("script"), on(a), v2(a, "link", e), n.head.appendChild(a)), a = {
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
			var i = Cn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), C4.has(i) || (C4.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), v2(t, "link", e), on(t), r.head.appendChild(t)));
		}
	}
	function t3(e, t, n, r) {
		var a = (a = z.current) ? w4(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = n3(n.href), n = an(a).hoistableStyles, (r = n.get(t)) || (r = {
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
					var o = an(a).hoistableStyles, s = o.get(e);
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
			case "script": return t = n.async, typeof (n = n.src) == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = o3(n), n = an(a).hoistableScripts, (r = n.get(t)) || (r = {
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
		return "href=\"" + Cn(e) + "\"";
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
		}), v2(t, "link", n), on(t), e.head.appendChild(t));
	}
	function o3(e) {
		return "[src=\"" + Cn(e) + "\"]";
	}
	function s3(e) {
		return "script[async]" + e;
	}
	function c3(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Cn(n.href) + "\"]");
				if (r) return t.instance = r, on(r), r;
				var a = u({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), on(r), v2(r, "style", a), l3(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = n3(n.href);
				var o = e.querySelector(r3(a));
				if (o) return t.state.loading |= 4, t.instance = o, on(o), o;
				r = i3(n), (a = S4.get(a)) && u3(r, a), o = (e.ownerDocument || e).createElement("link"), on(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), v2(o, "link", r), t.state.loading |= 4, l3(o, n.precedence, e), t.instance = o;
			case "script": return o = o3(n.src), (a = e.querySelector(s3(o))) ? (t.instance = a, on(a), a) : (r = n, (a = S4.get(o)) && (r = u({}, n), d3(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), on(a), v2(a, "link", r), e.head.appendChild(a), t.instance = a);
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
			if (!(a[J] || a[bt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					typeof (t = a._p) == "object" && t && typeof t.then == "function" && (e.count++, e = v3.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, on(a);
					return;
				}
				a = t.ownerDocument || t, r = i3(r), (i = S4.get(i)) && u3(r, i), a = a.createElement("link"), on(a);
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
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = dt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = dt(0), this.hiddenUpdates = dt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function w3(e, t, n, r, i, a) {
		i = function(e) {
			return e ? e = hs : hs;
		}(i), r.context === null ? r.context = i : r.pendingContext = i, r = Tu(t), r.payload = { element: n }, (a = a === void 0 ? null : a) !== null && (r.callback = a), (n = Eu(e, r, t)) !== null && (ev(n, e, t), ed(n, e, t));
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
			var t = fs(e, 67108864);
			t !== null && ev(t, e, 67108864), E3(e, 67108864);
		}
	}
	function t6(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = T0();
			t = ht(t);
			var n = fs(e, t);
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
					var a = nn(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if ((a = a.stateNode).current.memoizedState.isDehydrated) {
								var o = ot(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - tt(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									my(a), !(S1 & 6) && (p0 = W() + 500, hy(0, !1));
								}
							}
							break;
						case 31:
						case 13: (s = fs(a, 2)) !== null && ev(s, a, 2), av(), E3(a, 2);
					}
					if ((a = o6(r)) === null && s2(e, t, r, s6, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else s2(e, t, r, null, n);
		}
	}
	function o6(e) {
		return e = pr(e), c6(e);
	}
	var s6 = null;
	function c6(e) {
		if (s6 = null, (e = tn(e)) !== null) {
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
			case "message": switch (ve()) {
				case ye: return 2;
				case be: return 8;
				case xe:
				case Se: return 32;
				case G: return 268435456;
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
		}, t !== null && (t = nn(t)) !== null && e6(t)) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i)), e;
	}
	function b6(e) {
		var t = tn(e.target);
		if (t !== null) {
			var n = a(t);
			if (n !== null) {
				if ((t = n.tag) === 13) {
					if ((t = o(n)) !== null) {
						e.blockedOn = t, vt(e.priority, function() {
							t6(n);
						});
						return;
					}
				} else if (t === 31) {
					if ((t = s(n)) !== null) {
						e.blockedOn = t, vt(e.priority, function() {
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
				fr = r, n.target.dispatchEvent(r), fr = null;
			} else return (t = nn(n)) !== null && e6(t), e.blockedOn = n, !1;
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
				var a = nn(n);
				a !== null && (e.splice(t, 3), t -= 3, sm(a, {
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
			var i = n[r], a = n[r + 1], o = i[xt] || null;
			if (typeof a == "function") o || E6(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[xt] || null) s = o.formAction;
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
			w3(e.current, 2, null, e, null, null), av(), t[St] = null;
		}
	}, rb.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = _t();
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
			Te = ob.inject(ab), Ee = ob;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11) throw Error(i(299));
		var n = !1, r = "", a = rh, o = ih, s = ah;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (a = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (s = t.onRecoverableError)), t = function(e, t, n, r, i, a, o, s, c, l, u, d) {
			return e = new C3(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = _s(3, null, null, t), e.current = a, a.stateNode = e, t = vl(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
				element: r,
				isDehydrated: n,
				cache: t
			}, Cu(a), e;
		}(e, 1, !1, null, null, n, r, null, a, o, s, tb), e[St] = t.current, a2(e), new nb(t);
	};
})), 
// src/studio-panel/panel.css
H = (/* @__PURE__ */ n(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = le();
})))(), 
// node_modules/react-icons/lib/iconContext.mjs
U = /* @__PURE__ */ ((e, t, n) => (n = e == null ? {} : I(te(e)), re(L(n, "default", {
	value: e,
	enumerable: !0
}), e)))(oe(), 1), ue = {
	color: void 0,
	size: void 0,
	className: void 0,
	style: void 0,
	attr: void 0
}, de = U.createContext && /*#__PURE__*/ U.createContext(ue), 
// node_modules/react-icons/lib/iconBase.mjs
fe = [
	"attr",
	"size",
	"title"
];
function pe() {
	return (pe = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}).apply(null, arguments);
}
function me(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function he(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? me(Object(n), !0).forEach(function(t) {
			ge(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : me(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ge(e, t, n) {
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
function _e(e) {
	return e && e.map((e, t) => /*#__PURE__*/ U.createElement(e.tag, he({ key: t }, e.attr), _e(e.child)));
}
function W(e) {
	return (t) => /*#__PURE__*/ U.createElement(ve, pe({ attr: he({}, e.attr) }, t), _e(e.child));
}
function ve(e) {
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
		}(e, fe), o = r || t.size || "1em", s;
		return t.className && (s = t.className), e.className && (s = (s ? s + " " : "") + e.className), /*#__PURE__*/ U.createElement("svg", pe({
			stroke: "currentColor",
			fill: "currentColor",
			strokeWidth: "0"
		}, t.attr, n, a, {
			className: s,
			style: he(he({ color: e.color || t.color }, t.style), e.style),
			height: o,
			width: o,
			xmlns: "http://www.w3.org/2000/svg"
		}), i && /*#__PURE__*/ U.createElement("title", null, i), e.children);
	};
	return de === void 0 ? t(ue) : /*#__PURE__*/ U.createElement(de.Consumer, null, (e) => t(e));
}
// node_modules/react-icons/fi/index.mjs
function ye(e) {
	return W({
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
function be(e) {
	return W({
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
				x: "3",
				y: "3",
				width: "18",
				height: "18",
				rx: "2",
				ry: "2"
			},
			child: []
		}]
	})(e);
}
function xe(e) {
	return W({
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
function Se(e) {
	return W({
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
			tag: "polyline",
			attr: { points: "1 4 1 10 7 10" },
			child: []
		}, {
			tag: "path",
			attr: { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" },
			child: []
		}]
	})(e);
}
function G(e) {
	return W({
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
function Ce(e) {
	return W({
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
				attr: { d: "M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" },
				child: []
			},
			{
				tag: "path",
				attr: { d: "M19 10v2a7 7 0 0 1-14 0v-2" },
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "12",
					y1: "19",
					x2: "12",
					y2: "23"
				},
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "8",
					y1: "23",
					x2: "16",
					y2: "23"
				},
				child: []
			}
		]
	})(e);
}
function we(e) {
	return W({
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
function Te(e) {
	return W({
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
			tag: "polyline",
			attr: { points: "20 6 9 17 4 12" },
			child: []
		}]
	})(e);
}
function Ee(e) {
	return W({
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
				x1: "7",
				y1: "17",
				x2: "17",
				y2: "7"
			},
			child: []
		}, {
			tag: "polyline",
			attr: { points: "7 7 17 7 17 17" },
			child: []
		}]
	})(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/order.js
var et = 4, tt = (e, t) => !!(e.compareDocumentPosition(t) & et), nt = (e, t) => tt(e, t) ? -1 : 1;
function rt(e) {
	let t = e.length < 16 ? null : e[0].el.parentNode;
	for (; t && !e.every(({ el: e }) => t.contains(e));) t = t.parentNode;
	if (t) {
		let n = new Map(e.map((e) => [e.el, e])), r = [], i = e[0].el.ownerDocument.createTreeWalker(t, 1), a = e.length * 32;
		for (let o = t; o && a--; o = i.nextNode()) {
			let t = n.get(o);
			if (t && r.push(t) === e.length) return r;
		}
	}
	return e.sort((e, t) => nt(e.el, t.el));
}
function it() {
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
							tt(r[i].el, e.el) ? t = i + 1 : n = i;
						}
						r.splice(t, 0, e);
					}
					return i && s(t, r), r;
				}
			}(t)), n = [], r = !1, t ?? function() {
				let n = [...e.values()], r = rt(n.filter((e) => e.el.isConnected));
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
var K = (e) => e.isTrusted, 
// node_modules/@ui-sdk/core/dist/foundation/forms/value.js
at = /* @__PURE__ */ new WeakMap();
function ot(e) {
	return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), "value");
}
function st(e, t) {
	setTimeout(() => {
		e.defaultPrevented || t();
	});
}
var ct = /* @__PURE__ */ new Set();
function lt(e) {
	for (let t = e; t; t = t.parentElement) if (ct.has(t)) return !0;
	return !1;
}
function ut(e, t, n) {
	n?.asUser && !lt(e) ? (ot(e).set.call(e, t), e.dispatchEvent(new Event("input", {
		bubbles: !0,
		composed: !0
	}))) : e.value !== t && (e.value = t);
}
function dt(e, t) {
	at.get(e)?.forEach((e) => e(t));
}
function ft(e, t) {
	let n = at.get(e);
	return n || (n = /* @__PURE__ */ new Set(), at.set(e, n), function(e) {
		let t = mt.get(e);
		if (!t || !Object.getOwnPropertyDescriptor(e, "value")) {
			let n = Object.getOwnPropertyDescriptor(e, "value"), r = n ?? ot(e), i = {
				configurable: !0,
				enumerable: r.enumerable,
				get() {
					return r.get.call(e);
				},
				set(t) {
					r.set.call(e, t), dt(e, "write");
				}
			};
			Object.defineProperty(e, "value", i), t = {
				wrapper: i,
				unwrap: () => {
					n ? Object.defineProperty(e, "value", n) : delete e.value;
				}
			}, mt.set(e, t);
		}
		let { wrapper: n, unwrap: r } = t, i = () => dt(e, "input"), a = (t) => {
			t.target === e.form && st(t, () => dt(e, "reset"));
		};
		e.addEventListener("input", i), e.ownerDocument.addEventListener("reset", a, !0), pt.set(e, () => {
			e.removeEventListener("input", i), e.ownerDocument.removeEventListener("reset", a, !0), Object.getOwnPropertyDescriptor(e, "value")?.set === n.set && (r(), mt.delete(e));
		});
	}(e)), n.add(t), () => {
		n.delete(t), n.size || (at.delete(e), function(e) {
			pt.get(e)?.(), pt.delete(e);
		}(e));
	};
}
var pt = /* @__PURE__ */ new WeakMap(), mt = /* @__PURE__ */ new WeakMap();
function q(e, t) {
	return e !== void 0 && t === void 0;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/form.js
var ht = /* @__PURE__ */ new WeakMap();
function gt(e) {
	return e ? ht.get(e)?.internals : void 0;
}
var _t = /* @__PURE__ */ new Map();
function vt(e) {
	if (typeof document > "u") return "";
	if (!_t.has(e)) {
		let t = e === "select" ? document.createElement("select") : Object.assign(document.createElement("input"), { type: e });
		t.name = "message", t.required = !0, _t.set(e, t.validationMessage);
	}
	return _t.get(e);
}
var yt = /* @__PURE__ */ new Set([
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
]), bt = /* @__PURE__ */ new WeakSet(), xt = (e) => Array.from(e.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")).find((t) => t.form === e && (t.type === "submit" || t.type === "image")), St = (e) => e.filter((e) => e instanceof HTMLInputElement && yt.has(e.type));
function Ct(e) {
	if (!e) return;
	let t = xt(e);
	t ? t.disabled || t.click() : St(Array.from(e.elements)).filter((e) => !bt.has(e)).length <= 1 && e.requestSubmit();
}
function wt(e, t = ["input", "change"]) {
	e && !lt(e) && queueMicrotask(() => {
		e.isConnected && (t.includes("input") && e.dispatchEvent(new Event("input", {
			bubbles: !0,
			composed: !0
		})), t.includes("change") && e.dispatchEvent(new Event("change", { bubbles: !0 })));
	});
}
var Tt = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function Et(e, t) {
	let n = [], r = (n) => {
		n.target === e.form && st(n, () => {
			t.reset(), t.write();
		});
	};
	e.ownerDocument.addEventListener("reset", r, !0), n.push(() => e.ownerDocument.removeEventListener("reset", r, !0));
	let i = () => t.focus();
	return e.addEventListener("focus", i), n.push(() => e.removeEventListener("focus", i)), n.push(en(e, t.disabled)), () => n.forEach((e) => e());
}
var J = /* @__PURE__ */ new WeakMap();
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
		i && (typeof MutationObserver < "u" && (r = new MutationObserver(a)), a(), J.set(e, a));
	};
	return e.isConnected ? o() : queueMicrotask(o), () => {
		i = !1, r?.disconnect(), J.delete(e);
	};
}
var tn = (e) => e.disabled || e.formDisabled, nn = (e, t) => en(e, (e) => t.set({ formDisabled: e }));
function rn(e, t) {
	let n = () => {
		let n = t.checked();
		e.checked !== n && (e.checked = n);
		let r = t.indeterminate?.() ?? !1;
		e.indeterminate !== r && (e.indeterminate = r);
	};
	n();
	let r = [t.subscribe(n), Et(e, {
		...t,
		write: n
	})], i = (e) => {
		let n = t.control?.();
		n && !sn(n) && (e.preventDefault(), t.focus(), t.activate?.(e));
	};
	return e.addEventListener("click", i), r.push(() => e.removeEventListener("click", i)), queueMicrotask(() => {
		let n = t.control?.();
		n && !sn(n) && r.push(un(n, () => ln(e)));
	}), () => r.forEach((e) => e());
}
function an(e, t) {
	let n = ht.get(e);
	return n ? n.bind(e, n.internals, t) : () => {};
}
var on = 0;
function sn(e) {
	return e instanceof HTMLButtonElement || e instanceof HTMLInputElement || e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLMeterElement || e instanceof HTMLOutputElement || e instanceof HTMLProgressElement || ht.has(e);
}
function cn(e, t = e) {
	return gt(e) ? un(t, () => ln(e), e) : () => {};
}
function ln(e) {
	let t = [], n = e.closest("label");
	return n?.control === e && t.push(n), e.id && e.getRootNode().querySelectorAll(`label[for="${CSS.escape(e.id)}"]`).forEach((r) => {
		r !== n && r.control === e && t.push(r);
	}), t.sort(nt);
}
function un(e, t, n = e) {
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
// node_modules/@ui-sdk/core/dist/foundation/kernel/details.js
var dn = [
	"escape-key",
	"outside-press",
	"focus-out",
	"window-blur",
	"back",
	"swipe"
], fn = /* @__PURE__ */ new Set([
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
]), pn;
function mn(e, t) {
	if (pn === "agent") return pn;
	if (fn.has(e)) return "programmatic";
	if (t) {
		let e = t();
		return e === "programmatic" && pn ? pn : e;
	}
	return pn ?? "programmatic";
}
function hn(e, t) {
	let n = pn;
	pn = e;
	try {
		return t();
	} finally {
		pn = n;
	}
}
function gn(e, t, n = !0) {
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
var _n = /* @__PURE__ */ new WeakSet(), vn = (e) => (_n.add(e), e), yn = /* @__PURE__ */ Symbol("canceled action");
// node_modules/@ui-sdk/core/dist/foundation/platform/button.js
function bn(e) {
	return e.tagName === "BUTTON" ? "button" : e.matches("a[href]") ? "link" : "other";
}
function xn(e) {
	return {
		role: (t, n) => e(t, n) === "other" ? "button" : void 0,
		roles: ["button"]
	};
}
function Sn(e, t) {
	let n = e === "button", r = e === "unknown", i = n || r, a = t.disabled && !t.focusable, o = a && !i ? "-1" : e === "other" ? "0" : void 0;
	return {
		type: i ? t.type : void 0,
		disabled: i && a ? "" : void 0,
		"aria-disabled": t.disabled && (r || !(n && a)) ? "true" : void 0,
		tabindex: t.tabindex ?? o
	};
}
function Cn(e, t) {
	K(e) ? hn("keyboard", () => t.click()) : t.click();
}
function wn(e, t) {
	e.target === t && bn(t) === "other" && (e.key === "Enter" ? (e.preventDefault(), e.repeat || Cn(e, t)) : e.key === " " && e.preventDefault());
}
function Tn(e, t) {
	e.target === t && e.key === " " && bn(t) === "other" && Cn(e, t);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/keep.js
var En = /* @__PURE__ */ new WeakMap(), er, tr = !1, nr = 0;
function rr(e) {
	er && er.starts.push(e);
}
function ir(e) {
	let t = En.get(e);
	if (!t || t.stops) return;
	let n = t.stops = [];
	for (let e of t.starts) {
		let t = e();
		t && n.push(t);
	}
}
function ar(e) {
	let t = En.get(e), n = t?.stops;
	n && (t.stops = void 0, n.forEach((e) => e()));
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/controller.js
var or = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), sr = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach"), cr = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attached");
function lr(e, t) {
	e?.[or]?.(t);
}
function ur(e, t) {
	e?.[sr]?.(t);
}
var dr = (e) => typeof e == "string" && /^[a-z]/.test(e) && !/^(internal|then|toJSON)$/.test(e) && !(e in {}), 
// node_modules/@ui-sdk/core/dist/foundation/kernel/derive.js
fr = /* @__PURE__ */ new WeakMap();
function pr(e, t) {
	let n = fr.get(e);
	n || fr.set(e, n = []), n.push(t);
}
function mr(e, t, n) {
	pr(e.store, {
		from: "options",
		keys: t,
		derive: n
	});
}
function hr(e, t, n, { live: r = !0 } = {}) {
	let { store: i } = e;
	pr(i, {
		from: "state",
		keys: t,
		derive: n
	}), i.subscribe((e) => {
		if (e && !r) return;
		let t = n(i.get());
		t && i.set(t);
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/after-bind.js
var gr = /* @__PURE__ */ new Set();
function _r(e) {
	gr.add(e), queueMicrotask(() => {
		gr.delete(e) && e();
	});
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/store.js
var vr = /* @__PURE__ */ new WeakSet();
function yr(e, t) {
	return Object.is(e, t) ? !0 : !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || vr.has(e) || vr.has(t) ? !1 : e.every((e, n) => Object.is(e, t[n]));
}
var br = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
};
function xr(e, t) {
	return Sr(e, t, void 0);
}
function Sr(e, t, n) {
	if (Object.is(e, t)) return !0;
	let r = Array.isArray(e) && Array.isArray(t);
	if (!r && !(br(e) && br(t))) return !1;
	if (n) {
		for (let r = 0; r < n.length; r += 2) if (n[r] === e && n[r + 1] === t) return !0;
	}
	let i = n ?? [];
	i.push(e, t);
	try {
		if (r) {
			if (e.length !== t.length || vr.has(e) || vr.has(t)) return !1;
			for (let n = 0; n < e.length; n++) if (!Sr(e[n], t[n], i)) return !1;
			return !0;
		}
		let n = Object.keys(e);
		if (n.length !== Object.keys(t).length) return !1;
		for (let r of n) if (!(r in t) || !Sr(e[r], t[r], i)) return !1;
		return !0;
	} finally {
		i.length -= 2;
	}
}
var Cr = /* @__PURE__ */ new WeakMap();
function wr(e, t, n) {
	return Tr(Cr.get(e).skipping, t, n);
}
function Tr(e, t, n) {
	let r = e.get(t);
	return r || e.set(t, r = /* @__PURE__ */ new Set()), r.add(n), () => {
		r.delete(n), !r.size && e.get(t) === r && e.delete(t);
	};
}
var Er = (e) => Cr.get(e).state(), ei = (e) => Cr.get(e).renders(), ti = (e, t) => {
	Cr.set(e, Cr.get(t));
}, ni = (e) => Cr.get(e).touch(), 
// node_modules/@ui-sdk/core/dist/foundation/kernel/selects.js
ri = (e) => typeof e == "object" && !!e && !Array.isArray(e), ii = /* @__PURE__ */ new WeakMap();
function ai(e) {
	let t = ii.get(e);
	if (t) return t;
	let n = {
		selectors: /* @__PURE__ */ new Map(),
		selecting: /* @__PURE__ */ new Map()
	};
	return ii.set(e, n), e.setFanout((t, r, i) => {
		let a = e.get();
		for (let e of t) {
			let t = n.selecting.get(e);
			if (!t) continue;
			let o = (t) => n.selectors.get(`${String(e)}:${t}`)?.forEach(i), s = r[e];
			for (let [n, r] of t) n(s, a[e], o) === !0 && r.forEach(i);
		}
	}), n;
}
function oi(e) {
	let t = Object.entries(e).filter(([, e]) => ri(e) || typeof e == "function" || e.length > 0), n = (e, t) => ri(e) ? e.values(t) : typeof e == "function" ? e(t) : e, r = (e, r) => {
		let i = gi(e, r);
		return t.map(([e, t]) => [e, n(t, i)]);
	};
	return {
		reading(t, r) {
			let i = gi(t, r);
			return new Map(Object.entries(e).flatMap(([e, t]) => ri(t) ? [] : [[e, n(t, i)]]));
		},
		selection(e, t) {
			let n = r(e, t);
			return n.length ? JSON.stringify(n) : "";
		},
		subscribe(t, n, i) {
			let a = [wr(t.store, e, n)];
			for (let [o, s] of r(t, i)) {
				let r = e[o], i = ri(r) ? r.moved : li;
				a.push(...s.map((e) => si(t.store, o, e, n, i))), i !== li && a.push(ci(t.store, o, i, n));
			}
			return () => a.forEach((e) => e());
		}
	};
}
function si(e, t, n, r, i = li) {
	let a = ci(e, t, i, () => {}), o = Tr(ai(e).selectors, `${String(t)}:${n}`, r);
	return () => {
		o(), a();
	};
}
function ci(e, t, n, r) {
	let { selecting: i } = ai(e), a = i.get(t);
	a || i.set(t, a = /* @__PURE__ */ new Map());
	let o = Tr(a, n, r);
	return () => {
		o(), !a.size && i.get(t) === a && i.delete(t);
	};
}
function li(e, t, n) {
	if (e == null ? e = pi(t, e) : t ??= pi(e, t), ui(e) && ui(t)) {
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
var ui = (e) => !!e && Object.getPrototypeOf(e) === Object.prototype, di = [], fi = {}, pi = (e, t) => Array.isArray(e) ? di : ui(e) ? fi : t, 
// node_modules/@ui-sdk/core/dist/foundation/kernel/part.js
mi = (e) => e.owner, hi = (e) => mi(e).slots[e.slot], gi = (e, t) => ({
	id: e.id,
	key: e.key,
	props: t,
	api: e.api
}), _i = (e, t = e.props) => ({
	el: e.el,
	id: e.id,
	key: e.key,
	props: t,
	store: e.store,
	api: e.api
});
function vi(e) {
	let { parts: t } = e.owner, n = `${e.slot}:${e.key}`;
	t.has(n) || t.set(n, e), e.leases++;
	let r = !0;
	return () => {
		if (!r || (r = !1, --e.leases)) return;
		let { owner: t } = e;
		t.released.length || queueMicrotask(() => yi(t)), t.released.push(e);
	};
}
function yi(e) {
	for (let t of e.released) {
		let n = `${t.slot}:${t.key}`;
		!t.leases && e.parts.get(n) === t && e.parts.delete(n);
	}
	e.released = [];
}
function bi(e, t = e.props, n = e.store.get()) {
	let r = hi(e), i = gi(e, t), a = r.attrs?.(n, i), o = r.role, s = typeof o == "function" ? o(n, i) : o, { name: c } = mi(e), l = {
		"data-slot": e.slot === "root" ? c : `${c}-${e.slot}`,
		...o === void 0 ? void 0 : { role: s },
		...a
	};
	return o !== void 0 && (l.role = s), da(e, l);
}
var xi = /* @__PURE__ */ new Set([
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
]), Si = (e) => typeof e == "string" && e.split(/\s+/).every((e) => e.startsWith("ui-sdk-"));
function Ci(e, t = e.props, n = e.store.get()) {
	return hi(e).state?.(n, gi(e, t)) ?? {};
}
function wi(e, t = e.props, n = e.store.get()) {
	return hi(e).present?.(n, gi(e, t)) ?? !0;
}
function Ti(e, t = e.props) {
	return da(e, hi(e).live?.read(e.store.get(), gi(e, t)) ?? {});
}
var Ei = (e) => hi(e).direct?.names, ea = (e, t = e.props) => hi(e).selects?.selection(e, t) ?? "", ta = {};
function na(e, t, n = e.props) {
	let r = hi(e).selects, i = [vi(e), r ? r.subscribe(e, t, n) : wr(e.store, ta, t)];
	return () => i.forEach((e) => e());
}
function ra(e) {
	let { on: t, press: n } = hi(e), r = {};
	for (let n in t) {
		let i = t[n];
		r[n] = (t) => {
			t.defaultPrevented || ha(t) || (mi(e).sleeping?.wake(), i(t, _i(e)));
		};
	}
	return typeof n == "function" && !r.click && (r.click = (t) => {
		t.defaultPrevented || (mi(e).sleeping?.wake(), n(_i(e), t));
	}), r;
}
function ia(e) {
	e.propsListeners?.forEach((e) => e());
}
function aa(e, t) {
	let n = e.propsListeners ??= /* @__PURE__ */ new Set();
	return n.add(t), () => {
		n.delete(t);
	};
}
var oa = /* @__PURE__ */ new WeakMap();
function sa(e, t, n = { by: "core" }) {
	var r, i;
	let a = e, { parts: o } = a.owner, s = `${e.slot}:${e.key}`;
	!e.el && (o.get(s) ?? a) === a && (o.delete(s), o.set(s, a));
	let c = {};
	e.el = t, a.binding = c;
	let l = [vi(a)];
	r = hi(e), (i = oa.get(r)) === void 0 && (i = !!r.attrs && "hidden" in r.attrs(e.store.get(), gi(e, e.props)), oa.set(r, i)), i && f(t.ownerDocument);
	for (let [r, i] of Object.entries(ra(e))) (n.by === "core" || n.attaches !== "all" && !n.attaches.includes(r)) && l.push(u(t, r, i));
	let d = hi(e);
	d.live && l.push(d.live.attach(e, t)), n.by === "framework" && d.direct && l.push(d.direct.attach(e, t));
	let p = d.asleep?.(t, e);
	p && l.push(p);
	let m = () => {
		let n = d.bind?.(t, e);
		n && l.push(n);
	}, { sleeping: h } = a.owner;
	return h && d.bind ? (h.binds.add(m), l.push(() => h.binds.delete(m))) : m(), d.attrs && typeof MutationObserver < "u" && l.push(function(e, t) {
		(t.hasAttribute("id") || e.own !== void 0) && fa(e);
		let n = new MutationObserver(() => fa(e));
		return n.observe(t, { attributeFilter: ["id"] }), () => n.disconnect();
	}(a, t)), () => {
		l.forEach((e) => e()), a.binding === c && (e.el = a.binding = void 0, a.own !== void 0 && fa(a));
	};
}
function ca(e, t) {
	if (e.ref) return e.ref;
	let n = null, r = () => {};
	return e.ref = (i) => {
		i !== n && (r(), n = i, r = i ? sa(e, i, t) : () => {});
	};
}
var la = [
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
], ua = (e) => hi(e).attrs?.(e.store.get(), gi(e, {
	...e.props,
	id: void 0
})).id;
function da(e, t) {
	let { owner: n } = e;
	if (!n.named?.size || !la.some((e) => t[e])) return t;
	let r = function(e, t) {
		let n = ei(t);
		if (e.aliases?.version === n) return e.aliases.map;
		let r = /* @__PURE__ */ new Map();
		for (let t of e.named) {
			let e = ua(t);
			e !== void 0 && e !== t.own && r.set(e, t.own);
		}
		return e.aliases = {
			version: n,
			map: r
		}, r;
	}(n, e.store);
	if (!r.size) return t;
	let i = { ...t };
	for (let e of la) {
		let t = i[e];
		t && (i[e] = t.split(" ").map((e) => r.get(e) ?? e).join(" "));
	}
	return i;
}
function fa(e) {
	let { owner: t } = e;
	t.unread || (t.unread = /* @__PURE__ */ new Set(), _r(() => function(e, t) {
		let n = e.unread;
		e.unread = void 0;
		let r = e.renamed === !0;
		e.renamed = void 0;
		for (let e of n) r = ma(e, e.el && pa(e.el)) || r;
		r && ni(t);
	}(t, e.store))), t.unread.add(e);
}
var pa = (e) => e.localName === "form" ? e.getAttribute("id") : e.id;
function ma(e, t) {
	let n = ua(e), r = t && t !== n ? t : void 0;
	if (r === e.own) return !1;
	let { owner: i } = e;
	return e.own = r, i.named ??= /* @__PURE__ */ new Set(), r === void 0 ? i.named.delete(e) : i.named.add(e), i.aliases = void 0, n !== void 0;
}
function ha(e) {
	return (e.type === "keydown" || e.type === "keyup") && s(e);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/watchers.js
var ga = {}, _a = /* @__PURE__ */ new Set(), va = /* @__PURE__ */ new WeakMap();
// node_modules/@ui-sdk/core/dist/foundation/kernel/primitive.js
function ya(e) {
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
					for (let t in e) yr(n[t], e[t]) || i.push(t);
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
				for (let r in e) if (!yr(n[r], e[r])) {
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
			return Cr.set(f, {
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
				rr(() => (r = !0, lr(n, t), () => {
					r = !1, ur(n, t);
				})), e.onOptions(({ controller: e }) => {
					e !== n && (ur(n, t), n = e, r && lr(e, t));
				});
			}(g, _);
		}
		function y() {
			let { sleeping: e } = f;
			if (e) {
				f.sleeping = void 0, function(e, t) {
					let n = er, r = { starts: [] };
					er = r;
					try {
						t();
					} finally {
						er = n;
					}
					let i = En.get(e);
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
			let i = fr.get(e);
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
					t.released.length || queueMicrotask(() => yi(t)), t.released.push(e);
				}(a);
				else if (n) return a;
				return a.props = t, ia(a), a;
			},
			use: function(e) {
				d.has(e) || (d.add(e), Object.assign(u, e.slots), y(), e.extend?.(_));
			},
			preview(e) {
				let t = x({
					...e,
					id: o
				}, s.get()), n = s.get();
				for (let e in t) if (!yr(n[e], t[e])) return {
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
				let n = Er(s);
				a = t.id === o ? t : {
					...t,
					id: o
				}, f.sleeping && !e.asleep(a) && y();
				let r = x(a, n), i;
				{
					for (let e of l) i = e(a, r) ?? i;
					let e = Er(s) === n ? r : x(a, Er(s));
					e && hn(i, () => s.set(e, !0));
				}
			},
			startState: (t) => e.state({
				...t,
				id: o
			}),
			follow(e) {
				let t, n, r = (r = Er(s), i) => {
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
					ar(e), En.delete(e);
				}(S), function(e) {
					nr++;
					try {
						e();
					} finally {
						nr--;
					}
				}(() => c.forEach((e) => e())));
			}
		};
		return ti(S, s), function(e, t, n) {
			let r, i, a = () => {
				r?.(), r = void 0, i && _a.delete(i), i = void 0;
			};
			rr(() => {
				if (ga.add) r = ga.add(e, t, n);
				else if (typeof document < "u" && (_a.add(i = new WeakRef(e)), va.set(e, () => r = ga.add?.(e, t, n)), _a.size % 1e3 == 0)) for (let e of _a) e.deref() || _a.delete(e);
				return a;
			});
		}(S, p, e), S;
	}, a = (e) => function(e) {
		let t = er, n = { starts: [] };
		er = n;
		let r;
		try {
			r = e();
		} finally {
			er = t;
		}
		return En.set(r, n), t ? t.starts.push(() => (ir(r), () => ar(r))) : !tr && typeof document < "u" && ir(r), r;
	}(() => i(e));
	return Object.defineProperty(a, "name", { value: n }), Object.assign(a, {
		options: e.options,
		slots: t
	});
}
var ba = /* @__PURE__ */ new WeakMap();
function xa(e) {
	let t = ba.get(e);
	if (!t) {
		let { options: n, slots: r = {} } = e;
		t = {
			options: {
				debug: "boolean",
				...n
			},
			slots: Object.fromEntries(Object.entries(r).map(([e, t]) => [e, t.props ?? {}]))
		}, ba.set(e, t);
	}
	return t;
}
var Sa = (e) => ei(e), Ca = (e, t) => `on${e[0].toUpperCase()}${e.slice(1)}${t}`, 
// node_modules/@ui-sdk/core/dist/foundation/kernel/modality.js
wa = "pointer", Ta = !1, Ea = !1, eo = "mouse", to = !1, no = () => to = !1, ro = null, io = () => ro = null;
function ao(e) {
	(e.key === "Enter" || e.key === " ") && (ro = e.target, setTimeout(io));
}
function oo(e) {
	ao(e);
	let t = e.metaKey || e.ctrlKey || e.altKey || /^(Meta|Control|Alt|Shift)$/.test(e.key);
	e.key !== "Tab" && t || (wa = "keyboard");
}
function so(e) {
	if (wa = "pointer", !("pointerType" in e)) {
		to || (eo = "touch");
		return;
	}
	to = !0, setTimeout(no);
	let t = e.pointerType;
	eo = uo(e) ? "virtual" : t === "touch" || t === "pen" ? t : "mouse";
}
function co() {
	Ta || typeof document > "u" || (Ta = !0, document.addEventListener("keydown", oo, !0), document.addEventListener("keyup", ao, !0), document.addEventListener("pointerdown", so, !0), document.addEventListener("touchstart", so, {
		capture: !0,
		passive: !0
	}), window.addEventListener("blur", (e) => {
		e.target;
	}));
}
function lo() {
	Ta || Ea || (Ea = !0, queueMicrotask(co));
}
function uo(e) {
	return e.type === "pointermove" ? !1 : e.width === 0 && e.height === 0 && e.pressure === 0 || e.pointerType === "mouse" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0;
}
var fo = () => wa === "keyboard" ? "keyboard" : eo;
function po(e) {
	if (co(), !e) return fo();
	if (!K(e)) return "programmatic";
	if (e.type.startsWith("key")) return "keyboard";
	if (e.type.startsWith("touch")) return "touch";
	if (e.type === "click") return e.detail > 0 ? eo : ro && ro.contains(e.target) ? "keyboard" : "virtual";
	let t = e.pointerType;
	return t === "mouse" || t === "touch" || t === "pen" ? uo(e) ? "virtual" : t : "button" in e ? eo : fo();
}
function mo(e, t, n = () => []) {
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
// node_modules/@ui-sdk/core/dist/foundation/kernel/input-source.js
var ho = (e, t) => mn(e, t && (() => po(t)));
function go() {
	return lo(), ho;
}
function _o(e, t = go()) {
	return function(e, t) {
		let { store: n, options: r } = e, i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
		return e.onOptions((e, t) => {
			if (!t) return;
			let n;
			for (let [e, r] of i) e in t && (yr(t[e], r.value) && (n = r.source), i.delete(e));
			return n;
		}), (s, c, l) => {
			if (o.has(s) && yr(o.get(s), c)) return !1;
			let u = (a.get(s) ?? 0) + 1;
			a.set(s, u);
			let d = n.get()[s];
			if (yr(d, c)) return !1;
			let { reason: f, event: p } = l, m = gn(l, l.source ?? t(f, p));
			m.source;
			let h = r(), g = h[s] !== void 0, _ = o.has(s), v = o.get(s);
			o.set(s, c);
			try {
				hn(m.source, () => {
					let e = Ca(s, "Change"), t = h[e];
					typeof t == "function" && t(c, m);
					let r = a.get(s) !== u;
					m.canceled || g || r || n.set({ [s]: c });
				});
			} finally {
				_ ? o.set(s, v) : o.delete(s);
			}
			return !m.canceled && (ga.change?.(e.id, s, c, m, d), g && i.set(s, {
				value: c,
				source: m.source
			}), !0);
		};
	}(e, t);
}
var vo = 
// node_modules/@ui-sdk/core/dist/components/button/button.js
function(e) {
	let { store: t, options: n } = e, r = go(), i = (n, r, i) => {
		yr(t.get()[n], r) || (t.set({ [n]: r }), function(e, t, n, r) {
			r.source ?? mn(r.reason), r.reason;
		}(e, n, r, {
			reason: "action",
			source: i
		}));
	};
	return function(e, t) {
		let n = () => {
			let t = e.options().pendingAnnouncement ?? "Loading";
			Promise.resolve().then(() => mf).then(({ announce: e }) => i && e(t), () => {});
		}, r, i = !1, a = e.store.subscribe(() => {
			let e = t();
			e !== i && (i = e, clearTimeout(r), e && (r = setTimeout(n, 1e3)));
		});
		e.onDestroy(() => {
			i = !1, clearTimeout(r), a();
		});
	}(e, () => t.get().pending), { internal: { press(e, a = (t) => n().action?.(e, t)) {
		let o = t.get();
		if (tn(o) || o.pending) return e?.preventDefault();
		let s = r("action", e);
		i("error", void 0, s), function(e, t, n) {
			let r = (e) => {
				n.failed(e);
			}, i = () => hn(t, n.done), a;
			try {
				a = e({ source: t });
			} catch (e) {
				return r(e);
			}
			if (a !== yn) {
				if (!((e) => !!e && typeof e.then == "function" && !_n.has(e))(a)) return i();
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
}, yo = /* @__PURE__ */ ya({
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
	api: (e) => vo(e),
	slots: (e) => ({ root: e({
		...xn((e) => e.element),
		focus: "tab-stop",
		state: (e) => ({
			disabled: tn(e),
			pending: e.pending,
			error: e.error
		}),
		attrs: (e) => ({
			...Sn(e.element, {
				type: e.type,
				disabled: tn(e),
				focusable: e.focusableWhenDisabled
			}),
			...e.pending && !tn(e) && { "aria-disabled": "true" },
			"aria-busy": e.pending ? "true" : void 0,
			"data-disabled": tn(e) ? "" : void 0,
			"data-pending": e.pending ? "" : void 0
		}),
		press: ({ api: e }, t) => e.internal.press(t),
		on: {
			keydown: (e, { el: t }) => wn(e, t),
			keyup: (e, { el: t }) => Tn(e, t)
		},
		bind(e, { store: t }) {
			return t.set({ element: bn(e) }), nn(e, t);
		}
	}) })
}), 
// node_modules/@ui-sdk/core/dist/foundation/platform/platform.js
bo = ce();
function xo() {
	return l && typeof HTMLElement.prototype.showPopover == "function";
}
function So(e = document) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
}
function Co(e) {
	let t = [e], n = e;
	for (; n;) {
		let e = n.assignedSlot ?? n.parentNode ?? n.host;
		e && e !== n.parentNode && t.push(e), n = e;
	}
	return t;
}
function wo(e, t) {
	return Co(t).some((t) => e.contains(t));
}
var To;
// node_modules/@ui-sdk/core/dist/foundation/text/locale.js
function Eo(e) {
	try {
		return Intl.getCanonicalLocales(e ? e.split(/[.@]/)[0].replaceAll("_", "-") : [])[0];
	} catch {}
}
function es() {
	if (typeof navigator < "u") return Eo(navigator.languages?.[0] ?? navigator.language);
}
var ts = (e) => e.locale ?? e.pageLocale ?? "en-US", 
// node_modules/@ui-sdk/core/dist/foundation/text/match.js
ns = "abcdefghijklmnopqrstuvwxyz", rs = /\p{Diacritic}/gu, is = /\p{Script=Latin}/u, as = /^[\u0000-\u007f]*$/, os = /^(tr|az|lt)\b/i, ss, cs = !1, ls = (e) => (ss ||= (!cs && typeof window < "u" && (cs = !0, window.addEventListener("languagechange", () => ss = void 0)), function(e) {
	let t = new Intl.Collator(e, {
		sensitivity: "base",
		usage: "search"
	}), n = os.test(e ?? "") ? (t) => t.toLocaleLowerCase(e) : (e) => e.toLowerCase(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
	function a(e) {
		let i = r.get(e);
		if (i !== void 0) return i;
		let a = n(e);
		if (e < "") return r.set(e, a), a;
		let o = n(e.normalize("NFD").replace(rs, ""));
		return o.length === e.length && o !== a && t.compare(e, o) === 0 ? i = o : is.test(e) && (i = [...ns].find((n) => t.compare(e, n) === 0)), i ??= a.length === e.length ? a : e, r.set(e, i), i;
	}
	return {
		locale: e,
		fold: function(e) {
			let t = i.get(e);
			if (t !== void 0) return t;
			if (as.test(e)) t = n(e);
			else {
				t = "";
				for (let n of e) t += a(n);
			}
			return i.size > 5e4 && i.clear(), i.set(e, t), t;
		}
	};
}(es()))).fold(e);
function us(e) {
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return t;
}
var ds = /* @__PURE__ */ new Set([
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
]), fs = (e, t) => t === 0 || ds.has(e[t - 1]), 
// node_modules/@ui-sdk/core/dist/foundation/text/typeahead.js
ps = (e) => ls(e).trim();
function ms(e) {
	return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
}
function hs(e, t) {
	return t.length === 1 ? e + 1 : Math.max(e, 0);
}
function gs(e = 500) {
	let t = "", n = "", r = !1, i;
	function a() {
		t = "", n = "", r = !1, clearTimeout(i);
	}
	function o(e, t, n) {
		let r = e.length;
		for (let i = 0; i < r; i++) {
			let a = ((n + i) % r + r) % r;
			if (ps(e[a]).startsWith(t)) return a;
		}
		return -1;
	}
	return Object.assign(function(s, c, l) {
		if (s.length !== 1 || s === " " && !t) return -1;
		clearTimeout(i), i = setTimeout(a, e);
		let u = ps(s) || s;
		if (r = u === n && (r || t.length === 1), n = u, t += u, r) {
			let e = o(c, t, Math.max(l, 0));
			return e === -1 ? o(c, u, hs(l, u)) : e;
		}
		return o(c, t, hs(l, t));
	}, {
		reset: a,
		active: () => t.length > 0
	});
}
function _s(e, t, n) {
	if (t === "both") return vs(e, n) ?? (e === "Home" ? "first" : e === "End" ? "last" : void 0);
	let r = t === "vertical" ? "ArrowDown" : n ? "ArrowLeft" : "ArrowRight", i = t === "vertical" ? "ArrowUp" : n ? "ArrowRight" : "ArrowLeft";
	if (e === r) return 1;
	if (e === i) return -1;
	if (e === "Home") return "first";
	if (e === "End") return "last";
}
function vs(e, t) {
	if (e === "ArrowDown" || e === (t ? "ArrowLeft" : "ArrowRight")) return 1;
	if (e === "ArrowUp" || e === (t ? "ArrowRight" : "ArrowLeft")) return -1;
}
function ys(e, t = null) {
	let n = e.filter((e) => e.focusable);
	if (t !== null && n.some((e) => e.key === t)) return t;
	let r = n.filter((e) => !e.disabled);
	return (r.find((e) => e.preferred) ?? r[0] ?? n[0])?.key ?? null;
}
function bs(e, t, n, r) {
	if (t === "first") return 0;
	if (t === "last") return n - 1;
	let i = e + t;
	return r ? (i % n + n) % n : Math.max(0, Math.min(n - 1, i));
}
function xs(e, t, n, r, i = 0, a = 0) {
	return n - i < e ? Math.max(0, n - i) : n + r + a > e + t ? Math.max(0, n + r + a - t) : e;
}
function Ss(e) {
	return typeof e == "string" ? {
		value: e,
		label: e
	} : e;
}
var Cs = (e) => typeof e == "object" && "type" in e && e.type === "group", ws = (e) => typeof e == "object" && "type" in e && e.type === "separator";
function Ts(e, t) {
	let n = [];
	return e.forEach((e, r) => {
		if (!ws(e)) {
			if (Cs(e)) for (let i of e.items) n.push(Es(Ss(i), t, `group-${r}`));
			else n.push(Es(Ss(e), t));
		}
	}), n;
}
function Es(e, t, n) {
	return {
		key: t(e.value),
		value: e.value,
		label: e.label,
		keywords: e.keywords,
		disabled: !!e.disabled,
		group: n
	};
}
function ec(e, t) {
	for (let n = e.parentElement; n; n = n.parentElement) {
		let r = getComputedStyle(n);
		if (/(auto|scroll)/.test(r.overflowY) && n.scrollHeight > n.clientHeight) {
			let t = e.getBoundingClientRect().top - n.getBoundingClientRect().top - n.clientTop + n.scrollTop, i = parseFloat(r.scrollPaddingTop) || 0, a = parseFloat(r.scrollPaddingBottom) || 0, o = xs(n.scrollTop, n.clientHeight, t, e.offsetHeight, i, a), s = Math.min(o, n.scrollHeight - n.clientHeight);
			s !== n.scrollTop && (n.scrollTop = s);
			return;
		}
		if (n === t) return;
	}
}
function tc(e, t, n) {
	if (n === !1 || n === void 0 || !t.trim()) return 1;
	if (typeof n == "function") {
		let r = n(e, t);
		return typeof r == "number" ? Math.max(0, r) : +!!r;
	}
	return +!![e.label, ...e.keywords ?? []].some((e) => (
	// node_modules/@ui-sdk/core/dist/foundation/lists/listbox.js
	function(e, t, n) {
		let r = ls(t.trim());
		if (!r) return !0;
		let i = ls(e);
		return n === "startsWith" ? i.startsWith(r, us(i)) : i.includes(r);
	})(e, t, n));
}
function nc(e, t, n) {
	return tc(e, t, n) > 0;
}
var rc = (e, t) => t.score - e.score, ic = {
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
				if (ws(r)) {
					i = r;
					continue;
				}
				if (Cs(r)) {
					let e = [];
					for (let i of r.items) {
						let r = tc(Ss(i), t, n);
						r > 0 && e.push({
							entry: i,
							score: r
						});
					}
					if (!e.length) continue;
					e.sort(rc), a({
						...r,
						items: e.map((e) => e.entry)
					}, e[0].score);
					continue;
				}
				let e = tc(Ss(r), t, n);
				e > 0 && a(r, e);
			}
			let o = [...r].sort(rc);
			return o.some((e, t) => e !== r[t]) ? o.map((e) => e.entry) : r.flatMap((e) => e.separator ? [e.separator, e.entry] : [e.entry]);
		}(e, t, n);
		let i = [], a, o = (e) => {
			a && i.length && i.push(a), a = void 0, i.push(e);
		};
		for (let r of e) if (ws(r)) a = r;
		else if (Cs(r)) {
			let e = r.items.filter((e) => nc(Ss(e), t, n));
			e.length && o({
				...r,
				items: e
			});
		} else nc(Ss(r), t, n) && o(r);
		return i;
	},
	matches: nc
};
function ac(e, { apple: t }) {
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
function oc(e) {
	return {
		"data-open": e ? "" : void 0,
		"data-closed": e ? void 0 : ""
	};
}
function sc(e) {
	return e.replace(/[\s%]/g, encodeURIComponent);
}
// node_modules/@ui-sdk/core/dist/foundation/platform/layers.js
var cc = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.layers@2")] ??= {
	stack: [],
	listening: /* @__PURE__ */ new Map()
};
function lc() {
	return cc.persistent ??= /* @__PURE__ */ new Set();
}
function uc(e) {
	return dc().some((t) => (t.order ?? 0) > e);
}
function dc() {
	return cc.stack.filter((e) => e.active());
}
function fc() {
	return dc();
}
function pc(e, t, n) {
	return mc(e, Co(t), n);
}
function mc(e, t, n) {
	return t.some((t) => e.contains(t, n)) ? !0 : dc().some((r) => r.parent === e && mc(r, t, n));
}
function hc(e, t) {
	return pc(e, t);
}
function gc(e) {
	let t = Co(e);
	return dc().reverse().find((e) => t.some((t) => e.contains(t)));
}
function _c() {
	return cc.closed;
}
function vc(e) {
	return e.el?.ownerDocument ?? document;
}
function yc(e, t, n) {
	if (t.key !== "Escape" || t.defaultPrevented || s(t)) return;
	let r = dc().filter((t) => vc(t) === e).at(-1);
	!r?.onEscape || n && r !== n || (cc.escapeAt = performance.now(), r.onEscape(t));
}
function bc(e) {
	cc.pushed = (cc.pushed ?? 0) + 1, e.order = cc.pushed, cc.stack.push(e);
	let t = function(e) {
		let t = e.defaultView;
		if (!t) return () => {};
		let n = cc.listening.get(e);
		n || cc.listening.set(e, n = {
			layers: 0,
			stop: function(e, t) {
				let n = !1, r, i;
				function a(e, t, n) {
					let r = [], i = !1;
					if (function(e) {
						for (let t of lc()) if (wo(t, e)) return !0;
						return !1;
					}(t)) return {
						dismissed: r,
						consume: i
					};
					for (let a of [...cc.stack].reverse()) if (a.active()) {
						if (pc(a, t, e) || (a.modal !== !1 && (i = !0), r.push(a), a.shield)) break;
					} else if (a.exiting?.()) {
						if (pc(a, t, e)) break;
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
				let s = u(t, "pointerdown", (e) => {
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
				}, { capture: !0 }), c = u(t, "pointerup", (e) => {
					let t = i;
					i = void 0, t && t.layer.active() && (pc(t.layer, e.composedPath()[0], e) || o(e, t.target, t.point));
				}, { capture: !0 }), l = u(t, "click", (e) => {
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
				}, { capture: !0 }), d = u(e, "keydown", (t) => yc(e, t)), f = u(t, "blur", (e) => {
					for (let t of dc().reverse()) t.onBlur?.(e);
				});
				return () => {
					if (s(), c(), d(), f(), !n) return l();
					let e = () => (l(), r(), i()), r = u(t, "pointerdown", e, { capture: !0 }), i = u(t, "click", e, { capture: !0 });
				};
			}(e, t)
		});
		let r = n;
		return r.layers++, () => {
			--r.layers > 0 || (cc.listening.delete(e), r.stop());
		};
	}(vc(e)), n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = cc.stack.indexOf(e);
		r !== -1 && cc.stack.splice(r, 1), t();
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/modal.js
var xc = globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.modal@2")] ??= {
	holders: /* @__PURE__ */ new WeakMap(),
	thaw: /* @__PURE__ */ new WeakMap(),
	inert: /* @__PURE__ */ new WeakMap()
};
function Sc(e = document, t) {
	let n = {}, r = xc.holders.get(e);
	r || xc.holders.set(e, r = /* @__PURE__ */ new Set()), r.size || xc.thaw.set(e, function(e) {
		var t, n, r;
		let { scroller: i, gutter: a, padding: o } = wc.get(e) ?? (t = e.defaultView ?? window, n = function(e, t) {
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
		}), s = Cc({
			scrollbar: a,
			gutter: typeof CSS < "u" && CSS.supports("scrollbar-gutter", "stable"),
			padding: o
		}), c = Object.entries(s).map(([e, t]) => ne(i, e, t));
		return a > 0 && c.push(ne(e.documentElement, "--scrollbar-width", `${a}px`)), () => c.forEach((e) => e());
	}(e)), r.add(n);
	let a = t && i() ? function(e) {
		let t = e.ownerDocument, n = t.defaultView ?? window;
		c(t, "ui-sdk-scroll-guard", Ec);
		let r = !e.hasAttribute("data-scroll-guard");
		r && e.setAttribute("data-scroll-guard", "");
		let i = "browser", a = u(t, "touchstart", (e) => {
			var r;
			let a = e.target instanceof Element ? e.target : null;
			i = (r = {
				fingers: e.touches.length,
				zoomed: (n.visualViewport?.scale ?? 1) !== 1,
				scroller: !!a && function(e, t) {
					let { body: n, documentElement: r } = e.ownerDocument;
					for (let i = e; i && i !== n && i !== r; i = i.parentElement) if (Tc(i, t)) return !0;
					return !1;
				}(a, n),
				slider: !!a?.closest("input[type=\"range\"]"),
				selecting: t.getSelection()?.type === "Range"
			}).fingers > 1 || r.zoomed ? "browser" : r.scroller || r.slider || r.selecting ? "element" : "page";
		}, {
			capture: !0,
			passive: !0
		}), o = u(t, "touchmove", (e) => {
			i === "page" && e.cancelable && e.preventDefault();
		}, { passive: !1 });
		return () => {
			a(), o(), r && e.removeAttribute("data-scroll-guard");
		};
	}(t) : void 0;
	return () => {
		r.delete(n) && (a?.(), r.size || (xc.thaw.get(e)?.(), xc.thaw.delete(e)));
	};
}
function Cc({ scrollbar: e, gutter: t, padding: n }) {
	let r = {
		overflow: "hidden",
		"scroll-behavior": "auto"
	};
	return e > 0 && (t ? r["scrollbar-gutter"] = "stable" : r["padding-right"] = `${n + e}px`), r;
}
var wc = /* @__PURE__ */ new WeakMap();
function Tc(e, t) {
	let n = t.getComputedStyle(e), r = /auto|scroll/.test(n.overflowY) && e.scrollHeight > e.clientHeight, i = /auto|scroll/.test(n.overflowX) && e.scrollWidth > e.clientWidth;
	return r || i;
}
var Ec = "@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }";
function el(e) {
	let t = e.parentNode;
	return t instanceof ShadowRoot ? t.host : t;
}
function tl(e) {
	let t = e[0]?.ownerDocument ?? document, n = [
		...e,
		...Array.from(t.querySelectorAll("[aria-live]:not([aria-live=\"off\"]):not([data-slot=\"carousel-content\"]),[role=\"status\"],[role=\"alert\"],[role=\"log\"],output")),
		...[...lc()].filter((e) => e.isConnected)
	], r = n.filter((e) => !n.some((t) => t !== e && t.contains(e))), i = /* @__PURE__ */ new Set();
	for (let e of r) for (let t = e; t; t = el(t)) i.add(t);
	let a = [];
	for (let e of r) for (let n = e; n && n !== t.body; n = el(n)) for (let e of Array.from(n.parentNode?.children ?? [])) {
		if (i.has(e) || !(e instanceof HTMLElement)) continue;
		let t = xc.inert.get(e) ?? (e.inert ? 1e400 : 0);
		t === 0 && (e.inert = !0), t !== 1e400 && xc.inert.set(e, t + 1), a.push(e);
	}
	return () => {
		for (let e of a) {
			let t = xc.inert.get(e);
			t !== void 0 && (t <= 1 ? (e.inert = !1, xc.inert.delete(e)) : xc.inert.set(e, t - 1));
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-behavior.js
var nl = {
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
}, rl = (e) => e.trapFocus ? "trap" : "flow", il = {
	menu: nl,
	select: nl,
	combobox: {
		...nl,
		tab: "native"
	},
	popover: {
		...nl,
		tab: rl,
		blur: "iframe"
	},
	dialog: {
		...nl,
		tab: rl,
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
		...nl,
		tab: "native",
		movesFocus: !1
	},
	hoverCard: {
		...nl,
		tab: "flow"
	},
	navigationMenu: {
		...nl,
		tab: "flow",
		blur: "never"
	}
}, 
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-elements.js
al = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.popup-elements@1")] ??= /* @__PURE__ */ new WeakMap();
function ol(e) {
	let t = al();
	t.set(e, (t.get(e) ?? 0) + 1);
	let n = !1;
	return () => {
		if (n) return;
		n = !0;
		let r = (t.get(e) ?? 1) - 1;
		r > 0 ? t.set(e, r) : t.delete(e);
	};
}
function sl(e, t, n = `[data-slot="${e.getAttribute("data-slot")}"]`) {
	return t.target.closest(n) === e;
}
// node_modules/@ui-sdk/core/dist/foundation/focus/tabbable.js
var cl = "a[href],area[href],button,input:not([type='hidden']),select,textarea,iframe,summary,audio[controls],video[controls],[contenteditable]:not([contenteditable='false']),[tabindex]";
function ll(e) {
	return !(e instanceof HTMLElement) || e.tabIndex < 0 || e.matches(":disabled") || e.closest("[inert]") || (e.checked ? [] : ul(e)).some((e) => e.checked && ll(e)) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility({ visibilityProperty: !0 }) : e.getClientRects().length > 0 && getComputedStyle(e).visibility !== "hidden";
}
function ul(e) {
	return !(e instanceof HTMLInputElement) || e.type !== "radio" || !e.name ? [] : (e.form ? Array.from(e.form.elements) : Array.from(e.getRootNode().querySelectorAll(`input[name="${CSS.escape(e.name)}"]`))).filter((t) => t instanceof HTMLInputElement && t.type === "radio" && t.name === e.name && t.form === e.form);
}
function dl(e) {
	return Array.from(e.querySelectorAll(cl)).filter(ll);
}
function fl(e) {
	let t = (e) => [...e.filter((e) => e.index > 0).sort((e, t) => e.index - t.index), ...e.filter((e) => e.index <= 0)].flatMap((e) => e.stops), n = (e, r) => {
		for (let i of e) {
			let e = i.hasAttribute("tabindex") ? i.tabIndex : 0;
			if (i.hasAttribute("inert") || i.shadowRoot && e < 0) continue;
			let a = i.matches(cl) && !i.shadowRoot?.delegatesFocus && ll(i) ? [i] : [], o = i instanceof HTMLSlotElement ? i.assignedElements() : [];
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
var pl = /* @__PURE__ */ new WeakMap();
function ml(e, t) {
	pl.get(e)?.();
	let n = e.getAnimations?.({ subtree: !0 }).filter(hl), r = n?.every((t) => gl(t) !== e);
	if (e.setAttribute("data-starting-style", ""), n && r) for (let t of e.getAnimations({ subtree: !0 })) hl(t) && !n.some((e) => _l(t, e)) && t.finish();
	let i, a, o = requestAnimationFrame(() => a = setTimeout(() => {
		e.removeAttribute("data-starting-style"), t && (i = bl(e, t));
	}));
	return () => {
		cancelAnimationFrame(o), clearTimeout(a), i?.(), e.removeAttribute("data-starting-style");
	};
}
var hl = (e) => "transitionProperty" in e, gl = (e) => e.effect?.target, _l = (e, t) => gl(e) === gl(t) && e.transitionProperty === t.transitionProperty;
function vl(e) {
	return e.split(",").map((e) => {
		let t = parseFloat(e) || 0;
		return e.trim().endsWith("ms") ? t / 1e3 : t;
	});
}
function yl(e) {
	let t = (e, t, n = "1") => {
		let r = vl(e), i = vl(t), a = n.split(",").map((e) => e.trim() === "infinite" ? 1 : parseFloat(e) || 1);
		return r.map((e, t) => (e * (a[t % a.length] ?? 1) + (i[t % i.length] ?? 0)) * 1e3);
	};
	return Math.max(0, ...t(e.transitionDuration, e.transitionDelay), ...t(e.animationDuration, e.animationDelay, e.animationIterationCount));
}
function bl(e, t) {
	let n = !1, r = e.getAnimations({ subtree: !0 }), i = () => {
		n || (n = !0, clearTimeout(a), t());
	}, a = r.length ? setTimeout(i, Math.max(Math.max(yl(getComputedStyle(e)), yl(getComputedStyle(e, "::backdrop"))), function(e) {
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
function xl(e, t) {
	e.toggleAttribute("data-open", t), e.toggleAttribute("data-closed", !t);
}
var Sl = {
	mouse: "pointer",
	pen: "pointer",
	touch: "touch",
	keyboard: "keyboard",
	virtual: "keyboard",
	programmatic: "imperative",
	agent: "imperative"
}, Cl = /* @__PURE__ */ new Set([
	"text",
	"search",
	"url",
	"tel",
	"email",
	"password"
]);
function wl(e, t) {
	for (let n of e) {
		let e = n();
		if (e && t(e)) return e;
	}
}
function Tl(e, t, n) {
	mr(e, t, (e, t) => "open" in e && e.open !== t.open ? n(!!e.open, t) : void 0);
}
function El(e) {
	return e.isConnected && !e.closest("[inert]");
}
function eu(e) {
	let t = e.getRangeAt(0).cloneRange();
	return {
		range: t,
		backward: !t.collapsed && e.anchorNode === t.endContainer && e.anchorOffset === t.endOffset
	};
}
function tu() {
	let e = So();
	return !e || e === e.ownerDocument.body || !El(e) || e.checkVisibility?.() === !1;
}
function nu(e, t) {
	return e.x < t.left || e.x > t.right || e.y < t.top || e.y > t.bottom;
}
function ru(e) {
	return e.getRootNode().activeElement;
}
var iu = /* @__PURE__ */ new WeakMap(), au = /* @__PURE__ */ new WeakSet(), ou = /* @__PURE__ */ new WeakMap();
function su(e, t) {
	for (let n = e; n; n = n.parent) if (n === t || au.has(n) && (n.order ?? 0) > (t.order ?? 0)) return !0;
	return !1;
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-value.js
var cu = /* @__PURE__ */ new Map();
function lu(e, { maxLabels: t, getMoreLabel: n } = {}, r = "en-US") {
	if (t === void 0) return e.join(", ");
	let i = e.length > t ? [...e.slice(0, t), (n ?? ((e) => `${e} more`))(e.length - t)] : e;
	if (typeof Intl.ListFormat != "function") return i.join(", ");
	let a = n ? r : "en-US", o = cu.get(a);
	return o || cu.set(a, o = new Intl.ListFormat(a, { type: "conjunction" })), o.format(i);
}
function uu(e) {
	return Array.isArray(e) ? e : e == null ? [] : [e];
}
var 
// node_modules/@ui-sdk/core/dist/foundation/kernel/bound-keys.js
du = /* @__PURE__ */ new WeakMap();
function fu(e, t) {
	let n = du.get(e);
	if (n) {
		n.push(t);
		return;
	}
	let r = [t];
	du.set(e, r), _r(() => {
		du.delete(e);
		let t = {};
		for (let e of r) e(t);
		e.set(t);
	});
}
function pu(e, t, { now: n = !1 } = {}) {
	let r = (r) => n ? e.set({ [t]: r }) : fu(e, (e) => e[t] = r);
	return r(!0), () => r(!1);
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/elements.js
function mu(e, t) {
	return rt([...e.parts()].filter((e) => e.slot === t && !!e.el?.isConnected)).map(({ el: e, key: t, props: n }) => ({
		el: e,
		key: t,
		props: n
	}));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-steps.js
function hu(e, t) {
	return vn(Promise.resolve({
		reason: e,
		source: ho(e, t)
	}));
}
// node_modules/@ui-sdk/core/dist/foundation/platform/anchoring.js
var gu, _u = (e) => {
	let t = document.documentElement;
	return !e.x && !e.y && Math.abs(e.width - t.clientWidth) < 1 && Math.abs(e.height - t.clientHeight) < 1;
}, vu = /* @__PURE__ */ new WeakMap(), yu = 0;
function bu(e) {
	let t = vu.get(e);
	if (t || (t = `--ui-anchor-${++yu}`, vu.set(e, t)), !e.style.getPropertyValue("anchor-name").split(",").some((e) => e.trim() === t)) {
		let n = getComputedStyle(e).getPropertyValue("anchor-name");
		e.style.setProperty("anchor-name", n && n !== "none" ? `${n}, ${t}` : t);
	}
	return t;
}
// node_modules/@ui-sdk/core/dist/foundation/platform/moves.js
var xu = /* @__PURE__ */ new Map(), Su = () => {}, Cu = Su, wu = (e) => xu.forEach((t, n) => e.target instanceof Node && t?.contains(e.target) || n()), Tu = (e) => xu.forEach((t, n) => e.some((e) => e.attributeName != "aria-activedescendant" && !t?.contains(e.target)) && n()), Eu = /* @__PURE__ */ new Map();
function ed(e) {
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
	]) e.addEventListener(t, wu, n);
	let r = new MutationObserver(Tu);
	return r.observe(e, {
		subtree: !0,
		childList: !0,
		attributes: !0,
		characterData: !0
	}), () => {
		t.abort(), r.disconnect();
	};
}
var td = (e) => e === "top" || e === "bottom";
function nd(e, t, n, r, i) {
	let { sideOffset: a, alignOffset: o } = i, s = n === "top" || n === "bottom", c = 0, l = 0;
	return n === "bottom" && (l = e.y + e.height + a), n === "top" && (l = e.y - t.height - a), n === "right" && (c = e.x + e.width + a), n === "left" && (c = e.x - t.width - a), s ? (r === "start" && (c = e.x + o), r === "center" && (c = e.x + e.width / 2 - t.width / 2 + o), r === "end" && (c = e.x + e.width - t.width - o)) : (r === "start" && (l = e.y + o), r === "center" && (l = e.y + e.height / 2 - t.height / 2 + o), r === "end" && (l = e.y + e.height - t.height - o)), {
		x: c,
		y: l
	};
}
function rd(e, t, n, r, i) {
	return e === "bottom" ? t.y + n.height - (r.y + r.height - i) : e === "top" ? r.y + i - t.y : e === "right" ? t.x + n.width - (r.x + r.width - i) : r.x + i - t.x;
}
var id = (e, t, n = !1) => n && td(e) && t !== "center" ? t === "start" ? "end" : "start" : t, ad = (e, t, n) => Math.min(Math.max(e, t), Math.max(t, n));
function od(e, t, n, r) {
	let i = {
		x: 0,
		y: 0,
		...n
	}, a = {
		...r,
		side: o(r.side, r.rtl)
	}, s = id(a.side, a.align, a.rtl), c = a.side, l = nd(e, t, c, s, a), u = rd(c, l, t, i, a.collisionPadding);
	if (u > 0) {
		let n = d[c], r = nd(e, t, n, s, a);
		rd(n, r, t, i, a.collisionPadding) < u && (c = n, l = r);
	}
	let f = a.collisionPadding, p = function(e, t, n, r) {
		let { sideOffset: i, collisionPadding: a } = r, o = e === "bottom" ? n.y + n.height - a - (t.y + t.height + i) : e === "top" ? t.y - i - a - n.y : n.height - a * 2, s = e === "right" ? n.x + n.width - a - (t.x + t.width + i) : e === "left" ? t.x - i - a - n.x : n.width - a * 2;
		return {
			width: Math.max(0, s),
			height: Math.max(0, o)
		};
	}(c, e, i, a);
	if (rd(c, l, t, i, f) > 0 && ((c === "top" || c === "bottom") && t.height && e.height >= t.height ? (l.y = ad(ad(l.y, i.y + f, i.y + i.height - t.height - f), e.y, e.y + e.height - t.height), p.height = Math.max(0, i.height - f * 2)) : (c === "left" || c === "right") && t.width && e.width >= t.width && (l.x = ad(ad(l.x, i.x + f, i.x + i.width - t.width - f), e.x, e.x + e.width - t.width), p.width = Math.max(0, i.width - f * 2))), c === "top" || c === "bottom") {
		let n = ad(l.x, i.x + f, i.x + i.width - t.width - f);
		l.x = n === l.x ? n : ad(n, e.x - t.width, e.x + e.width);
	} else {
		let n = ad(l.y, i.y + f, i.y + i.height - t.height - f);
		l.y = n === l.y ? n : ad(n, e.y - t.height, e.y + e.height);
	}
	return {
		...l,
		side: c,
		align: a.align,
		available: p
	};
}
var sd = ["--available-height", "--available-width"], cd = !1;
function ld() {
	cd || (cd = !0, a(() => B(sd)));
}
function ud(e) {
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
var dd = [
	"position-anchor",
	"position-try-fallbacks",
	"position-visibility"
], fd = (e) => typeof e.arrow == "function" ? e.arrow() : e.arrow, pd = (e) => [
	e.side,
	e.align,
	e.sideOffset,
	e.alignOffset,
	e.collisionPadding,
	e.arrowPadding
].join(), md = (e) => {
	let t = parseFloat(e) || 0;
	return e.endsWith("turn") ? t * 2 * Math.PI : e.endsWith("grad") ? t * Math.PI / 200 : e.endsWith("rad") ? t : t * Math.PI / 180;
}, 
// node_modules/@ui-sdk/core/dist/foundation/text/accessible-name.js
hd = [
	["button", "button"],
	["a[href]", "link"],
	["input[type=checkbox][switch]", "switch"],
	["input[type=checkbox]", "checkbox"],
	["input[type=radio]", "radio"],
	["input[type=range]", "slider"],
	["dialog", "dialog"],
	["h1, h2, h3, h4, h5, h6", "heading"]
], gd = /* @__PURE__ */ new Set([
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
function _d(e) {
	if (e.hasAttribute("hidden") || e.getAttribute("aria-hidden") === "true") return !0;
	let t = e.ownerDocument.defaultView?.getComputedStyle(e);
	return t?.display === "none" || t?.visibility === "hidden";
}
function vd(e) {
	return (e.getAttribute("aria-labelledby") ?? "").split(/\s+/).map((t) => t && function(e, t) {
		return e.getRootNode().getElementById?.(t) ?? null;
	}(e, t)).filter((e) => !!e).map((e) => e.getAttribute("aria-label") ?? xd(e, !0)).join(" ");
}
function yd(e) {
	return e.localName === "img" ? e.getAttribute("alt") ?? "" : e.localName === "svg" ? [...e.children].find((e) => e.localName === "title")?.textContent ?? "" : "";
}
function bd(e, t, n) {
	if (e.matches("input, select, textarea")) return "";
	let r = !t && vd(e) || e.getAttribute("aria-label")?.trim() || yd(e);
	if (r) return ` ${r} `;
	if (e.localName === "svg") return "";
	let i = xd(e, t, n), a = e.getAttribute("title");
	return i || (a ? ` ${a} ` : "");
}
function xd(e, t = !1, n = _d(e)) {
	let r = "";
	for (let i of e.childNodes) i.nodeType === Node.TEXT_NODE ? r += i.nodeValue : i.nodeType === Node.ELEMENT_NODE && (n || !_d(i)) && (r += bd(i, t, n));
	return r;
}
var Y = (e) => e.replace(/\s+/g, " ").trim(), Sd = (e) => [...e.labels ?? []].map((e) => xd(e)).join(" "), Cd = [
	vd,
	(e) => e.getAttribute("aria-label") ?? "",
	Sd,
	yd,
	(e) => gd.has(function(e) {
		return e.getAttribute("role")?.trim().split(/\s+/)[0] || (hd.find(([t]) => e.matches(t))?.[1] ?? "");
	}(e)) ? xd(e) : "",
	(e) => e.getAttribute("title") ?? ""
];
[...Cd.filter((e) => e !== Sd)];
// node_modules/@ui-sdk/core/dist/foundation/popups/popup-features.js
function wd(e, t, n) {
	if (typeof t != "string") return t ?? n();
	let r = e.getRootNode();
	return (r === e.ownerDocument ? null : r.querySelector(t)) ?? e.ownerDocument.querySelector(t);
}
function Td(e, t, n) {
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
var Ed = {
	position: function(e, t, n = {}) {
		let r = () => typeof n == "function" ? n() : n;
		B(sd), Object.assign(t.style, {
			position: "fixed",
			inset: "auto",
			margin: "0",
			left: "0",
			top: "0"
		});
		let i = ud(t), a = getComputedStyle(t), s, c = "", l = !1, u = !1, f = !1, p = [], m = () => {}, h = !1, g, _ = {
			left: "0",
			top: "0"
		}, v, y = /* @__PURE__ */ new Set();
		function b(e = {
			left: "0",
			top: "0"
		}) {
			g && function(e) {
				let t = vu.get(e), n = e.style.getPropertyValue("anchor-name").split(",").map((e) => e.trim()).filter((e) => e && e !== t);
				n.length ? e.style.setProperty("anchor-name", n.join(", ")) : e.style.removeProperty("anchor-name"), e.getAttribute("style") || e.removeAttribute("style");
			}(g.anchor), g = void 0;
			for (let e of y) i.style(e, "");
			y.clear(), c = "", i.style("inset", "auto"), i.style("margin", "0"), i.style("left", e.left), i.style("top", e.top);
		}
		function x() {
			var n, S;
			if (f) return !1;
			let C = r(), w = {
				side: C.side ?? "bottom",
				align: C.align ?? "start",
				sideOffset: Number(C.sideOffset ?? 4),
				alignOffset: Number(C.alignOffset ?? 0),
				collisionPadding: Number(C.collisionPadding ?? 8)
			}, T = Number(C.arrowPadding ?? 6), E = typeof e == "function" ? e() : e;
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
			if (D && l && (!D.isConnected || !O)) return g && b(_), !1;
			let k = D ? function(e) {
				let t = [];
				for (let n = e; n;) n.nodeType === 11 && "host" in n ? (t.push(n), n = n.host) : n = n.assignedSlot ?? n.parentNode;
				return t;
			}(D) : [];
			(k.length !== p.length || k.some((e, t) => e !== p[t])) && (m(), p = k, m = function(e) {
				let t = [...e];
				for (let e of t) {
					let t = Eu.get(e) ?? {
						count: 0,
						stop: ed(e)
					};
					t.count++, Eu.set(e, t);
				}
				return () => {
					for (let e of t.splice(0)) {
						let t = Eu.get(e);
						--t.count || (t.stop(), Eu.delete(e));
					}
				};
			}(k)), u = !D && "getBoundingClientRect" in E;
			let A = function() {
				let e = window.visualViewport;
				return {
					x: e?.offsetLeft ?? 0,
					y: e?.offsetTop ?? 0,
					width: e?.width ?? document.documentElement.clientWidth,
					height: e?.height ?? document.documentElement.clientHeight
				};
			}();
			if (g && (D !== g.anchor || !_u(A)) && b(), h) g && bu(g.anchor);
			else if (h = !0, D && O && function(e, t, n, r, i) {
				if (!(gu ??= typeof CSS < "u" && typeof CSS.supports == "function" && [
					"position-anchor: --a",
					"position-try-fallbacks: flip-y",
					"position-visibility: always"
				].every((e) => CSS.supports(e))) || e.getRootNode() !== n.getRootNode() || !(t.width || t.height) || !_u(i)) return !1;
				let a = (e) => e.split(",").some((e) => parseFloat(e) > 0);
				return !a(r.transitionDuration) && (r.animationName === "none" || !a(r.animationDuration));
			}(D, O, t, a, A)) g = {
				anchor: D,
				name: bu(D)
			};
			else for (let e of dd) t.style.getPropertyValue(e) && t.style.removeProperty(e);
			let j = !l, M = t.style.transition;
			j && (t.style.transition = "none");
			let N = (n = O ?? E, S = "getBoundingClientRect" in n ? n.getBoundingClientRect() : {
				width: 0,
				height: 0,
				...n
			}, {
				x: S.x,
				y: S.y,
				width: S.width,
				height: S.height,
				left: S.x,
				top: S.y,
				right: S.x + S.width,
				bottom: S.y + S.height
			}), P = {
				width: t.offsetWidth,
				height: t.offsetHeight
			}, F = fd(C), I = F ? {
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
				...Object.values(w),
				T
			].join();
			if (L === c && (!F || F === s?.el)) return !1;
			c = L;
			let R = {
				left: t.clientLeft,
				top: t.clientTop,
				width: t.clientWidth,
				height: t.clientHeight
			}, ee = a.direction === "rtl", te = function(e, t) {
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
				let e = o(w.side, ee), t = function(e, t, n, r, i) {
					let { sideOffset: a, alignOffset: o, collisionPadding: s } = r, c = t === "top" || t === "bottom", [l, u] = c ? ["left", "right"] : ["top", "bottom"], f = c ? i.width : i.height, p = n === "start" ? `anchor(${l}) + ${o}px` : n === "end" ? `anchor(${u}) - ${f + o}px` : `anchor(center) - ${f / 2 - o}px`, m = d[t];
					return {
						[m]: `round(anchor(${t}), 1px)`,
						[t]: "auto",
						[`margin-${m}`]: `${a}px`,
						[`margin-${t}`]: `${s}px`,
						[l]: `round(min(max(${p}, min(${s}px, anchor(${u}))), max(100% - ${f + s}px, anchor(${l}) - ${f}px)), 1px)`,
						"position-anchor": e,
						"position-try-fallbacks": c ? "flip-y" : "flip-x",
						"position-visibility": "always"
					};
				}(g.name, e, id(e, w.align, ee), w, te);
				for (let [e, n] of Object.entries(t)) y.add(e), i.style(e, n);
			}
			let z = function(e, t, n) {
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
				], _ = l.length ? md(l[l.length - 1]) : 0, [v, y] = [Math.cos(_), Math.sin(_)], b = [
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
				], I = F.map(([e]) => e), L = F.map(([, e]) => e), R = Math.min(...I), ee = Math.min(...L), te = (e, t, n = !1) => t > .01 && Math.abs(e - t) >= (n ? .05 : 1) ? e / t : 1, z = {
					x: te(e.width, Math.max(...I) - R, t.exact?.width),
					y: te(e.height, Math.max(...L) - ee, t.exact?.height)
				};
				return {
					x: e.x - z.x * R,
					y: e.y - z.y * ee,
					scale: z
				};
			}(t.getBoundingClientRect(), te, a), { scale: B } = z, ne = {
				width: te.width * B.x,
				height: te.height * B.y
			}, re = {
				...w,
				sideOffset: w.sideOffset * (td(w.side) ? B.y : B.x),
				alignOffset: w.alignOffset * (td(w.side) ? B.x : B.y),
				rtl: ee
			}, ie = {
				x: N.x,
				y: N.y,
				width: N.width,
				height: N.height
			}, V = od(ie, ne, A, re), ae = v;
			v = ie;
			let oe = (e) => Math.abs(z.x - e.x) <= 1 && Math.abs(z.y - e.y) <= 1;
			if (g) {
				let e = oe(V), n = !e && !!ae && oe(od(ae, ne, A, re));
				if (!e && !n) return b(), t.style.transition = M, x();
				n && (c = ""), _ = {
					left: `${parseFloat(a.left) + parseFloat(a.marginLeft)}px`,
					top: `${parseFloat(a.top) + parseFloat(a.marginTop)}px`
				};
			} else {
				let e = {
					x: z.x - (parseFloat(a.left) || 0) * B.x,
					y: z.y - (parseFloat(a.top) || 0) * B.y
				}, n = t.ownerDocument.defaultView?.devicePixelRatio || 1, r = (e) => Math.round(e * n) / n;
				i.style("left", `${r((V.x - e.x) / B.x)}px`), i.style("top", `${r((V.y - e.y) / B.y)}px`);
			}
			let se = td(V.side) ? B.x : B.y;
			j && (l = !0, a.left, t.style.transition = M), i.attribute("data-side", V.side), i.attribute("data-align", V.align), i.style("--available-height", `${V.available.height / B.y}px`), i.style("--available-width", `${V.available.width / B.x}px`), i.style("--anchor-width", `${N.width / B.x}px`), i.style("--anchor-height", `${N.height / B.y}px`);
			let [ce, le] = function(e, t, n, r, i, a) {
				if (e === "top" || e === "bottom") {
					let o = n ? r.right - a.x : r.left - a.x, s = n ? r.left - a.x : r.right - a.x;
					return [t === "center" ? r.left + r.width / 2 - a.x : t === "start" ? o : s, e === "bottom" ? 0 : i.height];
				}
				let o = t === "center" ? r.top + r.height / 2 - a.y : t === "start" ? r.top - a.y : r.bottom - a.y;
				return [e === "right" ? 0 : i.width, o];
			}(V.side, V.align, ee, N, ne, V);
			i.style("--transform-origin", `${Math.round(ce / B.x)}px ${Math.round(le / B.y)}px`);
			let H = {
				x: V.x + R.left * B.x,
				y: V.y + R.top * B.y,
				width: R.width * B.x,
				height: R.height * B.y
			}, U = function(e, t, n, r) {
				let i = n === "top" || n === "bottom", a = i ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y, o = i ? t.width : t.height;
				return Math.round(Math.min(Math.max(a, r), Math.max(r, o - r)));
			}(N, H, V.side, T * se);
			if (i.style("--arrow-offset", `${Math.round(U / se)}px`), F && I) {
				let e = function(e, t, n, r, i) {
					let a = r === "top" || r === "bottom", o = a ? n.width : n.height, s = (a ? e.x + e.width / 2 - t.x : e.y + e.height / 2 - t.y) - o / 2, c = (a ? t.width : t.height) - o - i, l = Math.max(i, Math.min(s, c));
					return {
						offset: Math.round(l),
						clamped: Math.abs(l - s) > .5
					};
				}(N, {
					...H,
					...ne
				}, {
					width: I.width * B.x,
					height: I.height * B.y
				}, V.side, T * se), t = Math.round(e.offset / se);
				s?.el !== F && (s = {
					el: F,
					write: ud(F)
				});
				let { write: n } = s;
				n.style("position", "absolute"), n.style("left", td(V.side) ? `${t}px` : ""), n.style("top", td(V.side) ? "" : `${t}px`), n.attribute("data-side", V.side), n.attribute("data-align", V.align), n.attribute("data-arrow-clamped", e.clamped ? "" : null);
			}
			return !0;
		}
		let S = 0, C = 0;
		function w() {
			S = 0, ((C = x() ? 0 : C + 1) < 3 || u) && (S = requestAnimationFrame(w));
		}
		function T() {
			C = 0, S ||= requestAnimationFrame(w);
		}
		let E = function(e, t) {
			xu.size || (Cu = function() {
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
				for (let [e, r] of n) for (let n of r) e?.addEventListener(n, wu, t);
				let r = new MutationObserver(Tu);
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
			return t && n?.observe(t), xu.set(e, n && t), () => {
				n?.disconnect(), xu.delete(e), xu.size || (Cu(), Cu = Su);
			};
		}(T, t), D = setInterval(() => S || x() && T(), 500);
		x(), T();
		let O = () => {
			cancelAnimationFrame(S), clearInterval(D), E(), m(), p = [], f = !0;
		}, k = r(), A = pd(k), j = fd(k);
		return Object.assign(O, {
			follow: function() {
				let e = r(), t = pd(e), n = fd(e);
				(t !== A || n !== j) && (A = t, j = n, T());
			},
			place() {
				l = !1, c = "", i.reset(), s?.write.reset(), x();
			}
		});
	},
	prepare: () => rr(ld),
	anchor: wd,
	options: Td
}, 
// node_modules/@ui-sdk/core/dist/foundation/popups/presentation.js
ef, tf = () => ef ??= import("./sheet-presentation-DzMZvMUu.js"), nf = (e) => l && matchMedia(e).matches, rf = {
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
					return dn.includes(e);
				}(e) && !n() ? "attempt" : void 0);
				return !a || (a === "attempt" && e !== "focus-out" && e !== "window-blur" && (r(e, i), t.refused?.(e)), !1);
			},
			sheet: {
				dismissible: n,
				onDismissAttempt: (e) => r("swipe", e)
			}
		};
	},
	placement: Ed,
	presentation: 
	// node_modules/@ui-sdk/core/dist/foundation/popups/popup-presets.js
	function(e, t) {
		let n = e.preset.behavior === "dialog";
		return n && e.store.set({ presentation: "dialog" }), function(e, t, n, r, i) {
			let a = () => {
				let e = n(), t = e === "auto" && nf("(max-width: 640px) and (pointer: coarse)");
				return e === "sheet" || t ? "sheet" : r;
			}, o = () => e.set({ presentation: a() }), s = n();
			return s === "sheet" && o(), l && !ef && (s === "sheet" || s === "auto" && nf("(pointer: coarse)")) && (window.requestIdleCallback ?? setTimeout)(() => tf().then((e) => e.prepareVariables())), {
				open: o,
				resolve: a,
				bind(r, a) {
					let s = t();
					if (n() === "auto" && s.opener() === "initial" && e.get().open && queueMicrotask(o), e.get().presentation !== "sheet") return s.bind(r, a);
					let c, l = !1, u = () => r.hidden ||= !0, d = new MutationObserver(u), f = (e) => {
						d.disconnect(), l || (c = e());
					};
					tf().then(({ presentSheet: e }) => f(() => e(r, s, {
						...i?.sheet,
						...a
					})), () => f(() => s.bind(r, a))), u(), d.observe(r, { attributeFilter: ["hidden"] });
					let p = ol(r);
					return () => {
						l = !0, d.disconnect(), p(), c?.();
					};
				}
			};
		}(e.store, () => e.popup, () => e.rules?.presentation ? e.rules.presentation() : e.options().presentation, n ? "dialog" : "popover", t);
	}
}, 
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-listing.js
af = {}, 
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-parts.js
of = [], sf = [
	"ArrowDown",
	"ArrowUp",
	"PageDown",
	"PageUp",
	"ctrl+n",
	"ctrl+p"
], cf = (e) => tn(e) || e.readOnly, lf = (e) => ({
	"data-disabled": tn(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function uf(e, { api: t, key: n, props: r }) {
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
function df(e, { api: t, key: n, props: r }) {
	let i = uf(e, {
		api: t,
		key: n,
		props: r
	});
	return t.internal.selection.isSelected(n, r.value) && t.internal.selection.queueLabels(), i;
}
function ff({ focusOnSelfClick: e }) {
	return {
		attrs: (e) => ({
			...lf(e),
			...oc(e.open)
		}),
		bind: (t, n) => pf(t, n, { focusOnSelfClick: e })
	};
}
function pf(e, { api: t, store: n }, { focusOnSelfClick: r }) {
	let { selection: i } = t.internal, a = an(e, {
		value: () => {
			let e = i.keys();
			return n.get().multiple ? e : e[0] ?? null;
		},
		name: () => n.get().name,
		state: () => JSON.stringify(i.keys()),
		restore: t.internal.restore,
		valueMissing: () => n.get().required && i.keys().length === 0,
		message: () => vt("select"),
		anchor: t.internal.controlElement,
		focus: t.focus,
		reset: t.internal.reset,
		disabled: t.internal.setFormDisabled,
		subscribe: n.subscribe
	}), o = () => {};
	queueMicrotask(() => {
		let n = t.internal.controlElement();
		n && (o = cn(e, n));
	});
	let s = (n) => {
		n.target === e && t.focus();
	};
	return r && e.addEventListener("click", s), () => {
		a(), o(), e.removeEventListener("click", s);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/platform/announce.js
var mf = /* @__PURE__ */ r({ announce: () => _f }), hf = /* @__PURE__ */ new WeakMap(), gf = {};
function _f(e, { priority: t = "polite", doc: n = typeof document > "u" ? void 0 : document } = {}) {
	if (!e || !n?.body) return;
	let r = function(e, t) {
		let n = hf.get(e);
		n || hf.set(e, n = {});
		let r = n[t];
		if (r?.isConnected) return r;
		let i = e.createElement("div");
		return i.setAttribute("role", t === "assertive" ? "alert" : "status"), i.setAttribute("aria-live", t), i.setAttribute("aria-atomic", "true"), i.setAttribute("data-ui-sdk-announcer", t === "assertive" ? "assertive" : ""), i.style.cssText = "position:fixed;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap", e.body.append(i), n[t] = i, i;
	}(n, t);
	r.textContent = "", clearTimeout(gf[t]), gf[t] = setTimeout(() => {
		r.textContent = e;
	}, 100);
}
// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-search.js
function vf(e) {
	return e.type === "removed" ? `${e.label} removed` : e.loading ? "Loading" : e.count ? e.count === 1 ? "1 result" : `${e.count} results` : "No results";
}
function yf({ store: e, query: t, count: n, loading: r, shown: i, silent: a, announcement: o }) {
	let s, c = t(), l = r(), u = !1, d = () => {
		if (s = void 0, !i() || a() || !t().trim()) return;
		let e = {
			type: "results",
			count: n(),
			query: t(),
			loading: r()
		}, c = (o() ?? vf)(e);
		c && _f(c), u = e.loading;
	};
	e.subscribe(() => {
		let e = t(), n = r(), i = e !== c, a = l && !n && u;
		c = e, l = n, (i || a) && (clearTimeout(s), s = setTimeout(d, 500));
	});
}
function bf({ count: e, status: t, onLoadMore: n }) {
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
var xf = "\0select-all", Sf = (e) => e.startsWith(xf), 
// node_modules/@ui-sdk/core/dist/foundation/focus/press-keeps-focus.js
Cf = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"])";
function wf(e, { el: t }) {
	let n = e.target.closest(Cf);
	(!n || n.contains(t ?? null)) && e.preventDefault();
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/live.js
function Tf(e) {
	return {
		read: e,
		attach(e, t) {
			let n = `live:${e.id}`, r = () => rp(t, Ti(e), n);
			r();
			let i = na(e, r);
			return () => {
				i(), rp(t, {}, n);
			};
		}
	};
}
function Ef(e) {
	let t = /* @__PURE__ */ new WeakMap();
	return {
		names: e,
		attach: (n, r) => {
			let i = bi(n), a = t.get(r) ?? /* @__PURE__ */ new Map();
			t.set(r, a);
			for (let [e, t] of a) i[e] === void 0 && r.getAttribute(e) === t && r.removeAttribute(e);
			a.clear();
			let o = () => {
				let t = bi(n);
				for (let n of e) {
					let e = t[n];
					if (e === void 0) {
						i[n] !== void 0 && r.getAttribute(n) === i[n] && r.removeAttribute(n);
						continue;
					}
					let o = r.getAttribute(n);
					o !== e && (xi.has(n) && o !== null && o !== i[n] || (r.setAttribute(n, e), a.set(n, e)));
				}
				i = t;
			};
			return o(), na(n, o);
		}
	};
}
var ep = /* @__PURE__ */ new WeakMap(), tp = /* @__PURE__ */ new WeakMap(), np;
function rp(e, t, n = "render") {
	{
		let r = np;
		np = e;
		try {
			ip(e, t, n, !1);
		} finally {
			np = r;
		}
	}
}
function ip(e, t, n, r) {
	let i = ep.get(e) ?? {}, a = i[n] ?? /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = t.style === void 0 ? [] : function(e) {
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
		if (!xi.has(t)) continue;
		let n = e.getAttribute(t);
		d.set(t, n), n === null || n === o.get(t) || t === "aria-labelledby" && Si(n) || Object.values(i).some((e) => e.get(t) === n) || u.add(t);
	}
	for (let e of u) o.delete(e);
	for (let t of a.keys()) {
		if (o.has(t) || u.has(t) || t === "id" && l) continue;
		if (t.startsWith("style:")) {
			e.style.removeProperty(t.slice(6));
			continue;
		}
		if (!r) {
			e.removeAttribute(t), ap(e, n, t, null);
			continue;
		}
		let i = e.getAttribute(t);
		if (i !== a.get(t)) continue;
		let s = tp.get(e)?.[n]?.get(t);
		s === void 0 ? e.removeAttribute(t) : i !== s && e.setAttribute(t, s);
	}
	for (let [t, n] of s) e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
	for (let [r, i] of Object.entries(t)) {
		if (i === void 0 || !o.has(r)) continue;
		let t = r === "id" ? c : d.has(r) ? d.get(r) : e.getAttribute(r);
		t !== (a.get(r) ?? null) && ap(e, n, r, t), t !== i && (r === "value" && sp(e) && e.value !== i && (e.value = i), e.setAttribute(r, i));
	}
	i[n] = o, ep.set(e, i), r && delete tp.get(e)?.[n];
}
function ap(e, t, n, r) {
	let i = r == null || n === "id" ? void 0 : la.includes(n) ? op(r) : r;
	if (i === void 0) {
		tp.get(e)?.[t]?.delete(n);
		return;
	}
	let a = tp.get(e);
	a || tp.set(e, a = {}), (a[t] ??= /* @__PURE__ */ new Map()).set(n, i);
}
var op = (e) => e.split(/\s+/).filter((e) => e && !e.startsWith("ui-sdk-")).join(" ") || void 0, sp = (e) => e.localName === "textarea" || e.localName === "input" && e.type !== "file";
function cp({ store: e, listbox: t, selection: n, show: r, hide: i, choose: a, setValue: o, prepare: c, searchElement: l, popupKeyDown: d }) {
	let f = !1;
	function p(r) {
		let i = e.get();
		if (i.multiple || i.readOnly || tn(i)) return !1;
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
		let a = lp(t, { field: !1 });
		if (a !== void 0) return h(t, a);
		switch (t.key) {
			case "Tab": return n ? i({
				reason: "focus-out",
				event: t,
				focus: !1
			}) : d(t);
			case "Escape": return d(t);
			case "Enter":
			case " ": return _(t, r);
		}
		ms(t) && v(t, r);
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
			if (n.key === " " && t.typing() && (n.preventDefault(), p(n))) return;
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
			})) : ms(n) && n.key !== " " && (c(), p(n) && n.preventDefault());
		},
		onContentKeyDown: function(n) {
			if (n.target === l()) return function(n) {
				if (s(n)) return;
				let { highlighted: r } = e.get();
				if (n.altKey && n.key === "ArrowUp") return g(n);
				let i = lp(n, { field: !0 });
				if (i !== void 0) return h(n, i);
				switch (n.key) {
					case "Tab":
					case "Escape": return d(n);
					case "Enter": return n.preventDefault(), r === null ? void 0 : t.element(r)?.matches("a[href]") ? t.element(r)?.click() : a(r, n);
				}
			}(n);
			m(n);
		},
		pointerPress: function(n, o) {
			f = !0;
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
			}, l = u(window, "pointerup", (e) => {
				l();
				let r = e.composedPath()[0];
				if (wo(n, r) || (f = !1), !s) return;
				let i = performance.now() - c.time >= 200, o = Math.hypot(e.clientX - c.x, e.clientY - c.y) > 4;
				if (!i && !o || wo(n, r)) return;
				let u = function(e, t) {
					for (let n of Co(e)) {
						let e = n.closest?.(t);
						if (e) return e;
					}
					return null;
				}(r, "[role=\"option\"]"), d = u && t.entries().find((e) => t.element(e.key) === u);
				d && a(d.key, e);
			});
		},
		consumePressClick() {
			let e = f;
			return f = !1, e;
		}
	};
}
function lp(e, { field: t }) {
	return e.key === "PageUp" || !t && e.key === "Home" ? "first" : e.key === "PageDown" || !t && e.key === "End" ? "last" : ac(e, { apple: To ??= l && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent) });
}
// node_modules/@ui-sdk/core/dist/components/select/select-api.js
var up = (e) => (e.searchable || e.virtualFocus) && !e.focusInList, 
// node_modules/@ui-sdk/core/dist/components/select/select-parts.js
dp = (e) => uu(e.value).length > 0;
function fp(e, t) {
	return {
		open: e.open,
		disabled: tn(e) || !!t.disabled,
		readOnly: e.readOnly,
		required: e.required,
		placeholder: !dp(e)
	};
}
function pp(e, t, n, r) {
	return {
		highlighted: e.highlighted === t,
		selected: r.internal.selection.isSelected(t, n.value),
		disabled: !!n.disabled
	};
}
function mp(e, { api: t }) {
	return {
		open: e.open,
		presentation: e.presentation,
		multiple: e.multiple,
		items: t.internal.listbox.visibleData()?.list ?? of,
		status: e.status
	};
}
function hp(e, t, n) {
	if (e.labeled) return { "aria-labelledby": `${t}-label` };
	let r = e.open && e.labeled === !1 ? n.internal.triggerElement() : void 0, i = r && function(e) {
		return function(e, t) {
			for (let n of t) {
				let t = Y(n(e));
				if (t) return t;
			}
			return "";
		}(e, Cd);
	}(r) || void 0;
	return {
		"aria-labelledby": i ? void 0 : `${t}-trigger`,
		"aria-label": i
	};
}
var gp = {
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
};
// node_modules/@ui-sdk/react/dist/render-element.js
function _p(e) {
	return !!(e?.isDefaultPrevented?.() ?? e?.defaultPrevented);
}
function vp(...e) {
	let t = {};
	for (let n of e) for (let e in n) {
		let r = n[e];
		if (r === void 0) continue;
		let i = t[e];
		i === void 0 ? t[e] = r : e === "className" && i ? t.className = `${i} ${r}` : e === "style" && i ? t.style = yp(i, r) : e === "ref" && i ? t.ref = Sp(i, r) : t[e] = /^on[A-Z]/.test(e) && typeof i == "function" && typeof r == "function" ? (...e) => {
			r(...e), _p(e[0]) || i(...e);
		} : r;
	}
	return t;
}
function yp(e, t) {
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
var bp = /* @__PURE__ */ new WeakMap();
function xp(e, t) {
	if (typeof e == "function") return e(t);
	e && (e.current = t);
}
function Sp(e, t) {
	if (!e || !t) return e ?? t;
	let n = bp.get(e);
	n || bp.set(e, n = /* @__PURE__ */ new WeakMap());
	let r = n.get(t);
	return r || (r = (n) => {
		let r = [xp(e, n), xp(t, n)];
		return () => r.forEach((n, r) => typeof n == "function" ? n() : xp(r ? t : e, null));
	}, n.set(t, r)), r;
}
function Cp(e) {
	let t = e, n = t;
	for (; n?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy");) n = t = n._init(n._payload);
	return t;
}
function wp(e, t, n, r = {}) {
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
	let i = Cp(n);
	return i ? U.cloneElement(i, vp(t, i.props)) : U.createElement(e, t);
}
// node_modules/react/cjs/react-jsx-runtime.production.js
var Tp = /* @__PURE__ */ n(((e) => {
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
X = (/* @__PURE__ */ n(((e, t) => {
	t.exports = Tp();
})))(), Ep = (e, t = "") => Object.fromEntries(e.split(" ").map((e) => [e.toLowerCase(), t + e])), em = {
	class: "className",
	for: "htmlFor",
	checked: "defaultChecked",
	.../* @__PURE__ */ Ep("tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength")
}, tm = /* @__PURE__ */ new Set([
	"hidden",
	"disabled",
	"readonly",
	"required",
	"inert",
	"checked",
	"multiple"
]), nm = /* @__PURE__ */ new Map();
function rm(e) {
	let t = nm.get(e);
	if (t) return t;
	t = {};
	for (let n of e.split(";")) {
		let e = n.indexOf(":");
		if (e === -1) continue;
		let r = n.slice(0, e).trim();
		t[r.startsWith("--") ? r : r.replace(/-(\w)/g, (e, t) => t.toUpperCase())] = n.slice(e + 1).trim();
	}
	return nm.size >= 500 && nm.clear(), nm.set(e, t), t;
}
var im = /* @__PURE__ */ Object.assign(/* @__PURE__ */ Ep("Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove", "on"), {
	dblclick: "onDoubleClick",
	focusin: "onFocus",
	focusout: "onBlur",
	input: "onChange",
	submit: "onSubmit"
}), am = {
	by: "framework",
	attaches: /* @__PURE__ */ Object.keys(im)
};
function om(e, t) {
	let n = `ui-sdk-${U.useId()}`, r = (r = {}) => function(e) {
		let t = tr;
		tr = !0;
		try {
			return e();
		} finally {
			tr = t;
		}
	}(() => e({
		...t,
		...r,
		controller: void 0,
		id: n
	})), [i, a] = U.useState(() => r());
	U.useLayoutEffect(() => ir(i), [i]);
	let o = {
		...t,
		id: n
	}, s = function(e) {
		let t;
		for (let n in e) {
			let r = lm.get(e[n]);
			r && (t ??= []).push(r);
		}
		return t;
	}(t), c = i.get(), l = um(s, () => i.preview(o)), u = l && {
		options: o,
		outers: s,
		base: c,
		state: l,
		handed: !1,
		pending: /* @__PURE__ */ new Set()
	};
	U.useLayoutEffect(() => {
		{
			let e = i, t = o, n = u, r = s;
			n && (n.handed = !0);
			let a = cm;
			cm = n;
			try {
				um(r, () => e.setOptions(t));
			} finally {
				cm = a;
			}
		}
	});
	let d = U.useRef({
		mounted: 0,
		destroyed: !1
	});
	U.useEffect(() => {
		let n = d.current;
		return n.mounted++, _m.delete(i), gm?.unregister(n), n.destroyed && (n.destroyed = !1, a(r(function(e, t, n) {
			let r = xa(e).options, i = t.get(), a = {};
			for (let e in i) {
				let t = `default${e[0].toUpperCase()}${e.slice(1)}`;
				t in r && n[e] === void 0 && (a[t] = i[e]);
			}
			return a;
		}(e, i, t)))), () => {
			n.mounted--, queueMicrotask(() => {
				if (n.mounted || n.destroyed) return;
				ar(i);
				let e = () => {
					n.destroyed = !0, i.destroy();
				};
				mm.has(i) ? hm(i) ? function(e, t) {
					_m.set(e, t), vm ??= setInterval(() => {
						for (let [e, t] of _m) hm(e) || (_m.delete(e), t());
						_m.size || (clearInterval(vm), vm = void 0);
					}, 1e3);
				}(i, e) : e() : gm?.register(n, i, n);
			});
		};
	}, [i]), U.useEffect(() => function() {
		for (let e of gr) gr.delete(e), e();
	}());
	let f = U.useMemo(() => ({
		primitive: e,
		instance: i,
		get state() {
			return fm(this);
		},
		get api() {
			return i.api;
		}
	}), [i]);
	if (!u) return f;
	let p = function(e, t) {
		let n = Object.defineProperties({}, {
			...Object.getOwnPropertyDescriptors(e),
			...Object.getOwnPropertyDescriptors(t),
			state: {
				get: () => fm(n),
				enumerable: !0
			}
		}), r = sm.get(e);
		return r && sm.set(n, r), n;
	}(f, {});
	return sm.set(p, u), p;
}
var sm = /* @__PURE__ */ new WeakMap(), cm, lm = /* @__PURE__ */ new WeakMap();
function um(e, t) {
	if (!e) return t();
	let n = t;
	for (let t of e) {
		let e = n;
		n = () => pm(t, e);
	}
	return n();
}
function dm(e, t, n, r = {}) {
	let i = e.instance.part(t, n);
	return pm(e, (e) => bm(i, i.props, r, e));
}
function fm(e) {
	let { instance: t } = e, n = t.get(), r = sm.get(e);
	return !r || r.handed ? n : (r.base !== n && (r.base = n, r.state = um(r.outers, () => t.preview(r.options))), r.state ?? n);
}
function pm(e, t, n) {
	let r = fm(e);
	return r === e.instance.get() && !n ? t(r) : e.instance.view(r, () => t(r), n);
}
var mm = /* @__PURE__ */ new WeakMap(), hm = (e) => !!mm.get(e)?.isConnected, gm = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry((e) => e.destroy()), _m = /* @__PURE__ */ new Map(), vm, ym = /* @__PURE__ */ new WeakMap();
function bm(e, t, n, r) {
	{
		let t = n.id;
		!e.el && typeof t == "string" && hi(e).attrs && ma(e, t) && (mi(e).renamed = !0);
	}
	let i = {};
	for (let [t, n] of Object.entries(ra(e))) {
		let e = im[t];
		e && (i[e] = (e) => {
			n(e.nativeEvent), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
		});
	}
	return vp(i, n, function(e) {
		let t = {};
		for (let n in e) {
			let r = e[n];
			r !== void 0 && (t[em[n] ?? n] = tm.has(n) ? !0 : n === "style" ? rm(r) : r);
		}
		return t;
	}(function(e, t) {
		let n;
		for (let r in e) e[r] !== void 0 && xi.has(r) && t(r) && ((n ??= { ...e })[r] = void 0);
		return n ?? e;
	}(bi(e, t, r), (e) => n[em[e] ?? e] != null)), {
		id: n.id,
		ref: function(e) {
			let t = ym.get(e);
			if (t) return t;
			let n = ca(e, am), r = !1;
			return t = (e) => {
				if (r = !e, e) return n(e);
				queueMicrotask(() => {
					r && n(null);
				});
			}, ym.set(e, t), t;
		}(e)
	});
}
function xm(e, t, n = []) {
	let r = Object.keys(e);
	return r.length === Object.keys(t).length && r.every((r) => e[r] === t[r] || n.includes(r));
}
var Sm = /* @__PURE__ */ new WeakMap(), Cm = (e) => typeof e == "object" ? e.kind : e, wm = (e, t) => {
	if (typeof e != "object") return;
	let [n, r = t] = e.from.split(".");
	return {
		slot: n,
		prop: r
	};
}, Tm = (e) => e.replace(/(^|-)(\w)/g, (e, t, n) => n.toUpperCase());
function Em(e, t) {
	let n = {}, r = {};
	for (let i in e) (i in t ? n : r)[i] = e[i];
	return [n, r];
}
var eh = /* @__PURE__ */ new WeakMap();
function th(e) {
	let t = eh.get(e);
	return t || eh.set(e, t = {
		context: U.createContext(null),
		provides: /* @__PURE__ */ new Set(),
		keyed: /* @__PURE__ */ new Set()
	}), t;
}
function nh({ handle: e, children: t }) {
	let { context: n } = th(e.primitive), r = U.useMemo(() => ({
		handle: e,
		around: {}
	}), [e]);
	return /* @__PURE__ */ X.jsx(n.Provider, {
		value: r,
		children: t
	});
}
function rh(e) {
	return U.useContext(th(e).context)?.handle;
}
function ih(e, t, n, r = {}, i = "div") {
	let a = typeof e == "function" ? e : e.primitive, { context: o, provides: s, keyed: c } = th(a), l = U.useContext(o), u = typeof e == "function" ? l?.handle : e;
	if (!u) throw Error(`The ${a.name} ${t} part must be used inside its root.`);
	let { render: d, ...f } = r, p = U.useMemo(() => ({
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
		let { instance: i } = e, [, a] = U.useReducer((e) => e + 1, 0), o = i.part(t, n, !0), s = pm(e, (t) => ({
			handle: e,
			around: r,
			props: n,
			snapshot: Ci(o, n, t),
			read: /* @__PURE__ */ new Set(),
			attrs: bi(o, n, t),
			present: wi(o, n, t),
			version: Sa(i)
		}), r), c = new Proxy(s.snapshot, { get(e, t) {
			return typeof t == "string" && s.read.add(t), e[t];
		} }), l = U.useRef(s), u = sm.get(e);
		u && !u.handed && u.pending.add(l);
		let d = U.useCallback((e, t = !1) => {
			let n = l.current;
			pm(n.handle, (r) => {
				if (n.read.size) {
					let e = Ci(o, n.props, r);
					for (let t of n.read) if (!xr(e[t], n.snapshot[t])) return n.snapshot = e, !0;
				}
				let a = wi(o, n.props, r);
				return a === n.present ? Sa(i) === n.version && !t ? !1 : (n.version = Sa(i), a && !xm(bi(o, n.props, r), n.attrs, e ? void 0 : Ei(o))) : !0;
			}, n.around) && a();
		}, [i, o]);
		U.useLayoutEffect(() => {
			let e = o.props !== n && function(e, t) {
				for (let n in {
					...e,
					...t
				}) if ((typeof e[n] != "function" || typeof t[n] != "function") && !yr(e[n], t[n])) return !0;
				return !1;
			}(o.props, n);
			(function(e, t) {
				e.props !== t && (e.props = t, ia(e));
			})(o, n), u?.pending.delete(l), o.el && !hm(i) && mm.set(i, o.el), l.current = s, d(!0), e && Sm.get(i)?.forEach((e) => e());
		});
		let f = ea(o, n);
		return U.useLayoutEffect(() => {
			let e = () => d(!0, !0), t = Sm.get(i);
			t || Sm.set(i, t = /* @__PURE__ */ new Set()), t.add(e);
			let n = na(o, () => {
				cm?.pending.has(l) || d(!1);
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
	U.useLayoutEffect(() => () => ca(v, am)(null), [v]);
	let y = pm(u, (e) => {
		if (!wi(v, n, e)) return;
		let t = Cp(d), r = U.isValidElement(t) ? t.props.id : void 0, i = r === void 0 ? f : {
			...f,
			id: r
		};
		return bm(v, n, i, e);
	}, g.shown), b = y ? wp(i, y, d, _) : null;
	return g === l ? b : /* @__PURE__ */ X.jsx(o.Provider, {
		value: g,
		children: b
	});
}
function ah(e, t) {
	let n = xa(e), { context: r, provides: i, keyed: a } = th(e);
	for (let [e, t] of Object.entries(n.slots)) for (let n in t) {
		let r = wm(t[n], n);
		r && i.add(r.slot), Cm(t[n]) === "key" && a.add(e);
	}
	let o = Tm(e.name ?? ""), s = {};
	function c(r) {
		let [i, a] = Em(r, n.options), o = om(e, i);
		return t.root ? ih(o, "root", ...Em(a, n.slots.root ?? {}), t.root) : /* @__PURE__ */ X.jsx(nh, {
			handle: o,
			children: r.children
		});
	}
	c.displayName = o, s.Root = c;
	for (let [i, a] of Object.entries(t)) {
		if (i === "root") continue;
		let t = n.slots[i] ?? {}, c = Object.keys(t).filter((e) => Cm(t[e]) === "id"), l = Object.keys(t).find((e) => Cm(t[e]) === "key"), u = (n) => {
			let [s, d] = Em(n, t);
			n.id !== void 0 && (d.id = n.id);
			for (let e of c) {
				let t = U.useId();
				s[e] ??= t;
			}
			let f = U.useContext(r);
			l && (s.id ??= f?.handle.api?.internal.keyOf(s[l]));
			for (let e in t) {
				let n = t[e], r = wm(n, e);
				if (!r || s[e] !== void 0) continue;
				let i = f?.around[r.slot];
				if (!i && n.required) throw Error(`<${u.displayName}> must be used inside <${o}${Tm(r.slot)}>.`);
				s[e] = i?.[r.prop];
			}
			return ih(e, i, s, d, a);
		};
		u.displayName = o + Tm(i), s[Tm(i)] = u;
	}
	return s;
}
// node_modules/@ui-sdk/react/dist/button.js
function oh({ disabled: e, focusableWhenDisabled: t, type: n, pendingAnnouncement: r, debug: i, onClick: a, render: o, ...s }) {
	let c = om(yo, {
		disabled: e,
		focusableWhenDisabled: t,
		type: n,
		pendingAnnouncement: r,
		debug: i
	}), l = (e) => {
		c.api.internal.press(e.nativeEvent, (t) => a?.(e, t)), e.nativeEvent.defaultPrevented && !e.isDefaultPrevented() && e.preventDefault();
	};
	return ih(c, "root", {}, {
		...s,
		render: (e, t) => wp("button", {
			...e,
			onClick: l
		}, o, t)
	}, "button");
}
// src/components/liquid-glass/dom-snapshot.ts
var sh = [
	"TopLeft",
	"TopRight",
	"BottomRight",
	"BottomLeft"
];
function ch(e, t, n) {
	let r = e.borderRadius;
	if (r && !r.includes("%") && !r.includes(" ") && !r.includes("/")) return Math.min(parseFloat(r) || 0, t / 2, n / 2);
	let i = e.borderTopLeftRadius;
	return !i.includes("%") && !i.includes(" ") && i === e.borderTopRightRadius && i === e.borderBottomRightRadius && i === e.borderBottomLeftRadius ? Math.min(parseFloat(i) || 0, t / 2, n / 2) : sh.map((r) => {
		let [i = "0", a = i] = e[`border${r}Radius`].split(" ");
		return {
			x: Math.max(0, ph(i, t)),
			y: Math.max(0, ph(a, n))
		};
	});
}
var lh = (e) => typeof e == "number" ? e > 0 : e.some((e) => e.x > 0 && e.y > 0), uh = (e, t) => typeof e == "number" ? Math.max(0, e - t) : e.map((e) => ({
	x: Math.max(0, e.x - t),
	y: Math.max(0, e.y - t)
})), dh = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function fh(e, t) {
	let n = [], r = 0, i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "(" ? r++ : o === ")" ? r-- : o === t && r === 0 && (n.push(e.slice(i, a)), i = a + 1);
	}
	return n.push(e.slice(i)), n.map((e) => e.trim()).filter(Boolean);
}
var ph = (e, t) => e.endsWith("%") ? t * parseFloat(e) / 100 : parseFloat(e) || 0;
function mh(e, t) {
	if (!e) return t / 2;
	let n = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(e);
	return n ? t * Number(n[1]) / 100 + (n[2] === "-" ? -1 : 1) * Number(n[3]) : /^-?[\d.]/.test(e) ? ph(e, t) : e === "left" || e === "top" ? 0 : e === "right" || e === "bottom" ? t : t / 2;
}
function hh(e, t, n) {
	let [r, i, a, o] = fh(e, " ");
	return o ? [r === "right" ? t - mh(i, t) : mh(i, t), a === "bottom" ? n - mh(o, n) : mh(o, n)] : ((r === "top" || r === "bottom" || i === "left" || i === "right") && ([r, i] = [i, r]), [mh(r, t), mh(i, n)]);
}
var gh = /* @__PURE__ */ new WeakMap();
function _h(e, t = "") {
	let n = gh.get(e);
	if (n && n.key === t) return n.ok;
	let r = !1;
	try {
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d", { willReadFrequently: !0 });
		n && (n.drawImage(e, 0, 0, 1, 1), n.getImageData(0, 0, 1, 1), r = !0);
	} catch {}
	return gh.set(e, {
		key: t,
		ok: r
	}), r;
}
var vh = /* @__PURE__ */ new WeakMap();
function yh(e, t) {
	if (e.complete) return e.naturalWidth > 0;
	if (!t) return !1;
	let n = vh.get(e);
	if (!n) {
		let t = n = /* @__PURE__ */ new Set();
		vh.set(e, t), e.addEventListener("load", () => {
			vh.delete(e), t.forEach((e) => e());
		}, { once: !0 });
	}
	return n.add(t), !1;
}
var bh = (e) => {
	try {
		let t = new URL(e, location.href);
		return t.protocol === "data:" || t.protocol === "blob:" || t.origin === location.origin;
	} catch {
		return !1;
	}
}, xh = /* @__PURE__ */ new Map();
function Sh(e) {
	let t = xh.get(e);
	return t || (xh.size > 200 && xh.clear(), t = new Image(), bh(e) || (t.crossOrigin = "anonymous"), t.decoding = "async", t.src = e, xh.set(e, t)), t;
}
function Ch(e, t, n, r, i, a, o) {
	let s = o.objectFit, c = i.w, l = i.h;
	if (s !== "fill") {
		let e = Math.min(i.w / n, i.h / r), t = s === "cover" ? Math.max(i.w / n, i.h / r) : s === "none" ? 1 : s === "scale-down" ? Math.min(1, e) : e;
		c = n * t, l = r * t;
	}
	let [u, d] = hh(o.objectPosition, i.w - c, i.h - l), f = lh(a) || c > i.w + .5 || l > i.h + .5;
	f && (e.save(), e.beginPath(), e.roundRect(i.x, i.y, i.w, i.h, a), e.clip()), e.drawImage(t, i.x + u, i.y + d, c, l), f && e.restore();
}
var wh = /* @__PURE__ */ new WeakMap(), Th = !1;
function Eh(e, t) {
	let n = [];
	for (let r of e) {
		let e = fh(r, " "), i = [];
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
function eg(e, t) {
	let n = /^url\((['"]?)(.*)\1\)$/.exec(e);
	if (n) return {
		kind: "url",
		src: n[2]
	};
	let r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(e);
	if (!r) return null;
	let i = !!r[1], a = fh(r[3], ","), o = a[0] ?? "", s = o.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), c = s === "" && o !== "";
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
		let o = Eh(r ? a.slice(1) : a, t);
		return o && {
			kind: "linear",
			repeating: i,
			stops: o,
			angle: e,
			corner: n
		};
	}
	let l = c || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(s), [u = "", d = "center"] = l ? s.split(/\s*\bat\s+/) : [], f = u.match(/-?[\d.]+(px|%)/g) ?? [], p = Eh(l ? a.slice(1) : a, t);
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
var tg = /* @__PURE__ */ new Map();
function ng(e) {
	let t = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(e);
	if (t) return `rgba(${t[1]}, ${t[2]}, ${t[3]}, 0)`;
	let n = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(e);
	return n ? `${n[1]} / 0)` : e;
}
function rg(e, t, n, r = 1) {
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
		let r = i[n], o = e[n - 1], s = e[n + 1], c = !dh(t.color), l = c && !!o && dh(o.color), u = c && !!s && dh(s.color);
		l && a.push([r, ng(o.color)]), u && a.push([r, ng(s.color)]), !l && !u && a.push([r, t.color]);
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
function ig(e, t, n, r) {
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
		let a = Math.sin(i), o = Math.cos(i), s = Math.abs(n * a) + Math.abs(r * o), c = rg(t.stops, s, t.repeating);
		if (!c) return;
		let l = (e) => n / 2 + a * s * (e - .5), u = (e) => r / 2 - o * s * (e - .5), d = e.createLinearGradient(l(c.from), u(c.from), l(c.to), u(c.to));
		for (let [e, t] of c.stops) d.addColorStop(e, t);
		e.fillStyle = d, e.fillRect(0, 0, n, r);
		return;
	}
	let [i, a] = hh(t.at, n, r), o = [Math.abs(i), Math.abs(n - i)], s = [Math.abs(a), Math.abs(r - a)], c = t.extent.startsWith("closest") ? Math.min : Math.max, l = c(...o), u = c(...s);
	if (t.size.length ? (l = ph(t.size[0], n), u = t.size[1] ? ph(t.size[1], r) : l) : t.circle ? l = u = t.extent.endsWith("corner") ? Math.hypot(l, u) : c(l, u) : t.extent.endsWith("corner") && (l *= Math.SQRT2, u *= Math.SQRT2), l < .01 || u < .01) return;
	let d = rg(t.stops, l, t.repeating, Math.hypot(Math.max(...o) / l, Math.max(...s) / u));
	if (!d) return;
	let f = Math.max(0, l * d.from), p = e.createRadialGradient(0, 0, f, 0, 0, Math.max(l * d.to, f + .001));
	for (let [e, t] of d.stops) p.addColorStop(e, t);
	e.save(), e.translate(i, a), e.scale(1, u / l), e.fillStyle = p, e.fillRect(-i, -a * l / u, n, r * l / u), e.restore();
}
function ag(e, t, n, r, i, a, o, s) {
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
var og;
function sg(e, t) {
	let n = e.maskImage || e.webkitMaskImage;
	if (!n || n === "none" || !n.includes("gradient(") || fh(n, ",").length !== 1) return null;
	let r = e.maskSize || "auto", i = e.maskPosition || "0% 0%";
	if (r !== "auto" && r !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(i)) return null;
	let a = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(n) ? t.w : t.h, o = n.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g, (e, t, n, r) => `${a * Number(t) / 100 + (n === "-" ? -1 : 1) * Number(r)}px`);
	if (o.includes("calc(")) return null;
	let s = eg(o, e.color);
	return s && s.kind !== "url" ? s : null;
}
var cg = [], lg = 0;
function ug(e, t, n, r) {
	let i = e.getTransform(), a = Math.max(0, Math.floor(t.x * i.a + i.e)), o = Math.max(0, Math.floor(t.y * i.d + i.f)), s = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * i.a + i.e)) - a, c = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * i.d + i.f)) - o;
	if (s < 1 || c < 1) return;
	let l = cg[lg] ??= [document.createElement("canvas"), document.createElement("canvas")], [u, d] = l.map((e) => (e.width = s, e.height = c, e.getContext("2d")));
	if (!u || !d) return void r();
	u.drawImage(e.canvas, a, o, s, c, 0, 0, s, c), e.save(), e.beginPath(), e.rect(t.x, t.y, t.w, t.h), e.clip(), lg++;
	try {
		r();
	} finally {
		lg--, e.restore();
	}
	d.drawImage(e.canvas, a, o, s, c, 0, 0, s, c);
	try {
		for (let [e, r] of [[u, "destination-out"], [d, "destination-in"]]) e.globalCompositeOperation = r, e.setTransform(i.a, 0, 0, i.d, i.e - a + t.x * i.a, i.f - o + t.y * i.d), ig(e, n, t.w, t.h), e.setTransform(1, 0, 0, 1, 0, 0), e.globalCompositeOperation = "source-over";
	} catch {
		return;
	}
	e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.filter = "none", e.clearRect(a, o, s, c), e.drawImage(l[0], a, o), e.globalCompositeOperation = "lighter", e.drawImage(l[1], a, o), e.restore();
}
function dg(e, t) {
	let n = e.position !== "static", r = (n || t) && e.zIndex !== "auto" && parseInt(e.zIndex, 10) || 0;
	return r ? [r < 0 ? 0 : 3, r] : [n || e.opacity !== "1" || e.transform !== "none" || e.filter !== "none" || e.isolation === "isolate" || (e.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
var fg = [
	"Top",
	"Right",
	"Bottom",
	"Left"
], pg = (e, t) => [2 * e[0] - t[0], 2 * e[1] - t[1]], mg = (e) => e.width <= 0 || e.height <= 0 || e.width <= 1 && e.height <= 1, hg;
function gg(e, t, n) {
	let { origin: r, region: i, pinnedIn: a, skip: o, onStale: s, cacheKey: c = document.documentElement.className, found: l } = n, u = r.left, d = r.top, f = [], p = (e) => !i || e.right > i.left && e.left < i.right && e.bottom > i.top && e.top < i.bottom, m = function(e) {
		if (hg?.of === e) return hg.is;
		let t;
		try {
			t = Intl.getCanonicalLocales(e)[0];
		} catch {}
		return hg = {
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
				if (o !== "fixed" && o !== "sticky" && n.display !== "contents" && (a = e.getBoundingClientRect(), mg(a) || !p(a))) continue;
				let [s, c] = dg(n, t);
				r.push({
					node: e,
					childStyle: n,
					layer: s,
					z: c,
					rect: a
				});
			}
			r.sort((e, t) => e.layer - t.layer || e.z - t.z);
			for (let { node: t, childStyle: n, rect: i } of r) n ? g(t, _, !1, n, i) : t.nodeType === Node.TEXT_NODE && (e.globalAlpha = _, ag(e, t, a, u, d, m, p, h));
		};
		if (c === "contents") {
			b();
			return;
		}
		let x = s ?? n.getBoundingClientRect();
		if (mg(x) || !p(x)) return;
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
			let t = sg(a, S);
			t ? ug(e, S, t, () => v(n, a, x, S, _, b, c === "inline")) : v(n, a, x, S, _, b, c === "inline");
		} finally {
			C && e.restore();
		}
	}, _ = (t, n, r) => {
		let a = t.backgroundClip !== "text", o = a ? t.backgroundColor : "";
		if (a && dh(o) && (e.beginPath(), e.roundRect(n.x, n.y, n.w, n.h, r()), e.fillStyle = o, e.fill()), a && t.backgroundImage !== "none") {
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
					let t = e.backgroundImage, n = /currentcolor/i.test(t) ? `${t}|${e.color}` : t, r = tg.get(n);
					return r || (tg.size > 300 && tg.clear(), r = fh(t, ",").map((t) => eg(t, e.color)), tg.set(n, r)), r;
				}(t), o = fh(t.backgroundSize, ","), s = fh(t.backgroundPosition, ","), c = fh(t.backgroundRepeat, ",");
				for (let t = a.length - 1; t >= 0; t--) {
					let l = a[t];
					if (!l) continue;
					let u = null, d = n.w, f = n.h;
					if (l.kind === "url") {
						if (u = Sh(l.src), !yh(u, i) || !_h(u)) continue;
						d = u.naturalWidth, f = u.naturalHeight;
					}
					let p = o[t % o.length] ?? "auto";
					if (p === "cover" || p === "contain") {
						let e = (p === "cover" ? Math.max : Math.min)(n.w / d, n.h / f);
						d *= e, f *= e;
					} else {
						let [e = "auto", t = "auto"] = fh(p, " "), r = d / f;
						e !== "auto" && (d = ph(e, n.w)), t !== "auto" && (f = ph(t, n.h)), u && e !== "auto" && t === "auto" && (f = d / r), u && e === "auto" && t !== "auto" && (d = f * r);
					}
					if (!(d >= .5 && f >= .5)) continue;
					let [m, h] = hh(s[t % s.length] ?? "0% 0%", n.w - d, n.h - f), g = c[t % c.length] ?? "repeat", [_, v = _] = g.split(" "), y = g !== "repeat-y" && _ !== "no-repeat", b = g !== "repeat-x" && v !== "no-repeat", x = n.x + m, S = n.y + h, C = y ? Math.floor((r.x - x) / d) : 0, w = y ? Math.floor((r.x + r.w - x - .01) / d) : 0, T = b ? Math.floor((r.y - S) / f) : 0, E = b ? Math.floor((r.y + r.h - S - .01) / f) : 0;
					if (!((w - C + 1) * (E - T + 1) > 400)) try {
						for (let t = T; t <= E; t++) for (let n = C; n <= w; n++) e.save(), e.translate(x + n * d, S + t * f), u ? e.drawImage(u, 0, 0, d, f) : ig(e, l, d, f), e.restore();
					} catch {
						e.restore();
					}
				}
			}(e, t, o, a, s), e.restore();
		}
		if (t.borderWidth !== "0px") {
			let i = fg.map((e) => ({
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
				if (!(!(t > 0) || i === "none" || !dh(a) || l && o > 0)) {
					if (e.save(), e.beginPath(), l) e.roundRect(n.x + t / 2, n.y + t / 2, n.w - t, n.h - t, uh(r(), t / 2));
					else {
						let [t, i, a, s] = [
							u[o],
							u[(o + 1) % 4],
							d[(o + 1) % 4],
							d[o]
						];
						lh(r()) && (e.roundRect(n.x, n.y, n.w, n.h, r()), e.clip(), e.beginPath());
						for (let [n, r] of [
							pg(t, s),
							pg(i, a),
							pg(a, i),
							pg(s, t)
						]) e.lineTo(n, r);
						e.clip(), e.beginPath();
						let c = [(t[0] + s[0]) / 2, (t[1] + s[1]) / 2], l = [(i[0] + a[0]) / 2, (i[1] + a[1]) / 2];
						e.moveTo(...pg(c, l)), e.lineTo(...pg(l, c));
					}
					e.lineWidth = t, e.strokeStyle = a, e.setLineDash(i === "dashed" ? [4, 3] : []), e.stroke(), e.restore();
				}
			});
		}
	}, v = (n, r, i, a, o, l, f) => {
		let p, m = () => p ??= ch(r, i.width, i.height), h = /blur\(([\d.]+)px\)/.exec(r.backdropFilter);
		h && function(e, t, n, r) {
			let i = e.getTransform(), a = i.a, o = i.d, s = Math.max(0, Math.floor(t.x * a + i.e)), c = Math.max(0, Math.floor(t.y * o + i.f)), l = Math.min(e.canvas.width, Math.ceil((t.x + t.w) * a + i.e)) - s, u = Math.min(e.canvas.height, Math.ceil((t.y + t.h) * o + i.f)) - c;
			if (l < 1 || u < 1) return;
			let d = Math.ceil(r * a * 3);
			og ??= document.createElement("canvas"), og.width = l + 2 * d, og.height = u + 2 * d;
			let f = og.getContext("2d");
			f && (f.imageSmoothingEnabled = !1, f.drawImage(e.canvas, s, c, l, u, d, d, l, u), f.drawImage(og, d, d, 1, u, 0, d, d, u), f.drawImage(og, d + l - 1, d, 1, u, d + l, d, d, u), f.drawImage(og, 0, d, l + 2 * d, 1, 0, 0, l + 2 * d, d), f.drawImage(og, 0, d + u - 1, l + 2 * d, 1, 0, d + u, l + 2 * d, d), e.save(), e.beginPath(), e.roundRect(t.x, t.y, t.w, t.h, n), e.clip(), e.setTransform(1, 0, 0, 1, 0, 0), e.globalAlpha = 1, e.clearRect(s, c, l, u), e.filter = `blur(${r * a}px)`, e.drawImage(og, s - d, c - d), e.restore());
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
				_(r, s, () => c ??= ch(r, s.w, s.h)), e.restore();
			}
		} else _(r, a, m);
		if (n instanceof SVGSVGElement) {
			(function(e, t, n, r, i, a) {
				if (Th) return;
				let o = `${n}|${a}|${Math.round(r.w)}x${Math.round(r.h)}`, s = wh.get(t);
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
					}, wh.set(t, s);
				}
				yh(s.image, i) && (_h(s.image) ? e.drawImage(s.image, r.x, r.y, r.w, r.h) : Th = !0);
			})(e, n, r.color, a, s, c);
			return;
		}
		if (n instanceof HTMLCanvasElement) {
			n.width && n.height && _h(n) && e.drawImage(n, a.x, a.y, a.w, a.h);
			return;
		}
		if (n instanceof HTMLImageElement) {
			let t = n.currentSrc || n.src;
			if (!t) return;
			let i = n.complete && n.naturalWidth && _h(n, t) ? n : Sh(t);
			yh(i, s) && _h(i, t) && Ch(e, i, i.naturalWidth, i.naturalHeight, a, m(), r);
			return;
		}
		if (n instanceof HTMLVideoElement) {
			n.readyState >= 2 && n.videoWidth && _h(n, n.currentSrc) && Ch(e, n, n.videoWidth, n.videoHeight, a, m(), r);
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
function _g(e, t, n, r, i) {
	gg(e, t, {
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
var vg = /* @__PURE__ */ new WeakMap(), yg = {
	x: 24,
	y: 20
}, bg = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
}, xg = {
	after: 120,
	apart: 50
}, Sg = 0, Cg = 0;
function wg(e, t) {
	let n = () => {
		let r = Math.max(Sg, Cg + xg.after) - performance.now();
		if (r > 0) return e(window.setTimeout(n, r));
		Sg = performance.now() + xg.apart, e(0), t();
	};
	e(window.setTimeout(n, xg.after));
}
var Tg = `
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
function Eg(e, t) {
	if (Object.is(e, t)) return !0;
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => Eg(e, t[n]));
	if (!U.isValidElement(e) || !U.isValidElement(t) || e.type !== t.type || e.key !== t.key) return !1;
	let n = e.props, r = t.props;
	for (let e of /* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])) {
		let t = n[e], i = r[e];
		if (e === "children") {
			if (!Eg(t, i)) return !1;
		} else if ((e === "icon" || (typeof t != "object" || !t) && typeof t != "function" || (typeof i != "object" || !i) && typeof i != "function") && !Object.is(t, i) && (typeof t != "function" || typeof i != "function")) return !1;
	}
	return !0;
}
function e_({ children: e }) {
	let [t, n] = U.useState({
		look: e,
		turn: 0
	}), r = Array.isArray(e);
	if (!r && !Eg(t.look, e) && n({
		look: e,
		turn: t.turn + 1
	}), r) return /* @__PURE__ */ X.jsx(X.Fragment, { children: e.map((e, t) => /* @__PURE__ */ X.jsx(e_, { children: e }, t)) });
	if (t.turn === 0 || e == null || typeof e == "boolean") return /* @__PURE__ */ X.jsx(X.Fragment, { children: e });
	if (typeof e == "string" || typeof e == "number") {
		let n = String(e);
		return /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx("span", {
			"aria-hidden": !0,
			children: Array.from(n, (e, t) => /* @__PURE__ */ X.jsx("span", {
				"data-glass-letter": "",
				style: { "--glass-c": t },
				children: e
			}, t))
		}, t.turn), /* @__PURE__ */ X.jsx("span", {
			className: "sr-only",
			children: n
		})] });
	}
	return /* @__PURE__ */ X.jsx("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children: e
	}, t.turn);
}
var t_ = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function n_({ word: e, shown: t, keep: n = !1, children: r }) {
	let i = U.useRef(null), a = U.useRef(null), [o, s] = U.useState();
	if (U.useLayoutEffect(() => {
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
		return /* @__PURE__ */ X.jsxs("span", {
			className: "inline-flex items-center",
			children: [r, /* @__PURE__ */ X.jsx("span", {
				"aria-hidden": !t,
				className: `block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity] ${t_}`,
				style: o ? {
					width: `calc(${o.word}px * ${n})`,
					opacity: n
				} : {
					maxWidth: `calc(999px * ${n})`,
					opacity: n
				},
				children: /* @__PURE__ */ X.jsx("span", {
					ref: i,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: e
				})
			})]
		});
	}
	let c = o || t ? "" : "w-0", l = `col-start-1 row-start-1 transition-opacity ${t_}`;
	return /* @__PURE__ */ X.jsxs("span", {
		className: `relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width] ${t_}`,
		style: { width: o && (t ? o.word : o.icon) },
		children: [/* @__PURE__ */ X.jsx("span", {
			"aria-hidden": !t,
			className: `block ${l} ${c}`,
			style: { opacity: +!!t },
			children: /* @__PURE__ */ X.jsx("span", {
				ref: i,
				className: "block w-max whitespace-nowrap",
				children: e
			})
		}), /* @__PURE__ */ X.jsx("span", {
			ref: a,
			"aria-hidden": t,
			className: `flex w-max items-center justify-self-start ${l}`,
			style: { opacity: +!t },
			children: r
		})]
	});
}
var r_ = /* @__PURE__ */ new WeakSet();
function i_() {
	return /* @__PURE__ */ X.jsx("style", {
		href: "liquid-glass",
		precedence: "default",
		children: Tg
	});
}
function a_({ material: e = "clear", droplet: t = "none", tint: n = .6, blur: r = 0, backdrop: i, live: a = !1, slack: o = 0, except: s, trigger: c, disabled: l = !1, swell: u = !0, pulse: d, pulseHold: f, pull: g = !0, restHeight: v, optics: b }) {
	let C = U.useRef(null), w = U.useRef(t);
	w.current = t;
	let T = Math.max(0, typeof o == "number" ? o : o.x ?? 0), E = Math.max(0, typeof o == "number" ? o : o.y ?? 0), O = typeof o == "object" && !!o.fixedWidth, k = U.useRef({
		tint: n,
		blur: r,
		optics: b,
		restHeight: v
	});
	k.current = {
		tint: n,
		blur: r,
		optics: b,
		restHeight: v
	};
	let j = U.useRef(null);
	U.useEffect(() => j.current?.(), [
		t,
		n,
		r,
		b,
		v
	]);
	let N = U.useRef(null), I = U.useRef(f);
	I.current = f;
	let L = U.useRef(null), R = U.useRef(t);
	U.useEffect(() => {
		let e = R.current;
		R.current = t, e !== t && e !== "none" && t !== "none" && L.current?.();
	}, [t]);
	let ee = U.useRef(d);
	return U.useEffect(() => {
		Object.is(ee.current, d) || (ee.current = d, N.current?.());
	}, [d]), U.useEffect(() => {
		let t = C.current, n = t?.parentElement, r = t?.getContext("2d"), o = l ? null : h();
		if (!t || !n || !r || !o) return;
		let d = e === "clear", f = 0, v = 0, b = !1, R = null, ee = null, te = [
			1,
			1,
			1
		], z = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]], B = null, ne = 1, re = null, ie = !1, V = 1, ae = !1, oe = !1, se = !1, ce = !1, le = !1, H = {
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
		}, U = {
			x: 0,
			v: 0
		}, ue = {
			x: 0,
			v: 0
		}, de = {
			x: 0,
			v: 0
		}, fe = {
			x: 1,
			v: 0
		}, pe = {
			x: 0,
			v: 0
		}, me = [], he = [], ge = (e, t, n, r) => {
			let i = `${t.toFixed(1)}|${n.toFixed(3)}|${r.toFixed(3)}`;
			if (he[e] === i) return;
			he[e] = i;
			let a = me[e].el.style;
			a.setProperty("--glass-drop-x", `${t.toFixed(1)}px`), a.setProperty("--glass-drop-size", n.toFixed(3)), a.setProperty("--glass-drop-out", r.toFixed(3));
		}, _e = 0, W = 0, ve = 0, ye = 0, be = [], xe = 0, Se = 0, G = 0, Ce = !1, we = () => {
			Ce = !1, ce ? (ue.v += yg.x, de.v += yg.y) : G = .16;
		}, Te = 0, Ee = 0, et = "", tt = "", nt = "", rt = (e) => {
			et !== e && (et = e, e ? n.style.setProperty("--glass-bend", e) : n.style.removeProperty("--glass-bend"));
		}, it = () => 1 + 12 / Math.max(f, 1), K = {
			canvas: t,
			ctx: r,
			dirty: !0,
			visible: !1,
			button: u,
			pull: g && u,
			grow: 1,
			step: (e, t) => {
				if (t) {
					U.x = ue.x = de.x = U.v = ue.v = de.v = 0, pe.x = b && w.current === "apart" ? 1 : 0, pe.v = 0;
					for (let e of be) e.x = pe.x, e.v = 0;
					return xe = +!pe.x, Ee = +!!ce, Se = G = Te = 0, Ce = !1, rt(""), fe.x = 1, K.grow = 1, V !== 1 && (K.dirty = !0), V = 1, !1;
				}
				let n = Se > 0;
				Se = Math.max(0, Se - e);
				let r = G > 0;
				G = Math.max(0, G - e);
				let i = ce || n || r ? 1 : 0, o = se || u && K.held === !0 || n, s = o ? Math.min(1.08, it()) : i ? Math.min(1.04, it()) : 1, c = m(U, +!!o, D.press, e), l = m(ue, i, D.hoverX, e), p = m(de, i, D.hoverY, e), h = m(fe, s, D.press, e), g = w.current === "apart" && K.visible && !se, _ = me.length > 0, y = b ? m(pe, +!!g, _ ? g ? D.budBody : D.budIn : g ? D.dropletOut : D.dropletIn, e) : !1;
				ye = _ && g ? ye + e : 0;
				for (let t = 0; t < me.length; t++) {
					let n = g && ye >= A.wait + (t ? A.lead + (t - 1) * A.stagger : 0);
					(m(be[t] ??= {
						x: 0,
						v: 0
					}, +!!n, n ? D.budOut : D.budIn, e) || g && !n) && (y = !0);
				}
				xe = S(xe + (g ? -1 : 1) * e * 12), Ce && (g || pe.x < .15) && we(), Te = S(Te + (+!!n - Te) * Math.min(1, e * (n ? bg.in : bg.out))), !n && Te < .004 && (Te = 0), Ee = S(Ee + (i - Ee) * Math.min(1, e * (i > Ee ? bg.even : bg.back)));
				let x = Te * bg.amount * 2 * .08;
				rt(Te ? `${(1 + x * (ue.x - Ee) * v / Math.max(f, 1)).toFixed(4)} ${(1 + x * (de.x - Ee)).toFixed(4)}` : ""), K.grow = fe.x;
				let C = 1 - V > .004;
				return V = C ? V + (1 - V) * Math.min(1, e * 14) : 1, c || l || p || h || y || n || r || Ce || Te > 0 || C || d && a && K.visible;
			},
			lens: (e) => {
				if (e) {
					f = n.offsetWidth, v = n.offsetHeight;
					let e = getComputedStyle(n), t = (e) => e.endsWith("%") ? Math.min(f, v) * parseFloat(e) / 100 : parseFloat(e) || 0, r = t(e.borderTopLeftRadius);
					R = r >= Math.min(f, v) / 2 - .5 ? null : r;
					let i = [
						r,
						t(e.borderTopRightRadius),
						t(e.borderBottomRightRadius),
						t(e.borderBottomLeftRadius)
					];
					ee = R !== null && i.some((e) => Math.abs(e - r) > .01) ? i : null;
					let a = b, s = w.current === "none" ? [] : [...n.children].filter((e) => e.hasAttribute("data-glass-drop"));
					b = s.length > 0;
					let c = s.length === 1 ? s[0].dataset.glassDrop : "", l = c === "above" || c === "beside";
					me = s.length > 1 || l ? s.map((e) => ({
						x: e.offsetLeft + n.clientLeft + e.offsetWidth / 2 - f / 2,
						y: e.offsetTop + n.clientTop + e.offsetHeight / 2 - v / 2,
						r: e.offsetWidth / 2,
						el: e
					})).sort((e, t) => e.x - t.x).slice(0, 4) : [], he.length = 0, _e = me.length > 1 ? Math.max(0, f / 2 - (me[0].x - me[0].r - Math.max(0, me[1].x - me[1].r - me[0].x - me[0].r))) : 0, W = c === "above" ? Math.max(0, -v / 2 - (me[0].y - me[0].r)) : 0, ve = c === "beside" ? me[0].x < 0 ? -Math.max(0, -f / 2 - (me[0].x - me[0].r)) : Math.max(0, me[0].x + me[0].r - f / 2) : 0, b !== a && o.wake();
					let u = o.resolveColor(p(n.parentElement));
					if (te = [
						u[0],
						u[1],
						u[2]
					], d) {
						let e = k.current.optics, t = .2126 * te[0] + .7152 * te[1] + .0722 * te[2], r = e?.tintColor || getComputedStyle(n).getPropertyValue("--glass-tint").trim() || (t > .5 ? "" : e?.dark?.tintColor ?? ""), i = r ? o.resolveColor(r) : null, a = i ? [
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
						n.dataset.glassTone !== s && (n.dataset.glassTone = s), ie = s === "dark", z = [a, a];
						let c = ie ? {
							...e,
							...e?.dark
						} : e, l = c?.borderColor && (c.borderAlpha ?? 0) > 0 ? o.resolveColor(c.borderColor) : null;
						B = l ? [[
							l[0],
							l[1],
							l[2]
						], [
							l[0],
							l[1],
							l[2]
						]] : null, ne = l ? S((c?.borderAlpha ?? 0) * l[3]) : 1;
						let u = (c?.outlineAlpha ?? 0) > 0 ? o.resolveColor(c?.outlineColor || "#000000") : null;
						re = u ? {
							color: [
								u[0],
								u[1],
								u[2]
							],
							alpha: S((c?.outlineAlpha ?? 0) * u[3])
						} : null, V = 1, oe = !0;
					} else {
						let e = "glassReady" in n.dataset, t = n.style.transition;
						n.style.transition = "none", e && delete n.dataset.glassReady;
						let r = getComputedStyle(n), i = o.resolveColor(r.backgroundColor), a = r.borderTopStyle === "solid" && parseFloat(r.borderTopWidth) || 0, s = o.resolveColor(r.borderTopColor), c = r.backgroundImage !== "none" || r.borderTopStyle !== "solid" && r.borderTopStyle !== "none";
						e && (n.dataset.glassReady = "", getComputedStyle(n).backgroundColor), n.style.transition = t;
						let l = F(te, [
							i[0],
							i[1],
							i[2]
						], i[3]), u = a > 0 && s[3] > .02 ? F(l, [
							s[0],
							s[1],
							s[2]
						], s[3]) : null;
						ae = c || i[3] < .02 && !u;
						let d = oe ? F(z[0], z[1], V) : l, f = oe && B ? F(B[0], B[1], V) : u ?? l, p = oe && (d.some((e, t) => Math.abs(e - l[t]) > .004) || !!B != !!u);
						z = [d, l], B = u ? [f, u] : null, V = +!p, oe = !0, p && o.wake();
					}
				}
				if (f < 2 || v < 2) return null;
				if (ae) return le && (le = !1, delete n.dataset.glassReady), null;
				let r = S(U.x, -.12, 1.15), c = Math.max(.5, fe.x), l = M(1, Math.min(1.08, it()), r) / c, m = v * .08 / c, h = me.length > 0, g = b ? S(pe.x, 0, h ? 1.2 : 1.06) : 0, C = h ? _e * g : v * 1.25 * g, D = W * (1 - g), j = Math.abs(ve) * (1 - g), N = Math.sign(ve), I = Math.max(1, k.current.restHeight ?? v), L = v / 2 * l + m * de.x, se = (f / 2 - v / 2) * l + m * M(ue.x - de.x, ue.x * .5, P(0, .15, g)), ce = h ? Math.ceil((me[me.length - 1].x - (f / 2 - _e)) * A.overshoot) + 2 : 0, ye = Math.max(f / 2 * l + m * ue.x, !h && g > .001 ? se + L : 0), Se = K.pulled?.sx ?? 1, G = K.pulled?.sy ?? 1, Ce = Se === 1 && G === 1 ? 0 : Math.max(f, v) <= y.smallUntil ? y.smallStretchMax : y.stretchMax, we = u ? Math.ceil(x(v) / 4) + 3 : 0, Te = k.current.optics, Ee = (Te?.shadow ?? 1) > 0, et = (u ? 34 : 20.4) * Math.max(.05, Te?.shadowSoftness ?? 1) * 1.5, rt = ((u ? 22 : 11) * Math.max(0, Te?.shadowOffset ?? 1) * 1.6 + et) / 120, at = Ee && (Te?.shadowSoftness ?? 1) > 1 ? Math.ceil(I * et / 120) + 8 : 0, st = Te?.bendMode === "bezel" ? Te.bendDepth === void 0 ? Math.min(.3 * Math.min(f, v), 36) : S(Te.bendDepth) * Math.min(f, v) / 2 : 0, ct = st > 0 ? {
					depth: st,
					bend: (Te?.refraction ?? 2) * .5 * st,
					zoom: Te?.zoom,
					split: .2 * Math.max(0, Te?.dispersion ?? .6),
					shine: Te?.rimShine
				} : void 0, lt = ct && ct.bend < 0 ? Math.ceil(-ct.bend) + 2 : 0, ut = (e) => Math.max(8, Math.ceil(ye * (1 + e) - f / 2 + 2), we, ce, at, lt, ve ? Math.ceil(Math.abs(ve)) + 10 : 0), dt = (e) => Math.max(10, Math.ceil(L * (1 + e) - v / 2 + 2), we, Math.ceil(at / 3), lt, W ? Math.ceil(W) + 10 : 0), ft = ut(Ce), pt = dt(Ce), mt = Math.max(Ee ? Math.round(I * Math.max(.8, rt + .08) + 4) + (at ? 8 : 0) : pt, lt), q = pt + (T > 0 || E > 0 ? (24 - (Math.ceil(v) + pt + mt) % 24) % 24 : 0), ht = Ce ? {
					x: ft - ut(0),
					top: pt - dt(0)
				} : void 0, gt = T > 0 && !O ? (128 - (Math.ceil(f) + 2 * ft) % 128) % 128 : 0, _t = `${ft + f / 2}px ${q + v / 2}px`, vt = Se === 1 && G === 1 ? "" : `${(1 / Se).toFixed(6)} ${(1 / G).toFixed(6)}`;
				(vt !== tt || vt && _t !== nt) && (t.style.transformOrigin = nt = _t, t.style.scale = tt = vt);
				let yt = n.getBoundingClientRect(), bt = S(U.x), xt = I / 120, St = M(50.4, 62, bt), Ct = R === null ? 999 : R * (L / (v / 2)), wt = ee ? ee.map((e) => e * (L / (v / 2))) : void 0, { tint: Tt, blur: Et, optics: J } = k.current, en = Math.max(S(J?.light ?? 1, 0, 3), 1e-4), tn = v * .34 * G * P(0, .15, g) * (1 - P(.8, 1, g)), nn = Math.hypot(L * G, C * l * Se / 2) - L * G, rn = h ? me.flatMap((e, t) => {
					let n = Math.min(be[t]?.x ?? 0, 1 + A.overshoot), r = M(A.seed, 1, P(0, Math.min(1, A.grown + t * A.grownStep), n)), i = M(M(me[0].x, e.x, S(A.from)), e.x, n);
					if (ge(t, i - e.x, r, S(n)), n <= .001) return [];
					let a = I * A.softness * P(0, .15, n) * (1 - P(.8, 1, n));
					return [{
						x: i,
						y: e.y + D / 2,
						r: e.r * r,
						k: a * (1 - .6 * xe)
					}];
				}) : void 0;
				return {
					left: -ft - n.clientLeft,
					top: -q - n.clientTop,
					width: f + 2 * ft + gt,
					height: v + q + mt,
					room: ht,
					unit: xt,
					cx: ft + f / 2,
					cy: q + v / 2 - D / 2,
					hx: ((f / 2 - C / 2) * l + m * ue.x) * Se + j / 2,
					hy: L * G + D / 2,
					radius: Ct,
					corners: wt,
					bodyX: -C / 2 * l * Se + N * j / 2,
					droplets: rn,
					droplet: !h && g > .001 ? {
						x: se * Se,
						r: L * G,
						k: M(tn, Math.min(tn, 4 * nn), xe)
					} : void 0,
					bevel: (R === null ? St : Math.min(St, Ct / xt * 1.2)) * Math.max(.05, J?.bevel ?? 1),
					band: R === null || b ? void 0 : St * .35 * Math.max(.05, J?.bendDepth ?? 1),
					shadow: .12 * M(.55, 1, bt) * Math.max(0, J?.shadow ?? 1) / en,
					shadowSoftness: 34 * M(.6, 1, bt) * Math.max(.05, J?.shadowSoftness ?? 1),
					shadowOffset: 22 * M(.5, 1, bt) * Math.max(0, J?.shadowOffset ?? 1),
					shadowFlush: J?.shadowFlush,
					strength: en,
					tune: J && {
						rim: J.rim,
						rimWidth: J.rimWidth,
						fresnel: J.fresnel,
						inner: J.inner,
						reflection: J.reflection,
						caustic: J.caustic,
						mirror: J.mirror,
						bendCurve: J.bendCurve,
						bendDepth: J.bendDepth,
						saturation: J.saturation,
						frostEdge: J.frostEdge
					},
					color: F(z[0], z[1], V),
					border: B ? F(B[0], B[1], V) : void 0,
					borderAlpha: d ? ne : void 0,
					borderWidth: d ? J?.borderWidth : void 0,
					outline: d && re ? {
						...re,
						width: Math.max(0, J?.outlineWidth ?? 1)
					} : void 0,
					surface: te,
					edgeClear: .2,
					cursorLight: J?.cursorLight ?? !0,
					pointerLight: !0,
					reflection: d ? {
						height: I,
						live: a,
						paint: (e, t) => {
							let r = n.getBoundingClientRect(), a = {
								left: r.left + (r.width - f) / 2 - ft,
								top: r.top + (r.height - v) / 2 - q,
								width: f + 2 * ft + gt,
								height: v + q + mt
							};
							_g(e, (i ? n.closest(i) : null) ?? document.body, a, t, {
								skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!s && e.matches(s),
								onStale: ot
							});
						}
					} : void 0,
					refraction: d ? {
						paint: (e) => {
							e.translate(ft, q);
							let t = _(te), r = t !== H.fill;
							H.fill = t, e.fillStyle = t, e.fillRect(-ft, -q, f + 2 * ft + gt, v + q + mt);
							let c = (i ? n.closest(i) : null) ?? document.body, l = n.getBoundingClientRect(), u = l.left + (l.width - f) / 2, d = l.top + (l.height - v) / 2, p = e.canvas, m = `${p.width}:${p.height}:${Math.round(u * 2)}:${Math.round(d * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, h = performance.now();
							H.ctx ||= H.canvas.getContext("2d");
							let g = {
								left: u - ft,
								top: d - q,
								right: u + f + ft,
								bottom: d + v + mt
							}, y = u - H.lx + scrollX - H.sx, b = d - H.ly + scrollY - H.sy, x = H.pinned.filter((e) => {
								let t = e.getBoundingClientRect();
								return t.width > 0 && t.height > 0 && t.right > g.left && t.left < g.right && t.bottom > g.top && t.top < g.bottom;
							}), S = scrollX === H.sx && scrollY === H.sy ? x.every((e) => H.painted.includes(e)) : H.rigid && !x.length && !H.pins.some((e) => e.right > y - ft && e.left < y + f + ft && e.bottom > b - q && e.top < b + v + mt), C = !a && S && H.size === `${p.width}:${p.height}` && Math.abs(y) < .05 && Math.abs(b) < .05, w = e.getTransform(), D = m !== H.key, O = !a && H.ex + H.ey > 0 && S && w.a === H.a && w.d === H.d && y - ft > H.box.left - .05 && b - q > H.box.top - .05 && y + f + ft < H.box.right + .05 && b + v + mt < H.box.bottom + .05, k = H.scrolled;
							H.scrolled = !1, H.near !== K.near && (H.near = K.near, H.stale = !0);
							let A = h - H.at > (a ? 12 : 120), j = C && k, M = !!H.ctx && (H.stale || (O ? r : D && !C || A && !j));
							if (clearTimeout(H.timer), H.timer = 0, H.ctx && M) {
								H.stale = !1, H.key = m, H.at = h, H.size = `${p.width}:${p.height}`, H.lx = u, H.ly = d, H.sx = scrollX, H.sy = scrollY;
								let e = a ? 0 : T, t = a ? 0 : E, r = Math.round(e * w.a), i = Math.round(t * w.d);
								H.ex = r, H.ey = i, H.a = w.a, H.d = w.d, H.e = w.e, H.f = w.f, H.box = {
									left: -ft - e,
									top: -q - t,
									right: f + ft + e,
									bottom: v + mt + t
								};
								let l = {
									left: g.left - e,
									top: g.top - t,
									right: g.right + e,
									bottom: g.bottom + t
								};
								(H.canvas.width !== p.width + 2 * r || H.canvas.height !== p.height + 2 * i) && (H.canvas.width = p.width + 2 * r, H.canvas.height = p.height + 2 * i);
								let _ = H.ctx;
								_.setTransform(1, 0, 0, 1, 0, 0), _.clearRect(0, 0, H.canvas.width, H.canvas.height), _.setTransform(w.a, w.b, w.c, w.d, w.e + r, w.f + i);
								let y = {
									pinned: [],
									touched: !1,
									loose: !1
								};
								gg(_, c, {
									origin: {
										left: u,
										top: d
									},
									region: l,
									pinnedIn: g,
									skip: (e) => e === n || e.hasAttribute("data-glass-skip") || !!K.near?.includes(e) || !!s && e.matches(s),
									onStale: () => {
										H.stale = !0, K.dirty = !0, o.wake();
									},
									found: y
								}), H.pinned = y.pinned, H.rigid = !y.loose, H.painted = [], H.pins = [];
								for (let e of y.touched ? y.pinned : []) {
									let t = e.getBoundingClientRect();
									t.width > 0 && t.height > 0 && t.right > g.left && t.left < g.right && t.bottom > g.top && t.top < g.bottom && (H.painted.push(e), H.pins.push({
										left: t.left - u,
										top: t.top - d,
										right: t.right - u,
										bottom: t.bottom - d
									}));
								}
							}
							e.save(), e.setTransform(1, 0, 0, 1, 0, 0);
							let N = O && !M, P = N ? -Math.round(H.ex + H.a * y + H.e - w.e) : -H.ex, F = N ? -Math.round(H.ey + H.d * b + H.f - w.f) : -H.ey;
							e.drawImage(H.canvas, P, F), e.restore(), (N ? !C || !k && h - H.at > xg.after : j && A && !M) && wg((e) => H.timer = e, () => {
								H.stale = !0, K.repaint = !0, o.wake();
							});
							let I = `${p.width}:${p.height}:${P}:${F}`, L = I !== H.read;
							return H.read = I, N && L && (Cg = h), M || r || L;
						},
						refract: M(44, 37, bt) * Math.max(0, J?.refraction ?? 1),
						magnify: Math.max(0, J?.magnify ?? 0),
						dispersion: Math.max(0, J?.dispersion ?? .12),
						blurCenter: Math.max(0, J?.clearBlur ?? .35),
						blurEdge: Math.max(0, J?.clearBlurEdge ?? 2.2),
						frost: S(ie ? J?.dark?.tint ?? Tt : Tt),
						blur: Et,
						blurMix: J?.frostMix,
						radial: J?.bendMode === "radial" ? .065 * Math.max(0, J?.refraction ?? 1) : void 0,
						bezel: ct
					} : void 0,
					screenX: yt.left + yt.width / 2,
					screenY: yt.top + yt.height / 2,
					scale: yt.width / Math.max(f * Se, .001)
				};
			},
			drawn: () => {
				le || (le = !0, n.dataset.glassReady = "");
			},
			lost: () => {
				delete n.dataset.glassReady, K.grow = 1;
			}
		}, at = () => n.matches(":disabled, [aria-disabled='true']"), ot = () => {
			K.dirty = !0, o.wake();
		};
		j.current = ot, L.current = () => {
			u && !n.matches(":disabled") && (b && w.current === "merged" && pe.x >= .15 ? Ce = !0 : we(), ot());
		}, N.current = () => {
			u && !n.matches(":disabled") && (ce && (ue.v += yg.x, de.v += yg.y), Se = Math.max(0, I.current ?? .16), o.light(K), ot());
		}, vg.set(n, () => {
			o.light(K), ot();
		});
		let st = () => {
			u && !at() && (se = !0, o.wake());
		}, ct = () => {
			se = !1, o.wake();
		}, lt = (e) => {
			u && e.pointerType === "mouse" && !at() && (ce = !0, ot());
		}, ut = () => {
			se = !1, ce = !1, ot();
		}, dt = (c ? n.closest(c) : null) ?? n;
		dt !== n && (K.pressArea = dt), dt.addEventListener("pointerdown", st), dt.addEventListener("pointerup", ct), dt.addEventListener("pointercancel", ct), dt.addEventListener("pointerenter", lt), dt.addEventListener("pointerleave", ut);
		let ft = new IntersectionObserver(([e]) => {
			K.visible = e.isIntersecting, ot();
		});
		ft.observe(n);
		let pt = new ResizeObserver(ot);
		pt.observe(n), n.addEventListener("glass-measure", ot);
		let mt = new MutationObserver(ot);
		mt.observe(n, {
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
		let q = (e) => {
			let r = e.target instanceof Element ? e.target : null;
			if (!r) H.scrolled = !0;
			else if (r.contains(n)) H.stale = !0;
			else {
				let e = r.getBoundingClientRect(), n = t.getBoundingClientRect();
				if (!(e.right > n.left && e.left < n.right && e.bottom > n.top && e.top < n.bottom)) return;
			}
			K.repaint = !0, o.wake();
		};
		return d && addEventListener("scroll", q, {
			passive: !0,
			capture: !0
		}), o.add(K), () => {
			o.remove(K), clearTimeout(H.timer), r.clearRect(0, 0, t.width, t.height), ft.disconnect(), pt.disconnect(), n.removeEventListener("glass-measure", ot), mt.disconnect(), removeEventListener("scroll", q, { capture: !0 }), dt.removeEventListener("pointerdown", st), dt.removeEventListener("pointerup", ct), dt.removeEventListener("pointercancel", ct), dt.removeEventListener("pointerenter", lt), dt.removeEventListener("pointerleave", ut), delete n.dataset.glassReady, delete n.dataset.glassTone, n.style.removeProperty("--glass-bend");
			for (let e of me) for (let t of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) e.el.style.removeProperty(t);
			t.style.scale = "", j.current = null, N.current = null, L.current = null, vg.delete(n);
		};
	}, [
		e,
		i,
		a,
		T,
		E,
		O,
		s,
		c,
		l,
		u,
		g
	]), /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx(i_, {}), /* @__PURE__ */ X.jsx("canvas", {
		ref: C,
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
var o_ = {
	sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
	md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
	lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
	xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, s_ = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function c_({ children: e, material: t = "clear", size: n = "md", icon: r, iconPosition: i = "end", tint: a, pull: o = !0, asChild: s = !1, tempo: c, className: l = "", type: u = "button", ...d }) {
	let f = s ? `${U.Children.only(e).props.className ?? ""} ${l}` : l, p = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(f) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${o_[n]} ${s_[t]}`, m = (e) => /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
		/* @__PURE__ */ X.jsx(a_, {
			material: t,
			tint: a,
			pull: o
		}),
		r && i === "start" && /* @__PURE__ */ X.jsx(e_, { children: r }),
		/* @__PURE__ */ X.jsx(e_, { children: e }),
		r && i === "end" && /* @__PURE__ */ X.jsx(e_, { children: r })
	] });
	if (s) {
		let t = U.Children.only(e);
		return U.cloneElement(t, {
			...d,
			"data-glass-host": "",
			"data-glass-tempo": c,
			className: `${p} ${t.props.className ?? ""} ${l}`
		}, m(t.props.children));
	}
	return /* @__PURE__ */ X.jsx(oh, {
		"data-glass-host": "",
		"data-glass-tempo": c,
		type: u,
		className: `${p} ${l}`,
		...d,
		children: m(e)
	});
}
`${60 .toFixed(1)}`;
// src/components/liquid-glass/glass-action-button.tsx
var l_ = (e) => `linear-gradient(${e},transparent,#000 8px,#000 calc(100% - 8px),transparent)`;
`${l_("to right")}${l_("to bottom")}`, `${l_("to right")}${l_("to bottom")}`;
// node_modules/@ui-sdk/core/dist/foundation/platform/layout.js
var u_ = (e) => e.transform !== "none" || e.translate !== "none" || e.scale !== "none" || e.rotate !== "none";
function d_(e, t) {
	let n = {
		x: e.offsetLeft + t.clientLeft,
		y: e.offsetTop + t.clientTop
	};
	if (t === e.ownerDocument.body || function(e, t) {
		for (let n = e; n && n !== t;) {
			if (n !== e && (n.scrollLeft || n.scrollTop) || u_(getComputedStyle(n))) return !0;
			n = n.parentElement;
		}
		return !1;
	}(e, t)) return n;
	let r = e.getBoundingClientRect(), i = t.getBoundingClientRect(), a = p_(t), o = (r.left - i.left) * a.width / i.width + t.scrollLeft, s = (r.top - i.top) * a.height / i.height + t.scrollTop;
	return {
		x: Math.abs(o - n.x) < 1 ? o : n.x,
		y: Math.abs(s - n.y) < 1 ? s : n.y
	};
}
function f_(e) {
	let t = 0, n = 0;
	for (let r = e; r; r = r.offsetParent) {
		let e = r.offsetParent;
		if (!e) {
			t += r.offsetLeft, n += r.offsetTop;
			continue;
		}
		let i = d_(r, e);
		t += i.x, n += i.y;
	}
	return {
		x: t,
		y: n
	};
}
function p_(e) {
	let t = getComputedStyle(e), n = (...e) => e.reduce((e, n) => e + (parseFloat(t.getPropertyValue(n)) || 0), 0), r = t.boxSizing !== "border-box", i = parseFloat(t.width) + (r ? n("padding-left", "padding-right", "border-left-width", "border-right-width") : 0), a = parseFloat(t.height) + (r ? n("padding-top", "padding-bottom", "border-top-width", "border-bottom-width") : 0);
	return {
		width: Number.isFinite(i) ? i : e.offsetWidth,
		height: Number.isFinite(a) ? a : e.offsetHeight
	};
}
function m_(e, t) {
	let { store: n } = e, r = t.key, i = t.remember ?? !0, a = it(), o = (
	// node_modules/@ui-sdk/core/dist/foundation/focus/roving-focus.js
	function() {
		let e;
		return (t, n) => (e === void 0 && n && (e = t), e === t);
	})(), s = null, c = !1, l = (e) => {
		c = !0, n.set({ [r]: e }), c = !1;
	}, u = null, d = null, f = (e) => t.disabled?.(e) ?? !1, p = (e) => t.focusable?.(e) ?? !0, m = (e) => t.preferred?.(e) ?? !1;
	function h(e = m) {
		let t = a.list();
		return !t.length || u && !t.some(({ part: e }) => e.key === u.key && p(e)) ? void 0 : ys(t.map(({ part: t }) => ({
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
		v ||= e, _ || (_ = !0, _r(() => {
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
	let w = n.get()[r];
	e.onDestroy(n.subscribe(() => {
		let e = w;
		(w = n.get()[r]) === null && e !== null && !c && (s = null), w === e && a.size() && y(!1);
	}));
	function T() {
		return a.list().filter(({ part: e }) => p(e)).map(({ part: e, el: t }) => ({
			key: e.key,
			props: e.props,
			el: t
		}));
	}
	let E = {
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
				d = e, i && E.remember(t.key);
			}, p = () => {
				d === e && (d = null);
			};
			e.addEventListener("focus", c), e.addEventListener("blur", p);
			let h = f(t), g = m(t), _ = aa(t, () => {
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
			let r = T(), i = r.find((e) => e.el === n);
			if (!i) return;
			let a = C(n), o;
			if (t.move) o = t.move(e, {
				from: i,
				items: r,
				rtl: a
			});
			else if (!e.ctrlKey && !e.metaKey) {
				let n = _s(e.key, t.orientation?.() ?? "vertical", a);
				n !== void 0 && (o = r[bs(r.indexOf(i), n, r.length, t.loop?.() ?? !1)]?.key);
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
		items: T,
		focus(e) {
			if (e !== void 0) {
				let t = a.list().find(({ part: t }) => t.key === e);
				if (t && p(t.part) && x(t.el)) return;
				b(e, typeof document > "u" ? null : document.activeElement);
				return;
			}
			let t = a.list();
			(t.find((e) => e.key === w) ?? t[0])?.el.focus();
		},
		remember(e) {
			i && (s = e, l(e));
		},
		check: g,
		stopFor: (e) => a.list().some(({ part: t }) => e(t)) ? h(e) : void 0
	};
	return E;
}
// node_modules/@ui-sdk/core/dist/components/radio/radio-api.js
function h_(e, t = {}) {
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
var g_ = (e) => e instanceof HTMLButtonElement, __ = function(e, t = {
	group: "group",
	item: "root"
}) {
	let { id: n, store: r, options: i, element: a, props: o } = e, s = _o(e), c = !1, l = (e) => !e.props?.disabled && !tn(r.get()), u = m_(e, {
		slot: t.item,
		key: "stop",
		remember: !1,
		disabled: (e) => !l(e),
		focusable: l,
		preferred: (e) => r.get().value === e.key,
		claims: (e, t) => (e.value ?? t.key) === t.key,
		move(e, { from: t, items: n, rtl: r }) {
			if (e.shiftKey) return;
			let a = vs(e.key, r);
			if (a !== void 0) return n[bs(n.indexOf(t), a, n.length, i().loop ?? !0)].key;
		}
	}), d = (e, t, n) => [...n.filter((e) => e !== t), ...e !== null && p(e) && !n.includes(e) ? [e] : []];
	mr(e, ["exiting", "stop"], (e, t) => {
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
		if (gt(e)) return e;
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
			if (tn(c) || c.readOnly || e !== null && o(t.item, e)?.disabled) return !1;
			let l = s("value", e, a);
			return l && n !== "restore" && wt(m()), l;
		},
		focus: () => u.focus(),
		form: () => gt(a(t.group))?.form ?? mu(e, "input")[0]?.el?.form ?? null,
		internal: {
			check: (e, t) => h.setValue(e, t),
			reset() {
				q(i().value, i().defaultValue) || s("value", r.get().initial, { reason: "reset" });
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
			anchor: () => (u.items()[0] ?? mu(e, t.item)[0])?.el,
			onKeyDown(e, t) {
				if (e.altKey || e.ctrlKey || e.metaKey) return;
				if (e.key === "Enter") {
					e.preventDefault(), e.repeat || Ct(h.form());
					return;
				}
				if (e.key === " ") {
					g_(t) || e.preventDefault();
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
function v_(e, t, n) {
	return {
		checked: e.value === t,
		disabled: !!n.disabled || tn(e),
		readOnly: e.readOnly,
		required: e.required
	};
}
var y_ = (e) => ({
	"aria-orientation": e.orientation,
	"data-orientation": e.orientation,
	"aria-required": e.required ? "true" : void 0,
	"aria-readonly": e.readOnly ? "true" : void 0,
	"aria-disabled": tn(e) ? "true" : void 0,
	"data-disabled": tn(e) ? "" : void 0,
	"data-readonly": e.readOnly ? "" : void 0,
	"data-required": e.required ? "" : void 0
});
function b_(e, t, n = () => ({})) {
	return {
		group: e({
			role: "radiogroup",
			keys: { none: "Focus stays on a radio, whose keydown handles them." },
			state: t,
			attrs: y_,
			bind: (e, { api: t, store: n }) => (
			// node_modules/@ui-sdk/core/dist/components/radio/radio-parts.js
			function(e, t, n) {
				let r = an(e, {
					value: () => n.get().value,
					state: () => n.get().value ?? "",
					restore: t.internal.restore,
					valueMissing: () => n.get().required && n.get().value === null,
					message: () => vt("radio"),
					anchor: t.internal.anchor,
					focus: t.focus,
					reset: t.internal.reset,
					disabled: t.internal.setFormDisabled,
					subscribe: n.subscribe
				}), i = (n) => {
					n.target === e && t.focus();
				}, a = null, o = (e) => {
					a = tn(n.get()) ? e.target?.closest?.("label") ?? null : null;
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
			selects: oi({
				value: ({ key: e }) => [e, null],
				stop: ({ key: e }) => [e, null],
				exiting: []
			}),
			state: (e, { key: t, props: n }) => v_(e, t, n),
			attrs: (e, { key: t, props: r, api: i }) => {
				let { checked: a, disabled: o } = v_(e, t, r);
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
						let { checked: r, disabled: i } = v_(e, t, n);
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
					v_(t.get(), n, r).disabled && e.preventDefault();
				},
				keydown: (e, { api: t, el: n }) => t.internal.onKeyDown(e, n),
				keyup: (e, { api: t, el: n, key: r, props: i }) => {
					e.key === " " && !g_(n) && !i.disabled && t.internal.check(r, {
						reason: "item-press",
						event: e
					});
				}
			},
			bind(e, t) {
				let n = t.api.internal.roving.bind(e, t), r = cn(e);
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
				style: Tt
			}),
			bind: (e, { api: t, store: n, key: r }) => rn(e, {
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
var x_ = {
	group: "root",
	item: "item"
}, S_ = [
	"left",
	"right",
	"top",
	"bottom",
	"width",
	"height"
], C_ = (e) => ((e, t) => e === "horizontal" || e === "vertical" ? e : t)(e.orientation, "horizontal"), w_ = /* @__PURE__ */ ya({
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
	state: (e) => h_(e, {
		orientation: C_(e),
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
		orientation: C_(e)
	}),
	api: (e) => __(e, x_),
	slots: (e) => {
		let { group: t, item: n, input: r } = b_(e, (e) => ({
			value: e.value,
			disabled: tn(e),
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
								let n = f_(e), r = f_(t), i = n.x - r.x - t.clientLeft, a = n.y - r.y - t.clientTop, { width: o, height: s } = p_(e), c = {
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
							for (let n of S_) t ? e.style.setProperty(`--segmented-control-indicator-${n}`, `${t[n]}px`) : e.style.removeProperty(`--segmented-control-indicator-${n}`);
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
}), 
// node_modules/@ui-sdk/react/dist/field-context.js
T_ = U.createContext(null), E_ = () => () => {}, e1 = () => 0;
function t1(e) {
	return n1(U.useContext(T_), e);
}
function n1(e, t) {
	let n = e ? () => Sa(e.instance) : e1;
	return U.useSyncExternalStore(e ? e.instance.subscribe : E_, n, n), e ? {
		name: e.name,
		disabled: e.disabled,
		props: (n) => {
			let r = n["aria-labelledby"], i = dm(e, "control", {
				id: (t ?? n).id,
				describedBy: n["aria-describedby"]
			}, {
				...n,
				id: void 0,
				"aria-labelledby": Si(r) ? void 0 : r
			});
			return {
				...i,
				"aria-labelledby": i["aria-labelledby"] ?? r,
				"data-slot": n["data-slot"]
			};
		}
	} : null;
}
function r1(e, t, n, r) {
	return !e && !r ? n : (i, a) => {
		let [o, s] = e ? function(e, t) {
			let n = Cp(t), r = U.isValidElement(n) ? n.props["aria-describedby"] : void 0;
			if (r === void 0 || !U.isValidElement(n)) return [e, n];
			let i = U.cloneElement(n, { "aria-describedby": void 0 });
			return [{
				...e,
				"aria-describedby": r
			}, i];
		}(i, n) : [i, n];
		return U.createElement(U.Fragment, null, wp(t, e ? e.props(o) : o, s, a), r);
	};
}
// node_modules/@ui-sdk/react/dist/segmented-control.js
function i1({ value: e, defaultValue: t, onValueChange: n, disabled: r, readOnly: i, required: a, name: o, form: s, loop: c, orientation: l, controller: u, debug: d, render: f, ...p }) {
	let m = n1(U.useContext(T_));
	return ih(om(w_, {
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
		render: r1(m, "div", f)
	});
}
function a1(e) {
	return ih(w_, "input", e, {}, "input");
}
function o1({ value: e, disabled: t, render: n, ...r }) {
	let i = /* @__PURE__ */ X.jsx(a1, {
		value: e,
		disabled: t
	});
	return ih(w_, "item", {
		value: e,
		disabled: t
	}, {
		...r,
		render: r1(null, "button", n, i)
	}, "button");
}
ah(w_, { indicator: "span" }).Indicator;
function s1(e, t, n) {
	let r = getComputedStyle(e).borderTopLeftRadius;
	return r.endsWith("%") ? Math.min(t, n) * parseFloat(r) / 100 : parseFloat(r) || 0;
}
var c1 = /* @__PURE__ */ new WeakMap();
function l1(e, t, n, r, i, a, o, s) {
	let c = c1.get(t);
	c || c1.set(t, c = /* @__PURE__ */ new Map());
	let l = c.get(n);
	if (!l) {
		let e = t.cloneNode(!0);
		e.removeAttribute("class"), e.setAttribute("xmlns", "http://www.w3.org/2000/svg"), e.setAttribute("width", String(a)), e.setAttribute("height", String(o)), e.style.color = n, l = new Image(), l.onload = s, l.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`, c.set(n, l);
	}
	l.complete && l.naturalWidth && e.drawImage(l, r, i, a, o);
}
var u1 = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function d1({ value: e, orientation: t, disabled: n = !1 }) {
	let r = U.useRef(null), i = U.useRef(null);
	return U.useEffect(() => {
		let e = r.current, a = e?.parentElement, o = e?.getContext("2d"), s = n ? null : h();
		if (!e || !a || !o || !s) return;
		let c = window.matchMedia("(prefers-reduced-motion: reduce)"), l = null, u = !1, d = !1, f = !1, g = -1, _ = !1, v = null, y = null, b = !1, x = !1, C = 0, w = 0, T = null, E = [
			0,
			0,
			0
		], O = [
			1,
			1,
			1
		], k = "white", A = [
			1,
			1,
			1
		], j = (e) => {
			let [t, n, r] = e.map((e) => e <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4);
			return .2126 * t + .7152 * n + .0722 * r;
		}, N = (e) => {
			let t = s.resolveColor(e), n = j([
				0,
				1,
				2
			].map((e) => M(A[e], t[e], t[3]))), r = j(A);
			return (Math.max(n, r) + .05) / (Math.min(n, r) + .05);
		}, P = (e) => N(k) >= N(e) ? k : e, F = {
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
		}, ee = {
			x: 0,
			v: 0
		}, te = {
			x: 0,
			v: 0
		}, z = {
			x: 1,
			v: 0
		}, B = (e) => {
			F.x = e.x, I.x = e.y, L.x = e.w, R.x = e.h, ee.x = e.r ?? Math.min(e.w, e.h) / 2, F.v = I.v = L.v = R.v = ee.v = 0;
		}, ne = () => [...a.querySelectorAll("[role=\"radio\"], [role=\"tab\"]")].map((e) => {
			let t = a.getBoundingClientRect(), n = e.getBoundingClientRect();
			return {
				el: e,
				x: n.left - t.left + n.width / 2,
				y: n.top - t.top + n.height / 2,
				w: n.width,
				h: n.height
			};
		}), re = (e) => e.length >= 2 && Math.min(...e.map((e) => e.x + e.w / 2)) > Math.max(...e.map((e) => e.x - e.w / 2)) && Math.max(...e.map((e) => e.y)) - Math.min(...e.map((e) => e.y)) > .5, ie = () => {
			if (t === "vertical" || t === "horizontal") d = t === "vertical";
			else {
				let e = a.getAttribute("aria-orientation") ?? a.getAttribute("data-orientation");
				d = e === "vertical" || e === "horizontal" ? e === "vertical" : re(ne());
			}
			a.style.touchAction = d ? "pan-x" : "pan-y";
		}, V = (e, t, n, r, i) => {
			if (d) {
				let e = n.map((e) => e.y);
				return {
					x: r.x,
					y: S(t, Math.min(...e), Math.max(...e)),
					w: r.w,
					h: r.h,
					r: i
				};
			}
			let a = n.map((e) => e.x);
			return {
				x: S(e, Math.min(...a), Math.max(...a)),
				y: r.y,
				w: r.w,
				h: r.h,
				r: i
			};
		}, ae = (e, t, n = ne()) => {
			let r = d && re(n), i = null, a = 1e400;
			for (let o of n) {
				let n = d ? Math.abs(o.y - t) + (r ? 0 : Math.max(0, Math.abs(o.x - e) - o.w / 2) * 4) : Math.abs(o.x - e) + Math.abs(o.y - t) * 4;
				n < a && (a = n, i = o);
			}
			return i;
		}, oe = () => {
			u = !1, te.x = te.v = 0, b = x = !1, z.x = 1, z.v = 0, T?.cancel(), T = null, l && B(l), delete a.dataset.glassMoving, delete a.dataset.glassTraveling, le.dirty = !0, setTimeout(() => {
				let e = a.querySelector("[data-glass-highlight]")?.parentElement;
				!u && e && (k = getComputedStyle(e).color);
			}, 400);
		}, se = !1, ce = () => {
			!u && l && (B(l), u = !0);
		}, le = {
			canvas: e,
			ctx: o,
			dirty: !1,
			visible: !1,
			step: (e, t) => {
				if (!u || !l) return !1;
				if (t) return oe(), !1;
				let n = l, r = v !== null || y !== null;
				if (r) {
					let e = ne(), t = v ?? F.x, r = y ?? I.x, i = ae(t, r, e);
					i && e.length && (n = V(t, r, e, i, l.r));
				} else b && (n = {
					x: F.x,
					y: I.x,
					w: L.x,
					h: R.x,
					r: l.r
				});
				let i = r ? D.drag : D.slide, o = m(F, n.x, i, e), c = m(I, n.y, i, e), p = m(L, n.w, i, e), h = m(R, n.h, i, e), g = n.r !== null && m(ee, n.r, i, e), _ = !r && Math.hypot(F.x - n.x, I.x - n.y) > (d ? l.h : l.w) * .06;
				!se || _ || f || b || x || s.light(le, { brief: !0 }), se = _;
				let S = f || _ || b;
				!S || x ? delete a.dataset.glassTraveling : "glassMoving" in a.dataset && (a.dataset.glassTraveling = "");
				let C = m(te, +!!S, D.press, e), w = m(z, +!x, D.press, e);
				if (x && z.x < .02) return oe(), !1;
				let T = o || c || p || h || C || g || w;
				return T || f || b || s.lit(le) || oe(), T;
			},
			lens: () => {
				if (!u || !l) return null;
				let t = S(z.x, 0, 1.15);
				if (t < .02) return null;
				let n = S(te.x, -.12, 1.15), r = S(te.x), i = 1 - r, o = Math.max(l.h, R.x), c = Math.round(o * .3 + 6), d = Math.round(o * 1.1 + 8), f = a.getBoundingClientRect(), p = R.x / 80 * t, m = 1 + .35 * n, h = L.x / 2 * (1 + .12 * n) * t, g = R.x / 2 * m * t, _ = M(33.6, 62 * .9, r), v = l.r === null, y = v ? 999 : Math.min(ee.x * m * t, h, g);
				return {
					left: -16,
					top: -c,
					width: a.offsetWidth + 32,
					height: a.offsetHeight + c + d,
					unit: p,
					cx: 16 + F.x,
					cy: c + I.x,
					hx: h,
					hy: g,
					radius: y,
					bodyX: 0,
					bevel: v ? _ : Math.min(_, y / p * 1.2),
					band: v ? void 0 : _ * .35,
					shadow: .12 * M(.55, 1, r),
					shadowSoftness: 30.6 * M(.6, 1, r),
					shadowOffset: 19.8 * M(.5, 1, r),
					strength: r,
					color: E,
					surface: O,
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
										l1(e, n, i(l.color), d, f, u.width, u.height, a), l1(t, n, r, d, f, u.width, u.height, a);
									} else {
										if (l.display !== "contents" && u.width > 1 && u.height > 1) {
											let t = Math.min(parseFloat(l.borderTopLeftRadius) || 0, u.width / 2, u.height / 2);
											u1(l.backgroundColor) && (e.beginPath(), e.roundRect(d, f, u.width, u.height, t), e.fillStyle = l.backgroundColor, e.fill());
											let n = parseFloat(l.borderTopWidth) || 0;
											n > 0 && l.borderTopStyle !== "none" && u1(l.borderTopColor) && (e.beginPath(), e.roundRect(d + n / 2, f + n / 2, u.width - n, u.height - n, Math.max(0, t - n / 2)), e.lineWidth = n, e.strokeStyle = l.borderTopColor, e.stroke());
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
							}(e, t, a, k, P, () => {
								le.dirty = !0, s.wake();
							});
						},
						refract: M(6, 37, r) * .9 * M(.06, 1, r),
						magnify: .12 * r,
						dispersion: .12 * r,
						blurCenter: M(.35, 4, i),
						blurEdge: M(2.2, 4, i),
						frost: i
					},
					cursorLight: !0,
					pointerLight: !0,
					reflection: {
						height: o,
						paint: (t, n) => {
							_g(t, document.body, {
								left: f.left - 16,
								top: f.top - c,
								width: a.offsetWidth + 32,
								height: a.offsetHeight + c + d
							}, n, {
								skip: (t) => t === e || t.hasAttribute("data-glass-skip"),
								onStale: () => {
									le.dirty = !0, s.wake();
								}
							});
						}
					},
					screenX: f.left + F.x,
					screenY: f.top + I.x
				};
			},
			drawn: () => {
				!u || "glassMoving" in a.dataset || (a.dataset.glassMoving = "", a.dataset.glassTraveling = "");
			},
			lost: () => {
				clearTimeout(C), clearTimeout(w), f = !1, g = -1, v = y = null, oe();
			}
		}, H = () => {
			let e = a.querySelector("[data-glass-highlight]"), t = e?.parentElement;
			if (!e || !t) return null;
			let n = a.getBoundingClientRect(), r = t.getBoundingClientRect();
			if (r.width < 2 || r.height < 2) return null;
			let i = s.resolveColor(getComputedStyle(e).backgroundColor);
			E = [
				i[0],
				i[1],
				i[2]
			];
			let o = s.resolveColor(p(a.parentElement));
			O = [
				o[0],
				o[1],
				o[2]
			];
			let c = s.resolveColor(getComputedStyle(a).backgroundColor);
			A = [
				M(o[0], c[0], c[3]),
				M(o[1], c[1], c[3]),
				M(o[2], c[2], c[3])
			];
			let l = getComputedStyle(t);
			u || (k = l.color);
			let d = s1(e, r.width, r.height);
			(l.overflowX !== "visible" || l.overflowY !== "visible") && (d = Math.max(d, s1(t, r.width, r.height)));
			let f = r.width, m = r.height;
			return {
				x: r.left - n.left + f / 2,
				y: r.top - n.top + m / 2,
				w: f,
				h: m,
				r: d >= Math.min(f, m) / 2 - .5 ? null : d
			};
		}, U = (e) => {
			let t = k, n = l, r = H();
			r && n && Math.abs(r.x - n.x) < .5 && Math.abs(r.y - n.y) < .5 && Math.abs(r.w - n.w) < .5 && Math.abs(r.h - n.h) < .5 && r.r === n.r || (b && (b = x = !1, clearTimeout(w), T?.cancel(), T = null), !e || _ || !r || !n || !le.visible || c.matches ? (l = r, u && !f && oe()) : (k = t, ce(), l = r, s.wake()));
		};
		i.current = U, U(!1);
		let ue = 0, de = 0, fe = !1, pe = (e) => e.clientX - a.getBoundingClientRect().left, me = (e) => e.clientY - a.getBoundingClientRect().top, he = () => {
			if (C = 0, !f || u || !l || !le.visible) return;
			let e = ne();
			if (!e.length) return;
			let t = v ?? ue, n = y ?? de, r = ae(t, n, e);
			if (!r) return;
			B(V(t, n, e, r, l.r)), z.x = z.v = 0, te.x = 1, te.v = 0, b = u = !0, v = t, y = n;
			let i = a.querySelector("[data-glass-highlight]");
			T = i?.animate([{ opacity: getComputedStyle(i).opacity }, { opacity: 0 }], {
				duration: 140,
				easing: "ease-out",
				fill: "both"
			}) ?? null, s.wake();
		}, ge = () => {
			w = 0, b && !f && (x = !0, T?.reverse(), s.wake());
		}, _e = (e) => {
			if (e.pointerId !== g) return;
			let t = pe(e), n = me(e);
			!fe && Math.abs(d ? n - de : t - ue) < 4 || (fe = !0, d ? y = n : v = t, C && (clearTimeout(C), he()), s.wake());
		}, W = (e) => {
			if (e.pointerId === g) {
				if (g = -1, removeEventListener("pointermove", _e), removeEventListener("pointerup", W), removeEventListener("pointercancel", W), clearTimeout(C), C = 0, f = !1, fe && (v !== null || y !== null) && e.type === "pointerup") {
					let e = ae(v ?? F.x, y ?? I.x);
					e && !e.el.querySelector("[data-glass-highlight]") ? (e.el.dispatchEvent(new MouseEvent("mousedown", {
						bubbles: !0,
						cancelable: !0,
						button: 0
					})), e.el.click()) : b = !1;
				}
				b && (e.type === "pointercancel" ? ge() : w = window.setTimeout(ge, 80)), v = y = null, s.wake();
			}
		}, ve = (e) => {
			if (_ = !1, e.button !== 0 || g !== -1 || c.matches || !l || !le.visible) return;
			let t = e.target instanceof Element ? e.target.closest("[role=\"radio\"], [role=\"tab\"]") : null;
			t && (clearTimeout(C), clearTimeout(w), x && oe(), ie(), f = !0, g = e.pointerId, fe = !1, ue = pe(e), de = me(e), !u && !t.querySelector("[data-glass-highlight]") && !t.matches(":disabled, [aria-disabled=\"true\"], [data-disabled]") ? C = window.setTimeout(he, 100) : ce(), addEventListener("pointermove", _e), addEventListener("pointerup", W), addEventListener("pointercancel", W), s.wake());
		}, ye = () => {
			_ = !0;
		}, be = (e) => {
			g !== -1 && e.preventDefault();
		};
		a.addEventListener("pointerdown", ve), a.addEventListener("keydown", ye, { capture: !0 }), a.addEventListener("dragstart", be);
		let xe = a.style.touchAction;
		ie();
		let Se = new MutationObserver(() => ie());
		Se.observe(a, {
			attributes: !0,
			attributeFilter: ["aria-orientation", "data-orientation"]
		});
		let G = new IntersectionObserver(([e]) => {
			le.visible = e.isIntersecting;
		});
		G.observe(a);
		let Ce = new ResizeObserver(() => {
			ie(), u || U(!1);
		});
		return Ce.observe(a), s.add(le), () => {
			s.remove(le), o.clearRect(0, 0, e.width, e.height), G.disconnect(), Ce.disconnect(), Se.disconnect(), a.removeEventListener("pointerdown", ve), a.removeEventListener("keydown", ye, { capture: !0 }), a.removeEventListener("dragstart", be), removeEventListener("pointermove", _e), removeEventListener("pointerup", W), removeEventListener("pointercancel", W), clearTimeout(C), clearTimeout(w), T?.cancel(), a.style.touchAction = xe, i.current = null, delete a.dataset.glassMoving, delete a.dataset.glassTraveling;
		};
	}, [n, t]), U.useEffect(() => {
		i.current?.(!0);
	}, [e]), /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx(i_, {}), /* @__PURE__ */ X.jsx("canvas", {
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
var f1 = {
	sm: "h-7 px-3 text-xs gap-1.5 [&_svg]:size-3.5",
	md: "h-8 px-3.5 text-[13px] gap-1.5 [&_svg]:size-4",
	lg: "h-10 px-4 text-sm gap-2 [&_svg]:size-4"
}, p1 = {
	sm: "rounded-[18px]",
	md: "rounded-[20px]",
	lg: "rounded-[24px]"
};
function m1({ options: e, value: t, onValueChange: n, orientation: r = "horizontal", name: i, size: a = "md", highlightClassName: o = "bg-white dark:bg-neutral-700", className: s = "", ...c }) {
	let l = r === "vertical", u = /(^|\s)!?rounded-/.test(s) ? "" : l ? p1[a] : "rounded-full";
	return /* @__PURE__ */ X.jsxs(i1, {
		"aria-label": c["aria-label"],
		value: t,
		onValueChange: (e) => {
			e !== null && n(e);
		},
		orientation: r,
		name: i,
		"data-glass-host": "",
		className: `relative isolate inline-flex ${l ? "flex-col items-stretch" : "items-center"} gap-1 ${u} bg-black/[0.05] p-1 dark:bg-white/[0.08] ${s}`,
		children: [/* @__PURE__ */ X.jsx(d1, {
			value: t,
			orientation: r
		}), e.map((e) => {
			let n = e.value === t;
			return /* @__PURE__ */ X.jsxs(o1, {
				value: e.value,
				"aria-label": e["aria-label"],
				className: `relative inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap transition-colors duration-200 outline-none [[data-glass-moving]_&]:transition-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] [&_svg]:shrink-0 ${f1[a]} ${n ? "text-neutral-900 dark:text-white [[data-glass-traveling]_&]:text-neutral-500 dark:[[data-glass-traveling]_&]:text-neutral-400" : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"}`,
				children: [
					n && /* @__PURE__ */ X.jsx("span", {
						"aria-hidden": !0,
						"data-glass-highlight": "",
						className: `absolute inset-0 rounded-full [[data-glass-moving]_&]:opacity-0 ${o}`
					}),
					e.icon && /* @__PURE__ */ X.jsx("span", {
						className: "relative z-20 flex",
						children: e.icon
					}),
					e.label !== void 0 && e.label !== null && e.label !== "" && /* @__PURE__ */ X.jsx("span", {
						className: "relative z-20",
						children: e.label
					})
				]
			}, e.value);
		})]
	});
}
// src/components/liquid-glass/glass-card.tsx
var h1 = {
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
}, g1 = {
	tintColor: "#282828",
	tint: .62,
	borderColor: "#ffffff",
	borderAlpha: .45,
	outlineColor: "#000000",
	outlineAlpha: .17
}, _1 = {
	clear: "border border-transparent bg-white/(--glass-card-tint) text-neutral-900 backdrop-blur-(--glass-card-blur) backdrop-saturate-150 dark:border-white/45 dark:bg-[#282828]/(--glass-card-tint-dark) dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function v1({ children: e, material: t = "clear", tint: n, blur: r = 3, live: i = !1, optics: a, className: o = "", style: s, ...c }) {
	let l = /(^|\s)!?rounded-/.test(o) ? "" : "rounded-[28px]", u = {
		"--glass-card-tint": `${Math.min(1, Math.max(0, n ?? .85)) * 100}%`,
		"--glass-card-tint-dark": `${Math.min(1, Math.max(0, n ?? g1.tint)) * 100}%`,
		"--glass-card-blur": `${Math.max(0, r)}px`
	}, d = U.useMemo(() => ({
		...h1,
		...a,
		dark: {
			tintColor: g1.tintColor,
			tint: n ?? g1.tint,
			borderColor: a?.borderColor ?? g1.borderColor,
			borderAlpha: a?.borderAlpha ?? g1.borderAlpha,
			outlineColor: a?.outlineColor ?? g1.outlineColor,
			outlineAlpha: a?.outlineAlpha ?? g1.outlineAlpha,
			...a?.dark
		}
	}), [a, n]);
	return /* @__PURE__ */ X.jsxs("div", {
		"data-glass-host": "",
		className: `${l} ${_1[t]} ${o}`,
		style: {
			...u,
			...s
		},
		...c,
		children: [
			/* @__PURE__ */ X.jsx(a_, {
				material: t,
				tint: n ?? .85,
				blur: r,
				live: i,
				swell: !1,
				optics: d
			}),
			/* @__PURE__ */ X.jsx("span", {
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
var y1 = (e) => !!e.props.disabled?.(), b1 = (e) => e.props.focusable?.() ?? !0, x1 = { stop: !0 }, 
// node_modules/@ui-sdk/core/dist/components/toolbar/toolbar.js
S1 = (e, t) => e.elements[t] ?? (e.bound ? "button" : "unknown"), C1 = (e) => e === "horizontal" ? "vertical" : "horizontal", Z = (e) => e.disabled || e.formDisabled, Q = (e, t) => !!(t.disabled || t.groupDisabled || Z(e)), w1 = (e, t) => !Q(e, t) || (t.focusableWhenDisabled ?? !0), T1 = /* @__PURE__ */ new Set([
	"Enter",
	" ",
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
]);
function E1(e, t, n, r) {
	let i = Q(e, n), a = w1(e, n);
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
var e0 = (e) => ({
	orientation: e.orientation === "vertical" ? "vertical" : "horizontal",
	disabled: !!e.disabled
}), t0 = /* @__PURE__ */ ya({
	name: "toolbar",
	options: {
		orientation: "string",
		loop: "boolean",
		disabled: "boolean",
		controller: "value"
	},
	state: (e) => ({
		...e0(e),
		formDisabled: !1,
		stop: null,
		elements: {},
		bound: !1
	}),
	sync: e0,
	api: function(e) {
		let { store: t, options: n, props: r } = e, i = () => t.get().orientation, a = m_(e, {
			slot: "button",
			key: "stop",
			orientation: i,
			loop: () => n().loop ?? !0,
			disabled: y1,
			focusable: b1
		}), o = /* @__PURE__ */ new Map();
		function s(e, t) {
			if (e.shiftKey || o.get(t)?.(e)) return;
			let n = a.keydown(e, t), r = n && n.key !== n.from && a.items().find((e) => e.key === n.key);
			if (!r) return;
			let s = _s(e.key, i(), C(t));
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
					wr(e, x1, n),
					si(e, "stop", t, n),
					si(e, "stop", null, n)
				];
				return () => r.forEach((e) => e());
			}(t, e, n),
			orientation: i,
			disabled: () => Z(t.get())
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
					let { slot: i, key: l } = e, d = () => Q(t.get(), u(i, l)), f = () => w1(t.get(), u(i, l)), p = a.bind(n, {
						key: l,
						props: {
							disabled: d,
							focusable: f
						}
					}), m = [d(), f()], h = aa(e, () => {
						(m[0] !== d() || m[1] !== f()) && (m = [d(), f()], c.queueCheck());
					});
					r && o.set(n, r);
					let g = (e) => {
						if (d()) {
							if (e instanceof KeyboardEvent) {
								if (!T1.has(e.key)) return;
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
					let r = bn(n), { elements: i } = t.get();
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
				disabled: Z(e)
			}),
			attrs: (e) => ({
				"aria-orientation": e.orientation,
				"data-orientation": e.orientation,
				"data-disabled": Z(e) ? "" : void 0
			}),
			on: { keydown: (e, { api: t }) => t.internal.keydown(e) },
			bind: (e, { store: t }) => {
				let n = [pu(t, "bound", { now: !0 }), nn(e, t)];
				return () => n.forEach((e) => e());
			}
		}),
		button: e({
			...xn((e, { key: t }) => S1(e, t)),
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
			selects: oi({
				stop: ({ key: e }) => [e, null],
				elements: ({ key: e }) => [e]
			}),
			state: (e, { props: t }) => ({
				disabled: Q(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = E1(e, t, n, r);
				return {
					...Sn(S1(e, t), {
						type: "button",
						disabled: i.disabled,
						focusable: i.focusable,
						tabindex: i.tabindex
					}),
					...i.data
				};
			},
			on: {
				keydown: (e, { el: t }) => wn(e, t),
				keyup: (e, { el: t }) => Tn(e, t)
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
			selects: oi({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: Q(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = E1(e, t, n, r);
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
			selects: oi({
				stop: ({ key: e }) => [e, null],
				elements: [],
				bound: []
			}),
			state: (e, { props: t }) => ({
				disabled: Q(e, t),
				orientation: e.orientation
			}),
			attrs: (e, { key: t, props: n, api: r }) => {
				let i = E1(e, t, n, r), a = i.disabled && !i.focusable;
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
					rtl: C(t),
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
				disabled: !!t.disabled || Z(e),
				orientation: e.orientation
			}),
			attrs: (e, { props: t }) => ({
				"data-disabled": t.disabled || Z(e) ? "" : void 0,
				"data-orientation": e.orientation
			})
		}),
		separator: e({
			role: "separator",
			state: (e) => ({ orientation: C1(e.orientation) }),
			attrs: (e) => ({
				"aria-orientation": C1(e.orientation),
				"data-orientation": C1(e.orientation)
			})
		})
	})
}), 
// node_modules/@ui-sdk/react/dist/toolbar-context.js
n0 = U.createContext(null), r0 = U.createContext(!1), 
// node_modules/@ui-sdk/react/dist/toolbar.js
i0 = ah(t0, {
	button: "button",
	link: "a",
	input: "input",
	separator: "div"
});
function a0({ orientation: e, loop: t, disabled: n, controller: r, debug: i, ...a }) {
	let o = om(t0, {
		orientation: e,
		loop: t,
		disabled: n,
		controller: r,
		debug: i
	});
	return /* @__PURE__ */ X.jsx(n0.Provider, {
		value: o,
		children: ih(o, "root", {}, a)
	});
}
var o0 = i0.Button;
function s0({ disabled: e, children: t, ...n }) {
	let r = (e) => /* @__PURE__ */ X.jsx(r0.Provider, {
		value: e.disabled,
		children: typeof t == "function" ? t(e) : t
	});
	return ih(t0, "group", {
		id: U.useId(),
		disabled: e
	}, {
		...n,
		children: r
	});
}
i0.Link, i0.Input, i0.Separator;
var c0 = {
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
}, l0 = {
	alpha: .08,
	darkAlpha: .79,
	width: .3
};
c0.tint, c0.blur, l0.alpha, l0.width, c0.frostMix, c0.frostEdge, c0.saturation, c0.bendDepth, c0.bendCurve, l0.darkAlpha;
var $ = e, u0 = ":is([role=option],[role=menuitem],[data-glass-item])", d0 = 7, f0 = (e) => Math.min(e, d0) * $.itemsGap + Math.max($.itemsFade, .01), p0 = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", m0 = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
], h0 = {
	omega: 28,
	zeta: 1
}, g0 = {
	omega: 16,
	zeta: 1
}, _0 = {
	lift: .55,
	bloom: 7,
	alpha: .65
}, v0 = 1.06, y0 = 2, b0 = (e, t) => e * (window.devicePixelRatio || 1) >= y0 ? `blur(${e.toFixed(t)}px)` : "", x0 = `
${t}
${[...m0, "--glass-list-lit"].map((e) => `@property ${e}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${d0}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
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
`, S0 = () => ({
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
}), C0 = U.createContext(null), w0 = {
	position: "absolute",
	zIndex: -1,
	maxWidth: "none",
	pointerEvents: "none",
	width: 0,
	height: 0
};
function T0({ popup: e }) {
	let t = U.useRef(null), n = U.useRef(null), r = U.useRef(null);
	return U.useEffect(() => e.setPanel(t.current, n.current, r.current), [e]), /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
		/* @__PURE__ */ X.jsx("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: w0
		}),
		/* @__PURE__ */ X.jsx("span", {
			ref: n,
			"aria-hidden": !0,
			"data-glass-hold": ""
		}),
		/* @__PURE__ */ X.jsx("span", {
			ref: r,
			"aria-hidden": !0,
			"data-glass-card-shadow": ""
		})
	] });
}
function E0({ popup: e }) {
	let t = U.useRef(null);
	return U.useEffect(() => e.setTrigger(t.current), [e]), /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
		/* @__PURE__ */ X.jsx(i_, {}),
		/* @__PURE__ */ X.jsx("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: x0
		}),
		/* @__PURE__ */ X.jsx("canvas", {
			ref: t,
			"aria-hidden": !0,
			style: w0
		})
	] });
}
function ev({ matchWidth: e = !1, opening: t = "stretch", from: n = "top", tempo: r } = {}) {
	let i = U.useMemo(() => function(e, t, n) {
		let r, i = () => N(r) === "quick", a = t === "morph", o = t === "grow", s = n === "bottom" ? -1 : 1, c = null, l = null, u = null, d = null, f = null, y = null, x = {
			x: 0,
			v: 0
		}, C = {
			x: 0,
			v: 0
		}, T = {
			x: 0,
			v: 0
		}, A = {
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
		}, ee = {
			x: 0,
			v: 0
		}, te = {
			x: 0,
			v: 0
		}, z = [
			L,
			R,
			ee,
			te
		], B = 0, ne = {
			x: 0,
			v: 0
		}, re = 0, ie = !1, V = {
			x: 0,
			v: 0
		}, ae = {
			x: 0,
			v: 0
		}, oe = {
			x: 0,
			v: 0
		}, se = {
			x: 1,
			v: 0
		}, ce = {
			x: 0,
			v: 0
		}, le = {
			x: 0,
			v: 0
		}, H = {
			x: 0,
			y: 0
		}, U = 0, ue = !1, de = !1, fe = "", pe = (e) => {
			fe !== e && (fe = e, l && (e ? l.dataset.glassLabel = e : delete l.dataset.glassLabel));
		}, me = 0, he = (e, t) => 1 - P(2, 2.4, e / Math.max(t, 1)), ge = () => {
			let e = a ? w : E, t = a ? j : O;
			if (me <= 0) return e;
			if (me >= 1) return t;
			let n = { ...e };
			for (let r of Object.keys(n)) n[r] = M(e[r], t[r], me);
			return n;
		}, _e = 0, W = !1, ve = !1, ye = !1, be = !1, xe = 0, Se = !0, G = !1, Ce = !1, we = !1, Te = !1, Ee = !1, et = [], tt = 0, nt = null, rt = !1, it = !1, K = 1, at = [
			1,
			1,
			1
		], ot = [
			1,
			1,
			1
		], st = .6, ct = c0.tint, lt = [
			1,
			1,
			1
		], ut = !0, dt = 24, ft = () => !!u && u.hasAttribute("data-open") && !u.hasAttribute("data-ending-style"), pt = () => d?.getAnimations().forEach((e) => e.finish()), mt = 0, q = 0, ht = -1, gt = -1, _t = (e, t, n, r) => {
			if (!u) return !1;
			if (o) {
				let r = n ? e : P(k.contentFrom, Math.max(k.contentTo, k.contentFrom + .01), S(x.x));
				q = !n && !e ? Math.min(r, Math.max(0, q - t / Math.max(k.closeFade, .01))) : r, mt = q > 0 ? 99 : 0;
			} else if (a) {
				let r = n ? e : P(0, Math.max(v.contentFade, .01), S(I.x));
				q = !n && !e && v.closeSoft > .5 ? Math.min(r, Math.max(0, q - t / Math.max(v.closeFade, .01))) : r, mt = q > 0 ? 99 : 0;
			} else r === void 0 ? n ? (mt = e ? 99 : 0, q = e) : e ? (q = 1, x.x > $.itemsAt && (mt = Math.min(mt + t, 99))) : (q = Math.max(0, q - t / .07)) || (mt = 0) : (mt = r, q = Math.max(0, q - t / .07));
			let i = u.style, s = (e, t) => {
				i.getPropertyValue(e) !== t && i.setProperty(e, t);
			}, c = u.querySelectorAll(u0), l = c.length;
			if (mt === 0) ht = -1;
			else if (ht < 0 || l !== gt) {
				ht = 0, gt = l;
				for (let e of c) ht = Math.max(ht, parseFloat(e.style.getPropertyValue("--glass-i") || getComputedStyle(e).getPropertyValue("--glass-i")) || 0);
			}
			let d = Math.max($.itemsFade, .01), f = f0(Math.max(ht, l));
			s("--glass-items", (ht < 0 ? mt : Math.min(mt, f)).toFixed(3)), s("--glass-out", q.toFixed(3)), s("--glass-gap", String($.itemsGap)), s("--glass-fade", String(d));
			let p = !a && !o && (!!e || r !== void 0) && mt < f;
			return p !== "glassArriving" in u.dataset && (p ? u.dataset.glassArriving = "" : delete u.dataset.glassArriving), a || o ? !1 : e ? p : q > 0;
		}, vt = /* @__PURE__ */ new WeakMap(), yt = (e, t, n) => {
			let r = vt.get(e);
			r || vt.set(e, r = {}), r[t] !== n && (r[t] = n, e.style.setProperty(t, n));
		}, bt = null, xt = () => bt?.isConnected && u?.contains(bt) ? bt : bt = u?.querySelector(":is([role=listbox],[role=menu],[data-glass-list])") ?? null, St = () => {
			let e = u?.getBoundingClientRect();
			return e && e.width > 2 && e.height > 2 ? e : null;
		}, Ct = !1, wt = () => {
			if (!a || !l || v.closeSoft > .5) return;
			let e = St(), t = l.getBoundingClientRect(), n = e ? e.top + e.height / 2 - (t.top + t.height / 2) : 0;
			T.x = 0, T.v = (n < -4 ? 1 : -1) * v.kick * v.closeKick / Math.max(v.weight, .1), Ct = T.v !== 0;
		}, Tt = () => {
			f && (f.dirty = !0), y && (y.dirty = !0), c?.wake();
		}, Et = (e, t, n = 1, r = !1, i = !r && !ft()) => {
			if (!l || o && r) return;
			o && (i = !1);
			let a = l.getBoundingClientRect();
			ce.x < .08 && (le.x = le.v = 0);
			let s = r ? 1e400 : .5;
			H.x = e === void 0 ? 0 : S(e - (a.left + a.width / 2), -a.width * s, a.width * s), H.y = t === void 0 ? 0 : S(t - (a.top + a.height / 2), -a.height * s, a.height * s), me = he(l.offsetWidth, l.offsetHeight);
			let c = ge();
			_e = Math.min(Math.max(ce.x, 0) + n * (r ? c.select : 1), c.stack), ue = i, de = r, U = c.hold;
		}, J = (e) => {
			let t = ue && ft(), n = ge(), r = t ? x.x < n.coverUntil : ve || f?.held === !0 || U > 0;
			U = Math.max(0, U - e);
			let i = m(ce, r ? _e : 0, {
				omega: r ? n.riseSpeed : t ? n.coverFadeSpeed : n.fadeSpeed,
				zeta: 1
			}, e), a = m(le, r || ce.x > .004 ? 1 : 0, {
				omega: n.spreadSpeed,
				zeta: 1
			}, e);
			return U > 0 || i || a && ce.x > .004;
		}, en = () => 1 + 12 / Math.max(l?.offsetWidth ?? 1, 1), tn = (e, t) => {
			if (!l) return !1;
			let n = !ft() && x.x < .004;
			if (t) return V.x = ae.x = oe.x = V.v = ae.v = oe.v = se.v = 0, se.x = 1, ce.x = ce.v = le.x = le.v = U = 0, f && (f.grow = 1), xe = 0, Se = n, pe(""), !1;
			n && !Se && (a && v.closeSoft > .5 || (xe = .16), a && v.closeSoft <= .5 && ce.x < .7 && Et(void 0, void 0, .7 - Math.max(ce.x, 0), !1, !1), a && pe("in")), n || pe(""), Se = n;
			let r = xe > 0;
			xe = Math.max(0, xe - e);
			let i = (W || r) && n ? 1 : 0;
			f && (f.pull = n);
			let o = (ve || f?.held === !0) && n, s = o ? Math.min(1.08, en()) : i ? Math.min(1.04, en()) : 1, c = m(V, +!!o, D.press, e), u = m(ae, i, D.hoverX, e), d = m(oe, i, D.hoverY, e), p = m(se, s, D.press, e);
			f && (f.grow = se.x);
			let h = J(e);
			return c || u || d || p || h || r;
		}, nn = () => ({
			frost: ct,
			blur: c0.blur,
			bendCurve: c0.bendCurve,
			bendDepth: c0.bendDepth,
			borderAlpha: ut ? l0.alpha : l0.darkAlpha,
			borderWidth: l0.width,
			color: lt,
			saturation: c0.saturation,
			borderShade: +!ut
		}), rn = () => {
			if (!l) return null;
			let e = l.getBoundingClientRect(), t = Math.max(.5, Number(se.x.toFixed(4))), n = {
				x: f?.pulled?.sx ?? 1,
				y: f?.pulled?.sy ?? 1
			}, r = t === 1 && n.x === 1 && n.y === 1 ? e : new DOMRect(e.left + (e.width - l.offsetWidth) / 2, e.top + (e.height - l.offsetHeight) / 2, l.offsetWidth, l.offsetHeight);
			if (r.width < 2 || r.height < 2) return null;
			me = he(r.width, r.height);
			let i = M(1, Math.min(1.08, en()), S(V.x, -.12, 1.15)), c = r.height * .08, d = St(), p = S(C.x, 0, 1.1), m = Math.round(T.x * 128) / 128, h = a ? 0 : m;
			d && (K = d.top < r.top ? -1 : 1);
			let g = d ? p * P(0, .6, S(x.x)) : 0, _ = {
				cx: r.left + r.width / 2,
				cy: r.top + r.height / 2 + K * ($.triggerSag * g - $.triggerJolt * h) + (a ? s * v.throw * m : 0),
				hx: (r.width / 2 * i + c * ae.x) * n.x - 1.5 * g + 3.2 * h,
				hy: (r.height / 2 * i + c * oe.x) * n.y + g - 2 * h
			}, y, b = 0, w, E;
			if (Ce = !1, d && !a && !o) {
				let e = S(x.x, -.04, 1.08), t = S(e), n = K < 0 ? r.top : r.bottom, i = K < 0 ? d.bottom : d.top, a = K < 0 ? d.top : d.bottom, o = K * $.panelJolt * h * P(0, .35, t), s = M(n - K * 6, i - K * $.neckPull * p, P(0, .3, t)) + o, c = M(n - K, a, e) + o * .5, l = M(r.width * .3, d.width / 2, e) * (1 - .012 * h), u = Math.max(Math.abs(c - s) / 2, .5);
				b = P(0, 48, K * (c - n));
				let f = 1 - P(2, 2.4, r.width / r.height), m = Math.max(M($.neckSoftness, $.smallNeckSoftness, f) * p * P(0, 90, K * (c - n)), .05);
				Ce = m > 2 * Math.max(K * (s - (_.cy + K * _.hy)), 0), y = {
					x: M(_.cx, d.left + d.width / 2, t) - _.cx,
					y: (s + c) / 2 - _.cy,
					hx: l,
					hy: u,
					r: Math.min(M(dt, dt * 1.8, p), l, u),
					k: m,
					neck: {
						x: 0,
						w: Math.max(r.width * M(.2, .6, S(p)), f * r.height * M($.smallNeck, $.smallNeckWide, S(p)))
					},
					fade: {
						amount: S($.smallEdgeFade) * f,
						reach: $.smallEdgeReach
					},
					material: nn()
				};
			}
			if (d && a && u) {
				let e = Math.abs(d.height - r.height) >= Math.abs(d.width - r.width), t = x.x, n = A.x, i = S(1 - v.pinch * (t - n), .5, 1.3), a = Math.max(M(M(Math.min(_.hx, _.hy), _.hx, S(v.seed)), d.width / 2, e ? n : t) * (e ? i : 1), 1), o = Math.max(M(_.hy, d.height / 2, e ? t : n) * (e ? 1 : i), 1), c = M(_.cx, d.left + d.width / 2, e ? n : t), l = M(_.cy, d.top + d.height / 2, e ? t : n) - s * v.drop * (S(t) - Math.min(ne.x, S(t))), f = Math.min(M(Math.min(a, o), dt, P(Math.min(v.cornersFrom, .99), 1, S(I.x))), a, o), p = xt();
				b = P(0, 48, 2 * Math.max(a - _.hx, o - _.hy)), y = {
					x: c - _.cx,
					y: l - _.cy,
					hx: a,
					hy: o,
					r: f,
					k: v.gooey > .5 ? Math.max(v.softness, .05) : .05,
					material: nn()
				};
				let m = a / (d.width / 2), h = o / (d.height / 2), g = Math.sqrt(m * h);
				w = {
					cx: c,
					cy: l,
					hx: a,
					hy: o,
					r: f,
					zoomX: M(1, S(g * S(m / g, 1 / v0, v0), .1, 1.5), S(v.zoom)),
					zoomY: M(1, S(g * S(h / g, 1 / v0, v0), .1, 1.5), S(v.zoom)),
					list: p && {
						L: d.left + u.clientLeft + p.offsetLeft,
						T: d.top + u.clientTop + p.offsetTop,
						W: p.offsetWidth,
						H: p.offsetHeight
					}
				};
			}
			if (d && o && u) {
				let e = x.x, t = d.top >= r.bottom - .5 || d.bottom <= r.top + .5, n = d.left >= r.right - .5 || d.right <= r.left + .5, i = Math.abs(d.left + d.width / 2 - _.cx) / Math.max(d.width, 1), a = Math.abs(d.top + d.height / 2 - _.cy) / Math.max(d.height, 1), o = t === n ? a >= i : t, s = (e, t, n, r, i, a) => {
					let o = r - t, s = S(Math.abs(n - e) / Math.max(Math.abs(o), 1)), c = M(i, a, s);
					return {
						half: Math.max(t + o * c, .5),
						mid: e + (n - e) * i + s * Math.sign(n - e) * o * (i - c)
					};
				}, c = s(_.cx, _.hx, d.left + d.width / 2, d.width / 2, o ? ee.x : L.x, o ? te.x : R.x), l = s(_.cy, _.hy, d.top + d.height / 2, d.height / 2, o ? L.x : ee.x, o ? R.x : te.x), f = c.half, p = l.half, m = c.mid, h = l.mid, g = Math.min(f, p), v = S(e), C = M(Math.min(_.hx, _.hy), Math.min(dt, g), v), w = Math.min(g, Math.max(C, 2 * k.round * g)), T = Math.min(g, M(C, w, 1 - P(k.roundFrom, Math.max(k.roundUntil, k.roundFrom + .01), v))), D = xt();
				b = P(0, 48, 2 * Math.max(f - _.hx, p - _.hy)), y = {
					x: m - _.cx,
					y: h - _.cy,
					hx: f,
					hy: p,
					r: T,
					k: .05,
					material: nn()
				}, E = {
					cx: m,
					cy: h,
					hx: f,
					hy: p,
					r: T,
					alongY: o,
					dir: Math.sign(o ? d.top + d.height / 2 - _.cy : d.left + d.width / 2 - _.cx) || 1,
					list: D && {
						L: d.left + u.clientLeft + D.offsetLeft,
						T: d.top + u.clientTop + D.offsetTop,
						W: D.offsetWidth,
						H: D.offsetHeight
					}
				};
			}
			let D = S(x.x), O = d ? o ? P(k.frostFrom, Math.max(k.frostTo, k.frostFrom + .01), D) : a ? P(v.frostFrom, Math.max(v.frostTo, v.frostFrom + .01), S(I.x)) : (1 - P(0, .35, S(p))) * P(.35, .8, D) : 0, j = {
				y: _.cy - (r.top + r.height / 2),
				sx: 1 + (3.2 * h - 1.5 * g) / (r.width / 2),
				sy: 1 + (g - 2 * h) / (r.height / 2)
			}, N = d ? .75 * K * $.panelJolt * h * P(0, .35, S(x.x)) : 0, F = ge(), z = ue && y && F.cover > 0 ? P(0, 1, D) : 0, B = S(le.x), re = a && de && v.closeSoft > .5 && !ft(), ie = re ? 1 - P(0, 1, D) : 0, U = r.height * t * (de ? F.selectReach + F.selectSpread * B : F.reach + F.spread * B), fe = ce.x > .004 ? {
				x: M(M(H.x, 0, ie), y?.x ?? 0, z),
				y: M(M(H.y - j.y, 0, ie), y?.y ?? 0, z),
				r: M(M(U, Math.min(U, r.height * t * v.closeGlowReach), ie), Math.max(U, 2 * F.cover * Math.hypot(y?.hx ?? 0, y?.hy ?? 0)), z),
				amount: Math.max(0, ce.x) * F.amount * (de && !re ? P(Math.min(F.selectLeave, .99), 1, D) : 1),
				blob: ue || de ? 1 : 0,
				spill: F.halo
			} : void 0, pe = {
				hostLeft: l.clientLeft,
				hostTop: l.clientTop,
				left: u?.clientLeft ?? 0,
				top: u?.clientTop ?? 0
			}, _e = !!w && rt && (D >= .004 || ft()), W = window.devicePixelRatio || 1, ve = (e) => Math.round(e * W) / W, ye = {
				left: ve(r.left),
				top: ve(r.top),
				right: ve(r.right),
				bottom: ve(r.bottom)
			}, be = !!E && O >= .999 && D >= k.labelTo;
			return {
				a: r,
				c: d,
				sc: t,
				stretch: n,
				seam: ye,
				body: _,
				blob: y,
				t: D,
				card: O,
				out: b,
				sway: j,
				ride: N,
				lit: fe,
				edge: pe,
				morph: w,
				grow: E,
				onPanel: _e,
				parted: o ? be : a ? !!y && O >= .999 : O > 0 && !Ce
			};
		}, an = null, on = !1, sn = () => (on || (on = !0, an = rn(), queueMicrotask(() => on = !1)), an), cn = (e) => {
			let t = (e, t, n, r) => {
				e && (n === r ? e.style.removeProperty(t) : e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n));
			}, n = xt();
			if (t(l, "--glass-sway-y", `${e.sway.y.toFixed(2)}px`, "0.00px"), t(l, "--glass-sway-sx", e.sway.sx.toFixed(4), "1.0000"), t(l, "--glass-sway-sy", e.sway.sy.toFixed(4), "1.0000"), o) {
				let r = e.grow ? P(k.labelFrom, Math.max(k.labelTo, k.labelFrom + .01), e.t) : 0;
				l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(k.labelBlur * r).toFixed(2)}px`, "0.00px");
				let i = e.grow, a = i?.list, o = S((e.t - k.contentZoomFrom) / Math.max(1 - k.contentZoomFrom, .01)), s = i && a && q > 0 ? 1 + k.contentZoom * (1 - o) ** 1.5 : 1, c = Math.abs(s - 1) > 5e-4, u = i && a && c && !i.alongY ? i.dir * (s - 1) * a.W / 2 : 0, d = i && a && c && i.alongY ? i.dir * (s - 1) * a.H / 2 : 0;
				t(n, "--glass-zoom", c ? s.toFixed(4) : "", ""), t(n, "--glass-ride-x", u ? `${u.toFixed(2)}px` : "", ""), t(n, "--glass-ride-y", d ? `${d.toFixed(2)}px` : "", "");
				let f = a ? a.L + a.W / 2 : 0, p = a ? a.T + a.H / 2 : 0, m = i && a ? [
					a.H / 2 + (i.cy - i.hy - d - p) / s,
					a.W / 2 - (i.cx + i.hx - u - f) / s,
					a.H / 2 - (i.cy + i.hy - d - p) / s,
					a.W / 2 + (i.cx - i.hx - u - f) / s
				] : null;
				t(n, "--glass-clip", i && m && q > 0 && m.some((e) => e > .5) ? `inset(${m.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / s).toFixed(1)}px)` : "", ""), t(n, "--glass-soft", b0(q > 0 && q < 1 ? k.contentBlur * (1 - q) : 0, 1), "");
				return;
			}
			if (!a) return t(n, "--glass-ride-y", `${e.ride.toFixed(2)}px`, "0.00px");
			let r = P(0, v.labelOut, e.t);
			l && r > 0 != "glassMorphing" in l.dataset && (r > 0 ? l.dataset.glassMorphing = "" : delete l.dataset.glassMorphing), t(l, "--glass-label", (1 - r).toFixed(3), "1.000"), t(l, "--glass-label-blur", `${(v.labelBlur * r).toFixed(2)}px`, "0.00px");
			let i = e.morph, s = i?.list, c = (t, n) => {
				if (!e.lit) return "";
				let r = Math.hypot(t - e.lit.x, n - e.lit.y) / Math.max(e.lit.r, 1), i = e.lit.amount * Math.exp(-r * r);
				return i < .02 ? "" : `brightness(${(1 + i * _0.lift).toFixed(3)}) drop-shadow(0 0 ${(_0.bloom * Math.min(i, 1)).toFixed(1)}px rgb(255 255 255 / ${(_0.alpha * Math.min(i / 2, 1)).toFixed(3)}))`;
			};
			if (t(l, "--glass-lit", c(0, 0), ""), t(n, "--glass-list-lit", i && e.lit?.blob ? c(i.cx - e.body.cx, i.cy - e.body.cy) : "", ""), !i || !s || !e.c || Math.abs(x.x - 1) < .001 && Math.abs(A.x - 1) < .001 && I.x > .999 && ne.x > .9995) {
				for (let e of m0) t(n, e, "", "");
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
			}(i, (s.L + s.W / 2 - (e.c.left + e.c.width / 2)) * i.zoomX, (s.T + s.H / 2 - (e.c.top + e.c.height / 2)) * i.zoomY, s.W / 2 * i.zoomX, s.H / 2 * i.zoomY), d = i.zoomX * u, f = i.zoomY * u, p = s.L + s.W / 2, m = s.T + s.H / 2, h = i.cx + (p - (e.c.left + e.c.width / 2)) * d, g = i.cy + (m - (e.c.top + e.c.height / 2)) * f, _ = [
				s.H / 2 + (i.cy - i.hy - g) / f,
				s.W / 2 - (i.cx + i.hx - h) / d,
				s.H / 2 - (i.cy + i.hy - g) / f,
				s.W / 2 + (i.cx - i.hx - h) / d
			], y = v.contentBlur * (1 - P(0, 1, S(I.x)));
			t(n, "--glass-ride-x", `${(h - p).toFixed(2)}px`, ""), t(n, "--glass-ride-y", `${(g - m).toFixed(2)}px`, ""), t(n, "--glass-zoom", `${d.toFixed(4)} ${f.toFixed(4)}`, ""), t(n, "--glass-clip", `inset(${_.map((e) => `${e.toFixed(1)}px`).join(" ")} round ${(i.r / d).toFixed(1)}px / ${(i.r / f).toFixed(1)}px)`, ""), t(n, "--glass-soft", b0(y, 2), "");
		}, ln = (e, t, n, r, i = 0) => {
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
				shadow: .12 * M(.55, 1, t.t),
				shadowSoftness: 34 * M(.6, 1, t.t),
				shadowOffset: 22 * M(.5, 1, t.t),
				strength: 1 - i,
				tune: {
					bendCurve: M(1.6, c0.bendCurve, i),
					bendDepth: M(1, c0.bendDepth, i),
					saturation: M(1, c0.saturation, i),
					frostEdge: c0.frostEdge,
					fresnel: 1 - i
				},
				color: i > 0 ? F(ot, lt, i) : ot,
				border: i > 0 ? ut ? [
					0,
					0,
					0
				] : [
					1,
					1,
					1
				] : void 0,
				borderAlpha: i > 0 ? i * (ut ? l0.alpha : l0.darkAlpha) : void 0,
				borderWidth: i > 0 ? l0.width : void 0,
				surface: at,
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
						let i = _(at), a = i !== n.fill;
						n.fill = i, t.fillStyle = i, t.fillRect(0, 0, e.W, e.H);
						let o = t.canvas, s = `${o.width}:${o.height}:${e.L}:${e.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`, d = performance.now();
						n.ctx ||= n.canvas.getContext("2d");
						let p = {
							left: e.L,
							top: e.T,
							right: e.L + e.W,
							bottom: e.T + e.H
						}, m = n.rigid && n.size === `${o.width}:${o.height}` && Math.abs(e.L - n.left + scrollX - n.sx) < .05 && Math.abs(e.T - n.top + scrollY - n.sy) < .05 && !n.pinned.some((e) => {
							let t = e.getBoundingClientRect();
							return t.width > 0 && t.height > 0 && t.right > p.left && t.left < p.right && t.bottom > p.top && t.top < p.bottom;
						}), h = d - n.at > 120, g = m && n.scrolled;
						n.scrolled = !1;
						let v = !!n.ctx && (n.stale || s !== n.key && !m || !G && h && !g);
						if (clearTimeout(n.timer), n.timer = 0, g && h && !v && !G && wg((e) => n.timer = e, () => {
							n.stale = !0, f && (f.repaint = !0), y && (y.repaint = !0), c?.wake();
						}), n.ctx && v) {
							n.stale = !1, n.key = s, n.at = d, n.size = `${o.width}:${o.height}`, n.left = e.L, n.top = e.T, n.sx = scrollX, n.sy = scrollY, (n.canvas.width !== o.width || n.canvas.height !== o.height) && (n.canvas.width = o.width, n.canvas.height = o.height), n.ctx.setTransform(1, 0, 0, 1, 0, 0), n.ctx.clearRect(0, 0, o.width, o.height), n.ctx.setTransform(t.getTransform());
							let i = {
								pinned: [],
								touched: !1,
								loose: !1
							};
							gg(n.ctx, document.body, {
								origin: {
									left: e.L,
									top: e.T
								},
								region: p,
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
					dispersion: M(.12, 0, i),
					blurCenter: .35,
					blurEdge: 2.2,
					frost: M(st, ct, i),
					blur: c0.blur * i,
					blurMix: c0.frostMix
				},
				screenX: t.body.cx,
				screenY: t.body.cy
			};
		}, un = (e, t) => ({
			height: t,
			paint: (t, n) => {
				_g(t, document.body, {
					left: e.L,
					top: e.T,
					width: e.W,
					height: e.H
				}, n, {
					skip: (e) => e === l || e === u || e.hasAttribute("data-glass-skip"),
					onStale: Tt
				});
			}
		}), dn = (e, t) => e.grow && e.blob ? {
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
		} : null, fn = () => {
			if (!l || !c) return;
			let t = c.resolveColor(p(l.parentElement));
			at = [
				t[0],
				t[1],
				t[2]
			];
			let n = .2126 * t[0] + .7152 * t[1] + .0722 * t[2] > .5;
			if (ot = n ? [
				1,
				1,
				1
			] : [
				0,
				0,
				0
			], st = .6, ct = n ? c0.tint : c0.darkTint, lt = n ? [
				1,
				1,
				1
			] : c0.dark, "glassFill" in l.dataset) {
				let e = "glassReady" in l.dataset;
				e && delete l.dataset.glassReady;
				let t = c.resolveColor(getComputedStyle(l).backgroundColor);
				e && (l.dataset.glassReady = ""), t[3] > .02 && (ot = [
					t[0],
					t[1],
					t[2]
				], st = 1, ct = .92, lt = ot, n = .2126 * ot[0] + .7152 * ot[1] + .0722 * ot[2] > .5);
			}
			ut = n;
			let r = n ? "light" : "dark";
			if (l.dataset.glassTone !== r && (l.dataset.glassTone = r), u) {
				u.dataset.glassTone !== r && (u.dataset.glassTone = r), dt = parseFloat(getComputedStyle(u).borderTopLeftRadius) || 24;
				let t = `${l.offsetWidth}px`;
				e && u.style.width !== t && (u.style.width = t);
			}
		}, pn = (e) => {
			let t = e?.parentElement, n = e?.getContext("2d");
			if (c = h(), !e || !t || !n || !c) return () => {};
			let s = c;
			l = t, t.dataset.glassAnchor = "", r && (t.dataset.glassTempo = r);
			let d = S0(), p = [d], _ = (e, t) => {
				let n = +!!ft(), r = !!St();
				if (t) {
					x.x = A.x = I.x = ne.x = n, x.v = A.v = I.v = ne.v = C.x = C.v = T.x = T.v = 0;
					for (let e of z) e.x = n, e.v = 0;
					return Ct = !1, _t(n, e, !0), et = [], nt = null, n || pt(), G = !1;
				}
				if (n && x.x === 0 && !Te) {
					!ve && !U && ce.x < .08 && Et(void 0, void 0, 1, !1, !0);
					for (let e of [...p, mn]) e && (e.stale = !0);
					et = [], tt = 0;
				}
				if (o) {
					if (Te = !!n, n && !r) return G = !0;
					let t = n ? {
						omega: 2 * Math.PI / Math.max(i() ? b.menu.open : k.open, .05),
						zeta: 1 - S(k.openBounce, 0, .95)
					} : {
						omega: 2 * Math.PI / Math.max(i() ? b.menu.close : k.close, .05),
						zeta: 1 - S(k.closeBounce, 0, .95)
					};
					G = m(x, n, t, e);
					let a = i() ? b.menu.open / Math.max(k.open, .05) : 1, o = (e, r) => n ? {
						omega: 2 * Math.PI / Math.max(e * a, .05),
						zeta: 1 - S(r, 0, .95)
					} : t, s = m(L, n, o(k.reach, k.reachBounce), e), c = m(R, n, o(k.size, k.sizeBounce), e), l = m(ee, n, o(k.reachAcross, k.reachAcrossBounce), e), u = m(te, n, o(k.sizeAcross, k.sizeAcrossBounce), e);
					if (G = G || s || c || l || u, _t(n, e, !1), !n && x.x <= .012 && Math.abs(x.v) <= .15) {
						x.x = x.v = 0;
						for (let e of z) e.x = e.v = 0;
						ie || (ie = !0, _t(0, e, !0), pt(), Tt()), G = !1;
					} else ie = !1;
					return G;
				}
				if (i()) {
					let t = a ? b.morph : b.stretch;
					e *= n ? t.open : t.close;
				}
				if (n) re = 0, Ct = !1;
				else if (a && nt === null && x.x > .004 && re < v.closeDelay) return re += e, G = !0;
				let s = a && v.closeSoft > .5;
				if (!n && nt === null && et.length > 1 && x.x > .004 && !s) {
					let e = f0(Math.max(ht, u?.querySelectorAll(u0).length ?? 0)), t = et.length - 1, n = (t) => a ? Math.abs(t.open - 1) < .012 && Math.abs(t.cross - 1) < .012 && t.calm > .95 && Math.abs(t.rc) < .01 && t.drop > .995 : t.open >= .995 && t.bridge <= .02 && t.reveal >= e;
					for (; t > 0 && n(et[t]);) t--;
					nt = et[Math.min(t + 1, et.length - 1)].t;
				}
				if (n && nt !== null) {
					let e = nt;
					et = et.filter((t) => t.t <= e), tt = e, nt = null, x.v = A.v = I.v = C.v = T.v = 0, Te = x.x > .02;
				}
				if (nt !== null) {
					if ((nt -= e * (a ? v.closePace : $.closeSpeed / Math.max($.openSpeed, .1))) <= 0) return nt = null, et = [], x.x = x.v = A.x = A.v = I.x = I.v = ne.x = ne.v = C.x = C.v = T.x = T.v = 0, Te = Ee = we = !1, _t(0, e, !0), wt(), pt(), Tt(), G = Ct;
					let t = et.length - 2;
					for (; t > 0 && et[t].t > nt;) t--;
					let n = et[t], r = et[t + 1], i = S((nt - n.t) / Math.max(r.t - n.t, 1e-4));
					return x.x = M(n.open, r.open, i), C.x = M(n.bridge, r.bridge, i), T.x = M(n.rc, r.rc, i), A.x = M(n.cross, r.cross, i), I.x = M(n.calm, r.calm, i), ne.x = M(n.drop, r.drop, i), ne.v = 0, x.v = A.v = I.v = C.v = T.v = 0, Ee = n.snapped, we = Ce, _t(0, e, !1, M(n.reveal, r.reveal, i)), G = !0;
				}
				if (a) {
					let t = {
						omega: s ? v.closeSpeed : v.openSpeed * 1.5,
						zeta: 1
					}, r = Math.max(v.weight, .1);
					n && !Te && (Te = !0, x.x > .02 ? B = Math.max(v.openDelay, v.dropDelay) : (B = 0, T.v += v.kick / r)), n || (Te = !1);
					let i = n === 1 && B < v.openDelay;
					n && (B += e);
					let a = i || m(x, n, n ? {
						omega: v.openSpeed,
						zeta: v.openDamping
					} : t, e), o = i || m(A, n, n ? {
						omega: v.crossSpeed,
						zeta: v.crossDamping
					} : t, e), c = i || m(I, n, n ? {
						omega: v.calmSpeed,
						zeta: 1
					} : t, e), l = n === 1 && B >= v.dropDelay, u = n === 1 && !l || m(ne, l ? 1 : n, n ? {
						omega: v.dropSpeed,
						zeta: Math.min(v.dropDamping, 1)
					} : t, e), d = m(T, 0, n || Ct ? {
						omega: v.swingSpeed / Math.sqrt(r),
						zeta: Math.min(v.swingDamping, .999)
					} : t, e);
					return d && Math.abs(T.x) < .006 && Math.abs(T.v) < .02 && (T.x = T.v = 0, d = !1), _t(n, e, !1), !n && Math.max(x.x, A.x, I.x) < .004 ? ((x.x || A.x || I.x) && (wt(), d = Ct), x.x = x.v = A.x = A.v = I.x = I.v = ne.x = ne.v = 0, d || (T.x = T.v = 0, Ct = !1), (Ct || !ie) && (pt(), Tt()), ie = !Ct, G = Ct) : (ie = !1, G = a || o || c || d || u, n && G && et.length < 1500 && (tt += e, et.push({
						t: tt,
						open: x.x,
						bridge: 0,
						rc: T.x,
						reveal: mt,
						snapped: !1,
						cross: A.x,
						calm: I.x,
						drop: ne.x
					})), G);
				}
				let c = Math.max($.weight, .1), l = $.kick / c, d = m(x, n, n ? {
					omega: $.openSpeed,
					zeta: $.openDamping
				} : {
					omega: $.closeSpeed,
					zeta: .7
				}, e), f = r && (!n || x.x < $.detachAt), h = m(C, +!!f, f || !n ? h0 : Ee ? g0 : {
					omega: $.snapSpeed,
					zeta: 1
				}, e);
				n && !Te && x.x > .02 && (Te = !0, T.v += l * .5), n || (Te = Ee = !1), we && !Ce && n && !Ee && (Ee = !0, T.v += l), !we && Ce && !n && (T.v += l * .5), we = Ce;
				let g = m(T, 0, {
					omega: $.recoilSpeed / Math.sqrt(c),
					zeta: Math.min($.recoilDamping, .999)
				}, e);
				g && Math.abs(T.x) < .006 && Math.abs(T.v) < .02 && (T.x = T.v = 0, g = !1);
				let _ = _t(n, e, !1);
				return !n && x.x < .004 && pt(), G = d || h || g || _, n && G && et.length < 1500 && (tt += e, et.push({
					t: tt,
					open: x.x,
					bridge: C.x,
					rc: T.x,
					reveal: mt,
					snapped: Ee,
					cross: 0,
					calm: 0,
					drop: 0
				})), G;
			}, w = {
				canvas: e,
				ctx: n,
				dirty: !0,
				visible: !1,
				choices: o,
				pull: !0,
				grow: 1,
				step: (e, t) => {
					let n = ft(), r = t || n !== be && ye;
					be = n;
					let i = _(e, r);
					return tn(e, r) || i;
				},
				lens: (t) => {
					t && fn();
					let n = sn();
					if (!n || (cn(n), n.onPanel || n.grow && n.parted && rt)) return null;
					let { a: r } = n, i = a ? Math.ceil(Math.abs(v.throw) * v.kick / (Math.sqrt(Math.max(v.weight, .1)) * Math.max(v.swingSpeed, 1))) : 0, o = Math.ceil(Math.max(0, n.stretch.x - 1) * r.width * .5), s = Math.ceil(Math.max(0, n.stretch.y - 1) * r.height * .5), c = {
						L: Math.floor(r.left - 16 - o),
						T: Math.floor(r.top - 16 - i - s),
						W: Math.ceil(r.width + 2 * (16 + o)) + 1,
						H: Math.ceil(r.height * 1.8 + 2 * (16 + s) + i) + 1
					}, l = n.sc * n.stretch.x, u = n.sc * n.stretch.y;
					return yt(e, "transform-origin", `${r.left + r.width / 2 - c.L}px ${r.top + r.height / 2 - c.T}px`), yt(e, "scale", l === 1 && u === 1 ? "" : l === u ? (1 / l).toFixed(6) : `${(1 / l).toFixed(6)} ${(1 / u).toFixed(6)}`), yt(e, "clip-path", n.c && rt && !n.parted ? `inset(${n.seam.top - c.T - 1}px ${c.L + c.W - n.seam.right - 1}px ${c.T + c.H - n.seam.bottom - 1}px ${n.seam.left - c.L - 1}px)` : ""), {
						...ln(c, n, d, Tt, n.grow ? n.card : 0),
						reflection: un(c, r.height),
						blob: n.parted ? void 0 : n.blob,
						...dn(n, c),
						left: c.L - r.left - n.edge.hostLeft,
						top: c.T - r.top - n.edge.hostTop
					};
				},
				drawn: () => {
					it || (it = !0, t.dataset.glassReady = "");
				},
				lost: () => {
					it = !1, delete t.dataset.glassReady, w.grow = 1, delete t.dataset.glassMorphing, u && (u.dataset.glassOff = ""), pt();
				}
			};
			f = w;
			let E = () => t.matches(":disabled, [aria-disabled='true']"), D = (e) => {
				E() || e.button > 0 || g.has(e) || (ve = !0, Et(e.clientX, e.clientY), Tt());
			}, O = () => {
				ve = !1, Tt();
			}, j = null, N = (e) => {
				if (g.has(e) || e.button !== 0 || e.pointerType === "touch" || !(e.target instanceof Element)) return;
				let n = e.target.closest("[aria-haspopup]");
				n && t.contains(n) && !n.matches(":disabled, [data-disabled], [aria-disabled='true']") && (n.getAttribute("aria-expanded") === "true" || ft() || (e.stopPropagation(), j = {
					id: e.pointerId,
					control: n
				}, D(e)));
			}, P = (e) => {
				let t = j;
				if (!t || e.pointerId !== t.id || (j = null, ve = !1, Tt(), e.type !== "pointerup" || !(e.target instanceof Node) || !t.control.contains(e.target))) return;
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
				g.add(n), t.control.dispatchEvent(n), Tt();
			}, F = (e) => {
				e.pointerType !== "mouse" || E() || (W = !0, Tt());
			}, V = () => {
				ve = W = !1, Tt();
			}, ae = () => {
				ye = !0;
			}, oe = () => {
				ye = !1;
			};
			addEventListener("keydown", ae, { capture: !0 }), addEventListener("pointerdown", oe, { capture: !0 }), t.addEventListener("pointerdown", N, { capture: !0 }), addEventListener("pointerup", P, { capture: !0 }), addEventListener("pointercancel", P, { capture: !0 }), t.addEventListener("pointerdown", D), t.addEventListener("pointerup", O), t.addEventListener("pointercancel", O), t.addEventListener("pointerenter", F), t.addEventListener("pointerleave", V);
			let se = new IntersectionObserver(([e]) => {
				w.visible = e.isIntersecting, Tt();
			});
			se.observe(t);
			let le = new ResizeObserver(Tt);
			le.observe(t);
			let H = (e) => {
				if (!(e.target instanceof Element)) for (let e of [...p, mn]) e && (e.scrolled = !0);
				f && (f.repaint = !0), y && (y.repaint = !0), s.wake();
			};
			return addEventListener("scroll", H, {
				passive: !0,
				capture: !0
			}), s.add(w), () => {
				removeEventListener("keydown", ae, { capture: !0 }), removeEventListener("pointerdown", oe, { capture: !0 }), t.removeEventListener("pointerdown", N, { capture: !0 }), removeEventListener("pointerup", P, { capture: !0 }), removeEventListener("pointercancel", P, { capture: !0 }), t.removeEventListener("pointerdown", D), t.removeEventListener("pointerup", O), t.removeEventListener("pointercancel", O), t.removeEventListener("pointerenter", F), t.removeEventListener("pointerleave", V);
				for (let e of [
					"--glass-sway-y",
					"--glass-sway-sx",
					"--glass-sway-sy",
					"--glass-label",
					"--glass-label-blur",
					"--glass-lit"
				]) t.style.removeProperty(e);
				delete t.dataset.glassAnchor, delete t.dataset.glassMorphing, pe(""), ve = W = !1, s.remove(w), n.clearRect(0, 0, e.width, e.height), se.disconnect(), le.disconnect(), removeEventListener("scroll", H, { capture: !0 });
				for (let e of p) clearTimeout(e.timer);
				delete t.dataset.glassReady, delete t.dataset.glassTone, f = null, l = null;
			};
		}, mn = null;
		return {
			setTrigger: pn,
			setPanel: (e, t, n) => {
				let r = e?.parentElement, i = e?.getContext("2d");
				if (!e || !r || !i) return () => {};
				let l = h();
				if (!l) return r.dataset.glassOff = "", () => {};
				c = l, u = r, d = t;
				let p = mn = S0(), m = {
					canvas: e,
					ctx: i,
					dirty: !0,
					visible: r.hasAttribute("data-open"),
					choices: o,
					step: () => G,
					lens: (t) => {
						t && fn();
						let r = sn();
						if (!r?.c || r.t < .004 && !ft()) return rt = !1, null;
						let { a: i, c: o } = r, c = Math.floor(Math.min(i.left, o.left) - 28), l = a ? s * v.drop : 0, u = Math.floor(Math.min(i.top, o.top) - 28 - Math.max(l, 0)), d = {
							L: c,
							T: u,
							W: Math.ceil(Math.max(i.right, o.right) + 28 - c),
							H: Math.ceil(Math.max(i.bottom, o.bottom) + 56 + Math.max(-l, 0) - u)
						}, m = r.seam.left - c, h = r.seam.top - u;
						if (yt(e, "clip-path", r.parted || r.morph ? "" : `path(evenodd,"M0 0H${d.W}V${d.H}H0Z M${m} ${h}H${r.seam.right - c}V${r.seam.bottom - u}H${m}Z")`), n && r.blob) {
							let e = r.body.cx + r.blob.x, t = r.body.cy + r.blob.y;
							yt(n, "inset", `${(t - r.blob.hy - o.top - r.edge.top).toFixed(1)}px ${(o.right - e - r.blob.hx - r.edge.left).toFixed(1)}px ${(o.bottom - t - r.blob.hy - r.edge.top).toFixed(1)}px ${(e - r.blob.hx - o.left - r.edge.left).toFixed(1)}px`), yt(n, "border-radius", `${r.blob.r.toFixed(1)}px`), yt(n, "opacity", r.out.toFixed(3));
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
							...ln(d, r, p, Tt, r.card),
							...dn(r, d),
							reflection: r.parted ? void 0 : un(d, i.height),
							lightOf: _,
							left: c - o.left - r.edge.left,
							top: u - o.top - r.edge.top
						} : {
							...ln(d, r, p, Tt, r.parted ? 1 : r.morph ? r.card : 0),
							...g,
							lightOf: _,
							left: c - o.left - r.edge.left,
							top: u - o.top - r.edge.top
						};
					},
					drawn: () => {
						rt || (rt = !0, f && (f.dirty = !0));
					},
					lost: () => {
						r.dataset.glassOff = "";
					}
				};
				y = m;
				let g = (e) => !!e && !e.matches("[data-disabled], [aria-disabled='true']"), _ = (e) => {
					e.button > 0 || !(e.target instanceof Element) || !g(e.target.closest(p0)) || (Et(e.clientX, e.clientY, 1, !0), Tt());
				}, b = (e) => {
					if (e.key !== "Enter" && e.key !== " ") return;
					let t = document.activeElement?.closest(p0) ?? r.querySelector(`${u0}[data-highlighted]`);
					if (!g(t) || !r.contains(t)) return;
					let n = t.getBoundingClientRect();
					Et(n.left + n.width / 2, n.top + n.height / 2, 1, !0), Tt();
				};
				r.addEventListener("pointerdown", _), r.addEventListener("keydown", b);
				let x = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g, S = new MutationObserver((e) => {
					let t = (r.getAttribute("style") ?? "").replace(x, "");
					e.every((e) => e.attributeName === "style") ? e.some((e) => (e.oldValue ?? "").replace(x, "") !== t) && (f && (f.repaint = !0), m.repaint = !0, l.wake()) : (ft() && (m.visible = !0), Tt());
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
				let C = new ResizeObserver(Tt);
				C.observe(r);
				let w = new IntersectionObserver(([e]) => {
					m.visible = e.isIntersecting, Tt();
				});
				return w.observe(r), l.add(m), Tt(), () => {
					l.remove(m), r.removeEventListener("pointerdown", _), r.removeEventListener("keydown", b), i.clearRect(0, 0, e.width, e.height), S.disconnect(), C.disconnect(), w.disconnect(), delete r.dataset.glassTone, y = null, clearTimeout(p.timer), mn = null, rt = !1, u = null, d = null, Tt();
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
var tv = U.createContext({
	size: "md",
	vertical: !1
}), nv = U.createContext(!1);
function rv({ children: e, orientation: t, disabled: n, loop: r, ...i }) {
	return U.useContext(nv) ? /* @__PURE__ */ X.jsx(s0, {
		disabled: n,
		...i,
		children: e
	}) : /* @__PURE__ */ X.jsx(a0, {
		orientation: t,
		disabled: n,
		loop: r,
		...i,
		children: /* @__PURE__ */ X.jsx(nv.Provider, {
			value: !0,
			children: e
		})
	});
}
var iv = {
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
}, av = {
	sm: "h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
	md: "h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
	lg: "h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"
}, ov = {
	sm: 12,
	md: 14,
	lg: 18
}, sv = {
	sm: 6,
	md: 8,
	lg: 8
}, cv = {
	shadowOffset: .35,
	shadowSoftness: .35
}, lv = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
function uv({ children: e, orientation: t = "horizontal", size: n = "md", material: r = "tinted", tint: i, disabled: a, loop: o, tempo: s, className: c = "", ...l }) {
	let u = t === "vertical", d = U.useContext(C0);
	if (U.Children.toArray(e).some((e) => U.isValidElement(e) && e.type === uv)) return /* @__PURE__ */ X.jsx(rv, {
		orientation: t,
		disabled: a,
		loop: o,
		"data-glass-tempo": s,
		className: `inline-flex shrink-0 gap-2 ${u ? "flex-col items-stretch" : "items-center"} ${c}`,
		...l,
		children: e
	});
	let f = r === "tinted" && !/(^|\s)!?bg-/.test(c) ? "bg-white text-neutral-900" : "", p = /(^|\s)!?rounded-/.test(c) ? "" : u ? iv[n].stacked : "rounded-full";
	return /* @__PURE__ */ X.jsxs(rv, {
		orientation: t,
		disabled: a,
		loop: o,
		"data-glass-host": "",
		"data-glass-tempo": s,
		"data-glass-fill": d && r === "tinted" ? "" : void 0,
		className: `inline-flex shrink-0 ${u ? "flex-col items-stretch" : "items-center"} ${p} ${iv[n].pad} font-semibold whitespace-nowrap select-none ${lv[r]} ${f} ${c}`,
		...l,
		children: [d ? /* @__PURE__ */ X.jsx(E0, { popup: d }) : /* @__PURE__ */ X.jsx(a_, {
			material: r,
			tint: i,
			optics: u ? cv : void 0
		}), /* @__PURE__ */ X.jsx(tv.Provider, {
			value: {
				size: n,
				vertical: u
			},
			children: e
		})]
	});
}
function dv({ children: e, asChild: t = !1, reveal: n, className: r = "", type: i = "button", ...a }) {
	let { size: o } = U.useContext(tv), s = U.useContext(nv), c = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${av[o]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`, [l, u] = U.useState(!1), d = U.useRef(0);
	U.useEffect(() => () => clearTimeout(d.current), []);
	let f = n !== void 0 && !t, p = (e, t, n = 0) => {
		clearTimeout(d.current);
		let r = () => {
			u(t), function(e) {
				let t = h();
				if (!t || r_.has(e)) return;
				r_.add(e);
				let n = /* @__PURE__ */ new Map(), r = 0;
				t.drive((t) => {
					let i = !1, a = e.querySelectorAll("[data-glass-host]");
					for (let t of e.matches("[data-glass-host]") ? [e, ...a] : a) {
						let e = t.getBoundingClientRect(), r = `${e.left.toFixed(2)}|${e.top.toFixed(2)}|${e.width.toFixed(2)}|${e.height.toFixed(2)}`;
						r !== n.get(t) && (n.set(t, r), t.dispatchEvent(new Event("glass-measure")), i = !0);
					}
					return (r = i ? 0 : r + t) < .25 && e.isConnected ? !0 : (r_.delete(e), !1);
				});
			}(e.closest("[role=\"toolbar\"]") ?? e.closest("[data-glass-host]") ?? e);
		};
		n ? d.current = window.setTimeout(r, n) : r();
	}, { onPointerEnter: m, onPointerLeave: g, onFocus: _, onBlur: v, style: y, ...b } = a, x = f ? {
		"aria-label": n,
		...b,
		style: {
			"--glass-gap": `${sv[o]}px`,
			...y,
			paddingInline: `calc(${ov[o]}px * max(var(--glass-open, 0), ${+!!l}))`
		},
		onPointerEnter: (e) => (m?.(e), p(e.currentTarget, !0)),
		onPointerLeave: (e) => (g?.(e), p(e.currentTarget, !1, e.pointerType === "touch" ? 1200 : 0)),
		onFocus: (e) => (_?.(e), e.currentTarget.matches(":focus-visible") && p(e.currentTarget, !0)),
		onBlur: (e) => (v?.(e), p(e.currentTarget, !1))
	} : a, S = f ? `transition-[padding] ${t_}` : "", C = f ? /* @__PURE__ */ X.jsx(n_, {
		word: n,
		shown: l,
		keep: !0,
		children: e
	}) : /* @__PURE__ */ X.jsx(e_, { children: e });
	if (s) return /* @__PURE__ */ X.jsx(o0, {
		render: t ? U.Children.only(e) : void 0,
		type: i,
		className: `${c} ${S} ${r}`,
		...x,
		children: t ? void 0 : C
	});
	if (t) {
		let t = U.Children.only(e);
		return U.cloneElement(t, {
			...a,
			className: `${c} ${t.props.className ?? ""} ${r}`
		});
	}
	return /* @__PURE__ */ X.jsx("button", {
		type: i,
		className: `${c} ${S} ${r}`,
		...x,
		children: C
	});
}
(function([e, t, n, r]) {
	let i = (e, t, n) => 3 * e * n * (1 - n) * (1 - n) + 3 * t * n * n * (1 - n) + n * n * n;
	return (a) => {
		if (a <= 0) return 0;
		if (a >= 1) return 1;
		let o = 0, s = 1, c = a;
		for (let t = 0; t < 20; t++) i(e, n, c) < a ? o = c : s = c, c = (o + s) / 2;
		return i(t, r, c);
	};
})([
	.35,
	-.02,
	.43,
	1
]);
function fv(e) {
	return e >= 1 ? 0 : Math.exp(-3 * e) * Math.cos(3 * Math.PI * e) * (1 - e);
}
{
	let e = 0;
	for (let t = 1; t < 400; t++) e = Math.min(e, fv(t / 400));
	-e;
}
// node_modules/@ui-sdk/core/dist/foundation/forms/text-field.js
var pv = /* @__PURE__ */ new WeakMap(), mv = (e) => {
	let t = e.value ?? e.defaultValue ?? "";
	return {
		value: t,
		filled: t !== ""
	};
};
function hv({ store: e, options: t, element: n }, r, i) {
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
		return !i || i.value === e || (s = !0, ut(i, e, { asUser: !0 }), s = !1), !0;
	}
	function d(t, n) {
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
	let f = {
		getValue: () => e.get().value,
		setValue: (e, { reason: t = "imperative", event: n } = {}) => l(e, t, n),
		clear: ({ reason: e = "imperative", event: t } = {}) => l("", e, t),
		focus: () => a()?.focus(),
		internal: {
			clearPress: (e) => l("", "clear-press", e),
			bind(n) {
				pv.set(n, f), o() || (n.value === "" && n.defaultValue === "" && ut(n, e.get().value), c(n.value));
				let i = [
					ft(n, (e) => {
						e === "write" && !o() && c(n.value);
					}),
					u(n, "input", (e) => d(n, e)),
					u(n, "compositionend", (e) => d(n, e)),
					u(n.ownerDocument, "reset", (i) => {
						i.target === n.form && st(i, () => {
							let i = t().defaultValue ?? n.value, a = (e) => {
								n.value !== e && (n.value = e);
							};
							i === e.get().value ? a(i) : r("value", i, { reason: "reset" }) ? o() || (a(i), c(i)) : a(e.get().value);
						});
					}, { capture: !0 })
				];
				return () => {
					pv.delete(n), i.forEach((e) => e());
				};
			}
		}
	};
	return f;
}
// node_modules/@ui-sdk/core/dist/components/input/input.js
function gv() {
	return function() {
		let e, t = /* @__PURE__ */ new Map(), n = (t) => t === "internal" ? void 0 : e?.[t], r = (r) => {
			let i = t.get(r);
			return i || (i = (...t) => {
				let i = n(r);
				if (typeof i == "function") return i.apply(e, t);
			}, t.set(r, i), i);
		}, i = (t) => {
			if (!e) return dr(t) ? r(t) : void 0;
			let i = n(t);
			return typeof i == "function" ? r(t) : i;
		}, a = (t) => t !== "internal" && !!e && Object.hasOwn(e, t);
		return new Proxy(/* @__PURE__ */ Object.create(null), {
			get(t, n) {
				return n === or ? (t) => {
					e = t;
				} : n === cr ? e !== void 0 : n === sr ? (t) => {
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
	}();
}
var _v = /* @__PURE__ */ ya({
	name: "input",
	options: {
		value: "string",
		defaultValue: "string",
		onValueChange: "callback",
		controller: "value"
	},
	state: (e) => mv(e),
	live: ["value"],
	sync: (e) => e.value === void 0 ? {} : {
		value: e.value,
		filled: e.value !== ""
	},
	api: (e) => hv(e, _o(e), "root"),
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
}), vv = "input:not([type=\"hidden\"]), textarea";
function yv(e) {
	return {
		"data-filled": e.filled ? "" : void 0,
		"data-disabled": e.disabled ? "" : void 0,
		"data-readonly": e.readOnly ? "" : void 0
	};
}
var bv = /* @__PURE__ */ ya({
	name: "input",
	state: (e) => ({
		filled: !1,
		disabled: !1,
		readOnly: !1
	}),
	api: ({ store: e, element: t }) => {
		go();
		let n = () => t("group")?.querySelector(vv) ?? void 0;
		return {
			control: n,
			clear(t) {
				let r = n();
				if (!r || e.get().disabled || e.get().readOnly) return;
				let i = pv.get(r);
				i ? i.internal.clearPress(t) : ut(r, "", { asUser: !0 }), r.focus();
			},
			internal: { update: (t) => e.set(t) }
		};
	},
	slots: (e) => ({
		group: e({
			state: (e) => e,
			attrs: (e) => yv(e),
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
						ft(r, s),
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
				...yv(e)
			}),
			press: ({ api: e }, t) => e.clear(t)
		})
	}),
	agent: { shown: () => !1 }
}), 
// node_modules/@ui-sdk/react/dist/text-control.js
xv = () => {};
// node_modules/@ui-sdk/react/dist/input.js
function Sv({ value: e, defaultValue: t, onValueChange: n, controller: r, debug: i, render: a, ...o }) {
	let s = t1(), c = om(_v, {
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
		onChange: o.onChange ?? (e === void 0 ? void 0 : xv),
		render: r1(s, "input", a)
	};
	return ih(c, "root", {
		disabled: o.disabled || s?.disabled,
		readOnly: o.readOnly,
		required: o.required
	}, l, "input");
}
function Cv({ debug: e, ...t }) {
	return ih(om(bv, { debug: e }), "group", {}, t, "div");
}
ah(bv, { clear: "button" }).Clear;
// src/components/liquid-glass/glass-input.tsx
var wv = {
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
}, Tv = {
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
}, Ev = {
	clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
}, ey = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", ty = {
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
}, ny = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, ry = () => /* @__PURE__ */ X.jsx("svg", {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2.25,
	strokeLinecap: "round",
	"aria-hidden": !0,
	children: /* @__PURE__ */ X.jsx("path", { d: "M7 7l10 10M17 7 7 17" })
});
function iy({ size: e = "md", start: t, end: n, clearable: r = !0, clearLabel: i = "Clear", shake: a = !0, material: o = "clear", tint: s = .74, blur: c = 3.5, optics: l, className: u = "", inputClassName: d = "", controller: f, value: p, defaultValue: m, onValueChange: h, disabled: g, readOnly: _, ...v }) {
	let y = wv[e], b = U.useMemo(() => ({
		...Tv,
		...l,
		dark: {
			...Tv.dark,
			...l?.dark
		}
	}), [l]), [x] = U.useState(gv), S = f ?? x, [C, w] = U.useState(() => (m ?? "") !== ""), T = r && (p === void 0 ? C : p !== "") && !g && !_, E = (e) => {
		S.clear({
			reason: "clear-press",
			event: e.nativeEvent
		}), S.focus();
	}, D = U.useRef(null);
	U.useEffect(() => {
		let e = D.current, t = e?.querySelector("input"), n = e?.closest("[data-slot=\"field\"]") ?? e;
		if (!n || !t || !a) return;
		let r, i = () => {
			var e, t;
			ny() || r?.playState === "running" && Number(r.currentTime ?? 0) < 60 || (r?.cancel(), r = (e = n.animate(ty.x.map((e) => ({
				transform: `translateX(${e}px)`,
				easing: ty.ease
			})), { duration: ty.ms }), (t = document.timeline.currentTime) !== null && (e.startTime = t), e));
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
	return /* @__PURE__ */ X.jsxs(Cv, {
		ref: D,
		"data-glass-host": "",
		style: {
			height: y.h,
			paddingLeft: y.pad,
			paddingRight: y.pad
		},
		className: `group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${y.text} ${y.icon} ${O} ${Ev[o]} ${u}`,
		children: [
			/* @__PURE__ */ X.jsx(a_, {
				material: o,
				tint: s,
				blur: c,
				swell: !1,
				droplet: r ? T ? "apart" : "merged" : "none",
				optics: b
			}),
			t && /* @__PURE__ */ X.jsx("span", {
				className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",
				children: t
			}),
			/* @__PURE__ */ X.jsx(Sv, {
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
			n && /* @__PURE__ */ X.jsx("span", {
				className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none",
				children: n
			}),
			r && /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx("span", {
				"aria-hidden": !0,
				className: `-ml-2 shrink-0 transition-[width] duration-300 ${ey}`,
				style: { width: T ? y.h * 1.25 - y.pad / 2 : 0 }
			}), /* @__PURE__ */ X.jsx("button", {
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
				children: /* @__PURE__ */ X.jsx("span", {
					"aria-hidden": !0,
					className: `grid place-items-center transition-[opacity,scale,filter] ${ey} ${T ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,
					children: /* @__PURE__ */ X.jsx(ry, {})
				})
			})] })
		]
	});
}
// node_modules/@ui-sdk/core/dist/components/select/select.js
var ay = /* @__PURE__ */ ya({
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
			listing: af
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
		Tl(e, ["highlighted", "prepared"], (e) => e ? void 0 : {
			highlighted: null,
			prepared: !0
		});
		let a = _o(e), o = "selected", s, c = "imperative", d = !1, f = (e) => (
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
		})(e, r().itemToValue), p = () => i("trigger"), m = (e) => p()?.focus(e), h = () => E.element() ?? i("content"), g = () => i("input"), _ = () => up(n.get()), v = () => {
			let { searchable: e, mounted: t, query: r } = n.get();
			return e && t ? r : "";
		}, y = bf({
			count: () => b.count(),
			status: () => n.get().status,
			onLoadMore: () => r().onLoadMore
		}), b = function(e) {
			return function(e, t) {
				let { store: n } = e, r = typeof e.focus == "function" ? e.focus : () => e.focus, i = it(), a = /* @__PURE__ */ new Map(), o = gs(), s = /* @__PURE__ */ new Set(), c, l, u, d, f = 0, p = 0, m = (t, n) => {
					if (n?.data === t) return n;
					let r = Ts(t, e.toKey);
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
							flat: Ts(o, e.toKey)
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
							a?.el.isConnected && (t?.isConnected && tt(a.el, t) ? n : r).push(b(e, a));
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
					r() === "real" && n && e.active() && t.focus({ preventScroll: !0 }), e.keepInView?.() !== !1 && ec(t, (e.scrollRoot ?? e.container)?.());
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
					if (s !== -1 || typeof t != "number") return a[bs(s, t, a.length, r)].key;
					let c = i.findIndex((e) => e.key === o);
					if (c !== -1) {
						let e = i.slice(0, c).filter((e) => !e.disabled).length;
						return a[bs(t > 0 ? e - 1 : e, t, a.length, r)].key;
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
			}(e, ic);
		}({
			store: n,
			focus: () => _() ? "virtual" : "real",
			items: () => n.get().items,
			emptyItems: () => r().emptyItems,
			showEmpty: () => n.get().searchable && n.get().mounted && !n.get().query.trim(),
			toKey: f,
			filter: () => n.get().searchable ? r().filter ?? "contains" : void 0,
			rank: () => typeof r().filter == "function",
			query: v,
			loop: () => r().loop ?? !0,
			skipDisabled: !0,
			active: () => n.get().open,
			onHighlight: (e, t, n) => r().onHighlight?.(e === null || Sf(e) ? null : b.valueOf(e) ?? null, {
				index: t,
				event: n
			}),
			onLastReached: y.reached,
			container: () => i("list") ?? h(),
			scrollRoot: h,
			onRegister() {
				d || (d = !0, _r(() => {
					d = !1, n.set({ mounts: n.get().mounts + 1 });
				}));
			}
		}), x = function(e) {
			let { store: t, options: n, listbox: r, toKey: i, onDestroy: a } = e, o, s = !1, c = !1, l = [], u, d, f = !1;
			a(m), mr({ store: t }, ["value", "initial"], (e, t, n) => {
				if (e.multiple === void 0 || e.multiple === t.multiple) return;
				let r = (t) => e.multiple ? uu(t) : Array.isArray(t) ? t[0] ?? null : t;
				return {
					initial: r(t.initial),
					...n.value === void 0 && { value: r(t.value) }
				};
			});
			function p(e) {
				let t = n(), { itemToValue: r } = t, a = u?.value === e ? u : void 0, s = o?.restoring === a ? o : void 0;
				if (s && s.value === e && s.options === t) return s;
				if (s && s.itemToValue === r && (Array.isArray(e) ? yr(s.values, e) : s.value === e)) return s.value = e, s.options = t, s;
				let c = [...uu(e)], l = c.map((e, t) => a?.keys.get(t) ?? i(e));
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
				let n = [...uu(e.value)], i = new Map(e.keys);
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
					if (!yr(f, c)) return m();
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
			toKey: f,
			onDestroy: e.onDestroy
		});
		{
			let e = n, t = b, r = {
				entry: (e, t) => x.isSelected(e, t) ? "s" : "",
				inputs: () => [n.get().value]
			}, i;
			hr({ store: e }, ["listing"], (e) => {
				let n = [...t.listingInputs(), ...r?.inputs() ?? []];
				if (!i || !yr(n, i.inputs)) {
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
			let n = e, { store: r, element: i, options: a } = n, { preset: o } = t, s = t.slot ?? "content", c = t.trigger ?? "trigger", d = _o(n), f = (e) => e !== void 0 && n.props(s, e) || mu(n, s)[0]?.props || n.props(s) || {}, p = () => {
				if (y?.trigger) return y.trigger();
				let e = r.get().trigger;
				return e !== null && i(c, e) || i(c);
			}, m = null, h, g = () => {
				let e = r.get().trigger;
				if (y?.trigger || e === null || e === m) return p();
				let t = h ?? mu(n, c).length <= 1;
				return i(c, e) ?? (t ? i(c) : void 0);
			}, _ = r.get().open;
			r.subscribe(() => {
				let { open: e, trigger: t } = r.get();
				e !== _ && (_ = e, e && (m = t !== null && !i(c, t) ? t : null, h = mu(n, c).length <= 1));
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
					return j;
				},
				get control() {
					return M;
				},
				triggerElement: p,
				triggerSlot: c,
				triggerDisabled: (e) => !!n.props(c, e)?.disabled,
				contentProps: f
			}, y = v.rules = t.rules?.(v), b = o.dismissal?.(a, y), x = o.presentation?.(v, b), S = o.press?.(v), C = o.group?.(v), w = o.hover?.(v, C), E = o.focus?.(v), D = o.triggerName?.(v);
			o.resetStyles?.prepare(n.label, s), o.placement?.prepare();
			function O(e, t) {
				if (o.modal !== void 0) return { modal: e.modal ?? (t.presentation === "sheet" || o.modal) };
			}
			function k() {
				let e = O(a(), r.get());
				e && r.set(e);
			}
			function A(e, t) {
				y?.dismiss ? y.dismiss(e, t) : M.hide({
					reason: e,
					...t
				});
			}
			let j = function(e) {
				let t = function(e, t) {
					let n = { ...il[e] };
					for (let e of Object.keys(nl)) {
						let r = t[e];
						r !== void 0 && Object.assign(n, { [e]: r });
					}
					return n;
				}(e.preset, e), n = () => typeof t.tab == "function" ? t.tab(e.modal()) : t.tab, { store: r } = e, i, a, o, s, c, d, f = r.get().open ? "initial" : "imperative", p = t.focusOnMount && r.get().open, m = !1, h = !1, g = !1, _ = !0, v, y, b = r.get().open, x = () => void 0, S = [], C = e.returnTrigger ?? e.trigger, w, E, D, O, k = (t, n) => e.onOpenChangeComplete?.(t, n), A = (e) => e || !!a?.el && l;
				Tl({ store: r }, ["mounted"], (e) => A(e) === e ? { mounted: e } : void 0);
				function j(e) {
					v = e;
					let t = e?.isContentEditable ? e.ownerDocument.getSelection() : null;
					y = t?.rangeCount && e.contains(t.anchorNode) ? eu(t) : void 0;
					let n = v && gc(v), r = n ? void 0 : _c();
					x = n?.returnTarget ?? (() => r);
				}
				let M = r.get().open;
				r.subscribe(() => {
					let { open: n } = r.get();
					if (n === M) return;
					if (M = n, n) {
						if (O?.(!0), e.onOpenChange?.(!0), s?.(), s = void 0, a) for (let e of [a.el, a.backdrop]) e && xl(e, !0);
						p = !0, m = !0, _ = !0;
						let t = l ? So() : null;
						j(t && t !== t.ownerDocument.body ? t : void 0);
						let n = C();
						b = f === "imperative" || g && !!v && !gc(v) && !_c() && !(n && wo(n, v));
						let o = !!a;
						r.set({ mounted: !0 }), i ? (o && B(), ee()) : l || (m = !1, k(!0));
						return;
					}
					let h = t.movesFocus && _;
					_ = !0, p = !1, m = !1, f = "imperative", g = !1;
					let S = O?.(!1), w = a?.el;
					o && function(e) {
						cc.closed = e, setTimeout(() => {
							cc.closed === e && (cc.closed = void 0);
						});
					}(F());
					let T = x, E = y;
					if (y = void 0, !w || !l) {
						e.onOpenChange?.(!1, S), r.set({ mounted: !1 }), k(!1, S);
						return;
					}
					let D = So(), A = e.trigger(), N = !D || D === w.ownerDocument.body || wo(w, D) || !!o && hc(o, D) && !(A && wo(A, D));
					e.onOpenChange?.(!1, S), i?.config.onClose?.();
					let P = cc.pushed ?? 0, I = [w, ...a?.backdrop ? [a.backdrop] : []], R = I.length, te = I.map((e) => (xl(e, !1), function(e, t) {
						pl.get(e)?.(), e.removeAttribute("data-starting-style"), e.setAttribute("data-ending-style", "");
						let n = e.hasAttribute("inert");
						e.setAttribute("inert", "");
						let r = e.ownerDocument?.defaultView?.MutationObserver, i = !1, a = r && new r(() => i = !0);
						a?.observe(e, { attributeFilter: ["inert"] });
						let o = 0, s = () => {
							cancelAnimationFrame(o), pl.delete(e), e.removeAttribute("data-ending-style"), i ||= !!a?.takeRecords().length, a?.disconnect(), i || e.toggleAttribute("inert", n);
						}, c = !1, l = bl(e, () => {
							if (!c) return s(), t();
							pl.set(e, s), o = requestAnimationFrame(() => {
								o = requestAnimationFrame(s);
							}), t();
						});
						return c = !0, () => {
							l(), s();
						};
					}(e, () => {
						--R > 0 || (s = void 0, r.set({ mounted: !1 }), B(), k(!1, S));
					})));
					if (R > 0 && (s = () => te.forEach((e) => e())), c?.(), c = void 0, d?.(), d = void 0, !h || !N) return;
					if (h === !0) {
						L(w, T, !1, E);
						let e = So();
						setTimeout(() => {
							e && !e.isConnected && tu() && !uc(P) && L(w, T);
						});
						return;
					}
					if (h === "unless-moved") {
						queueMicrotask(() => {
							let e = So();
							e && e !== w.ownerDocument.body && !wo(w, e) || uc(P) || L(w, T, !1, E);
						});
						return;
					}
					let z = () => {
						ne(), clearTimeout(re), setTimeout(() => {
							let e = So();
							e && e !== w.ownerDocument.body || L(w, T, !1, E);
						});
					}, ne = u(window, "pointerup", z, { capture: !0 }), re = setTimeout(z, 1e3);
				});
				function N(t, n, r = x, i = !1) {
					let a = () => r(n, i), o = () => I(t, i);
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
				let P = !1;
				function F(e = El, t = !1) {
					if (!P) {
						P = !0;
						try {
							return wl(N(a?.el, e, x, t), e);
						} finally {
							P = !1;
						}
					}
				}
				function I(e, t = !1) {
					let n = S[0]?.node;
					if (n?.isConnected && !e?.contains(n)) {
						for (let t of [...S.slice(1).map((e) => e.node), n.ownerDocument.body]) {
							let r = dl(t).filter((t) => !e?.contains(t)), i = r.find((e) => tt(n, e) && !n.contains(e)) ?? r.filter((e) => tt(e, n)).pop();
							if (i) return i;
						}
						return;
					}
					let r = S.findIndex((e, t) => !e.node.isConnected && S[t + 1]?.node.isConnected);
					if (r === -1) return;
					let { next: i, previous: a } = S[r], o = S[r + 1].node, s = (e) => !!e?.isConnected && e.parentNode === o, c = s(i) ? i.previousElementSibling === a : !i && (a ? s(a) && !a.nextElementSibling : !o.firstElementChild);
					if (t && !c) return;
					let l = (e, t) => e.contains(t) || tt(e, t), u = s(i) ? (e) => l(i, e) : s(a) ? (e) => tt(a, e) && !a.contains(e) : (e) => l(o, e);
					for (let { node: t } of S.slice(r + 1)) {
						let n = dl(t).filter((t) => !e?.contains(t)), r = s(a) ? n.filter((e) => !l(a, e) || a.contains(e)).pop() : void 0, i = n.find(u) ?? r ?? n[0];
						if (i) return i;
					}
				}
				function L(t, n, r = !1, i, a = e.finalFocus?.() ?? "trigger") {
					if (a === "none") return;
					let o = (e) => {
						if (!El(e) || t.contains(e)) return !1;
						let n = e.ownerDocument.getSelection(), r = i && e === v ? n?.rangeCount && e.contains(n.anchorNode) ? eu(n) : i : void 0;
						if (function(e) {
							co(), e.focus({ preventScroll: !0 });
						}(e), So() !== e) return !1;
						if (r && e.contains(r.range.startContainer)) {
							let { startContainer: e, startOffset: t, endContainer: i, endOffset: a } = r.range;
							r.backward ? n?.setBaseAndExtent(i, a, e, t) : n?.setBaseAndExtent(e, t, i, a);
						}
						return !0;
					}, s = N(t, o, n, r);
					a !== "trigger" && s.unshift(() => function(e, t) {
						return typeof e == "function" ? e() ?? void 0 : typeof e == "string" ? t.querySelector(e) ?? void 0 : e;
					}(a, t.ownerDocument)), wl(s, o);
				}
				function R(e) {
					var n;
					if (!p || !a || !r.get().open || !t.movesFocus) return;
					p = !1;
					let i = f === "initial" && t.focusOnMount ? "auto" : (n = f) === "initial" || n === "hover" ? "none" : n === "touch" ? "popup" : "auto";
					if (i === "none") return;
					let o = () => {
						if (!a || !r.get().open) return;
						let t = i === "popup" ? a.el : e?.();
						t && (function(e) {
							co(), e.focus({ preventScroll: !0 });
						}(t), function(e) {
							e.localName === "input" && Cl.has(e.type) && e.value && e.getAttribute("aria-expanded") !== "true" && e.select();
						}(t));
					};
					h ? requestAnimationFrame(() => {
						let e = So();
						a && e && wo(a.el, e) || o();
					}) : o();
				}
				function ee() {
					if (!i || a) return;
					let { el: s, config: l } = i;
					a = {
						el: s,
						cleanup: () => {},
						backdrop: l.backdrop?.()
					}, a.cleanup = function(i, s) {
						let l = [], h = e.trigger(), g = s.host?.() ?? i;
						if (f === "initial" && !v) {
							let e = So();
							j(e && e !== e.ownerDocument.body && !wo(i, e) ? e : void 0);
						}
						i.removeAttribute("hidden"), g.removeAttribute("hidden");
						let _ = a?.backdrop;
						if (_) {
							let e = te(_, s.inline);
							l.push(() => {
								e(), z(_);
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
							w = t.place, E = t.follow, l.push(t, () => w = E = void 0), s.rendered && l.push(s.rendered(t.follow));
						}
						s.inline || xo() || g.style.zIndex || (g.style.zIndex = "2147483000"), l.push(ml(i, m ? () => {
							m = !1, k(!0);
						} : void 0)), lo();
						let y = e.modal(), b = t.blur, x = e.persistent?.() ?? [], O = C() ?? (!h && v?.isConnected ? v : void 0);
						(O || !h) && (S = []);
						for (let e = O ?? null; e && e !== i.ownerDocument.body; e = e.parentElement) S.push({
							node: e,
							next: e.nextElementSibling,
							previous: e.previousElementSibling
						});
						let A = {
							parent: e.parent?.() ?? (h && gc(h)),
							active: () => r.get().open,
							exiting: () => !r.get().open && r.get().mounted,
							modal: y.consumeOutsidePress,
							blocking: typeof t.blocking == "function" ? t.blocking(y) : t.blocking,
							outsidePress: t.outsidePress,
							shield: t.shield,
							component: e.owner?.component,
							id: e.owner?.id,
							el: i,
							contains: (t, n) => i.contains(t) && !(t === i && n && "clientX" in n && nu({
								x: n.clientX,
								y: n.clientY
							}, i.getBoundingClientRect())) || x.some((e) => e.contains(t)) || (e.contains ? e.contains(t, n) : !!e.trigger()?.contains(t)),
							overBackdrop: (e, t) => !!a?.backdrop && !nu({
								x: e,
								y: t
							}, a.backdrop.getBoundingClientRect()) && nu({
								x: e,
								y: t
							}, i.getBoundingClientRect()),
							returnTarget: F,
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
								let n = ru(i) ?? i.ownerDocument.activeElement;
								n?.tagName === "IFRAME" && !i.contains(n) && e.close("focus-out", {
									event: t,
									focus: !1
								});
							}))
						};
						o = A, iu.set(A, [i, ..._ ? [_] : []]), l.push(bc(A)), ou.set(A, {
							inside: (e) => e.contains(i) || !!h && e.contains(h),
							again: () => {
								let e = So();
								B();
								for (let e of [g, _]) try {
									e?.hidePopover();
								} catch {}
								ee(), e && e !== So() && e.focus({ preventScroll: !0 });
							}
						}), y.inertAndLock && au.add(A);
						for (let t of [e.onShow, s.onShow]) {
							let e = t?.(A);
							e && l.push(e);
						}
						let M, N, P, I = () => {
							let e = [
								i,
								...a?.backdrop ? [a.backdrop] : [],
								...x
							];
							h && t.keepTrigger && e.push(h);
							for (let t of fc()) t !== A && su(t, A) && e.push(...iu.get(t) ?? []);
							M = Sc(i.ownerDocument, i);
							let n = function(e) {
								let t = e, n = tl(t), r = !1, i = (e) => {
									let r = n;
									t = e, n = tl(e), r();
								};
								return Object.assign(() => {
									r || (r = !0, n());
								}, { keep(e) {
									return r ? () => {} : (i([...t, e]), () => {
										r || i(t.filter((t) => t !== e));
									});
								} });
							}(e);
							A.keep = n.keep, c = N = n;
						}, L = () => {
							P?.(), N?.(), M?.(), c === N && (c = void 0), N = M = A.keep = void 0;
						};
						y.inertAndLock && (P = T(() => {
							if (P = void 0, !r.get().open) return;
							let e = So();
							I(), n() === "trap" && e && !El(e) && (p = !0, R(s.initialFocus));
						})), D = () => {
							let n = e.modal();
							A.modal = n.consumeOutsidePress, A.blocking = typeof t.blocking == "function" ? t.blocking(n) : t.blocking, n.inertAndLock ? au.add(A) : au.delete(A), n.inertAndLock && !y.inertAndLock && r.get().open ? I() : !n.inertAndLock && y.inertAndLock && L(), y = n;
						}, l.push(L, () => D = void 0);
						let ne = new Set(fc());
						for (let e = A.parent; e; e = e.parent) ne.add(e);
						ne.delete(A);
						for (let e of ne) if (e.keep && su(A, e)) for (let t of [i, ..._ ? [_] : []]) l.push(e.keep(t));
						if (n() === "flow" && t.dismissOnFocusLoss) {
							let t;
							l.push(u(i.ownerDocument, "mousedown", (e) => {
								t = e, setTimeout(() => {
									t === e && (t = void 0);
								});
							}, { capture: !0 }), u(i.ownerDocument, "focusin", (n) => {
								let a = ru(i) ?? n.target;
								r.get().open && !hc(A, a) && (t && A.contains(a, t) || e.close("focus-out", {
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
							}, l = u(n.defaultView ?? window, "blur", c), d = u(n, "focusout", c), f = u(n, "focusin", (t) => {
								let n = i.indexOf(t.target), o = r;
								if (a(), n < 0 || !o) return;
								let s = dl(e), c = n === 0 ? -1 : 1;
								(s.at((s.indexOf(o) + c) % s.length) ?? e).focus({ preventScroll: !0 });
							});
							return () => {
								l(), d(), f(), a();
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
									performance.now() - (cc.escapeAt ?? -1e400) < 100 || e(t);
								}), () => n?.destroy();
							}((t) => e.close("back", {
								event: t,
								focus: !0
							}));
							t && (d = t, l.push(() => {
								t(), d === t && (d = void 0);
							}));
						}
						let re = (t) => {
							let n = t.target, r = t.submitter;
							(r?.getAttribute("formmethod") ?? n.getAttribute("method"))?.toLowerCase() === "dialog" && gc(n) === A && (t.preventDefault(), e.close("close-press", {
								event: t,
								focus: !0,
								returnValue: r?.value || void 0
							}));
						};
						i.addEventListener("submit", re), l.push(() => i.removeEventListener("submit", re)), r.get().open && !p && n() === "trap" && tu() && (p = !0);
						for (let e of fc()) {
							let t = ou.get(e);
							e !== A && t?.inside(i) && t.again();
						}
						return queueMicrotask(() => R(s.initialFocus)), () => {
							if (l.forEach((e) => e()), o === A && (o = void 0), !r.get().mounted && !s.inline) try {
								g.hidePopover();
							} catch {}
						};
					}(s, l);
				}
				function te(e, t = !1) {
					if (e.removeAttribute("hidden"), t) return ml(e);
					e.setAttribute("popover", "manual");
					try {
						e.showPopover();
					} catch {}
					return !xo() && !e.style.zIndex && (e.style.zIndex = "2147483000"), ml(e);
				}
				function z(e) {
					if (!r.get().mounted) try {
						e.hidePopover();
					} catch {}
				}
				function B() {
					if (!a) return;
					let { cleanup: e } = a;
					a = void 0, e();
				}
				return {
					bind(n, o = {}) {
						let s = !1, c = ol(n), l = () => {
							i = {
								el: n,
								config: o
							}, r.get().mounted && (a && a.el !== n && B(), ee());
						};
						return n.isConnected ? l() : queueMicrotask(() => {
							!s && n.isConnected && l();
						}), () => {
							s = !0;
							let o = e.finalFocus?.() ?? "trigger";
							if (c(), i?.el === n && (i = void 0, a?.el === n)) {
								let e = So(), a = r.get().open && t.movesFocus && (!e || e === n.ownerDocument.body || wo(n, e)), s = x;
								if (B(), a) {
									let e = y;
									y = void 0, queueMicrotask(() => {
										!i && !n.isConnected && tu() && L(n, s, !0, e, o);
									});
								}
							}
						};
					},
					keydown: function(t) {
						if (t.key === "Escape" && o) return function(e, t) {
							yc(vc(e), t, e);
						}(o, t);
						let r = a?.el;
						if (t.key !== "Tab" || !r) return;
						let i = n();
						if (i === "native") return;
						if (i === "close") return e.close("focus-out", {
							event: t,
							focus: !1
						});
						let s = dl(r), c = fl(r), l = c[0], u = c.at(-1), d = So(), f = !l || d === l || d === r, p = !u || d === u, m = i === "trap" ? function(e, t) {
							let n = (e) => {
								for (let n = e; n && n !== t; n = n.parentElement) if (n.assignedSlot) return !0;
								return !1;
							};
							return e.filter((e) => e.tabIndex > 0 && !n(e)).sort((e, t) => e.tabIndex - t.tabIndex);
						}(s, r) : [];
						if (m.length) {
							let e = [...m, ...s.filter((e) => !m.includes(e))], n = e.indexOf(d), i = d === r ? e.at(t.shiftKey ? -1 : 0) : e.at((n + (t.shiftKey ? -1 : 1)) % e.length), a = m.includes(d) || !!i && m.includes(i), o = d?.shadowRoot, c = !t.shiftKey && !!o && dl(o).length > 0;
							if (d !== r && (n < 0 || !a || c)) return;
							t.preventDefault(), i?.focus({ preventScroll: !0 });
							return;
						}
						if (i === "trap") {
							if (t.shiftKey ? f : p) {
								t.preventDefault(), ((t.shiftKey ? u : l) ?? r).focus({ preventScroll: !0 });
								return;
							}
							let e = s.indexOf(d), n = e < 0 ? void 0 : s[e + (t.shiftKey ? -1 : 1)], i = n && !n.checked ? ul(n) : [];
							i.some((e) => e.checked) && !i.includes(d) && (t.preventDefault(), n?.focus({ preventScroll: !0 }));
							return;
						}
						let h = e.trigger();
						if (h) {
							if (t.shiftKey && f) t.preventDefault(), h.focus({ preventScroll: !0 });
							else if (!t.shiftKey && p) {
								let e = function(e, t) {
									return dl((e.ownerDocument ?? document).body).find((n) => !n.contains(e) && !t?.contains(n) && tt(e, n));
								}(h, r);
								if (!e) return;
								t.preventDefault(), e.focus();
							}
						}
					},
					triggerKeydown(e) {
						let t = a?.el;
						e.key === "Tab" && !e.shiftKey && t && r.get().open && n() === "flow" && (e.preventDefault(), (fl(t)[0] ?? t).focus({ preventScroll: !0 }));
					},
					opening(e, t) {
						f = e, h = t?.type === "pointerdown", g = t?.type === "keydown";
					},
					opener: () => f,
					observe(e) {
						O = e;
					},
					requestClose: (t, n) => e.close(t, {
						event: n,
						focus: !0
					}),
					returnFocus(e) {
						_ = e;
					},
					initialFocus: R,
					place: () => w?.(),
					checkPlacement: () => E?.(),
					updateModal: () => D?.(),
					layer: () => o,
					element: () => a?.el,
					mountedAs: A,
					backdrop(e) {
						if (!a || a.backdrop === e) return () => {};
						let { el: t } = a, n = i?.config.host?.() ?? t, r = !!i?.config.inline;
						a.backdrop = e;
						let s = te(e, r), c = So();
						if (!r) try {
							n.hidePopover(), n.showPopover();
						} catch {}
						c && c !== So() && c.focus({ preventScroll: !0 });
						let l = o?.keep?.(e);
						return () => {
							l?.(), s(), a?.backdrop === e && (a.backdrop = void 0), z(e);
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
				trigger: p,
				returnTrigger: g,
				contains: (e, t) => y?.contains ? y.contains(e, t) : !!p()?.contains(e) || !!S?.contains(e, t),
				close: A,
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
				finalFocus: () => f().finalFocus,
				onEscape: (e) => y?.onEscape ? y.onEscape(e) : A("escape-key", {
					event: e,
					focus: !0
				}),
				onShow: (e) => y?.onShow?.(e),
				onOpenChange(e, t) {
					y?.onOpenChange?.(e, t), C?.change(e), e ? (x?.open(), k()) : (w?.clear(), E?.clear());
				},
				onOpenChangeComplete(e, t) {
					y?.onOpenChangeComplete?.(e, t), a().onOpenChangeComplete?.(e);
				}
			}), M = function(e) {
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
							promise: vn(new Promise((t) => e = t)),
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
						result: hu(i)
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
						result: m ? c(u) : hu(f, l)
					});
				}
				function d(a = {}) {
					if (!n.get().open) return !1;
					let { event: s, returnValue: c } = a, l = a.reason ?? i;
					if (e.dismissal && !e.dismissal.allows(l, s)) return !1;
					let u = !1, d = () => {
						o = {
							reason: l,
							source: ho(l, s),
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
				popup: j,
				store: r,
				payload: o.payload?.(r, (e, t) => d("payload", e, t)),
				change: (e, t) => d("open", e, {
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
						t !== void 0 && t !== r.get().trigger && M.takeOver({
							trigger: t,
							payload: n,
							reason: i,
							event: a
						});
					},
					close: (e, t) => y?.close ? y.close(e, t) : t()
				}
			});
			k(), mr(n, ["modal"], (e, t, n) => O(n, {
				...t,
				...e
			}));
			let N = r.get().modal;
			r.subscribe(() => {
				let { modal: e } = r.get();
				e !== N && (N = e, j.updateModal());
			});
			let P = {
				dismissal: b,
				presentation: x,
				press: S,
				group: C,
				hover: w,
				focus: E,
				triggerName: D,
				rules: y
			};
			return {
				...M.api,
				getPayload: () => r.get().payload,
				focus: () => p()?.focus(),
				internal: Object.assign(v, P)
			};
		})(e, {
			preset: rf,
			rules: () => ({
				dismiss(e, { event: t, focus: n }) {
					if (e === "focus-out") return p()?.focus({ preventScroll: !0 }), k({
						reason: e,
						event: t,
						focus: !1
					});
					k({
						reason: e,
						event: t,
						focus: n
					});
				},
				onOpenChange(e) {
					e || (s = void 0, b.resetTyping(), n.set({ highlighted: null }));
				},
				onOpenChangeComplete(e, t) {
					t && (n.set({ focusInList: !1 }), n.get().query && j("", t.reason));
				},
				onShow() {
					n.get().presentation === "sheet" && queueMicrotask(A);
					let e = i("content");
					if (e) return mo(e, ((e) => e === "pointer" || e === "touch" ? "pointer" : "keyboard")(c), () => n.get().virtualFocus ? [p()] : []);
				},
				open(e, t) {
					let { event: r, by: i } = e;
					if (tn(n.get())) return;
					o = e.focus ?? "selected";
					let a = ((e) => !!e && K(e) && po(e) === "virtual")(r);
					n.set({ focusInList: a }), c = a ? "keyboard" : i ?? ((e) => e ? Sl[po(e)] : "imperative")(r), t(c);
				}
			})
		}), { control: w, popup: E } = C.internal, D = C.internal.presentation, { show: O, hide: k } = w;
		function A() {
			let e = b.entries().find((e) => x.isSelected(e.key, e.value)), t = e && b.element(e.key);
			t && ec(t, h());
		}
		function j(e, t, r) {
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
		let M = () => {
			let e = i("root");
			return gt(e) ? e : i("form-input");
		};
		function N(e, { reason: t = "imperative", event: r } = {}) {
			let i = n.get();
			if (t !== "reset" && (tn(i) || i.readOnly)) return !1;
			x.stopRestoring();
			let o = a("value", e, {
				reason: t,
				event: r
			});
			return o && t !== "reset" && t !== "restore" && wt(M()), o;
		}
		function P(e, t) {
			let r = n.get();
			if (Sf(e)) {
				!tn(r) && !r.readOnly && S.choose?.(e, t);
				return;
			}
			let i = b.find(e);
			!i || b.disabled(i) || tn(r) || r.readOnly || (b.remember(e, i.label, i.value), r.multiple ? N(x.toggled(e, i.value), {
				reason: "item-press",
				event: t
			}) : (N(i.value, {
				reason: "item-press",
				event: t
			}), k({
				reason: "item-press",
				event: t
			})));
		}
		function F() {
			n.get().prepared || n.set({ prepared: !0 });
		}
		let I = cp({
			store: n,
			listbox: b,
			selection: x,
			show: O,
			hide: k,
			choose: P,
			setValue: N,
			prepare: F,
			searchElement: g,
			popupKeyDown: (e) => E.keydown(e)
		});
		yf({
			store: n,
			query: v,
			count: () => b.count(),
			loading: () => n.get().status === "loading",
			shown: () => n.get().open && n.get().searchable,
			silent: () => mu(e, "status").length > 0,
			announcement: () => r().announcement
		});
		let L = n.get().value;
		return n.subscribe(() => {
			let { value: e, items: t, prepared: i } = n.get();
			e !== L && (L = e, i || t || r().itemToLabel || x.needsItems(!1) && n.set({ prepared: !0 }));
		}), {
			id: t,
			...C,
			getValue: () => n.get().value,
			setValue: (e, { reason: t, event: n } = {}) => N(e, {
				reason: t,
				event: n
			}),
			clear: ({ reason: e, event: t } = {}) => N(x.empty(), {
				reason: e,
				event: t
			}),
			getQuery: () => n.get().query,
			setQuery: (e, { reason: t = "imperative", event: n } = {}) => j(e, t, n),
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
				changeValue: N,
				popup: E,
				presentation: D,
				show: O,
				hide: k,
				choose: P,
				hasValueIcon: () => e.props("value-icon") !== void 0,
				prepare: F,
				initialFocus: function() {
					let e = b.entries().filter((e) => !e.pinned && !b.disabled(e)), t = e.find((e) => x.isSelected(e.key, e.value)), r = o === "last" ? e.at(-1) : o === "first" ? e[0] : t ?? e[0];
					return o = "selected", r && b.highlight(r.key, { focus: !1 }), _() ? g() ?? (n.get().virtualFocus ? p() : void 0) ?? h() : r ? b.element(r.key) ?? h() : h();
				},
				loadMore: y,
				searchElement: g,
				filterQuery: v,
				matchQuery: v,
				matchMode: () => {
					var e = r().filter ?? "contains";
					return e === "contains" || e === "startsWith" || e === "fuzzy" ? e : void 0;
				},
				typed: (e) => j(e.target.value, "input-change", e),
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
						return t.startsWith("\0") ? `${e}-${t.slice(1).replace(/[^\w-]/g, "-")}` : `${e}-option-${sc(t)}`;
					}(t, n);
				},
				alignedAnchor: function(e) {
					let t = p();
					if (!t || E.opener() === "touch") return null;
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
				triggerElement: p,
				controlElement: p,
				formElement: M,
				onContentKeyDown: I.onContentKeyDown,
				onTriggerKeyDown: I.onTriggerKeyDown,
				pointerPress: I.pointerPress,
				consumePressClick: I.consumePressClick,
				keyOf: f,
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
					q(r().value, r().defaultValue) || N(n.get().initial, { reason: "reset" });
				},
				setFormDisabled(e) {
					n.set({ formDisabled: e });
				},
				autofill(e) {
					let t = e.toLowerCase(), r = b.entries().find((e) => e.key.toLowerCase() === t || e.label.toLowerCase() === t);
					r && !n.get().multiple && N(r.value, { reason: "item-press" });
				},
				restore(e) {
					x.restore(e, (e) => a("value", e, { reason: "restore" }));
				}
			}
		};
	},
	slots: (e) => ({
		root: e(ff({ focusOnSelfClick: !0 })),
		label: e({
			attrs: (e, { id: t }) => ({
				id: `${t}-label`,
				...lf(e)
			}),
			press: ({ api: e }) => e.focus(),
			bind: (e, { store: t }) => pu(t, "labeled")
		}),
		trigger: e({
			role: "combobox",
			focus: "native",
			keys: (e) => e.virtualFocus ? [
				...sf,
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
			state: (e, { props: t }) => fp(e, t),
			attrs: (e, { id: t, props: n }) => {
				let { disabled: r, placeholder: i } = fp(e, n);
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
					...oc(e.open),
					...lf(e),
					"data-disabled": r ? "" : void 0
				};
			},
			direct: Ef(["aria-labelledby"]),
			live: Tf((e, { api: t }) => ({ "aria-activedescendant": e.virtualFocus && !e.searchable ? t.internal.activeDescendant(e) : void 0 })),
			on: {
				keydown: (e, { api: t, el: n }) => t.internal.onTriggerKeyDown(e, n),
				pointerdown(e, { api: t, el: n, props: r, store: i }) {
					e.button !== 0 || e.pointerType === "touch" || r.disabled || tn(i.get()) || t.internal.pointerPress(n, e);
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
					fu(e, (n) => {
						n[t] === void 0 && e.get()[t] === null && (n[t] = !1);
					});
				})(r, "labeled"), function(e, t) {
					let n = () => t(function(e) {
						if (typeof document < "u") return Eo((e ?? document.documentElement).closest("[lang]")?.getAttribute("lang")) ?? es();
					}(e) ?? null);
					e.isConnected ? n() : queueMicrotask(n);
				}(e, (e) => r.set({ pageLocale: e })), !r.get().items && !t.internal.options().itemToLabel && queueMicrotask(() => t.internal.selection.needsItems(t.internal.hasValueIcon()) && t.internal.prepare());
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
					label: lu(r, n, ts(e)),
					labels: r,
					placeholder: r.length === 0
				};
			},
			attrs: (e, { id: t }) => ({
				id: `${t}-value`,
				"data-placeholder": dp(e) ? void 0 : ""
			}),
			bind(e, { api: t, store: n, props: r }) {
				if (!r.text) return;
				let i = () => {
					let i = t.internal.selection.labels(), a = i.length ? lu(i, r, ts(n.get())) : r.placeholder ?? n.get().placeholder ?? "";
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
			connect: ol,
			state: mp,
			present: (e, { props: t }) => e.mounted || !!t.keepMounted || e.prepared,
			role: (e) => e.listed ? void 0 : "listbox",
			roles: ["listbox"],
			keys: (e) => e.searchable && !e.focusInList ? [
				...sf,
				"Enter",
				"Tab"
			] : [
				...sf,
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
				...oc(e.open),
				"aria-multiselectable": !e.listed && e.multiple ? "true" : void 0,
				...e.listed ? void 0 : hp(e, t, n),
				"aria-busy": !e.listed && e.status === "loading" ? "true" : void 0,
				"data-presentation": e.presentation
			}),
			on: { keydown(e, { api: t, el: n }) {
				sl(n, e) && t.internal.onContentKeyDown(e);
			} },
			bind(e, t) {
				let { internal: n } = t.api;
				return (
				// node_modules/@ui-sdk/core/dist/foundation/lists/listbox-popup.js
				function(e, t, n, r, i) {
					let { aligned: a } = i, o = !0;
					_r(() => o && n.set({ settled: !0 }));
					let s = r.loadMore.bind(e), c = r.presentation.bind(e, {
						snapPoints: i.snapPoints,
						anchor: () => wd(e, r.contentProps(t).anchor, () => a?.() || i.anchor()),
						position: () => {
							let e = r.contentProps(t);
							return Td(a?.() ? {
								...e,
								side: "bottom",
								align: "start",
								sideOffset: 0
							} : e, { align: "start" }, r.arrowElement());
						},
						rendered: (e) => aa(i.part, e),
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
			state: mp,
			attrs: (e, { id: t, api: n }) => ({
				id: `${t}-list`,
				"aria-multiselectable": e.multiple ? "true" : void 0,
				...hp(e, t, n),
				"aria-busy": e.status === "loading" ? "true" : void 0
			}),
			bind: (e, { store: t }) => pu(t, "listed")
		}),
		input: e({
			role: "combobox",
			focus: "native",
			keys: { none: "The content around it handles them as they bubble from the field." },
			state: (e) => ({
				open: e.open,
				disabled: tn(e)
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
				disabled: tn(e) ? "" : void 0
			}),
			live: Tf((e, { api: t }) => ({ "aria-activedescendant": t.internal.activeDescendant(e) })),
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
			focus: (e) => up(e) ? "active-descendant" : "roving",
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
			selects: oi({
				highlighted: ({ key: e }) => [e],
				listing: ({ key: e }) => [e],
				...gp
			}),
			state: (e, { key: t, props: n, api: r }) => pp(e, t, n, r),
			attrs: (e, { id: t, key: n, props: r, api: i }) => {
				let { selected: a, disabled: o } = pp(e, n, r, i);
				return {
					id: `${t}-option-${sc(n)}`,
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
			direct: Ef(["hidden"]),
			live: Tf((e, { key: t }) => ({ "data-highlighted": e.highlighted === t ? "" : void 0 })),
			on: {
				pointermove: (e, { api: t, key: n }) => t.internal.hover(n, e),
				pointerdown: (e, t) => up(t.store.get()) && wf(e, t),
				mousedown: (e, t) => up(t.store.get()) && wf(e, t)
			},
			press: ({ api: e, key: t }, n) => e.internal.choose(t, n),
			bind(e, t) {
				return df(e, t);
			}
		}),
		"item-text": e(function() {
			let e = /* @__PURE__ */ new WeakMap(), t = (t, n, r) => {
				let { matchQuery: i, matchMode: a } = t.internal, o = a() ? i() : "", s = e.get(t);
				s || e.set(t, s = /* @__PURE__ */ new Map());
				let c = s.get(n);
				if (c && c.text === r && c.query === o) return c.state;
				let l = o.trim() ? function(e, t, n) {
					let r = ls(t.trim());
					if (!r) return [];
					let i = ls(e), a = i.indexOf(r);
					if (n === "startsWith") {
						let e = us(i);
						return i.startsWith(r, e) ? [{
							start: e,
							end: e + r.length
						}] : [];
					}
					if (a !== -1) {
						let e = n === "fuzzy" ? function(e, t, n) {
							for (let r = n; r !== -1; r = e.indexOf(t, r + 1)) if (fs(e, r)) return r;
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
			bind: (e, { api: t, props: n }) => t.internal.selection.isSelected(n.item) ? ml(e) : void 0
		}),
		group: e({
			props: { id: "id" },
			role: "group",
			attrs: (e, { id: t, key: n, api: r }) => ({
				"aria-labelledby": e.groupLabels.includes(n) ? `${t}-group-${sc(n)}` : void 0,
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
			attrs: (e, { id: t, props: n }) => ({ id: `${t}-group-${sc(n.group)}` }),
			bind: (e, { store: t, props: n }) => function(e, t, n) {
				let r = (n) => fu(e, (r) => {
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
			present: (e, { props: t }) => !!t.keepMounted || dp(e) && !cf(e),
			state: (e) => ({ disabled: cf(e) }),
			attrs: (e) => ({
				type: "button",
				disabled: tn(e) ? "" : void 0,
				"data-disabled": cf(e) ? "" : void 0
			}),
			press({ api: e }) {
				e.internal.focusTrigger({ preventScroll: !0 }), e.clear({ reason: "clear-press" });
			}
		}),
		arrow: e({
			state: (e) => ({ open: e.open }),
			attrs: (e) => ({
				"aria-hidden": "true",
				...oc(e.open)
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
						style: Tt
					};
				},
				bind: (e, { api: t, store: n }) => function(e, t) {
					let n = () => ut(e, t.value());
					n();
					let r = (r) => {
						K(r) && e.value !== t.value() && (t.autofill?.(e.value), n());
					};
					e.addEventListener("change", r);
					let i = [
						t.subscribe(n),
						Et(e, {
							...t,
							write: n
						}),
						() => e.removeEventListener("change", r)
					];
					return () => i.forEach((e) => e());
				}(e, {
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
				disabled: tn(e) ? "" : void 0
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
function oy(e, t) {
	for (let n of U.Children.toArray(e)) if (U.isValidElement(n) && (n.type === t || oy(n.props.children, t))) return !0;
	return !1;
}
var sy = U.createContext(null), cy = sy.Provider, ly = /* @__PURE__ */ Symbol.for("ui-sdk.not-label"), 
// node_modules/@ui-sdk/react/dist/controller-target.js
uy = /* @__PURE__ */ new WeakMap();
function dy(e) {
	let t = uy.get(e);
	return t || uy.set(e, t = {
		value: void 0,
		listeners: /* @__PURE__ */ new Set()
	}), t;
}
var fy = () => () => {}, 
// node_modules/@ui-sdk/react/dist/popup.js
py = U.createContext(void 0);
function my({ element: e, container: t }) {
	let n = t || (l && !xo() ? document.body : null), [r] = U.useState(hy);
	U.useInsertionEffect(() => {
		n && r.placed(n);
	}, [r, n]);
	let i = U.cloneElement(e, { ref: Sp(e.props.ref ?? null, r.track) }), a = t ? /* @__PURE__ */ X.jsx(py.Provider, {
		value: t,
		children: i
	}) : i;
	return /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx(gy, {
		tree: r,
		target: n
	}), n ? bo.createPortal(a, n) : a] });
}
function hy() {
	let e = [], t = !1, n, r = null, i = () => queueMicrotask(() => {
		if (e = e.filter((e) => e.isConnected), t || n) return;
		let r = e.map(_y);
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
function gy({ tree: e, target: t }) {
	return U.useInsertionEffect(() => {
		t && e.placing(t);
	}, [e, t]), U.useLayoutEffect(() => (e.shown(), e.hidden), [e]), null;
}
function _y(e) {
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
function vy({ primitive: e, controller: t, fallback: n, children: r }) {
	let i = function(e, t) {
		let n = U.useCallback((t) => {
			if (!e) return () => {};
			let { listeners: n } = dy(e);
			return n.add(t), () => {
				n.delete(t);
			};
		}, [e]);
		return U.useSyncExternalStore(e ? n : fy, () => e ? uy.get(e)?.value : void 0, () => void 0) ?? t;
	}(t, rh(e));
	return i ? t ? /* @__PURE__ */ X.jsx(nh, {
		handle: i,
		children: r
	}) : r : n();
}
// node_modules/@ui-sdk/react/dist/form-inputs.js
function yy({ handle: e }) {
	return ih(e, "form-input", {}, { render: ({ value: t, ...n }) => /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx("textarea", {
		...n,
		defaultValue: t
	}), e.state.multiple && pm(e, () => e.api.internal.serialized()).map((t) => {
		let { value: n, ...r } = dm(e, "value-input", {
			id: t,
			value: t
		});
		return /* @__PURE__ */ X.jsx("input", {
			...r,
			defaultValue: n
		}, t);
	})] }) }, "textarea");
}
// node_modules/@ui-sdk/react/dist/list-items.js
function by({ items: e, parts: t, keyOf: n }) {
	let { Item: r, Group: i, GroupLabel: a, Separator: o } = t;
	return e.map((e, s) => {
		if (typeof e == "string") return /* @__PURE__ */ X.jsx(r, {
			value: e,
			children: e
		}, e);
		if ("type" in e && e.type === "separator") return /* @__PURE__ */ X.jsx(o, {}, `separator-${s}`);
		if ("type" in e && e.type === "group") return /* @__PURE__ */ X.jsxs(i, { children: [e.label && /* @__PURE__ */ X.jsx(a, { children: e.label }), /* @__PURE__ */ X.jsx(by, {
			items: e.items,
			parts: t,
			keyOf: n
		})] }, `group-${e.label ?? s}`);
		let { value: c, label: l, disabled: u, keywords: d } = e;
		return /* @__PURE__ */ X.jsx(r, {
			value: c,
			label: l,
			disabled: u,
			...d && { keywords: d },
			children: l
		}, n(c));
	});
}
// node_modules/@ui-sdk/react/dist/select.js
var xy = ah(ay, {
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
}), Sy = U.createContext(void 0);
function Cy() {
	return function(e) {
		let t = rh(e);
		if (!t) throw Error(`The ${e.name} parts must be used inside their root.`);
		return t;
	}(ay);
}
function wy({ children: e, container: t, ...n }) {
	let r = t1(), i = om(ay, {
		...n,
		name: n.name ?? r?.name,
		disabled: n.disabled || r?.disabled
	});
	(function(e, t) {
		U.useLayoutEffect(() => {
			if (!e) return;
			let n = dy(e);
			return n.value = t, n.listeners.forEach((e) => e()), () => {
				n.value === t && (n.value = void 0, n.listeners.forEach((e) => e()));
			};
		}, [e, t]);
	})(n.controller, i), function(e, t, n) {
		e.learnLabels((r) => {
			let i = [], a = (e) => typeof e == "string" || typeof e == "number" ? String(e) : Array.isArray(e) ? e.map(a).join("") : U.isValidElement(e) && !n.has(e.type) && !e.type[ly] && !e.props["aria-hidden"] ? a(e.props.children) : "", o = (t) => {
				if (Array.isArray(t)) return t.forEach(o);
				if (!U.isValidElement(t)) return;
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
	}(i.api.internal, e, l2);
	let a = oy(e, i2), [o, s] = function(e) {
		let [t, n] = U.useState(0), r = U.useCallback(() => (n((e) => e + 1), () => n((e) => e - 1)), []);
		return [t > 0, e ? r : null];
	}(!!n.items && !a), c = o || a;
	return /* @__PURE__ */ X.jsx(nh, {
		handle: i,
		children: /* @__PURE__ */ X.jsxs(Sy.Provider, {
			value: t,
			children: [
				/* @__PURE__ */ X.jsx(cy, {
					value: s,
					children: e
				}),
				/* @__PURE__ */ X.jsx(cy, {
					value: null,
					children: n.items && !c && /* @__PURE__ */ X.jsx(i2, {})
				}),
				/* @__PURE__ */ X.jsx(yy, { handle: i })
			]
		})
	});
}
var Ty = xy.Label;
function Ey({ disabled: e, controller: t, render: n, ...r }) {
	let i = t1(r);
	return /* @__PURE__ */ X.jsx(vy, {
		primitive: ay,
		controller: t,
		fallback: () => wp("button", {
			type: "button",
			disabled: e,
			...r
		}, r1(i, "button", n), {
			open: !1,
			disabled: !!e,
			readOnly: !1,
			required: !1,
			placeholder: !0
		}),
		children: /* @__PURE__ */ X.jsx(e2, {
			field: i,
			disabled: e,
			render: n,
			...r
		})
	});
}
function e2({ field: e, disabled: t, render: n, children: r = /* @__PURE__ */ X.jsx(n2, {}), ...i }) {
	let a = {
		...i,
		children: r,
		render: r1(e, "button", n)
	};
	return ih(ay, "trigger", {
		disabled: t,
		named: !!e || i["aria-labelledby"] != null
	}, a, "button");
}
var t2 = {
	value: null,
	label: "",
	labels: [],
	placeholder: !0
};
function n2({ placeholder: e, maxLabels: t, getMoreLabel: n, render: r, children: i, ...a }) {
	return rh(ay) ? /* @__PURE__ */ X.jsx(r2, {
		part: {
			placeholder: e,
			maxLabels: t,
			getMoreLabel: n
		},
		render: r,
		props: a,
		children: i
	}) : wp("span", {
		...a,
		children: i ?? e ?? null
	}, r, t2);
}
function r2({ part: e, render: t, props: n, children: r }) {
	let i = Cy(), { placeholder: a } = e, o = (e) => typeof r == "function" ? r(e) : r ?? (e.placeholder ? a ?? i.state.placeholder ?? null : e.label);
	return ih(i, "value", e, {
		...n,
		children: o,
		render: t
	}, "span");
}
function i2({ side: e, align: t, sideOffset: n, alignOffset: r, collisionPadding: i, arrowPadding: a, anchor: o, alignItemWithTrigger: s, keepMounted: c, container: l, render: u, children: d, ...f }) {
	{
		let e = U.useContext(sy);
		U.useLayoutEffect(() => e?.(), [e]);
	}
	let p = Cy(), m = function(e) {
		let t = U.useContext(py);
		return e ?? t;
	}(function(e, t) {
		let n = U.useContext(t);
		return e ?? n;
	}(l, Sy)), h = {
		side: e,
		align: t,
		sideOffset: n,
		alignOffset: r,
		collisionPadding: i,
		arrowPadding: a,
		anchor: o,
		alignItemWithTrigger: s,
		keepMounted: c
	}, g = (e) => typeof d == "function" ? d(e) : d ?? (e.items && p.state.items && /* @__PURE__ */ X.jsx(p2, { items: e.items })), _ = ih(p, "content", h, {
		...f,
		children: g,
		render: function(e, t) {
			return (n, r) => {
				let i = wp("div", n, t, r);
				return function(e, t, n) {
					let r = e.instance.part(t, n);
					return pm(e, (e) => wi(r, r.props, e));
				}(e, "viewport") ? /* @__PURE__ */ X.jsx("div", {
					...dm(e, "viewport", {}),
					children: i
				}) : i;
			};
		}(p, u)
	});
	return _ && function(e, t) {
		return /* @__PURE__ */ X.jsx(my, {
			element: e,
			container: t
		});
	}(_, m);
}
function a2({ children: e = o2, ...t }) {
	return ih(ay, "list", {}, {
		...t,
		children: e
	});
}
var o2 = (e) => /* @__PURE__ */ X.jsx(p2, { items: e.items });
xy.Input, xy.Status;
var s2 = xy.Item, c2 = xy.ItemIndicator, l2 = /* @__PURE__ */ new Set([c2]), u2 = xy.Group, d2 = xy.GroupLabel, f2 = xy.Separator;
xy.Clear, xy.Arrow;
function p2({ items: e }) {
	let t = Cy();
	return /* @__PURE__ */ X.jsx(by, {
		items: e,
		parts: m2,
		keyOf: t.api.internal.keyOf
	});
}
var m2 = {
	Item: s2,
	Group: u2,
	GroupLabel: d2,
	Separator: f2
};
// src/components/liquid-glass/glass-select.tsx
function h2({ label: e, options: t, value: n, defaultValue: r, onValueChange: i, placeholder: a, disabled: o, name: s, tempo: c, className: l = "" }) {
	let u = ev({
		matchWidth: !0,
		tempo: c
	}), d = n === void 0 ? {} : { value: n }, f = r === void 0 ? {} : { defaultValue: r };
	return /* @__PURE__ */ X.jsxs(wy, {
		...d,
		...f,
		onValueChange: (e) => i?.(e ?? null),
		placeholder: a,
		disabled: o,
		name: s,
		children: [/* @__PURE__ */ X.jsxs("div", {
			className: `flex w-64 flex-col gap-2 ${l}`,
			children: [/* @__PURE__ */ X.jsx(Ty, {
				className: "text-sm font-medium text-neutral-900 dark:text-white",
				children: e
			}), /* @__PURE__ */ X.jsxs(Ey, {
				"data-glass-host": "",
				className: "flex h-12 w-full cursor-pointer items-center justify-between rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
				children: [
					/* @__PURE__ */ X.jsx(E0, { popup: u }),
					/* @__PURE__ */ X.jsx(n2, {}),
					/* @__PURE__ */ X.jsx("svg", {
						"aria-hidden": !0,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: "size-4 shrink-0 opacity-60",
						children: /* @__PURE__ */ X.jsx("path", { d: "m6 9 6 6 6-6" })
					})
				]
			})]
		}), /* @__PURE__ */ X.jsxs(i2, {
			"data-glass-popup": "",
			"data-glass-skip": "",
			sideOffset: 12,
			className: "rounded-3xl p-1.5 text-[15px] text-neutral-900 outline-none data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
			children: [/* @__PURE__ */ X.jsx(T0, { popup: u }), /* @__PURE__ */ X.jsx(a2, {
				className: "max-h-72 overflow-y-auto rounded-[18px] outline-none",
				children: t.map((e, t) => /* @__PURE__ */ X.jsx(s2, {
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
function g2({ store: e, element: t, options: n }, r, i) {
	let a = () => {
		let e = t("root");
		return gt(e) ? e : t("input");
	};
	function o(e, t) {
		let n = i?.owner();
		return i && n ? i.write(n, e, t) : r("checked", e, t);
	}
	function s(t, { reason: n = "imperative", event: r } = {}) {
		let i = e.get();
		if (tn(i) || i.readOnly) return !1;
		let s = o(t, {
			reason: n,
			event: r
		});
		return s && n !== "restore" && wt(a()), s;
	}
	return {
		getChecked: () => e.get().checked,
		setChecked: (e, t) => s(e, t),
		toggle(t = {}) {
			return s(e.get().checked !== !0, t);
		},
		focus: () => t("root")?.focus(),
		form: () => gt(t("root"))?.form ?? t("input")?.form ?? i?.owner()?.formOwner(),
		internal: {
			restore(e) {
				o(e === "indeterminate" ? "indeterminate" : e === "true", { reason: "restore" });
			},
			reset() {
				i?.owner() || q(n().checked, n().defaultChecked) || r("checked", e.get().initial, { reason: "reset" });
			},
			setFormDisabled(t) {
				e.set({ formDisabled: t });
			},
			root: () => t("root")
		}
	};
}
var _2 = (e) => e instanceof HTMLButtonElement, v2 = (e) => ({
	checked: e.checked === !0,
	disabled: tn(e),
	readOnly: e.readOnly,
	required: e.required
}), y2 = (e) => {
	var t;
	return {
		...(t = e.checked, {
			"data-checked": t === !0 ? "" : void 0,
			"data-unchecked": t === !1 ? "" : void 0,
			"data-indeterminate": t === "indeterminate" ? "" : void 0
		}),
		"data-disabled": tn(e) ? "" : void 0,
		"data-readonly": e.readOnly ? "" : void 0,
		"data-required": e.required ? "" : void 0
	};
}, 
// node_modules/@ui-sdk/core/dist/components/switch/switch.js
b2 = /* @__PURE__ */ ya({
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
	state: (e) => {
		var t = e.checked ?? e.defaultChecked ?? !1;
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
	},
	controlled: ["checked"],
	sync: function(e) {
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
	},
	api: (e) => g2(e, _o(e)),
	slots: (e) => ({
		...function(e, t, n) {
			return {
				root: t({
					role: "switch",
					focus: "tab-stop",
					state: n,
					attrs: (e) => ({
						type: "button",
						"aria-checked": e.checked === "indeterminate" ? "mixed" : String(e.checked),
						"aria-readonly": e.readOnly ? "true" : void 0,
						"aria-required": e.required ? "true" : void 0,
						"aria-disabled": tn(e) ? "true" : void 0,
						disabled: e.disabled ? "" : void 0,
						tabindex: tn(e) ? void 0 : "0",
						...y2(e)
					}),
					press: ({ api: e }, t) => {
						t?.preventDefault(), e.toggle({
							reason: "press",
							event: t
						});
					},
					on: {
						keydown: (e, { api: t, el: n }) => {
							e.key === "Enter" ? (e.preventDefault(), e.repeat || Ct(t.form())) : e.key === " " && !_2(n) && e.preventDefault();
						},
						keyup: (e, { api: t, el: n }) => {
							e.key === " " && !_2(n) && t.toggle({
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
						message: () => vt("checkbox"),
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
						style: Tt
					}),
					bind: (e, { api: t, store: n }) => rn(e, {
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
		}("switch", e, v2),
		thumb: e({
			state: v2,
			attrs: (e) => y2(e)
		})
	}),
	agent: { actions: ["setChecked"] }
}), 
// node_modules/@ui-sdk/react/dist/switch.js
x2 = ah(b2, {
	root: "button",
	thumb: "span"
});
function S2() {
	return ih(b2, "input", {}, {}, "input");
}
function C2({ disabled: e, name: t, render: n, ...r }) {
	let i = t1();
	return /* @__PURE__ */ X.jsx(x2.Root, {
		...r,
		disabled: e || i?.disabled,
		name: t ?? i?.name,
		render: r1(i, "button", n, /* @__PURE__ */ X.jsx(S2, {}))
	});
}
x2.Thumb;
// src/components/liquid-glass/controls/glass/draw.ts
function w2(e, t, n, r, i, a) {
	let o = Math.max(0, Math.min(a, r / 2, i / 2));
	e.beginPath(), e.roundRect(t, n, Math.max(r, 0), Math.max(i, 0), o);
}
// src/components/liquid-glass/controls/glass/physics.ts
function T2(e, t, n, r, i) {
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
var E2 = {
	omega: 16,
	zeta: .6
}, e4 = (e, t, n) => e + (t - e) * n, t4 = (e) => Math.max(0, Math.min(1, e)), n4 = {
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
function r4(e, t, n, r, i = n4) {
	let a = Math.max(-.12, Math.min(1.15, e)), o = t4(e), s = e4(t.w / 2, n.w / 2, a), c = e4(t.h / 2, n.h / 2, a), l = r * (1 - o), u = 1 - l;
	return {
		hx: s,
		hy: c,
		radius: Math.min(e4(t.h / 2, i.cornerRadius, o), Math.min(s, c) - 1),
		bevel: Math.max(e4(t.h * .42, i.bevelWidth, o), 2),
		refract: e4(i.restRefraction, i.refraction, o) * e4(.06, 1, u),
		mag: i.magnification * o,
		disp: i.dispersion * u,
		blurCenter: e4(i.blurCenter, i.frostBlur, l),
		blurEdge: e4(i.blurEdge, i.frostBlur, l),
		frost: l,
		rim: i.rimIntensity * e4(.04, 1, u),
		caustic: i.causticStrength * u,
		inner: i.innerShading * u,
		topRefl: i.topReflection * u,
		shadowOpacity: i.shadowOpacity * e4(.55, 1, o) * u,
		shadowSoftness: i.shadowSoftness * e4(.6, 1, o),
		shadowOffset: i.shadowOffset * e4(.5, 1, o)
	};
}
// src/components/liquid-glass/controls/Switch.tsx
var i4 = {
	w: 137,
	h: 60
}, a4 = {
	w: 81,
	h: 51
}, o4 = (i4.h - a4.h) / 2, s4 = {
	x: 60,
	top: 50,
	bottom: 130
}, c4 = {
	sm: 22,
	md: 28,
	lg: 36
}, l4 = {
	speed: .11,
	window: 80
};
function u4({ checked: e = !1, onChange: t, label: n = "Notifications", description: r, theme: i, color: a, size: o = "md", labelSide: s = "right", disabled: c = !1, name: l, lensScale: u = 1.55, refraction: d = 26, knobBounce: f = .3 }) {
	let p = U.useId(), [m, h] = (
	// src/components/liquid-glass/controls/shared.ts
	function(e, t) {
		let [n, r] = U.useState(e);
		return U.useEffect(() => r(e), [e]), [n, (e) => {
			r(e), t?.(e);
		}];
	})(e, t), g = c4[o] / i4.h, _ = i4.w * g, v = i4.h * g, y = i4.w - a4.w - o4 * 2, b = U.useRef({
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
	}), x = U.useRef(null), S = U.useRef(!1), { canvasRef: C } = (
	// src/components/liquid-glass/controls/glass/useGlassCanvas.ts
	function(e) {
		let t = U.useRef(null), n = U.useRef(e);
		n.current = e;
		let r = U.useRef(null);
		return U.useEffect(() => {
			let e = t.current;
			if (!e) return;
			let i = !1;
			return import("./runtime-DtY1sSxG.js").then(({ getGlassRuntime: e }) => e()).then((t) => t.createView(e, () => n.current)).then((e) => {
				i ? e.dispose() : r.current = e;
			}).catch((e) => console.warn("Liquid glass renderer unavailable", e)), () => {
				i = !0, r.current?.dispose(), r.current = null;
			};
		}, []), U.useEffect(() => {
			r.current?.invalidate();
		}), {
			canvasRef: t,
			invalidate: U.useCallback(() => r.current?.invalidate(), []),
			stats: U.useCallback(() => r.current?.stats() ?? {
				renders: 0,
				ms: 0
			}, [])
		};
	})({
		width: (i4.w + s4.x * 2) * g,
		height: (i4.h + s4.top + s4.bottom) * g,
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
			let i = n.dragPos === null && Math.abs(n.pos.x - r) > .08, a = n.dragPos === null ? T2(n.pos, r, 15, 1 - f, e) : T2(n.pos, r, 40, 1, e), o = T2(n.press, n.pressed || i ? 1 : 0, E2.omega, E2.zeta, e);
			return a || o;
		},
		draw(e, t, n) {
			let r = b.current;
			{
				let t = {
					x: s4.x * g,
					y: (s4.top + i4.h / 2) * g,
					length: _,
					height: v,
					fillEnd: (s4.x + i4.w) * g,
					track: n.track,
					accent: a ?? n.accent,
					fillOpacity: t4(r.pos.x)
				}, { x: i, y: o, length: s, height: c, fillEnd: l } = t;
				w2(e, i, o - c / 2, s, c, c / 2), e.fillStyle = t.track, e.fill();
				let u = Math.max(i + c, l);
				l <= i || (t.fillOpacity ?? 1) <= 0 || (e.save(), e.globalAlpha = t.fillOpacity ?? 1, w2(e, i, o - c / 2, u - i, c, c / 2), e.fillStyle = t.accent, e.fill(), e.restore());
			}
			let i = {
				...function(e, t) {
					return {
						...e,
						refraction: e.refraction * t,
						restRefraction: e.restRefraction * t,
						bevelWidth: e.bevelWidth * t,
						shadowSoftness: e.shadowSoftness * t,
						shadowOffset: e.shadowOffset * t
					};
				}(n4, a4.h * u / 120),
				refraction: d,
				cornerRadius: 999
			};
			return {
				...r4(r.press.x, a4, {
					w: a4.w * u,
					h: a4.h * u
				}, 1, i),
				x: s4.x + o4 + a4.w / 2 + r.pos.x * y,
				y: s4.top + i4.h / 2,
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
		}); t.trail.length > 2 && e.timeStamp - t.trail[0].t > l4.window;) t.trail.shift();
		let n = w(e) - t.startX;
		!t.moved && Math.abs(n) < 3 || (t.moved = !0, b.current.dragPos = t4(t.startPos + n / (y * g)));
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
		let r = t.trail[0], i = e.timeStamp - r.t, a = i > 0 && i <= l4.window * 2 ? (w(e) - r.x) / i : 0, o = t.moved ? Math.abs(a) >= l4.speed ? a > 0 : (n.dragPos ?? 0) > .5 : !m;
		n.dragPos = null, S.current = !0, h(o);
	}, O = /* @__PURE__ */ X.jsx(C2, {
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
		className: "relative shrink-0 cursor-pointer touch-none rounded-full disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]",
		style: {
			width: _,
			height: v
		},
		children: /* @__PURE__ */ X.jsx("canvas", {
			ref: C,
			"aria-hidden": "true",
			className: "pointer-events-none absolute",
			style: {
				left: -s4.x * g,
				top: -s4.top * g,
				width: (i4.w + s4.x * 2) * g,
				height: (i4.h + s4.top + s4.bottom) * g
			}
		})
	});
	return n ? /* @__PURE__ */ X.jsxs("div", {
		"data-theme": i,
		className: `inline-flex items-center gap-3 ${s === "left" ? "flex-row-reverse" : ""}`,
		children: [O, /* @__PURE__ */ X.jsxs("label", {
			htmlFor: p,
			className: "relative flex cursor-pointer flex-col select-none",
			children: [/* @__PURE__ */ X.jsx("span", {
				className: "text-[13px] font-medium text-neutral-900 dark:text-white",
				children: n
			}), r && /* @__PURE__ */ X.jsx("span", {
				className: "text-[12px] text-neutral-500",
				children: r
			})]
		})]
	}) : /* @__PURE__ */ X.jsx("span", {
		"data-theme": i,
		className: "inline-flex",
		children: O
	});
}
// src/studio-panel/StudioController.ts
var d4 = "ankuzo-studio-log-v1", f4 = {
	starting: "Начало стрима",
	break: "Перерыв",
	overlay: "Игровой оверлей",
	mapcover: "Миникарта и чат"
}, p4 = {
	studio: "Студия",
	scenes: "Сцены",
	music: "Музыка",
	alerts: "Оповещения",
	speech: "Речь"
}, m4 = {
	settings: "Настройки сцены сохранены",
	start: "Таймер запущен",
	pause: "Таймер на паузе",
	reset: "Таймер сброшен",
	add: "Добавлена минута",
	visibility: "Показ таймера переключён"
}, h4 = class {
	listeners = /* @__PURE__ */ new Set();
	snapshot;
	scene = function() {
		let e = new URLSearchParams(location.search).get("scene");
		return e === "break" || e === "overlay" || e === "mapcover" ? e : "starting";
	}();
	sceneState = null;
	connection = "loading";
	offset = 0;
	feedback = {
		text: "",
		error: !1
	};
	link = {
		url: "",
		loading: !1,
		error: !1,
		feedback: "",
		busy: !1
	};
	logs = function() {
		try {
			let e = localStorage.getItem(d4), t = e ? JSON.parse(e) : [];
			return Array.isArray(t) ? t.slice(-80) : [];
		} catch {
			return [];
		}
	}();
	logUnread = !1;
	chatText = "Подключаем чат…";
	pollTimer = 0;
	pollDelay = 500;
	polling = !1;
	inFlight = !1;
	started = !1;
	cleanup = null;
	linkBusy = !1;
	linkRequest = 0;
	retryTimer = 0;
	constructor() {
		this.snapshot = this.build();
	}
	subscribe = (e) => (this.listeners.add(e), () => this.listeners.delete(e));
	getSnapshot = () => this.snapshot;
	build() {
		return {
			scene: this.scene,
			sceneState: this.sceneState,
			connection: this.connection,
			feedback: { ...this.feedback },
			link: { ...this.link },
			logs: this.logs,
			logUnread: this.logUnread,
			chatText: this.chatText
		};
	}
	emit() {
		this.snapshot = this.build();
		for (let e of this.listeners) e();
	}
	get offsetMs() {
		return this.offset;
	}
	timerRemaining() {
		let e = this.sceneState;
		return e ? e.timer.running ? Math.max(0, e.timer.endAt - Date.now() - this.offset) : e.timer.remainingMs : 0;
	}
	setFeedback(e, t = !1) {
		this.feedback = {
			text: e,
			error: t
		}, this.emit();
	}
	appendLog(e, t, n) {
		let r = {
			time: Date.now(),
			source: e,
			level: t,
			text: String(n).slice(0, 240)
		};
		this.logs = [...this.logs, r].slice(-80);
		try {
			localStorage.setItem(d4, JSON.stringify(this.logs));
		} catch {}
		this.logUnread = !0, this.emit();
	}
	markLogsRead() {
		this.logUnread && (this.logUnread = !1, this.emit());
	}
	clearLogs() {
		this.logs = [], this.logUnread = !1;
		try {
			localStorage.removeItem(d4);
		} catch {}
		this.emit();
	}
	apiUrl(e, t = this.scene) {
		let n = new URL(e, new URL(".", location.href));
		return n.username = "", n.password = "", t !== "starting" && n.searchParams.set("scene", t), n;
	}
	applyState(e) {
		this.sceneState = e, this.offset = e.serverNow - Date.now(), this.connection = "ok", this.emit();
	}
	async poll() {
		if (clearTimeout(this.pollTimer), this.pollTimer = 0, document.hidden || this.polling) return;
		this.polling = !0;
		let e = this.scene;
		try {
			let t = await fetch(this.apiUrl("api/state", e), {
				cache: "no-store",
				signal: AbortSignal.timeout(4e3)
			});
			if (!t.ok) throw Error("Connection failed");
			let n = await t.json();
			!this.inFlight && e === this.scene && (this.applyState(n), this.pollDelay = 500);
		} catch {
			e === this.scene && (this.connection = "error", this.pollDelay = Math.min(5e3, Math.max(1e3, this.pollDelay * 2)), this.emit());
		} finally {
			this.polling = !1, clearTimeout(this.pollTimer), this.pollTimer = 0, !document.hidden && this.started && (this.pollTimer = window.setTimeout(() => void this.poll(), this.pollDelay));
		}
	}
	kickPoll() {
		document.hidden || (this.pollDelay = 500, this.polling || (clearTimeout(this.pollTimer), this.pollTimer = 0, this.poll()));
	}
	async command(e, t = {}) {
		if (this.inFlight) return null;
		this.inFlight = !0;
		let n = this.scene;
		try {
			let r = await fetch(new URL("api/control", new URL(".", location.href)), {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Ankuzo-Control": "1"
				},
				body: JSON.stringify({
					action: e,
					scene: n,
					...t
				}),
				signal: AbortSignal.timeout(4e3)
			});
			if (r.status === 401) throw Error("Нужна авторизация. Обнови пульт и войди заново.");
			if (!r.ok) throw Error("Не удалось сохранить настройки на сервере. Повтори действие.");
			let i = await r.json();
			return n === this.scene && this.applyState(i), this.appendLog("scenes", "ok", m4[e] || "Действие сцены выполнено"), i;
		} catch (t) {
			let n = t instanceof Error ? t.name : "", r = n === "TypeError" || n === "TimeoutError" || n === "AbortError", i = r ? "Сервер временно недоступен. Проверь соединение и повтори действие." : t instanceof Error ? t.message : String(t);
			return this.appendLog("scenes", "error", (m4[e] || "Действие сцены") + " — " + (r ? "сервер временно недоступен" : i)), this.setFeedback(i, !0), null;
		} finally {
			this.inFlight = !1;
		}
	}
	async saveSettings(e) {
		return await this.command("settings", { settings: e }) ? (this.setFeedback("Изменения уже в сцене. Настройки сохранены."), !0) : !1;
	}
	async toggleTimer() {
		let e = this.sceneState;
		e && await this.command(e.timer.running && e.timer.endAt > Date.now() + this.offset ? "pause" : "start");
	}
	async resetTimer() {
		await this.command("reset") && this.setFeedback("Отсчёт сброшен и ждёт запуска.");
	}
	async addMinute() {
		await this.command("add");
	}
	async setVisible(e) {
		let t = await this.command("visibility", { visible: e });
		return !t && this.sceneState && (this.sceneState = {
			...this.sceneState,
			settings: { ...this.sceneState.settings }
		}), t;
	}
	selectScene(e) {
		if (e === this.scene) return;
		this.scene = e, this.sceneState = null, this.connection = "loading", this.feedback = {
			text: "",
			error: !1
		}, this.link = {
			url: "",
			loading: !1,
			error: !1,
			feedback: "",
			busy: !1
		}, this.linkRequest += 1, clearTimeout(this.retryTimer);
		let t = new URL(location.href);
		e === "starting" ? t.searchParams.delete("scene") : t.searchParams.set("scene", e), history.replaceState(null, "", t), this.emit(), this.loadLink(), this.kickPoll();
	}
	async loadLink(e = !1, t = 1) {
		if (this.linkBusy) return;
		let n = this.scene, r = ++this.linkRequest;
		clearTimeout(this.retryTimer);
		let i = !1;
		this.linkBusy = !0, this.link = {
			url: e ? "" : this.link.url,
			loading: !0,
			error: !1,
			feedback: e ? "Меняем ссылку…" : "Загружаем ссылку…",
			busy: !0
		};
		try {
			let t = await fetch(this.apiUrl("api/obs-link", n), {
				method: e ? "POST" : "GET",
				cache: "no-store",
				signal: AbortSignal.timeout(5e3),
				...e ? {
					headers: {
						"Content-Type": "application/json",
						"X-Ankuzo-Control": "1"
					},
					body: "{}"
				} : {}
			});
			if (t.status === 401) throw Error("Обнови пульт и войди заново, чтобы получить ссылку.");
			if (!t.ok) throw Error(e ? "Не удалось заменить ссылку. Текущая ссылка продолжает работать." : "Не удалось загрузить ссылку. Проверь соединение и повтори.");
			let i = await t.json();
			if (n !== this.scene || r !== this.linkRequest) return;
			let a = new URL(i.url);
			if (a.origin !== location.origin || !a.pathname.startsWith(new URL(".", location.href).pathname + "view/")) throw Error("Не удалось получить ссылку. Повтори загрузку.");
			this.link = {
				url: a.href,
				loading: !1,
				error: !1,
				feedback: e ? "Ссылка заменена. Скопируй новую и вставь в OBS." : "Ссылка готова. Скопируй её один раз — она сохранится для следующих эфиров.",
				busy: !1
			}, e && this.appendLog("scenes", "ok", "OBS-ссылка заменена");
		} catch (a) {
			if (n !== this.scene || r !== this.linkRequest) return;
			e && (this.link.url = "");
			let o = a instanceof Error && [
				"TypeError",
				"TimeoutError",
				"AbortError"
			].includes(a.name);
			i = o && !e && t > 0, this.link = {
				url: e ? "" : this.link.url,
				loading: !1,
				error: !0,
				feedback: o ? i ? "Нет ответа от сервера. Повторяем загрузку ссылки…" : "Нет ответа от сервера. Повтори загрузку, чтобы получить действующую ссылку." : a instanceof Error ? a.message : String(a),
				busy: !1
			}, i || this.appendLog("scenes", "error", "OBS-ссылка: " + (o ? "нет ответа сервера" : a instanceof Error ? a.message : String(a)));
		} finally {
			n === this.scene && r === this.linkRequest && (this.linkBusy = !1, this.link.busy = !1, this.emit(), i && (this.retryTimer = window.setTimeout(() => void this.loadLink(!1, t - 1), 1e3)));
		}
	}
	setLinkFeedback(e, t = !1) {
		this.link = {
			...this.link,
			feedback: e,
			error: t
		}, this.emit();
	}
	async pollChat() {
		if (!(document.hidden || this.scene !== "mapcover")) {
			try {
				let e = await fetch(new URL("api/chat", new URL(".", location.href)), {
					cache: "no-store",
					signal: AbortSignal.timeout(4e3)
				});
				if (!e.ok) throw Error("chat unavailable");
				let t = await e.json();
				this.chatText = t.status === "connected" ? "Чат ankuzo подключён. Ждём сообщения зрителей." : "Чат переподключается; миникарта остаётся закрытой.";
			} catch {
				this.chatText = "Чат временно недоступен; миникарта остаётся закрытой.";
			}
			this.emit();
		}
	}
	start() {
		if (this.started) return;
		this.started = !0;
		let e = () => {
			document.hidden ? (clearTimeout(this.pollTimer), this.pollTimer = 0) : this.kickPoll();
		}, t = () => this.kickPoll(), n = () => {
			this.kickPoll(), !this.link.url && !this.link.busy && this.loadLink();
		};
		document.addEventListener("visibilitychange", e), window.addEventListener("online", t), window.addEventListener("ankuzo:retry", n);
		let r = window.setInterval(() => void this.pollChat(), 3e3);
		this.cleanup = () => {
			document.removeEventListener("visibilitychange", e), window.removeEventListener("online", t), window.removeEventListener("ankuzo:retry", n), clearInterval(r);
		}, document.hidden || (this.poll(), this.loadLink(), this.pollChat());
	}
	dispose() {
		this.started && (this.started = !1, this.cleanup?.(), this.cleanup = null, clearTimeout(this.pollTimer), clearTimeout(this.retryTimer));
	}
}, 
// src/studio-panel/SpeechController.ts
g4 = class extends Error {
	status;
	constructor(e, t) {
		super(t), this.status = e;
	}
}, _4 = class {
	listeners = /* @__PURE__ */ new Set();
	snapshot;
	state = null;
	statusText = "Микрофон выключен. Звук не отправляется.";
	statusError = !1;
	ruleFeedback = {
		text: "",
		error: !1
	};
	link = {
		url: "",
		feedback: "",
		error: !1,
		manual: !1
	};
	resetConfirm = !1;
	resetFeedback = {
		text: "",
		error: !1
	};
	devices = [{
		value: "",
		label: "Микрофон по умолчанию"
	}];
	selectedDevice = "";
	session = "";
	connecting = !1;
	stopping = !1;
	ruleBusy = !1;
	resetBusy = !1;
	generation = 0;
	pollGeneration = 0;
	level = 0;
	stream;
	context;
	source;
	worklet;
	gain;
	heartbeat;
	packets = [];
	pre = [];
	silence = 0;
	voiced = 0;
	sequence = 0;
	queue = [];
	sending = !1;
	pollTimer = 0;
	started = !1;
	constructor() {
		this.snapshot = this.build();
	}
	subscribe = (e) => (this.listeners.add(e), () => this.listeners.delete(e));
	getSnapshot = () => this.snapshot;
	build() {
		return {
			state: this.state,
			status: this.statusText,
			statusError: this.statusError,
			ruleFeedback: { ...this.ruleFeedback },
			link: { ...this.link },
			resetConfirm: this.resetConfirm,
			resetFeedback: { ...this.resetFeedback },
			devices: this.devices,
			selectedDevice: this.selectedDevice,
			sessionActive: !!this.session,
			connecting: this.connecting,
			stopping: this.stopping
		};
	}
	emit() {
		this.snapshot = this.build();
		for (let e of this.listeners) e();
	}
	setStatus(e, t = !1) {
		this.statusText = e, this.statusError = t, this.emit();
	}
	getLevel() {
		return this.level;
	}
	setSelectedDevice(e) {
		this.selectedDevice = e, this.emit();
	}
	async request(e, { body: t, headers: n = {}, method: r, timeout: i = 6e3, raw: a = !1 } = {}) {
		let o = r || (t === void 0 ? "GET" : "POST"), s, c;
		try {
			s = await fetch(new URL(e, new URL(".", location.href)), {
				method: o,
				cache: "no-store",
				signal: AbortSignal.timeout(i),
				headers: {
					...o === "POST" ? {
						"X-Ankuzo-Control": "1",
						"Content-Type": a ? "application/octet-stream" : "application/json"
					} : {},
					...n
				},
				...t === void 0 ? {} : { body: a ? t : JSON.stringify(t) }
			});
		} catch (e) {
			let t = e instanceof Error ? e.name : "";
			throw [
				"TypeError",
				"TimeoutError",
				"AbortError"
			].includes(t) ? Error("Нет ответа от сервера. Проверь соединение и повтори.") : e;
		}
		try {
			c = await s.json();
		} catch {
			throw Error("Не удалось прочитать ответ сервера. Обнови пульт.");
		}
		if (!s.ok) throw new g4(s.status, c.error || "Нет доступа. Обнови пульт и войди заново.");
		return c;
	}
	readable(e) {
		if (e instanceof g4) return e.message;
		let t = e instanceof Error ? e.name : "";
		return [
			"TypeError",
			"TimeoutError",
			"AbortError"
		].includes(t) ? "Нет ответа от сервера. Проверь соединение и повтори." : e instanceof Error ? e.message : String(e);
	}
	render(e) {
		if (this.state = e, !this.session && !this.connecting && !this.stopping && !this.statusError) {
			let t = e.active ? "Микрофон подключён в другой вкладке." : "Микрофон выключен. Звук не отправляется.";
			this.statusText = t;
		}
		this.emit();
	}
	async loadDevices() {
		try {
			if (!navigator.mediaDevices?.enumerateDevices) return;
			let e = (await navigator.mediaDevices.enumerateDevices()).filter((e) => e.kind === "audioinput"), t = [{
				value: "",
				label: "Микрофон по умолчанию"
			}];
			e.forEach((e, n) => {
				e.deviceId && t.push({
					value: e.deviceId,
					label: e.label || `Микрофон ${n + 1}`
				});
			}), this.devices = t, t.some((e) => e.value === this.selectedDevice) || (this.selectedDevice = ""), this.emit();
		} catch {
			this.setStatus("Не удалось получить устройства. Проверь разрешения браузера.", !0);
		}
	}
	clearCapture() {
		clearInterval(this.heartbeat), this.heartbeat = void 0, this.worklet && (this.worklet.port.onmessage = null, this.worklet.disconnect()), this.source?.disconnect(), this.gain?.disconnect(), this.stream?.getTracks().forEach((e) => {
			e.onended = null, e.stop();
		}), this.context && (this.context.onstatechange = null, this.context.close().catch(() => {})), this.stream = this.context = void 0, this.source = this.worklet = this.gain = void 0, this.level = 0;
	}
	enqueue() {
		if (this.voiced < 5 || !this.packets.length) {
			this.packets = [], this.voiced = 0, this.silence = 0;
			return;
		}
		let e = new Int16Array(this.packets.length * 320);
		this.packets.forEach((t, n) => e.set(t.samples, n * 320)), this.queue.push({
			body: e.buffer,
			offset: this.packets[0].offset / 16,
			sequence: this.sequence++
		}), this.packets = [], this.voiced = 0, this.silence = 0, this.queue.length > 3 ? this.stop("Сервер не успевает за речью. Передача остановлена; часть фраз не посчитана.", !0, !0) : this.drain();
	}
	packet(e) {
		if (!this.session || this.stopping) return;
		let t = e.samples, n = 0;
		for (let e of t) n += (e / 32768) ** 2;
		let r = Math.sqrt(n / t.length);
		this.level = Math.min(1, r * 5);
		let i = r > .008;
		if (!this.packets.length) {
			if (!i) {
				this.pre.push(e), this.pre.length > 12 && this.pre.shift();
				return;
			}
			this.packets = [...this.pre], this.pre = [];
		}
		if (this.packets.push(e), i ? (this.voiced++, this.silence = 0) : this.silence++, this.packets.length >= 400) {
			let e = this.packets.slice(-20);
			this.enqueue(), this.session && !this.stopping && (this.packets = e, this.voiced = 0);
		} else this.silence >= 35 && this.packets.length >= 300 && this.enqueue();
	}
	async drain() {
		if (!this.sending && this.session) {
			this.sending = !0;
			try {
				for (; this.queue.length && this.session;) {
					let e = this.queue[0];
					this.stopping || this.setStatus(`Распознаём речь${this.queue.length > 1 ? ` · в очереди ${this.queue.length}` : ""}…`);
					let t = null;
					for (let n = 0; n < 2; n++) try {
						t = await this.request("api/speech/audio", {
							body: e.body,
							raw: !0,
							timeout: 29e3,
							headers: {
								"X-Ankuzo-Speech-Session": this.session,
								"X-Audio-Start": String(e.offset),
								"X-Audio-Sequence": String(e.sequence)
							}
						});
						break;
					} catch (e) {
						if (n === 1 || e instanceof g4 && [
							400,
							401,
							403,
							409,
							413,
							415
						].includes(e.status)) throw e;
					}
					this.queue.shift(), this.pollGeneration++, t && this.render(t), this.stopping || this.setStatus(`Слушаем: ${this.stream?.getAudioTracks()[0]?.label || "микрофон"}.`);
				}
			} catch (e) {
				this.queue = [], this.clearCapture();
				let t = this.session;
				this.session = "", this.stopping = !1, t && this.request("api/speech/stop", {
					body: {},
					headers: { "X-Ankuzo-Speech-Session": t }
				}).catch(() => {}), this.setStatus(this.readable(e) + " Передача звука остановлена; последняя фраза могла не посчитаться.", !0);
			} finally {
				this.sending = !1;
			}
		}
	}
	async stop(e = "Микрофон выключен. Звук не отправляется.", t = !1, n = !1) {
		if (this.generation++, this.connecting = !1, !this.stopping) {
			this.stopping = !0, this.emit(), n ? (this.packets = [], this.queue = []) : this.enqueue(), this.clearCapture(), this.pre = [], this.setStatus("Микрофон выключен. Завершаем обработку отправленных фраз…");
			try {
				for (; this.sending || this.queue.length;) this.sending || await this.drain(), this.sending && await new Promise((e) => setTimeout(e, 60));
				if (this.session) {
					let e = await this.request("api/speech/stop", {
						body: {},
						headers: { "X-Ankuzo-Speech-Session": this.session }
					});
					this.session = "", this.pollGeneration++, this.render(e);
				}
				this.statusError || this.setStatus(e, t);
			} catch (e) {
				this.session = "", this.setStatus("Микрофон выключен. " + this.readable(e), !0);
			} finally {
				this.stopping = !1, this.emit();
			}
		}
	}
	async startMic() {
		if (this.connecting || this.session || this.stopping) return;
		if (!isSecureContext || !navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode) {
			this.setStatus("Открой пульт по HTTPS в актуальном Chrome или Edge.", !0);
			return;
		}
		let e = ++this.generation, t;
		this.connecting = !0, this.setStatus("Разреши доступ к микрофону в браузере.");
		try {
			if (this.context = new AudioContext({ sampleRate: 16e3 }), await this.context.resume(), t = await navigator.mediaDevices.getUserMedia({
				audio: {
					...this.selectedDevice ? { deviceId: { exact: this.selectedDevice } } : {},
					channelCount: 1,
					echoCancellation: !1,
					noiseSuppression: !0,
					autoGainControl: !0
				},
				video: !1
			}), e !== this.generation) {
				t.getTracks().forEach((e) => e.stop());
				return;
			}
			if (this.stream = t, await this.loadDevices(), await this.context.audioWorklet.addModule(new URL("mic-worklet.js", location.href)), e !== this.generation) return;
			let n = await this.request("api/speech/start", { body: {} });
			if (e !== this.generation) {
				this.request("api/speech/stop", {
					body: {},
					headers: { "X-Ankuzo-Speech-Session": n.session }
				}).catch(() => {});
				return;
			}
			this.session = n.session, this.sequence = 0, this.packets = [], this.pre = [], this.silence = 0, this.voiced = 0, this.queue = [], this.source = this.context.createMediaStreamSource(this.stream), this.worklet = new AudioWorkletNode(this.context, "ankuzo-pcm"), this.gain = this.context.createGain(), this.gain.gain.value = 0, this.worklet.port.onmessage = (e) => this.packet(e.data), this.source.connect(this.worklet).connect(this.gain).connect(this.context.destination), this.stream.getAudioTracks()[0].onended = () => void this.stop("Микрофон отключён. Подключи его заново.", !0), this.context.onstatechange = () => {
				this.context?.state === "suspended" && this.session && !this.stopping && this.stop("Браузер приостановил звук. Нажми «Подключить микрофон» ещё раз.", !0);
			};
			let r = this.session;
			this.heartbeat = window.setInterval(async () => {
				try {
					await this.request("api/speech/heartbeat", {
						body: {},
						headers: { "X-Ankuzo-Speech-Session": r }
					});
				} catch (e) {
					this.session === r && !this.stopping && this.stop(this.readable(e), !0, !0);
				}
			}, 5e3), this.pollGeneration++, this.render(n), this.setStatus(`Слушаем: ${this.stream.getAudioTracks()[0]?.label || "микрофон"}.`);
		} catch (n) {
			if (t?.getTracks().forEach((e) => e.stop()), this.clearCapture(), this.session) {
				let e = this.session;
				this.session = "", this.request("api/speech/stop", {
					body: {},
					headers: { "X-Ankuzo-Speech-Session": e }
				}).catch(() => {});
			}
			if (e === this.generation) {
				let e = n instanceof Error ? n.name : "", t = e === "NotAllowedError" ? "Нет разрешения на микрофон. Разреши доступ для ankuzo.online в настройках браузера и повтори." : e === "NotFoundError" ? "Микрофон не найден. Подключи устройство и обнови список." : e === "NotReadableError" ? "Микрофон недоступен. Проверь настройки устройства и монопольный доступ в Windows." : this.readable(n);
				this.setStatus(t, !0);
			}
		} finally {
			e === this.generation && (this.connecting = !1), this.emit();
		}
	}
	async saveRules(e, t) {
		if (this.ruleBusy) return !1;
		for (let [n, [r, i]] of Object.entries({
			threshold: [2, 30],
			windowSeconds: [5, 120],
			cooldownSeconds: [10, 600],
			durationSeconds: [2, 20]
		})) {
			let a = Number(e[n]);
			if (!Number.isInteger(a) || a < r || a > i) {
				let e = `Введи целое число от ${r} до ${i}.`;
				return this.ruleFeedback = {
					text: e,
					error: !0
				}, this.emit(), t?.(n, e), !1;
			}
		}
		this.ruleBusy = !0, this.ruleFeedback = {
			text: "Сохраняем правило…",
			error: !1
		}, this.emit();
		try {
			let t = await this.request("api/speech/rules", { body: {
				enabled: e.enabled,
				showCounter: e.showCounter,
				threshold: Number(e.threshold),
				windowSeconds: Number(e.windowSeconds),
				cooldownSeconds: Number(e.cooldownSeconds),
				durationSeconds: Number(e.durationSeconds)
			} });
			return this.pollGeneration++, this.render(t), this.ruleFeedback = {
				text: "Правило сохранено.",
				error: !1
			}, !0;
		} catch (e) {
			return this.ruleFeedback = {
				text: this.readable(e),
				error: !0
			}, !1;
		} finally {
			this.ruleBusy = !1, this.emit();
		}
	}
	setResetConfirm(e) {
		this.resetConfirm = e, e && (this.resetFeedback = {
			text: "",
			error: !1
		}), this.emit();
	}
	async resetCounter() {
		if (!this.resetBusy) {
			this.resetBusy = !0, this.resetFeedback = {
				text: "",
				error: !1
			}, this.emit();
			try {
				let e = await this.request("api/speech/reset", { body: {} });
				this.pollGeneration++, this.render(e), this.resetConfirm = !1, this.ruleFeedback = { ...this.ruleFeedback }, this.setStatus("Счётчик мата и журнал сброшены.");
			} catch (e) {
				this.resetFeedback = {
					text: this.readable(e),
					error: !0
				}, this.setStatus(this.readable(e), !0);
			} finally {
				this.resetBusy = !1, this.emit();
			}
		}
	}
	async copyLink() {
		this.link = {
			...this.link,
			feedback: "Загружаем ссылку…",
			error: !1
		}, this.emit();
		try {
			let e = await this.request("api/obs-link?scene=rage"), t = new URL(e.url);
			if (t.origin !== location.origin || !t.pathname.startsWith(new URL(".", location.href).pathname + "view/")) throw Error("Некорректная ссылка. Обнови пульт.");
			this.link = {
				url: t.href,
				feedback: "",
				error: !1,
				manual: !1
			};
			try {
				await navigator.clipboard.writeText(t.href), this.link = {
					...this.link,
					feedback: "Ссылка скопирована. Вставь её в источник «Браузер» в OBS."
				};
			} catch {
				this.link = {
					...this.link,
					manual: !0,
					feedback: "Ссылка выделена. Скопируй её вручную: Ctrl+C."
				};
			}
		} catch (e) {
			this.link = {
				...this.link,
				error: !0,
				feedback: this.readable(e)
			};
		}
		this.emit();
	}
	async poll() {
		if (document.hidden) return;
		let e = this.pollGeneration;
		try {
			let t = await this.request("api/speech/state", { timeout: 6e3 });
			e === this.pollGeneration && this.render(t);
		} catch (e) {
			this.statusText = this.readable(e), this.statusError = !0, this.state &&= {
				...this.state,
				health: {
					...this.state.health,
					ready: !1
				}
			}, this.emit();
		} finally {
			this.started && (this.pollTimer = window.setTimeout(() => void this.poll(), 2e3));
		}
	}
	start() {
		this.started || (this.started = !0, window.addEventListener("pagehide", () => {
			document.hidden && (clearInterval(this.heartbeat), this.session = "");
		}), this.loadDevices(), this.poll());
	}
	dispose() {
		this.started && (this.started = !1, clearTimeout(this.pollTimer), this.clearCapture(), this.session = "");
	}
}, 
// src/studio-panel/SpeechPanel.tsx
v4 = {
	enabled: !0,
	showCounter: !0,
	threshold: 5,
	windowSeconds: 15,
	cooldownSeconds: 30,
	durationSeconds: 5
};
function y4({ controller: e }) {
	let t = U.useSyncExternalStore(e.subscribe, e.getSnapshot), n = t.state, [r, i] = U.useState(v4), [a, o] = U.useState(!1), [s, c] = U.useState(null), [l, u] = U.useState(0), d = U.useRef(null);
	U.useEffect(() => {
		n && !a && i({ ...n.rules });
	}, [n, a]), U.useEffect(() => {
		let t = window.setInterval(() => u(e.getLevel()), 100);
		return () => clearInterval(t);
	}, [e]);
	let f = {
		threshold: [2, 30],
		windowSeconds: [5, 120],
		cooldownSeconds: [10, 600],
		durationSeconds: [2, 20]
	}, p = (e, t) => {
		o(!0), e !== "threshold" && e !== "windowSeconds" && e !== "cooldownSeconds" && e !== "durationSeconds" ? i((n) => ({
			...n,
			[e]: !!t
		})) : (i((n) => ({
			...n,
			[e]: t === "" ? 0 : Number(t)
		})), c(null));
	}, m = () => {
		c(null), e.saveRules(r, (e) => {
			c(e), o(!0);
		}).then((e) => {
			e && (o(!1), c(null));
		});
	}, h = n?.rules || v4, g = n ? n.health.ready ? n.health.model === "small" ? "Повышенная точность · русский язык" : "Распознавание готово · русский язык" : n.health.failed ? "Распознавание недоступно. Проверка повторится автоматически." : "Модель речи загружается. Проверка повторится автоматически." : "Проверяем распознавание…", _ = U.useMemo(() => t.devices.map((e) => ({
		value: e.value,
		label: e.label
	})), [t.devices]), v = !!n?.health?.ready && !t.sessionActive && !t.connecting && !t.stopping && !n?.active, y = (t.sessionActive || t.connecting) && !t.stopping, b = !t.sessionActive && !t.connecting && !t.stopping && !n?.active && !n?.processing && !!n;
	return /* @__PURE__ */ X.jsx("div", {
		className: "sp-root",
		children: /* @__PURE__ */ X.jsxs(v1, {
			className: "sp-card",
			tint: .42,
			blur: 2.4,
			children: [
				/* @__PURE__ */ X.jsxs("div", {
					className: "sp-heading",
					children: [/* @__PURE__ */ X.jsxs("div", { children: [
						/* @__PURE__ */ X.jsx("p", {
							className: "sp-kicker",
							children: "Речь"
						}),
						/* @__PURE__ */ X.jsx("h2", {
							className: "sp-title",
							children: "Счётчик мата"
						}),
						/* @__PURE__ */ X.jsx("p", {
							className: "sp-lede",
							children: "Твой микрофон → сервер → счётчик и реакция в OBS."
						})
					] }), /* @__PURE__ */ X.jsxs("div", {
						className: "sp-counter-actions",
						children: [/* @__PURE__ */ X.jsxs("div", {
							className: "sp-total",
							children: [/* @__PURE__ */ X.jsx("output", {
								id: "speech-count",
								"aria-label": "Всего матерных слов",
								children: (n?.count ?? 0).toLocaleString("ru-RU")
							}), /* @__PURE__ */ X.jsx("span", { children: "за этот стрим" })]
						}), /* @__PURE__ */ X.jsxs(c_, {
							id: "speech-reset",
							size: "sm",
							disabled: !b,
							"aria-expanded": t.resetConfirm,
							onClick: () => e.setResetConfirm(!0),
							children: [/* @__PURE__ */ X.jsx(Se, { "aria-hidden": "true" }), " Сбросить счётчик"]
						})]
					})]
				}),
				t.resetConfirm ? /* @__PURE__ */ X.jsxs("div", {
					id: "speech-reset-confirm",
					className: "sp-confirm",
					role: "region",
					"aria-label": "Подтверждение сброса счётчика",
					children: [
						/* @__PURE__ */ X.jsx("p", { children: "Сбросить счётчик мата до нуля? Журнал последних срабатываний тоже очистится." }),
						/* @__PURE__ */ X.jsxs("div", {
							className: "sp-buttons",
							children: [/* @__PURE__ */ X.jsx(c_, {
								size: "sm",
								onClick: () => e.setResetConfirm(!1),
								children: "Отмена"
							}), /* @__PURE__ */ X.jsx(c_, {
								size: "sm",
								material: "tinted",
								className: "bg-[#d6215a] text-white",
								onClick: () => void e.resetCounter(),
								children: "Да, сбросить"
							})]
						}),
						t.resetFeedback.text ? /* @__PURE__ */ X.jsx("p", {
							className: "sp-error",
							children: t.resetFeedback.text
						}) : null
					]
				}) : null,
				/* @__PURE__ */ X.jsxs("div", {
					className: "sp-columns",
					children: [/* @__PURE__ */ X.jsxs("section", {
						className: "sp-panel",
						"aria-label": "Микрофон",
						children: [
							/* @__PURE__ */ X.jsx("h3", { children: "Микрофон" }),
							/* @__PURE__ */ X.jsx("p", {
								id: "speech-health",
								className: "sp-note",
								role: "status",
								children: g
							}),
							/* @__PURE__ */ X.jsxs("div", {
								className: "sp-field",
								children: [/* @__PURE__ */ X.jsx("span", {
									className: "sp-caption",
									children: "Устройство на этом компьютере"
								}), /* @__PURE__ */ X.jsx(h2, {
									label: "Микрофон",
									options: _,
									value: t.selectedDevice,
									onValueChange: (t) => e.setSelectedDevice(t || ""),
									disabled: t.sessionActive || t.connecting || t.stopping
								})]
							}),
							/* @__PURE__ */ X.jsx("p", {
								className: "sp-note",
								children: "Выбери тот же микрофон, что и в OBS. Названия появятся после разрешения доступа."
							}),
							/* @__PURE__ */ X.jsx("p", {
								className: "sp-note",
								children: "Режим повышенной точности: собираем фразы по 6–8 секунд, чтобы лучше понимать русский. Счётчик обновляется после распознавания, с задержкой."
							}),
							/* @__PURE__ */ X.jsxs("div", {
								className: "sp-buttons",
								children: [
									/* @__PURE__ */ X.jsxs(c_, {
										id: "speech-start",
										size: "md",
										material: "tinted",
										className: "bg-[#d6215a] text-white",
										disabled: !v,
										onClick: () => void e.startMic(),
										children: [/* @__PURE__ */ X.jsx(Ce, { "aria-hidden": "true" }), " Подключить микрофон"]
									}),
									/* @__PURE__ */ X.jsxs(c_, {
										id: "speech-stop",
										size: "md",
										disabled: !y,
										onClick: () => void e.stop(),
										children: [/* @__PURE__ */ X.jsx(be, { "aria-hidden": "true" }), " Остановить"]
									}),
									/* @__PURE__ */ X.jsxs(c_, {
										id: "speech-devices",
										size: "md",
										disabled: t.sessionActive || t.connecting || t.stopping,
										onClick: () => void e.loadDevices(),
										children: [/* @__PURE__ */ X.jsx(G, { "aria-hidden": "true" }), " Обновить устройства"]
									})
								]
							}),
							/* @__PURE__ */ X.jsxs("div", {
								className: "sp-meter-wrap",
								children: [/* @__PURE__ */ X.jsx("span", {
									className: "sp-caption",
									children: "Уровень микрофона"
								}), /* @__PURE__ */ X.jsx("div", {
									className: "sp-meter",
									role: "meter",
									"aria-label": "Уровень микрофона",
									"aria-valuemin": 0,
									"aria-valuemax": 1,
									"aria-valuenow": l,
									children: /* @__PURE__ */ X.jsx("i", { style: { transform: `scaleX(${Math.max(0, Math.min(1, l))})` } })
								})]
							}),
							/* @__PURE__ */ X.jsx("p", {
								id: "speech-status",
								className: `sp-status${t.statusError ? " error" : ""}`,
								role: "status",
								"aria-live": "polite",
								children: t.status
							}),
							/* @__PURE__ */ X.jsx("p", {
								className: "sp-note",
								children: "Оставь эту вкладку открытой. Кнопка «Остановить» отключит передачу звука. Отключение микрофона в OBS не отключает его здесь; фильтры OBS тоже не применяются."
							}),
							/* @__PURE__ */ X.jsxs("details", {
								className: "sp-details",
								children: [/* @__PURE__ */ X.jsx("summary", { children: "Что сохраняется" }), /* @__PURE__ */ X.jsx("p", {
									className: "sp-note",
									children: "Аудио не записывается на диск и не отправляется сторонним сервисам. Последняя распознанная фраза видна только в пульте и хранится в памяти до следующей фразы или перезапуска. В журнале сохраняются только время и найденные матерные слова: последние 100 срабатываний. Общий счётчик сохраняется до нового стрима."
								})]
							}),
							/* @__PURE__ */ X.jsxs("div", {
								className: "sp-last",
								children: [/* @__PURE__ */ X.jsx("span", {
									className: "sp-caption",
									children: "Последняя фраза"
								}), /* @__PURE__ */ X.jsx("output", {
									id: "speech-last-text",
									children: n?.lastText || "Появится после подключения микрофона."
								})]
							}),
							/* @__PURE__ */ X.jsx("p", {
								id: "speech-latency",
								className: "sp-note",
								children: n?.lastMetrics ? `Последний фрагмент: ${(n.lastMetrics.audioMs / 1e3).toFixed(1)} с звука, ${(n.lastMetrics.processingMs / 1e3).toFixed(1)} с обработки.${n.lastMetrics.corrections?.length ? " Уточнено: " + n.lastMetrics.corrections.map((e) => `${e.heard} → ${e.corrected}`).join(", ") + "." : ""}` : ""
							})
						]
					}), /* @__PURE__ */ X.jsxs("form", {
						id: "speech-rules",
						className: "sp-panel sp-rules",
						noValidate: !0,
						onInput: () => o(!0),
						onSubmit: (e) => {
							e.preventDefault(), m();
						},
						children: [
							/* @__PURE__ */ X.jsx("h3", { children: "Реакция на частый мат" }),
							/* @__PURE__ */ X.jsx("p", {
								className: "sp-note",
								children: "Пока вместо мема — временная плашка «Полегче». Сам мем выберешь позже."
							}),
							/* @__PURE__ */ X.jsxs("div", {
								className: "sp-switches",
								children: [/* @__PURE__ */ X.jsx(u4, {
									label: "Показывать реакцию",
									checked: r.enabled,
									onChange: (e) => p("enabled", e),
									size: "md",
									color: "#d6215a"
								}), /* @__PURE__ */ X.jsx(u4, {
									label: "Счётчик в кадре",
									checked: r.showCounter,
									onChange: (e) => p("showCounter", e),
									size: "md",
									color: "#d6215a"
								})]
							}),
							/* @__PURE__ */ X.jsx("div", {
								className: "sp-grid-2",
								children: [
									[
										"threshold",
										"Слов для реакции",
										"speech-threshold"
									],
									[
										"windowSeconds",
										"За сколько секунд",
										"speech-window"
									],
									[
										"cooldownSeconds",
										"Пауза между реакциями, сек.",
										"speech-cooldown"
									],
									[
										"durationSeconds",
										"Показывать, сек.",
										"speech-duration"
									]
								].map(([e, t, n]) => /* @__PURE__ */ X.jsxs("label", {
									className: "sp-field",
									children: [/* @__PURE__ */ X.jsx("span", {
										className: "sp-caption",
										children: t
									}), /* @__PURE__ */ X.jsx(iy, {
										id: n,
										type: "number",
										min: f[e][0],
										max: f[e][1],
										inputMode: "numeric",
										value: String(r[e] ?? ""),
										onValueChange: (t) => p(e, t),
										"aria-invalid": s === e,
										className: "w-full",
										clearable: !1
									})]
								}, e))
							}),
							/* @__PURE__ */ X.jsx(c_, {
								type: "submit",
								material: "tinted",
								className: "bg-[#d6215a] text-white",
								children: "Сохранить правило"
							}),
							/* @__PURE__ */ X.jsx("p", {
								id: "speech-rule-feedback",
								className: `sp-feedback${t.ruleFeedback.error ? " error" : ""}`,
								role: "status",
								"aria-live": "polite",
								children: t.ruleFeedback.text
							}),
							/* @__PURE__ */ X.jsx("p", {
								className: "sp-note",
								children: "Правило действует сразу после сохранения и не зависит от того, открыт ли этот пульт."
							})
						]
					})]
				}),
				/* @__PURE__ */ X.jsxs("div", {
					className: "sp-output",
					children: [/* @__PURE__ */ X.jsxs("div", { children: [
						/* @__PURE__ */ X.jsx("h3", { children: "Добавить в OBS" }),
						/* @__PURE__ */ X.jsx("p", {
							className: "sp-note",
							children: "Отдельный прозрачный источник «Браузер», 1920 × 1080. Счётчик справа вверху, реакция — по центру. Личная ссылка открывает только картинку; журнал и микрофон остаются под паролем."
						}),
						/* @__PURE__ */ X.jsx(c_, {
							id: "speech-copy",
							size: "md",
							onClick: () => void e.copyLink(),
							children: "Скопировать ссылку счётчика"
						}),
						/* @__PURE__ */ X.jsx("p", {
							id: "speech-link-feedback",
							className: `sp-feedback${t.link.error ? " error" : ""}`,
							role: "status",
							children: t.link.feedback
						}),
						t.link.manual ? /* @__PURE__ */ X.jsxs("label", {
							className: "sp-field",
							id: "speech-link-manual",
							children: [/* @__PURE__ */ X.jsx("span", {
								className: "sp-caption",
								children: "Личная ссылка для ручного копирования"
							}), /* @__PURE__ */ X.jsx(iy, {
								id: "speech-url",
								readOnly: !0,
								value: t.link.url,
								clearable: !1,
								className: "w-full",
								onFocus: (e) => e.currentTarget.select()
							})]
						}) : null,
						/* @__PURE__ */ X.jsx(c_, {
							id: "speech-preview-test",
							size: "md",
							onClick: () => d.current?.contentWindow?.postMessage({ type: "ankuzo-rage-preview" }, location.origin),
							children: "Проверить плашку здесь"
						}),
						/* @__PURE__ */ X.jsx("p", {
							className: "sp-note",
							children: "Проверка видна только в окне предпросмотра. В эфир не отправляется."
						})
					] }), /* @__PURE__ */ X.jsx("iframe", {
						ref: d,
						id: "speech-preview",
						title: "Предпросмотр счётчика и временной реакции",
						src: "rage.html?preview=1",
						className: "sp-preview"
					})]
				}),
				/* @__PURE__ */ X.jsxs("div", {
					className: "sp-log",
					children: [
						/* @__PURE__ */ X.jsx("h3", { children: "Последние срабатывания" }),
						/* @__PURE__ */ X.jsx("p", {
							id: "speech-log-empty",
							className: "sp-note",
							hidden: !!n?.events.length,
							children: "Срабатываний пока нет. После распознавания мата здесь появятся время и найденные слова."
						}),
						/* @__PURE__ */ X.jsx("ol", {
							id: "speech-events",
							className: "sp-events",
							"aria-label": "Журнал распознавания мата",
							children: (n?.events || []).map((e) => /* @__PURE__ */ X.jsxs("li", { children: [
								/* @__PURE__ */ X.jsx("time", {
									dateTime: new Date(e.at).toISOString(),
									children: ((e) => new Date(e).toLocaleTimeString("ru-RU", {
										timeZone: "Europe/Moscow",
										hour: "2-digit",
										minute: "2-digit",
										second: "2-digit"
									}))(e.at)
								}),
								/* @__PURE__ */ X.jsx("span", { children: e.words.join(", ") }),
								/* @__PURE__ */ X.jsxs("strong", { children: ["+", e.added] })
							] }, e.id))
						})
					]
				}),
				/* @__PURE__ */ X.jsxs("p", {
					className: "sp-note sp-applied",
					children: [
						"Сохранённое правило: ",
						h.threshold,
						" слов за ",
						h.windowSeconds,
						" с, пауза ",
						h.cooldownSeconds,
						" с, показ ",
						h.durationSeconds,
						" с."
					]
				})
			]
		})
	});
}
// src/studio-panel/StudioPanel.tsx
var b4 = [
	"scenes",
	"music",
	"background",
	"playback",
	"rewards",
	"alerts",
	"speech"
], x4 = [
	"music",
	"background",
	"playback",
	"rewards"
], S4 = {
	scenes: {
		title: "Сцены и эфир",
		description: "Всё, что зрители видят в кадре."
	},
	music: {
		title: "Музыка",
		description: "Текущий трек, заказы зрителей и твой фон."
	},
	background: {
		title: "Фоновая музыка",
		description: "Моя волна, коллекция и поиск Яндекс Музыки."
	},
	playback: {
		title: "Настройки музыки",
		description: "Лимиты очереди, воспроизведение и музыкальные сервисы."
	},
	rewards: {
		title: "Баллы и награды",
		description: "Награды канала и правила возврата. Каждая механика настраивается отдельно."
	},
	alerts: {
		title: "Оповещения",
		description: "Фоллоу, подписки и донаты — в одном месте."
	},
	speech: {
		title: "Речь и реакции",
		description: "Микрофон, распознавание и счётчик мата."
	}
}, C4 = [
	{
		view: "scenes",
		label: "Сцены",
		icon: /* @__PURE__ */ X.jsx(function() {
			return /* @__PURE__ */ X.jsxs("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ X.jsx("rect", {
					x: "3",
					y: "4",
					width: "18",
					height: "13",
					rx: "2"
				}), /* @__PURE__ */ X.jsx("path", { d: "M8 21h8m-4-4v4" })]
			});
		}, {})
	},
	{
		view: "music",
		label: "Музыка",
		icon: /* @__PURE__ */ X.jsx(function(e) {
			return W({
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
						attr: { d: "M9 18V5l12-2v13" },
						child: []
					},
					{
						tag: "circle",
						attr: {
							cx: "6",
							cy: "18",
							r: "3"
						},
						child: []
					},
					{
						tag: "circle",
						attr: {
							cx: "18",
							cy: "16",
							r: "3"
						},
						child: []
					}
				]
			})(e);
		}, { "aria-hidden": "true" })
	},
	{
		view: "rewards",
		label: "Баллы",
		icon: /* @__PURE__ */ X.jsx(function() {
			return /* @__PURE__ */ X.jsxs("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ X.jsx("circle", {
					cx: "12",
					cy: "12",
					r: "9"
				}), /* @__PURE__ */ X.jsx("path", { d: "M8 9h5a3 3 0 0 1 0 6H9m0-8v10m-2-4h8" })]
			});
		}, {})
	},
	{
		view: "alerts",
		label: "Оповещения",
		icon: /* @__PURE__ */ X.jsx(function() {
			return /* @__PURE__ */ X.jsx("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				"aria-hidden": "true",
				children: /* @__PURE__ */ X.jsx("path", { d: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" })
			});
		}, {})
	},
	{
		view: "speech",
		label: "Речь",
		icon: /* @__PURE__ */ X.jsx(Ce, { "aria-hidden": "true" })
	}
];
function w4(e) {
	let t = e || {};
	return {
		title: t.title ?? "Скоро начнём",
		subtitle: t.subtitle ?? "",
		timerLabel: t.timerLabel ?? "До начала эфира",
		minutes: String(t.minutes ?? 5),
		finishText: t.finishedText ?? "Начинаем",
		motion: t.motion ? t.quality === "light" ? "light" : "full" : "off",
		overlayVisible: t.overlayVisible ?? !0,
		showCards: t.showCards ?? !0,
		showSubtitle: t.showSubtitle ?? !0,
		showBackground: t.showBackground ?? !1,
		appearanceMode: t.appearanceMode === "periodic" ? "periodic" : "always",
		interval: String((t.intervalSeconds ?? 300) / 60),
		visibleSeconds: String(t.visibleSeconds ?? 15),
		position: t.position ?? "bottom-left",
		size: t.size ?? "standard",
		opacity: String(t.opacity ?? 100),
		marginX: String(t.marginX ?? 40),
		marginY: String(t.marginY ?? 36),
		shape: [
			"square",
			"circle",
			"rectangle"
		].includes(t.shape) ? t.shape : "square",
		width: String(t.width ?? 360),
		height: String(t.height ?? 360),
		x: String(t.x ?? 0),
		y: String(t.y ?? 0),
		coverVisible: t.coverVisible ?? !0,
		chatEnabled: t.chatEnabled ?? !0,
		chatLines: String(t.chatLines ?? 2) === "1" ? "1" : "2",
		chatDuration: String(t.chatDuration ?? 15)
	};
}
function T4(e) {
	let t = Math.max(0, Math.ceil(e / 1e3));
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function E4({ children: e, interval: t = 250 }) {
	let [n, r] = U.useState(() => Date.now());
	return U.useEffect(() => {
		let e = window.setInterval(() => r(Date.now()), t);
		return () => clearInterval(e);
	}, [t]), /* @__PURE__ */ X.jsx(X.Fragment, { children: e(n) });
}
function e3({ controller: e, snap: t }) {
	let n = t.scene, r = t.sceneState, i = r?.settings, a = n === "overlay" || n === "mapcover", [o, s] = U.useState("widget"), c = a && o === "widget", [l, u] = U.useState(null), [d, f] = U.useState(() => w4(i)), [p, m] = U.useState(!1), [h, g] = U.useState(!1), [_, v] = U.useState(!1), [y, b] = U.useState(!1), x = U.useRef(null), S = U.useRef(null), C = U.useRef(null), w = U.useRef(void 0), T = U.useRef(n);
	U.useEffect(() => {
		T.current === n ? r && !p && f(w4(r.settings)) : (T.current = n, m(!1), u(null), g(!1), v(!1), f(w4(r?.settings)));
	}, [
		n,
		r,
		p
	]), U.useEffect(() => {
		let e = (e) => {
			if (e.origin !== location.origin || e.source !== x.current?.contentWindow || e.data?.type !== "ankuzo-widget-size" || e.data.scene !== n) return;
			let { width: t, height: r } = e.data;
			!Number.isInteger(t) || !Number.isInteger(r) || t < 1 || r < 1 || t > 2e3 || r > 2e3 || u({
				width: t,
				height: r
			});
		};
		return window.addEventListener("message", e), () => window.removeEventListener("message", e);
	}, [n]), U.useEffect(() => {
		u(null);
	}, [n, o]);
	let E = U.useMemo(() => c ? l || (n === "mapcover" && i ? {
		width: Number(i.width) || 360,
		height: Number(i.height) || 360
	} : null) : {
		width: 1920,
		height: 1080
	}, [
		c,
		l,
		n,
		i
	]);
	U.useEffect(() => {
		let e = S.current, t = x.current, n = C.current;
		if (!e || !t || !n) return;
		let r = () => {
			if (!E) return;
			let r = e.clientWidth;
			r && (t.style.width = `${E.width}px`, t.style.height = `${E.height}px`, t.style.transform = `scale(${r / E.width})`, n.style.aspectRatio = `${E.width} / ${E.height}`);
		};
		r();
		let i = new ResizeObserver(r);
		return i.observe(e), () => i.disconnect();
	}, [E]), U.useEffect(() => () => clearTimeout(w.current), []);
	let D = (t) => {
		f(t), m(!0), e.setFeedback("Есть изменения — примени их к сцене.");
	}, O = (e, t) => D({
		...d,
		[e]: t
	}), k = async () => {
		let t = await e.saveSettings(function(e, t) {
			return {
				title: t.title,
				timerLabel: t.timerLabel,
				subtitle: t.subtitle,
				minutes: Number(t.minutes),
				finishedText: t.finishText,
				motion: t.motion !== "off",
				quality: t.motion === "light" ? "light" : "full",
				...e === "overlay" ? {
					overlayVisible: t.overlayVisible,
					showCards: t.showCards,
					showSubtitle: t.showSubtitle,
					position: t.position,
					size: t.size,
					opacity: Number(t.opacity),
					marginX: Number(t.marginX),
					marginY: Number(t.marginY),
					showBackground: t.showBackground,
					appearanceMode: t.appearanceMode,
					intervalSeconds: Number(t.interval) * 60,
					visibleSeconds: Number(t.visibleSeconds)
				} : {},
				...e === "mapcover" ? {
					shape: t.shape,
					width: Number(t.width),
					height: Number(t.height),
					x: Number(t.x),
					y: Number(t.y),
					coverVisible: t.coverVisible,
					chatEnabled: t.chatEnabled,
					chatLines: Number(t.chatLines),
					chatDuration: Number(t.chatDuration)
				} : {}
			};
		}(n, d));
		return t && m(!1), t;
	}, A = async () => !p || await k(), j = n === "starting" ? "scene.html" : n === "break" ? "break.html" : n === "overlay" ? "overlay.html" : "mapcover.html", M = j + (c ? "?widget=1" : ""), N = j + (c ? "?widget=1" : ""), P = t.link.url, F = P ? (() => {
		let e = new URL(P);
		return c ? e.searchParams.set("widget", "1") : e.searchParams.delete("widget"), e.href;
	})() : "", I = P ? c ? "Отдельный виджет · " + (E ? `${E.width} × ${E.height}` : "…") : "Холст 1920 × 1080" : "Предпросмотр · 16:9", L = t.connection === "ok" ? "Пульт подключён" : t.connection === "error" ? "Нет связи с сервером · переподключаемся…" : "Загружаем сцену…", R = n === "overlay" && d.appearanceMode === "periodic", ee = d.shape === "rectangle", te = async () => {
		if (F) try {
			await navigator.clipboard.writeText(F), b(!0), e.setLinkFeedback("Готово. Вставь URL в «Браузер»" + (E ? ` и задай ${E.width} × ${E.height} px` : "") + "."), clearTimeout(w.current), w.current = window.setTimeout(() => b(!1), 2500);
		} catch {
			g(!0), e.setLinkFeedback("Ссылка выделена. Скопируй её вручную: Ctrl+C или удержание на телефоне."), requestAnimationFrame(() => document.getElementById("scene-url")?.select());
		}
	}, z = async (t) => {
		t !== n && await A() && e.selectScene(t);
	}, B = async (t) => {
		await A() && (t === "toggle" ? await e.toggleTimer() : await e.resetTimer());
	};
	return /* @__PURE__ */ X.jsxs("div", {
		className: "sp-scenes",
		children: [/* @__PURE__ */ X.jsx("div", {
			className: "sp-scene-head",
			children: /* @__PURE__ */ X.jsxs("div", { children: [/* @__PURE__ */ X.jsx(m1, {
				"aria-label": "Настраиваемая сцена",
				options: [
					"starting",
					"break",
					"overlay",
					"mapcover"
				].map((e) => ({
					value: e,
					label: f4[e]
				})),
				value: n,
				onValueChange: (e) => void z(e),
				size: "md",
				className: "sp-scene-tabs"
			}), /* @__PURE__ */ X.jsx("p", {
				className: "sp-note",
				children: n === "overlay" ? "Текст, размещение и появление поверх игры." : n === "mapcover" ? "Миникарта закрыта, чат — на обороте карты." : "Отдельные надписи и таймер для каждой сцены."
			})] })
		}), /* @__PURE__ */ X.jsxs("div", {
			className: "sp-scene-grid",
			children: [/* @__PURE__ */ X.jsxs("div", {
				className: "sp-scene-preview-column",
				children: [/* @__PURE__ */ X.jsxs(v1, {
					className: "sp-preview-card",
					tint: .42,
					blur: 2.2,
					children: [
						/* @__PURE__ */ X.jsx("div", {
							className: `sp-preview-frame preview-frame${a ? " overlay-preview" : ""}`,
							children: /* @__PURE__ */ X.jsx("div", {
								ref: S,
								className: `sp-preview-box${c ? " compact" : ""}`,
								children: /* @__PURE__ */ X.jsx("div", {
									ref: C,
									className: "sp-preview-wrap",
									children: /* @__PURE__ */ X.jsx("iframe", {
										ref: x,
										id: "preview",
										title: "Предпросмотр сцены Ankuzo",
										src: M,
										tabIndex: -1
									})
								})
							})
						}),
						/* @__PURE__ */ X.jsxs("div", {
							className: "sp-preview-caption",
							children: [/* @__PURE__ */ X.jsx("span", {
								id: "preview-kind",
								children: I
							}), /* @__PURE__ */ X.jsx("span", {
								id: "connection",
								role: "status",
								className: t.connection === "error" ? "error" : "",
								children: L
							})]
						}),
						/* @__PURE__ */ X.jsxs("div", {
							className: "sp-preview-links",
							children: [/* @__PURE__ */ X.jsxs("a", {
								className: "sp-text-link",
								href: N,
								target: "_blank",
								rel: "noopener noreferrer",
								children: ["Открыть сцену ", /* @__PURE__ */ X.jsx(Ee, { "aria-hidden": "true" })]
							}), /* @__PURE__ */ X.jsxs("a", {
								className: "sp-text-link",
								id: "layout-link",
								href: "layout.html",
								target: "_blank",
								rel: "noopener noreferrer",
								hidden: !a,
								children: ["Макет стрима и размещение в OBS ", /* @__PURE__ */ X.jsx(Ee, { "aria-hidden": "true" })]
							})]
						})
					]
				}), /* @__PURE__ */ X.jsxs(v1, {
					className: "sp-obs-link",
					id: "obs-link-panel",
					tint: .42,
					blur: 2.2,
					children: [
						/* @__PURE__ */ X.jsxs("div", {
							className: "sp-card-head",
							children: [/* @__PURE__ */ X.jsxs("div", { children: [/* @__PURE__ */ X.jsx("p", {
								className: "sp-kicker",
								children: "OBS"
							}), /* @__PURE__ */ X.jsx("h2", {
								className: "sp-card-title",
								id: "obs-title",
								children: "Подключить к OBS"
							})] }), /* @__PURE__ */ X.jsx("span", {
								className: "sp-status-note",
								id: "source-dimensions",
								children: E ? `${E.width} × ${E.height}` : "Определяем размер…"
							})]
						}),
						/* @__PURE__ */ X.jsxs("p", {
							className: "sp-note",
							children: ["В свойствах «Браузера»: ", /* @__PURE__ */ X.jsxs("strong", {
								id: "obs-source-configuration",
								children: [E ? `${E.width} × ${E.height}` : "Определяем размер…", " · 60 FPS"]
							})]
						}),
						a ? /* @__PURE__ */ X.jsxs("div", {
							className: "sp-field",
							children: [/* @__PURE__ */ X.jsx("span", {
								className: "sp-caption",
								children: "Размер источника"
							}), /* @__PURE__ */ X.jsx(h2, {
								label: "Формат источника",
								options: [{
									value: "widget",
									label: "По размеру элемента"
								}, {
									value: "canvas",
									label: "Весь холст — старый формат"
								}],
								value: o,
								onValueChange: (e) => s(e === "canvas" ? "canvas" : "widget")
							})]
						}) : null,
						/* @__PURE__ */ X.jsxs("div", {
							className: "sp-url-row",
							children: [
								/* @__PURE__ */ X.jsx("div", {
									className: "sp-url-field",
									children: /* @__PURE__ */ X.jsx(iy, {
										id: "scene-url",
										readOnly: !0,
										clearable: !1,
										value: h ? F : F ? "Личная ссылка скрыта" : "Готовим ссылку…",
										"aria-label": "Личная ссылка для OBS",
										className: "w-full",
										inputClassName: "text-[13px]",
										disabled: !F,
										onFocus: (e) => e.currentTarget.select()
									})
								}),
								/* @__PURE__ */ X.jsxs(c_, {
									id: "copy-url",
									size: "md",
									material: "tinted",
									className: "bg-[#d6215a] text-white",
									disabled: !F || t.link.busy,
									onClick: () => void te(),
									children: [
										y ? /* @__PURE__ */ X.jsx(Te, { "aria-hidden": "true" }) : /* @__PURE__ */ X.jsx(we, { "aria-hidden": "true" }),
										" ",
										y ? "Скопировано" : "Скопировать ссылку"
									]
								}),
								/* @__PURE__ */ X.jsx(c_, {
									id: "show-url",
									size: "md",
									disabled: !F,
									"aria-expanded": h,
									onClick: () => g((e) => !e),
									children: h ? "Скрыть ссылку" : "Показать ссылку"
								})
							]
						}),
						/* @__PURE__ */ X.jsx("p", {
							id: "link-feedback",
							className: `feedback${t.link.error ? " error" : ""}`,
							role: "status",
							"aria-live": "polite",
							children: t.link.feedback
						}),
						/* @__PURE__ */ X.jsxs("div", {
							className: "sp-url-actions",
							children: [/* @__PURE__ */ X.jsxs(c_, {
								id: "retry-link",
								size: "sm",
								hidden: !t.link.error,
								disabled: t.link.busy,
								onClick: () => void e.loadLink(),
								children: [/* @__PURE__ */ X.jsx(G, { "aria-hidden": "true" }), " Повторить загрузку"]
							}), /* @__PURE__ */ X.jsx(c_, {
								id: "replace-link",
								size: "sm",
								disabled: !F || t.link.busy,
								"aria-expanded": _,
								onClick: () => v(!0),
								children: "Заменить ссылку"
							})]
						}),
						_ ? /* @__PURE__ */ X.jsxs("div", {
							id: "replace-confirm",
							className: "sp-confirm",
							role: "region",
							"aria-label": "Замена OBS-ссылки",
							children: [/* @__PURE__ */ X.jsx("p", { children: "Все старые ссылки начнут, перерыв, оверлей и миникарту перестанут работать. После замены скопируй новую ссылку и вставь её в OBS." }), /* @__PURE__ */ X.jsxs("div", {
								className: "sp-buttons",
								children: [/* @__PURE__ */ X.jsx(c_, {
									size: "sm",
									onClick: () => {
										v(!1), document.getElementById("replace-link")?.focus();
									},
									children: "Оставить текущую"
								}), /* @__PURE__ */ X.jsx(c_, {
									size: "sm",
									material: "tinted",
									className: "bg-[#d6215a] text-white",
									disabled: t.link.busy,
									onClick: () => {
										v(!1), e.loadLink(!0);
									},
									children: "Заменить"
								})]
							})]
						}) : null,
						/* @__PURE__ */ X.jsx("p", {
							className: "sp-note",
							children: "Ссылка открывает только выбранную сцену. Не публикуй её: любой, у кого она есть, сможет смотреть сцену."
						})
					]
				})]
			}), /* @__PURE__ */ X.jsxs("div", {
				className: "sp-scene-side",
				children: [a ? null : /* @__PURE__ */ X.jsx(v1, {
					className: "sp-timer-card",
					tint: .42,
					blur: 2.2,
					children: /* @__PURE__ */ X.jsx(E4, {
						interval: 100,
						children: (t) => {
							if (!r) return /* @__PURE__ */ X.jsxs(X.Fragment, { children: [/* @__PURE__ */ X.jsx("div", {
								className: "sp-timer-head",
								children: /* @__PURE__ */ X.jsx("h2", {
									className: "sp-card-title",
									children: "Таймер"
								})
							}), /* @__PURE__ */ X.jsx("div", {
								className: "sp-clock-row",
								children: /* @__PURE__ */ X.jsx("output", {
									id: "control-time",
									className: "sp-clock",
									children: "05:00"
								})
							})] });
							let n = r.timer.running ? Math.max(0, r.timer.endAt - t - e.offsetMs) : r.timer.remainingMs, a = r.timer.running && n > 0, o = n <= 0, s = o ? "Время вышло" : a ? "Идёт отсчёт" : "Ожидает запуска", c = i?.showTimer ? "Таймер виден зрителям." : a ? "Отсчёт идёт, таймер скрыт от зрителей." : "Запуск автоматически покажет таймер в кадре.";
							return /* @__PURE__ */ X.jsxs(X.Fragment, { children: [
								/* @__PURE__ */ X.jsxs("div", {
									className: "sp-timer-head",
									children: [/* @__PURE__ */ X.jsx("h2", {
										className: "sp-card-title",
										children: "Таймер"
									}), /* @__PURE__ */ X.jsx(u4, {
										label: "В кадре",
										checked: !!i?.showTimer,
										onChange: (t) => {
											(async () => {
												await A() && await e.setVisible(t);
											})();
										},
										size: "sm",
										color: "#d6215a"
									})]
								}),
								/* @__PURE__ */ X.jsxs("div", {
									className: "sp-clock-row",
									"data-state": o ? "finished" : a ? "running" : "idle",
									children: [/* @__PURE__ */ X.jsx("output", {
										id: "control-time",
										className: "sp-clock",
										children: T4(n)
									}), /* @__PURE__ */ X.jsx("span", {
										id: "timer-status",
										className: "sp-status-note",
										children: s
									})]
								}),
								/* @__PURE__ */ X.jsxs("div", {
									className: "sp-buttons sp-timer-actions",
									children: [
										/* @__PURE__ */ X.jsx(c_, {
											id: "toggle-timer",
											material: "tinted",
											className: "bg-[#d6215a] text-white",
											onClick: () => void B("toggle"),
											children: n <= 0 ? "Заново" : a ? "Пауза" : "Запустить"
										}),
										/* @__PURE__ */ X.jsx(c_, {
											id: "reset-timer",
											onClick: () => void B("reset"),
											children: "Сбросить"
										}),
										/* @__PURE__ */ X.jsx(c_, {
											id: "add-time",
											onClick: () => void e.addMinute(),
											children: "+1 минута"
										})
									]
								}),
								/* @__PURE__ */ X.jsx("p", {
									id: "timer-hint",
									className: "sp-note",
									children: c
								})
							] });
						}
					})
				}), /* @__PURE__ */ X.jsxs(v1, {
					className: "sp-settings-card",
					tint: .42,
					blur: 2.2,
					children: [/* @__PURE__ */ X.jsx("div", {
						className: "sp-card-head",
						children: /* @__PURE__ */ X.jsxs("div", { children: [/* @__PURE__ */ X.jsx("p", {
							className: "sp-kicker",
							children: n === "overlay" ? "Оверлей" : n === "mapcover" ? "Миникарта" : "Сцена"
						}), /* @__PURE__ */ X.jsx("h2", {
							className: "sp-card-title",
							children: n === "overlay" ? "Настройки оверлея" : n === "mapcover" ? "Настройки миникарты" : "Содержимое"
						})] })
					}), /* @__PURE__ */ X.jsxs("form", {
						id: "settings-form",
						className: "sp-form",
						noValidate: !0,
						onSubmit: (e) => {
							e.preventDefault(), k();
						},
						children: [
							n === "mapcover" ? null : /* @__PURE__ */ X.jsxs("label", {
								className: "sp-field",
								id: "title-field",
								children: [/* @__PURE__ */ X.jsx("span", {
									className: "sp-caption",
									id: "title-label",
									children: a ? "Ник на виджете" : "Текст заставки"
								}), /* @__PURE__ */ X.jsx(iy, {
									id: "title",
									value: d.title,
									onValueChange: (e) => O("title", e),
									maxLength: a ? 24 : 80,
									required: !0,
									clearable: !1,
									className: "w-full"
								})]
							}),
							n === "break" || n === "overlay" ? /* @__PURE__ */ X.jsxs("label", {
								className: "sp-field",
								id: "subtitle-field",
								children: [/* @__PURE__ */ X.jsx("span", {
									className: "sp-caption",
									id: "subtitle-label",
									children: n === "overlay" ? "Подпись под ником" : "Текст под заголовком"
								}), /* @__PURE__ */ X.jsx(iy, {
									id: "subtitle",
									value: d.subtitle,
									onValueChange: (e) => O("subtitle", e),
									maxLength: n === "overlay" ? 60 : 80,
									clearable: !1,
									className: "w-full"
								})]
							}) : null,
							a ? null : /* @__PURE__ */ X.jsxs("div", {
								id: "countdown-fields",
								className: "sp-form-stack",
								children: [
									/* @__PURE__ */ X.jsxs("label", {
										className: "sp-field",
										children: [/* @__PURE__ */ X.jsx("span", {
											className: "sp-caption",
											children: "Подпись таймера"
										}), /* @__PURE__ */ X.jsx(iy, {
											id: "timer-label",
											value: d.timerLabel,
											onValueChange: (e) => O("timerLabel", e),
											maxLength: 80,
											required: !0,
											clearable: !1,
											className: "w-full"
										})]
									}),
									/* @__PURE__ */ X.jsxs("div", {
										className: "sp-grid-2",
										children: [/* @__PURE__ */ X.jsxs("label", {
											className: "sp-field",
											children: [/* @__PURE__ */ X.jsx("span", {
												className: "sp-caption",
												children: "Длительность, мин."
											}), /* @__PURE__ */ X.jsx(iy, {
												id: "minutes",
												type: "number",
												min: 1,
												max: 120,
												step: .5,
												inputMode: "decimal",
												value: d.minutes,
												onValueChange: (e) => O("minutes", e),
												required: !0,
												clearable: !1,
												className: "w-full"
											})]
										}), /* @__PURE__ */ X.jsxs("label", {
											className: "sp-field",
											children: [/* @__PURE__ */ X.jsx("span", {
												className: "sp-caption",
												children: "Когда время вышло"
											}), /* @__PURE__ */ X.jsx(iy, {
												id: "finish-text",
												value: d.finishText,
												onValueChange: (e) => O("finishText", e),
												maxLength: 80,
												required: !0,
												clearable: !1,
												className: "w-full"
											})]
										})]
									}),
									/* @__PURE__ */ X.jsx("p", {
										className: "sp-note",
										children: "Изменение длительности сбросит отсчёт. 1,5 мин. = 01:30."
									})
								]
							}),
							n === "overlay" ? /* @__PURE__ */ X.jsxs("div", {
								id: "overlay-fields",
								className: "sp-form-stack",
								children: [
									/* @__PURE__ */ X.jsxs("div", {
										className: "sp-switch-grid",
										children: [
											/* @__PURE__ */ X.jsx(u4, {
												label: "Оверлей в кадре",
												checked: d.overlayVisible,
												onChange: (e) => O("overlayVisible", e),
												size: "sm",
												color: "#d6215a"
											}),
											/* @__PURE__ */ X.jsx(u4, {
												label: "Карты",
												checked: d.showCards,
												onChange: (e) => O("showCards", e),
												size: "sm",
												color: "#d6215a"
											}),
											/* @__PURE__ */ X.jsx(u4, {
												label: "Подпись под ником",
												checked: d.showSubtitle,
												onChange: (e) => O("showSubtitle", e),
												size: "sm",
												color: "#d6215a"
											}),
											/* @__PURE__ */ X.jsx(u4, {
												label: "Тёмная подложка под ником",
												checked: d.showBackground,
												onChange: (e) => O("showBackground", e),
												size: "sm",
												color: "#d6215a"
											})
										]
									}),
									/* @__PURE__ */ X.jsx(h2, {
										label: "Когда показывать",
										options: [{
											value: "always",
											label: "Постоянно"
										}, {
											value: "periodic",
											label: "Появляться периодически"
										}],
										value: d.appearanceMode,
										onValueChange: (e) => O("appearanceMode", e === "periodic" ? "periodic" : "always")
									}),
									R ? /* @__PURE__ */ X.jsxs("div", {
										id: "overlay-schedule-fields",
										className: "sp-form-stack",
										children: [/* @__PURE__ */ X.jsxs("div", {
											className: "sp-grid-2",
											children: [/* @__PURE__ */ X.jsxs("label", {
												className: "sp-field",
												children: [/* @__PURE__ */ X.jsx("span", {
													className: "sp-caption",
													children: "Каждые, мин."
												}), /* @__PURE__ */ X.jsx(iy, {
													id: "overlay-interval",
													type: "number",
													min: .5,
													max: 60,
													step: .5,
													inputMode: "decimal",
													value: d.interval,
													onValueChange: (e) => O("interval", e),
													required: !0,
													clearable: !1,
													className: "w-full"
												})]
											}), /* @__PURE__ */ X.jsxs("label", {
												className: "sp-field",
												children: [/* @__PURE__ */ X.jsx("span", {
													className: "sp-caption",
													children: "Показывать, сек."
												}), /* @__PURE__ */ X.jsx(iy, {
													id: "overlay-duration",
													type: "number",
													min: 3,
													max: Math.min(120, Math.max(3, Number(d.interval) * 60 - 1)),
													inputMode: "numeric",
													value: d.visibleSeconds,
													onValueChange: (e) => O("visibleSeconds", e),
													required: !0,
													clearable: !1,
													className: "w-full"
												})]
											})]
										}), /* @__PURE__ */ X.jsx("p", {
											className: "sp-note",
											children: "Интервал считается между появлениями. После включения или изменения времени первый показ начнётся сразу."
										})]
									}) : null,
									/* @__PURE__ */ X.jsx("p", {
										id: "overlay-cycle-status",
										className: "sp-note",
										role: "status",
										children: /* @__PURE__ */ X.jsx(E4, {
											interval: 1e3,
											children: (t) => {
												if (!r || !i) return "";
												if (!i.overlayVisible) return "Оверлей скрыт. Включи «Оверлей в кадре», чтобы возобновить показ.";
												if (i.appearanceMode !== "periodic") return "Оверлей показывается постоянно.";
												let n = r.appearance, a = n?.nextChangeAt ? Math.max(0, Math.ceil((n.nextChangeAt - t - e.offsetMs) / 1e3)) : 0;
												return n?.visible ? `В кадре · скроется через ${a} сек.` : `Следующее появление через ${T4(a * 1e3)}.`;
											}
										})
									}),
									/* @__PURE__ */ X.jsxs("div", {
										"data-source-placement": !0,
										hidden: c,
										className: "sp-form-stack",
										children: [
											/* @__PURE__ */ X.jsx(h2, {
												label: "Размещение",
												options: [
													{
														value: "bottom-left",
														label: "Слева внизу"
													},
													{
														value: "bottom-center",
														label: "По центру внизу"
													},
													{
														value: "bottom-right",
														label: "Справа внизу"
													},
													{
														value: "top-left",
														label: "Слева вверху"
													},
													{
														value: "top-right",
														label: "Справа вверху"
													}
												],
												value: d.position,
												onValueChange: (e) => O("position", e || "bottom-left")
											}),
											/* @__PURE__ */ X.jsxs("div", {
												className: "sp-grid-2",
												children: [/* @__PURE__ */ X.jsx(h2, {
													label: "Размер",
													options: [
														{
															value: "small",
															label: "Маленький"
														},
														{
															value: "standard",
															label: "Обычный"
														},
														{
															value: "large",
															label: "Крупный"
														}
													],
													value: d.size,
													onValueChange: (e) => O("size", e || "standard")
												}), /* @__PURE__ */ X.jsxs("label", {
													className: "sp-field",
													children: [/* @__PURE__ */ X.jsx("span", {
														className: "sp-caption",
														children: "Непрозрачность, %"
													}), /* @__PURE__ */ X.jsx(iy, {
														id: "overlay-opacity",
														type: "number",
														min: 40,
														max: 100,
														inputMode: "numeric",
														value: d.opacity,
														onValueChange: (e) => O("opacity", e),
														required: !0,
														clearable: !1,
														className: "w-full"
													})]
												})]
											}),
											/* @__PURE__ */ X.jsxs("div", {
												className: "sp-grid-2",
												children: [/* @__PURE__ */ X.jsxs("label", {
													className: "sp-field",
													children: [/* @__PURE__ */ X.jsx("span", {
														className: "sp-caption",
														children: "Отступ по X, px"
													}), /* @__PURE__ */ X.jsx(iy, {
														id: "overlay-x",
														type: "number",
														min: 0,
														max: 300,
														inputMode: "numeric",
														value: d.marginX,
														onValueChange: (e) => O("marginX", e),
														required: !0,
														clearable: !1,
														className: "w-full"
													})]
												}), /* @__PURE__ */ X.jsxs("label", {
													className: "sp-field",
													children: [/* @__PURE__ */ X.jsx("span", {
														className: "sp-caption",
														children: "Отступ по Y, px"
													}), /* @__PURE__ */ X.jsx(iy, {
														id: "overlay-y",
														type: "number",
														min: 0,
														max: 250,
														inputMode: "numeric",
														value: d.marginY,
														onValueChange: (e) => O("marginY", e),
														required: !0,
														clearable: !1,
														className: "w-full"
													})]
												})]
											}),
											/* @__PURE__ */ X.jsx("p", {
												className: "sp-note",
												children: "X — от бокового края, Y — от верхнего или нижнего. При размещении по центру X не используется."
											})
										]
									})
								]
							}) : null,
							n === "mapcover" ? /* @__PURE__ */ X.jsxs("div", {
								id: "mapcover-fields",
								className: "sp-form-stack",
								children: [
									/* @__PURE__ */ X.jsx(u4, {
										label: "Закрывать миникарту",
										checked: d.coverVisible,
										onChange: (e) => O("coverVisible", e),
										size: "sm",
										color: "#d6215a"
									}),
									/* @__PURE__ */ X.jsx("p", {
										className: "sp-note",
										children: "Основа закрывает радар и во время переворота."
									}),
									/* @__PURE__ */ X.jsxs("div", {
										className: "sp-grid-2",
										children: [/* @__PURE__ */ X.jsx(h2, {
											label: "Форма",
											options: [
												{
													value: "square",
													label: "Квадрат"
												},
												{
													value: "circle",
													label: "Круг"
												},
												{
													value: "rectangle",
													label: "Прямоугольник"
												}
											],
											value: d.shape,
											onValueChange: (e) => O("shape", e || "square")
										}), /* @__PURE__ */ X.jsxs("label", {
											className: "sp-field",
											children: [/* @__PURE__ */ X.jsx("span", {
												className: "sp-caption",
												children: ee ? "Ширина, px" : "Сторона, px"
											}), /* @__PURE__ */ X.jsx(iy, {
												id: "cover-width",
												type: "number",
												min: 120,
												max: 800,
												inputMode: "numeric",
												value: d.width,
												onValueChange: (e) => {
													let t = {
														...d,
														width: e,
														height: d.shape === "rectangle" ? d.height : e
													};
													D(t);
												},
												required: !0,
												clearable: !1,
												className: "w-full"
											})]
										})]
									}),
									ee ? /* @__PURE__ */ X.jsxs("label", {
										className: "sp-field",
										children: [/* @__PURE__ */ X.jsx("span", {
											className: "sp-caption",
											children: "Высота, px"
										}), /* @__PURE__ */ X.jsx(iy, {
											id: "cover-height",
											type: "number",
											min: 120,
											max: 800,
											inputMode: "numeric",
											value: d.height,
											onValueChange: (e) => O("height", e),
											required: !0,
											clearable: !1,
											className: "w-full"
										})]
									}) : null,
									/* @__PURE__ */ X.jsxs("div", {
										"data-source-placement": !0,
										hidden: c,
										className: "sp-form-stack",
										children: [/* @__PURE__ */ X.jsxs("div", {
											className: "sp-grid-2",
											children: [/* @__PURE__ */ X.jsxs("label", {
												className: "sp-field",
												children: [/* @__PURE__ */ X.jsx("span", {
													className: "sp-caption",
													children: "Слева, px"
												}), /* @__PURE__ */ X.jsx(iy, {
													id: "cover-x",
													type: "number",
													min: 0,
													max: Math.max(0, 1920 - Number(d.width)),
													inputMode: "numeric",
													value: d.x,
													onValueChange: (e) => O("x", e),
													required: !0,
													clearable: !1,
													className: "w-full"
												})]
											}), /* @__PURE__ */ X.jsxs("label", {
												className: "sp-field",
												children: [/* @__PURE__ */ X.jsx("span", {
													className: "sp-caption",
													children: "Сверху, px"
												}), /* @__PURE__ */ X.jsx(iy, {
													id: "cover-y",
													type: "number",
													min: 0,
													max: Math.max(0, 1080 - Number(d.height)),
													inputMode: "numeric",
													value: d.y,
													onValueChange: (e) => O("y", e),
													required: !0,
													clearable: !1,
													className: "w-full"
												})]
											})]
										}), /* @__PURE__ */ X.jsx("p", {
											className: "sp-note",
											children: "X/Y — на холсте 1920 × 1080. Подгони по радару с запасом."
										})]
									}),
									/* @__PURE__ */ X.jsx(u4, {
										label: "Сообщения Twitch поверх",
										checked: d.chatEnabled,
										onChange: (e) => O("chatEnabled", e),
										size: "sm",
										color: "#d6215a"
									}),
									d.chatEnabled ? /* @__PURE__ */ X.jsxs("div", {
										id: "cover-chat-fields",
										className: "sp-form-stack",
										children: [
											/* @__PURE__ */ X.jsxs("div", {
												className: "sp-grid-2",
												children: [/* @__PURE__ */ X.jsx(h2, {
													label: "Сообщений",
													options: [{
														value: "1",
														label: "Одно"
													}, {
														value: "2",
														label: "Два"
													}],
													value: d.chatLines,
													onValueChange: (e) => O("chatLines", e === "1" ? "1" : "2")
												}), /* @__PURE__ */ X.jsxs("label", {
													className: "sp-field",
													children: [/* @__PURE__ */ X.jsx("span", {
														className: "sp-caption",
														children: "Видны, сек."
													}), /* @__PURE__ */ X.jsx(iy, {
														id: "cover-chat-duration",
														type: "number",
														min: 5,
														max: 60,
														inputMode: "numeric",
														value: d.chatDuration,
														onValueChange: (e) => O("chatDuration", e),
														required: !0,
														clearable: !1,
														className: "w-full"
													})]
												})]
											}),
											/* @__PURE__ */ X.jsx("p", {
												className: "sp-note",
												children: "Чат ankuzo на обороте. Для текста лучше размер от 300 × 280 px."
											}),
											/* @__PURE__ */ X.jsx(c_, {
												id: "cover-chat-preview",
												size: "sm",
												onClick: () => x.current?.contentWindow?.postMessage({ type: "ankuzo-chat-preview" }, location.origin),
												children: "Показать пример в предпросмотре"
											}),
											/* @__PURE__ */ X.jsx("p", {
												className: "sp-note",
												children: "Пример виден только здесь."
											}),
											/* @__PURE__ */ X.jsx("p", {
												id: "cover-chat-status",
												className: "sp-note",
												role: "status",
												children: t.chatText
											})
										]
									}) : null
								]
							}) : null,
							/* @__PURE__ */ X.jsx(h2, {
								label: "Анимация",
								options: [
									{
										value: "full",
										label: "Полная атмосфера"
									},
									{
										value: "light",
										label: "Лёгкий режим"
									},
									{
										value: "off",
										label: "Без движения"
									}
								],
								value: d.motion,
								onValueChange: (e) => O("motion", e || "full")
							}),
							/* @__PURE__ */ X.jsxs(c_, {
								type: "submit",
								material: "tinted",
								className: "bg-[#d6215a] text-white",
								disabled: !r,
								children: ["Применить к сцене ", /* @__PURE__ */ X.jsx(Ee, { "aria-hidden": "true" })]
							}),
							/* @__PURE__ */ X.jsx("p", {
								id: "feedback",
								className: `feedback${t.feedback.error ? " error" : ""}`,
								role: "status",
								"aria-live": "polite",
								children: t.feedback.text
							})
						]
					})]
				})]
			})]
		})]
	});
}
// src/studio-panel/main.tsx
new URLSearchParams(location.search).get("scene") === "follow" ? location.replace(new URL("follow-control.html", new URL(".", location.href)).href) : H.createRoot(document.getElementById("root")).render(/* @__PURE__ */ X.jsx(function() {
	let [e] = U.useState(() => new h4()), t = U.useSyncExternalStore(e.subscribe, e.getSnapshot), [n] = U.useState(() => new _4()), [r, i] = U.useState(() => {
		let e = location.hash.slice(1);
		return b4.includes(e) ? e : "scenes";
	}), [a, o] = U.useState({
		music: !1,
		alerts: !1
	}), [s, c] = U.useState({
		music: "unknown",
		alerts: "unknown"
	}), [l, u] = U.useState(null), [d, f] = U.useState(() => ({
		title: "",
		label: "",
		cover: "",
		time: "",
		playLabel: "Пауза / пуск",
		playDisabled: !0,
		skipDisabled: !0,
		queued: 0
	})), p = U.useRef(null), m = U.useRef(null), h = U.useRef(null), [g, _] = U.useState(""), v = U.useRef({}), y = U.useRef({}), b = U.useRef(void 0), x = U.useRef(void 0), S = U.useRef(0), C = U.useRef(0), w = U.useRef(r);
	w.current = r;
	let T = U.useRef("");
	U.useEffect(() => (e.start(), n.start(), e.appendLog("studio", "info", "Пульт студии открыт"), () => {
		e.dispose(), n.dispose();
	}), [e, n]), U.useEffect(() => {
		x4.includes(r) && o((e) => e.music ? e : {
			...e,
			music: !0
		}), r === "alerts" && o((e) => e.alerts ? e : {
			...e,
			alerts: !0
		});
	}, []);
	let E = U.useCallback((e, t = !0) => {
		i(e), t && location.hash !== "#" + e && history.pushState(null, "", "#" + e), t && window.scrollTo({
			top: 0,
			behavior: "instant"
		}), e === "alerts" && o((e) => e.alerts ? e : {
			...e,
			alerts: !0
		}), x4.includes(e) && o((e) => e.music ? e : {
			...e,
			music: !0
		});
	}, []);
	U.useEffect(() => {
		let e = () => {
			let e = location.hash.slice(1);
			E(b4.includes(e) ? e : "scenes", !1);
		};
		return window.addEventListener("popstate", e), window.addEventListener("hashchange", e), () => {
			window.removeEventListener("popstate", e), window.removeEventListener("hashchange", e);
		};
	}, [E]), U.useEffect(() => {
		let t = (t) => {
			if (t.origin !== location.origin) return;
			let n = t.source === p.current?.contentWindow, r = t.source === m.current?.contentWindow;
			if (!n && !r) return;
			let i = t.data;
			if (i?.type === "ankuzo:panel-log") {
				let t = i.panel === "music" ? "music" : "alerts", n = [
					"info",
					"ok",
					"warn",
					"error"
				].includes(i.level) ? i.level : "info";
				e.appendLog(t, n, String(i.text || ""));
			} else if (i?.type === "ankuzo:panel-status") {
				let e = i.panel === "music" ? "music" : "alerts";
				c((t) => ({
					...t,
					[e]: i.online ? "online" : "offline"
				})), e === "music" && !i.online && u(null);
			} else if (i?.type === "ankuzo:music-twitch" && n) {
				let e = i.state || {};
				u({
					connected: !!e.connected,
					error: !!e.error,
					pending: !!e.pending,
					login: String(e.login || "")
				});
			}
		};
		return window.addEventListener("message", t), () => window.removeEventListener("message", t);
	}, [e]);
	let D = U.useCallback((e) => {
		let t = p.current?.contentDocument;
		if (!t?.body) return;
		let n = x4.includes(e) ? e : "music";
		t.body.dataset.workspacePane = n, p.current.title = S4[n].title;
		let r = t.getElementById("bg-quick"), i = t.getElementById("background-panel"), a = t.querySelector(".player-column");
		if (r && i && a) {
			if (n === "background") {
				let e = i.querySelector(".workspace-section-title");
				e ? e.after(r) : i.prepend(r);
			} else a.append(r);
		}
	}, []);
	U.useEffect(() => {
		D(r);
	}, [
		r,
		a.music,
		D
	]);
	let O = U.useCallback(() => {
		let e = p.current?.contentDocument;
		if (!e?.body) return;
		let t = e.getElementById("track-title")?.textContent || "", n = Number(e.getElementById("queue-count")?.textContent) || 0, r = e.getElementById("compact-cover"), i = "";
		if (r && !r.hidden && r.getAttribute("src")) try {
			i = new URL(r.getAttribute("src") || "", e.baseURI).href;
		} catch {
			i = "";
		}
		let a = e.getElementById("play"), o = e.getElementById("skip"), s = {
			title: t,
			label: n > 0 ? `МУЗЫКА · ОЧЕРЕДЬ ${n}` : "МУЗЫКА",
			cover: i,
			time: t ? `${e.getElementById("elapsed")?.textContent || "0:00"} / ${e.getElementById("duration")?.textContent || "0:00"}` : "",
			playLabel: a?.getAttribute("aria-label") || "Пауза / пуск",
			playDisabled: !a || a.disabled,
			skipDisabled: !o || o.disabled,
			queued: n
		}, c = JSON.stringify(s);
		c !== T.current && (T.current = c, f(s));
	}, []), k = U.useCallback(function t() {
		clearTimeout(b.current);
		let n = p.current, r = n?.contentDocument;
		if (!n || !r?.body || !r.getElementById("play")) {
			S.current += 1, S.current < 100 ? b.current = window.setTimeout(t, 100) : (c((e) => ({
				...e,
				music: "offline"
			})), e.appendLog("studio", "error", "Не удалось загрузить музыкальный пульт"));
			return;
		}
		S.current = 0, r.body.classList.add("workspace-embedded"), v.current.mutation?.disconnect(), v.current.resize?.disconnect();
		let i = new MutationObserver(() => O());
		i.observe(r.body, {
			subtree: !0,
			childList: !0,
			characterData: !0,
			attributes: !0,
			attributeFilter: [
				"disabled",
				"aria-label",
				"hidden",
				"src"
			]
		}), v.current.mutation = i;
		let a = new ResizeObserver(() => {
			let e = w.current;
			if (e === "alerts" || e === "speech" || e === "scenes") return;
			let t = Math.ceil(r.body.getBoundingClientRect().height);
			t > 0 && Math.abs(n.getBoundingClientRect().height - t) > 3 && (n.style.height = `${Math.max(480, t)}px`);
		});
		a.observe(r.body), v.current.resize = a, o((e) => e.music ? e : {
			...e,
			music: !0
		}), c((e) => e.music === "offline" ? {
			...e,
			music: "unknown"
		} : e), D(w.current), O();
	}, [
		D,
		O,
		e
	]), A = U.useCallback(function t() {
		clearTimeout(x.current);
		let n = m.current, r = n?.contentDocument;
		if (!n || !r?.body || !r.getElementById("alert-kind")) {
			C.current += 1, C.current < 100 ? x.current = window.setTimeout(t, 100) : (c((e) => ({
				...e,
				alerts: "offline"
			})), e.appendLog("studio", "error", "Не удалось загрузить пульт оповещений"));
			return;
		}
		C.current = 0, r.body.classList.add("workspace-embedded"), y.current.resize?.disconnect();
		let i = new ResizeObserver(() => {
			if (w.current !== "alerts") return;
			let e = Math.ceil(r.body.getBoundingClientRect().height);
			e > 0 && Math.abs(n.getBoundingClientRect().height - e) > 3 && (n.style.height = `${Math.max(480, e)}px`);
		});
		i.observe(r.body), y.current.resize = i, o((e) => e.alerts ? e : {
			...e,
			alerts: !0
		}), c((e) => e.alerts === "offline" ? {
			...e,
			alerts: "unknown"
		} : e);
	}, [e]);
	U.useEffect(() => {
		let e = v.current, t = y.current;
		return () => {
			clearTimeout(b.current), clearTimeout(x.current), e.mutation?.disconnect(), e.resize?.disconnect(), t.resize?.disconnect();
		};
	}, []);
	let j = () => {
		let e = p.current;
		e?.contentWindow && e.contentWindow.postMessage({
			type: "ankuzo:music-twitch-action",
			action: "connect"
		}, location.origin);
	}, M = () => {
		e.appendLog("studio", "info", "Ручная проверка связи"), e.kickPoll();
		for (let e of [p.current, m.current]) try {
			e?.contentWindow?.postMessage({ type: "ankuzo:refresh" }, location.origin);
		} catch {}
	}, N = [
		t.connection === "error" ? "Сцена" : null,
		s.music === "offline" ? "Музыка" : null,
		s.alerts === "offline" ? "Оповещения" : null
	].filter(Boolean), P = x4.includes(r), F = S4[r], I = a.music ? s.music === "offline" ? "Twitch · нет связи" : l?.connected && !l.error ? "Twitch · " + (l.login || "ankuzo") : l?.connected && l.error ? "Twitch · нужна проверка" : "Twitch не подключён" : "Twitch не подключён", L = !(!l?.connected || l?.error), R = (e) => {
		E(e), e === "music" && requestAnimationFrame(() => p.current?.contentDocument?.getElementById("queue-heading")?.scrollIntoView({
			block: "start",
			behavior: "smooth"
		}));
	}, ee = () => {
		e.markLogsRead(), _(""), h.current && !h.current.open && h.current.showModal();
	}, te = () => {
		h.current?.close();
	}, z = async () => {
		let e = t.logs.map((e) => `${new Date(e.time).toLocaleString("ru-RU")} · ${p4[e.source] || e.source} · ${e.text}`), n = ["Ankuzo — журнал студии", ...e.length ? e : ["Событий пока нет"]].join("\n"), r = !1;
		try {
			await navigator.clipboard.writeText(n), r = !0;
		} catch {
			r = !1;
		}
		_(r ? "Журнал скопирован" : "Не удалось скопировать");
	}, B = (e) => ({ display: (e === "music" ? P : r === "alerts") ? void 0 : "none" });
	return /* @__PURE__ */ X.jsxs("div", {
		className: "st-root",
		children: [
			/* @__PURE__ */ X.jsxs("div", {
				className: "st-backdrop",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ X.jsx("div", { className: "st-orb st-orb-a" }),
					/* @__PURE__ */ X.jsx("div", { className: "st-orb st-orb-b" }),
					/* @__PURE__ */ X.jsx("div", { className: "st-orb st-orb-c" })
				]
			}),
			/* @__PURE__ */ X.jsx("a", {
				className: "st-skip",
				href: "#studio-main",
				children: "К управлению"
			}),
			/* @__PURE__ */ X.jsxs("aside", {
				className: "st-rail",
				"aria-label": "Управление стримом",
				children: [
					/* @__PURE__ */ X.jsxs("a", {
						className: "st-brand",
						href: "/obs/",
						"aria-label": "Ankuzo — студия",
						children: ["Ankuzo", /* @__PURE__ */ X.jsx("span", { children: "." })]
					}),
					/* @__PURE__ */ X.jsx("span", {
						className: "st-kicker",
						children: "Студия стрима"
					}),
					/* @__PURE__ */ X.jsx("nav", {
						className: "st-nav",
						"aria-label": "Управление стримом",
						children: C4.map((e) => /* @__PURE__ */ X.jsxs("button", {
							type: "button",
							"data-studio-view": e.view,
							"aria-current": r === e.view ? "page" : void 0,
							onClick: () => E(e.view),
							children: [e.icon, /* @__PURE__ */ X.jsx("span", { children: e.label })]
						}, e.view))
					}),
					/* @__PURE__ */ X.jsxs("nav", {
						className: "st-music-links",
						"aria-label": "Разделы музыки",
						hidden: !P,
						children: [
							/* @__PURE__ */ X.jsx("button", {
								type: "button",
								"aria-current": r === "music" ? "page" : void 0,
								onClick: () => R("music"),
								children: "Плеер"
							}),
							/* @__PURE__ */ X.jsx("button", {
								type: "button",
								"aria-current": r === "background" ? "page" : void 0,
								onClick: () => E("background"),
								children: "Мой фон"
							}),
							/* @__PURE__ */ X.jsx("button", {
								type: "button",
								"aria-current": r === "playback" ? "page" : void 0,
								onClick: () => E("playback"),
								children: "Настройки и сервисы"
							})
						]
					}),
					/* @__PURE__ */ X.jsxs("div", {
						className: "st-rail-bottom",
						children: [
							/* @__PURE__ */ X.jsxs("button", {
								type: "button",
								id: "studio-log-open",
								className: t.logUnread ? "has-alert" : "",
								onClick: () => ee(),
								children: [/* @__PURE__ */ X.jsx("span", {
									"aria-hidden": "true",
									children: "≡"
								}), " Журнал событий"]
							}),
							/* @__PURE__ */ X.jsxs("button", {
								type: "button",
								id: "studio-sources",
								onClick: () => {
									E("scenes"), requestAnimationFrame(() => document.getElementById("obs-link-panel")?.scrollIntoView({
										block: "center",
										behavior: "smooth"
									}));
								},
								children: [/* @__PURE__ */ X.jsx("span", {
									"aria-hidden": "true",
									children: "↗"
								}), " Источники OBS"]
							}),
							/* @__PURE__ */ X.jsxs("a", {
								href: "/obs/auth/account",
								children: ["Аккаунт Twitch ", /* @__PURE__ */ X.jsx("span", {
									"aria-hidden": "true",
									children: "↗"
								})]
							}),
							/* @__PURE__ */ X.jsxs("a", {
								className: "st-back",
								href: "/",
								children: ["На сайт Ankuzo ", /* @__PURE__ */ X.jsx("span", {
									"aria-hidden": "true",
									children: "↗"
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ X.jsxs("header", {
				className: "st-top",
				children: [/* @__PURE__ */ X.jsxs("div", {
					className: "st-breadcrumb",
					children: [
						/* @__PURE__ */ X.jsx("span", {
							className: "st-breadcrumb-root",
							children: "Ankuzo"
						}),
						/* @__PURE__ */ X.jsx("span", {
							className: "st-breadcrumb-sep",
							"aria-hidden": "true",
							children: "/"
						}),
						/* @__PURE__ */ X.jsx("h1", {
							id: "studio-title",
							title: F.description,
							children: F.title
						})
					]
				}), /* @__PURE__ */ X.jsxs("div", {
					className: "st-top-right",
					children: [
						/* @__PURE__ */ X.jsxs("div", {
							id: "studio-health",
							className: "st-health",
							role: "group",
							"aria-label": "Состояние сервисов",
							children: [
								/* @__PURE__ */ X.jsx("span", {
									className: "st-health-item",
									"data-health": "scenes",
									"data-online": t.connection === "ok" ? "true" : t.connection === "error" ? "false" : "unknown",
									role: "status",
									children: /* @__PURE__ */ X.jsx("span", { children: "Сцена" })
								}),
								/* @__PURE__ */ X.jsx("span", {
									className: "st-health-item",
									"data-health": "music",
									"data-online": a.music ? s.music === "online" ? "true" : s.music === "offline" ? "false" : "unknown" : "unknown",
									role: "status",
									hidden: !a.music,
									children: /* @__PURE__ */ X.jsx("span", { children: "Музыка" })
								}),
								/* @__PURE__ */ X.jsx("span", {
									className: "st-health-item",
									"data-health": "alerts",
									"data-online": a.alerts ? s.alerts === "online" ? "true" : s.alerts === "offline" ? "false" : "unknown" : "unknown",
									role: "status",
									hidden: !a.alerts,
									children: /* @__PURE__ */ X.jsx("span", { children: "Оповещения" })
								})
							]
						}),
						/* @__PURE__ */ X.jsxs("div", {
							id: "studio-twitch",
							className: `st-twitch${L ? " is-on" : ""}`,
							children: [/* @__PURE__ */ X.jsx("span", { children: I }), /* @__PURE__ */ X.jsx("button", {
								type: "button",
								id: "studio-twitch-connect",
								disabled: !a.music || s.music !== "online",
								onClick: j,
								children: L ? "Переподключить" : "Подключить"
							})]
						}),
						/* @__PURE__ */ X.jsxs("details", {
							id: "studio-more",
							className: "st-more",
							children: [/* @__PURE__ */ X.jsx("summary", { children: "Ещё" }), /* @__PURE__ */ X.jsxs("div", { children: [
								/* @__PURE__ */ X.jsx("button", {
									type: "button",
									id: "studio-mobile-twitch",
									disabled: !a.music || s.music !== "online",
									onClick: j,
									children: L ? "Twitch · переподключить" : "Подключить Twitch"
								}),
								/* @__PURE__ */ X.jsx("button", {
									type: "button",
									id: "studio-mobile-log",
									onClick: () => ee(),
									children: "Журнал событий"
								}),
								/* @__PURE__ */ X.jsx("button", {
									type: "button",
									id: "studio-mobile-sources",
									onClick: () => {
										E("scenes"), requestAnimationFrame(() => document.getElementById("obs-link-panel")?.scrollIntoView({
											block: "center",
											behavior: "smooth"
										}));
									},
									children: "Источники OBS"
								}),
								/* @__PURE__ */ X.jsx("a", {
									href: "/obs/auth/account",
									children: "Аккаунт Twitch"
								}),
								/* @__PURE__ */ X.jsx("a", {
									href: "/",
									children: "На сайт Ankuzo"
								})
							] })]
						})
					]
				})]
			}),
			N.length ? /* @__PURE__ */ X.jsxs("div", {
				id: "studio-offline",
				className: "st-offline",
				role: "alert",
				children: [/* @__PURE__ */ X.jsxs("span", {
					id: "studio-offline-text",
					children: ["Нет связи: ", N.join(", ")]
				}), /* @__PURE__ */ X.jsx("button", {
					type: "button",
					id: "studio-offline-retry",
					onClick: M,
					children: "Проверить сейчас"
				})]
			}) : null,
			/* @__PURE__ */ X.jsxs("div", {
				className: "st-dock",
				id: "studio-dock",
				hidden: r === "music" || !d.title || !a.music,
				children: [/* @__PURE__ */ X.jsxs("button", {
					type: "button",
					className: "st-dock-track",
					id: "studio-dock-track",
					onClick: () => R("music"),
					children: [
						d.cover ? /* @__PURE__ */ X.jsx("img", {
							id: "studio-dock-cover",
							className: "st-dock-cover",
							src: d.cover,
							alt: "",
							width: 38,
							height: 38
						}) : /* @__PURE__ */ X.jsx("span", {
							id: "studio-dock-cover",
							className: "st-dock-cover st-dock-mark",
							hidden: !0,
							children: "22"
						}),
						/* @__PURE__ */ X.jsxs("span", {
							className: "st-dock-copy",
							children: [/* @__PURE__ */ X.jsx("span", {
								id: "studio-dock-label",
								children: d.label
							}), /* @__PURE__ */ X.jsx("strong", {
								id: "studio-dock-title",
								children: d.title
							})]
						}),
						/* @__PURE__ */ X.jsx("span", {
							id: "studio-dock-time",
							className: "st-dock-time",
							children: d.time
						})
					]
				}), /* @__PURE__ */ X.jsxs(uv, {
					"aria-label": "Управление текущим треком",
					size: "sm",
					children: [/* @__PURE__ */ X.jsx(dv, {
						id: "studio-dock-play",
						"aria-label": d.playLabel,
						disabled: d.playDisabled,
						onClick: () => p.current?.contentDocument?.getElementById("play")?.click(),
						children: /* @__PURE__ */ X.jsx(be, { "aria-hidden": "true" })
					}), /* @__PURE__ */ X.jsx(dv, {
						id: "studio-dock-skip",
						"aria-label": "Следующий трек",
						disabled: d.skipDisabled,
						onClick: () => p.current?.contentDocument?.getElementById("skip")?.click(),
						children: /* @__PURE__ */ X.jsx(xe, { "aria-hidden": "true" })
					})]
				})]
			}),
			/* @__PURE__ */ X.jsxs("main", {
				id: "studio-main",
				className: "st-main",
				tabIndex: -1,
				children: [
					/* @__PURE__ */ X.jsx("section", {
						id: "studio-scenes",
						className: "st-view",
						hidden: r !== "scenes",
						"aria-label": "Сцены и эфир",
						children: r === "scenes" ? /* @__PURE__ */ X.jsx(e3, {
							controller: e,
							snap: t
						}) : null
					}),
					/* @__PURE__ */ X.jsxs("section", {
						className: `st-view st-embedded-view${P ? "" : " is-hidden"}`,
						hidden: !P,
						"aria-label": F.title,
						children: [/* @__PURE__ */ X.jsx("div", {
							id: "studio-music-loading",
							className: "st-loading",
							role: "status",
							hidden: a.music,
							children: "Загружаем музыкальный пульт…"
						}), a.music ? /* @__PURE__ */ X.jsx("iframe", {
							ref: p,
							id: "studio-music-frame",
							title: F.title,
							src: "music/?workspace=1",
							className: "st-frame",
							style: B("music"),
							onLoad: k
						}) : null]
					}),
					/* @__PURE__ */ X.jsxs("section", {
						id: "studio-alerts",
						className: "st-view st-embedded-view",
						hidden: r !== "alerts",
						"aria-label": F.title,
						children: [/* @__PURE__ */ X.jsx("div", {
							id: "studio-alerts-loading",
							className: "st-loading",
							role: "status",
							hidden: a.alerts,
							children: "Загружаем пульт оповещений…"
						}), a.alerts ? /* @__PURE__ */ X.jsx("iframe", {
							ref: m,
							id: "studio-alerts-frame",
							title: F.title,
							src: "follow-control.html?workspace=1",
							className: "st-frame",
							style: B("alerts"),
							onLoad: A
						}) : null]
					}),
					/* @__PURE__ */ X.jsx("section", {
						id: "studio-speech",
						className: "st-view",
						hidden: r !== "speech",
						"aria-label": "Речь и реакции",
						children: r === "speech" ? /* @__PURE__ */ X.jsx(y4, { controller: n }) : null
					})
				]
			}),
			/* @__PURE__ */ X.jsx("nav", {
				className: "st-mobile-nav",
				"aria-label": "Разделы студии",
				children: C4.map((e) => /* @__PURE__ */ X.jsxs("button", {
					type: "button",
					"data-studio-view": e.view,
					"aria-current": r === e.view ? "page" : void 0,
					onClick: () => E(e.view),
					children: [e.icon, /* @__PURE__ */ X.jsx("span", { children: e.label })]
				}, e.view))
			}),
			/* @__PURE__ */ X.jsx("dialog", {
				id: "studio-log-dialog",
				ref: h,
				className: "st-log-dialog",
				"aria-labelledby": "studio-log-title",
				onClose: () => _(""),
				children: /* @__PURE__ */ X.jsxs(v1, {
					className: "st-log-card",
					tint: .5,
					blur: 2.4,
					children: [
						/* @__PURE__ */ X.jsxs("div", {
							className: "st-log-head",
							children: [/* @__PURE__ */ X.jsxs("div", { children: [/* @__PURE__ */ X.jsx("p", {
								className: "sp-kicker",
								children: "Студия"
							}), /* @__PURE__ */ X.jsx("h2", {
								id: "studio-log-title",
								className: "sp-card-title",
								children: "Журнал событий"
							})] }), /* @__PURE__ */ X.jsx(c_, {
								size: "sm",
								"aria-label": "Закрыть журнал",
								onClick: te,
								children: /* @__PURE__ */ X.jsx(ye, { "aria-hidden": "true" })
							})]
						}),
						/* @__PURE__ */ X.jsx("div", {
							className: "st-log-list",
							role: "log",
							"aria-live": "polite",
							children: t.logs.length === 0 ? /* @__PURE__ */ X.jsx("p", {
								className: "sp-note",
								children: "Событий пока нет."
							}) : [...t.logs].reverse().map((e, t) => /* @__PURE__ */ X.jsxs("article", {
								className: `st-log-entry is-${e.level}`,
								children: [
									/* @__PURE__ */ X.jsx("time", {
										dateTime: new Date(e.time).toISOString(),
										children: new Date(e.time).toLocaleTimeString("ru-RU", {
											hour: "2-digit",
											minute: "2-digit",
											second: "2-digit"
										})
									}),
									/* @__PURE__ */ X.jsx("span", {
										className: "st-log-source",
										children: p4[e.source] || e.source
									}),
									/* @__PURE__ */ X.jsx("span", {
										className: "st-log-text",
										children: e.text
									})
								]
							}, e.time + ":" + t))
						}),
						/* @__PURE__ */ X.jsxs("div", {
							className: "st-log-actions",
							children: [
								/* @__PURE__ */ X.jsxs(c_, {
									size: "sm",
									id: "studio-log-copy",
									onClick: () => void z(),
									children: [/* @__PURE__ */ X.jsx(we, { "aria-hidden": "true" }), " Копировать"]
								}),
								/* @__PURE__ */ X.jsx(c_, {
									size: "sm",
									id: "studio-log-clear",
									onClick: () => {
										e.clearLogs(), _("Журнал очищен");
									},
									children: "Очистить"
								}),
								/* @__PURE__ */ X.jsx("span", {
									id: "studio-log-feedback",
									className: "sp-note",
									role: "status",
									children: g
								})
							]
						})
					]
				})
			})
		]
	});
}, {}));
