import { a as rt, f as er, i as n, l as r, n as i, p as a, s as o } from "./sides-uci851mw.js";
// node_modules/@ui-sdk/core/dist/foundation/drag-and-drop/pointer.js
var s = /* @__PURE__ */ new WeakSet(), c = (e) => s.has(e);
function l(e, t = !1, n) {
	let r = e.defaultView ?? window, i = (e) => n === void 0 || !("pointerId" in e) || e.pointerId === n, a = (t) => {
		i(t) && (t.preventDefault(), t.stopPropagation(), e.removeEventListener("click", a, !0));
	}, o = () => {
		e.removeEventListener("click", a, !0), e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointerup", c, !0), e.removeEventListener("pointercancel", c, !0);
	}, s = (e) => i(e) && o(), c = (e) => i(e) && r.setTimeout(o);
	if (e.addEventListener("click", a, !0), e.addEventListener("pointerdown", s, !0), !t) return r.setTimeout(o);
	e.addEventListener("pointerup", c, !0), e.addEventListener("pointercancel", c, !0);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/handoff.js
function u(e) {
	return e.towardMore ? !e.atLargest && e.expandOnScroll ? "sheet" : "scroll" : e.scrollAtStart ? "sheet" : "scroll";
}
function d(e) {
	let { extent: t, velocity: n, candidates: r } = e;
	if (Math.abs(n) < e.minFlingVelocity) return f(r, t);
	let i = t + (
	// node_modules/@ui-sdk/core/dist/foundation/motion/projection.js
	function(e, t) {
		return e * t / (1 - t);
	})(n, e.rate), a = function(e, t, n) {
		if (n > 0) return e.findIndex((e) => e > t + .5);
		for (let n = e.length - 1; n >= 0; n--) if (e[n] < t - .5) return n;
		return -1;
	}(r, t, Math.sign(n)), o = f(r, i);
	return (n > 0 ? r[o] <= t + .5 : r[o] >= t - .5) && a !== -1 && (o = a), !e.skipSnapPoints && a !== -1 && (o = n > 0 ? Math.min(o, a) : Math.max(o, a)), o;
}
function f(e, t) {
	let n = 0;
	for (let r = 1; r < e.length; r++) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/motion/rubber-band.js
var p = .55;
function m(e, t, n = p) {
	return e <= 0 ? 0 : (1 - 1 / (e * n / t + 1)) * t;
}
function h(e, t, n = p) {
	return e <= 0 ? 0 : (1 / (1 - Math.min(e / t, .999999)) - 1) * t / n;
}
function g(e, t, n = p) {
	if (e <= 0) return 1;
	let r = e * n / t + 1;
	return n / (r * r);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/spring.js
function _(e, t, n, r) {
	let i = 2 * Math.PI / (e * 1e3);
	return Math.abs(t - 1) < 1e-6 ? function(e, t, n) {
		let r = n + e * t;
		return {
			position: (n) => Math.exp(-e * n) * (t + r * n),
			velocity: (n) => Math.exp(-e * n) * (r - e * (t + r * n))
		};
	}(i, n, r) : t < 1 ? function(e, t, n, r) {
		let i = t * e, a = e * Math.sqrt(1 - t * t), o = (r + i * n) / a;
		return {
			position: (e) => Math.exp(-i * e) * (n * Math.cos(a * e) + o * Math.sin(a * e)),
			velocity: (e) => {
				let t = Math.cos(a * e), r = Math.sin(a * e);
				return Math.exp(-i * e) * ((o * a - i * n) * t - (n * a + i * o) * r);
			}
		};
	}(i, t, n, r) : function(e, t, n, r) {
		let i = Math.sqrt(t * t - 1), a = -e * (t + i), o = -e * (t - i), s = (r - a * n) / (o - a), c = n - s;
		return {
			position: (e) => s * Math.exp(o * e) + c * Math.exp(a * e),
			velocity: (e) => s * o * Math.exp(o * e) + c * a * Math.exp(a * e)
		};
	}(i, t, n, r);
}
function ee(e, { positionTolerance: t = .5, velocityTolerance: n = .02, step: r = 1, limit: i = 1e4 } = {}) {
	for (let a = 0; a <= i; a += r) if (Math.abs(e.position(a)) <= t && Math.abs(e.velocity(a)) <= n) return a;
	return i;
}
function te(e, t, n, r, i = 1e3 / 120) {
	let a = n - t;
	if (Math.abs(a) < 1e-6) return "linear";
	let o = [];
	for (let t = 0; t < r; t += i) o.push(v(1 + e.position(t) / a));
	return o.push("1"), `linear(${o.join(", ")})`;
}
function v(e) {
	return String(Math.round(e * 1e4) / 1e4);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/machine.js
var y = [], b = 1;
function x(e, t) {
	return {
		phase: "idle",
		extent: e,
		restingIndex: t
	};
}
function ne(e, t, n) {
	switch (t.type) {
		case "down": return C(e, t, n);
		case "move": return w(e, t, n);
		case "up": return E(e, t, n);
		case "settled": return D(e);
		case "rest": return O(e, t, n);
		case "snap-to": return k(e, t, n);
		case "nudge": return A(e, t, n);
		case "close": return j(e, n, {
			targetIndex: -1,
			motion: S(e, t.time),
			time: t.time,
			reason: "imperative",
			outcome: {
				type: "dismiss",
				reason: "imperative"
			}
		});
	}
}
function S(e, t) {
	if (e.phase !== "settling") return {
		extent: e.extent,
		velocity: 0
	};
	let n = _(e.response, e.dampingRatio, e.from - e.to, e.velocity), r = Math.max(0, t - e.startTime);
	return {
		extent: e.to + n.position(r),
		velocity: n.velocity(r)
	};
}
function C(e, t, n) {
	let r = t.pointer === "mouse" ? n.physics.mouseSlop : n.physics.touchSlop;
	if (e.phase === "idle" && e.restingIndex >= 0) return {
		state: {
			...e,
			phase: "pending",
			originX: t.x,
			originY: t.y,
			slop: r
		},
		effects: y
	};
	if (e.phase !== "settling") return {
		state: e,
		effects: y
	};
	let { extent: i } = S(e, t.time);
	return {
		state: {
			phase: "dragging",
			extent: i,
			restingIndex: e.restingIndex,
			anchorY: t.y,
			anchorExtent: function(e, t) {
				let n = P(t), { coefficient: r, dimension: i } = N(t);
				if (e > n) return n + h(e - n, i, r);
				let a = t.snapPoints[0].extent;
				return !t.dismissible && e < a ? a - h(a - e, i, r) : e;
			}(i, n),
			lastY: t.y,
			isScrollingContent: !1
		},
		effects: [{
			type: "move",
			extent: i
		}]
	};
}
function w(e, t, n) {
	return e.phase === "pending" ? function(e, t, n) {
		let r = t.x - e.originX, i = t.y - e.originY;
		if (Math.max(Math.abs(r), Math.abs(i)) < e.slop) return {
			state: e,
			effects: y
		};
		if (Math.abs(r) > Math.abs(i)) return {
			state: x(e.extent, e.restingIndex),
			effects: y
		};
		let a = n.contentScroll?.claim(e, t, i < 0, n);
		if (a) return {
			state: a,
			effects: y
		};
		let o = {
			...T(e, e.originY + Math.sign(i) * e.slop),
			lastY: t.y
		}, s = M(o.anchorExtent + (o.anchorY - t.y), n);
		return {
			state: {
				...o,
				extent: s
			},
			effects: [{
				type: "move",
				extent: s
			}]
		};
	}(e, t, n) : e.phase === "scrolling" && n.contentScroll ? n.contentScroll.move(e, t) : e.phase === "dragging" ? function(e, t, n) {
		let r = e.lastY - t.y, i = e.isScrollingContent ? {
			anchorY: e.lastY,
			anchorExtent: e.extent
		} : e, a = i.anchorExtent + (i.anchorY - t.y), o = n.contentScroll?.drag(e, t, r, a, n);
		if (o) return o;
		let s = M(a, n);
		return {
			state: {
				...e,
				anchorY: i.anchorY,
				anchorExtent: i.anchorExtent,
				extent: s,
				lastY: t.y,
				isScrollingContent: !1
			},
			effects: [{
				type: "move",
				extent: s
			}]
		};
	}(e, t, n) : {
		state: e,
		effects: y
	};
}
function T(e, t) {
	return {
		phase: "dragging",
		extent: e.extent,
		restingIndex: e.restingIndex,
		anchorY: t,
		anchorExtent: e.extent,
		lastY: t,
		isScrollingContent: !1
	};
}
function E(e, t, n) {
	if (e.phase === "pending" || e.phase === "scrolling") return {
		state: x(e.extent, e.restingIndex),
		effects: y
	};
	if (e.phase !== "dragging") return {
		state: e,
		effects: y
	};
	let r = n.contentScroll?.release(e, t, n);
	if (r) return r;
	let i = -t.velocity * function(e, t) {
		let { coefficient: n, dimension: r } = N(t), i = P(t), a = t.snapPoints[0].extent, o = e > i ? e - i : !t.dismissible && e < a ? a - e : 0;
		return o <= 0 ? 1 : g(h(o, r, n), r, n);
	}(e.extent, n), a = [0, ...F(n)], o = n.physics, s = {
		candidates: a,
		rate: o.projectionRate,
		minFlingVelocity: o.minFlingVelocity,
		skipSnapPoints: o.skipSnapPoints
	}, c = d({
		...s,
		extent: e.extent,
		velocity: i
	}), l = {
		motion: {
			extent: e.extent,
			velocity: i
		},
		time: t.time,
		reason: "swipe"
	};
	if (n.dismissible) return c > 0 ? j(e, n, {
		...l,
		targetIndex: c - 1
	}) : j(e, n, {
		...l,
		targetIndex: -1,
		outcome: {
			type: "dismiss",
			reason: "swipe"
		}
	});
	let u = e.anchorExtent + (e.anchorY - e.lastY), f = d({
		...s,
		extent: u,
		velocity: -t.velocity
	}) === 0, p = Math.max(0, c - 1);
	return f ? j(e, n, {
		...l,
		targetIndex: 0,
		outcome: {
			type: "attempt-dismiss",
			reason: "swipe"
		}
	}) : j(e, n, {
		...l,
		targetIndex: p
	});
}
function D(e) {
	return e.phase === "settling" ? {
		state: x(e.to, e.targetIndex),
		effects: y
	} : {
		state: e,
		effects: y
	};
}
function O(e, t, n) {
	if (t.extent < 1 && n.dismissible) return {
		state: x(0, -1),
		effects: [{
			type: "dismiss",
			reason: "swipe"
		}]
	};
	let r = f(F(n), t.extent), i = r === e.restingIndex ? [] : [{
		type: "snap",
		id: n.snapPoints[r].id,
		reason: "swipe"
	}];
	return {
		state: x(t.extent, r),
		effects: i
	};
}
function k(e, t, n) {
	let r = n.snapPoints.findIndex((e) => e.id === t.id);
	return r === -1 || e.phase === "dragging" ? {
		state: e,
		effects: y
	} : j(e, n, {
		targetIndex: r,
		motion: S(e, t.time),
		time: t.time,
		reason: t.reason
	});
}
function A(e, t, n) {
	return e.phase !== "idle" || e.restingIndex < 0 ? {
		state: e,
		effects: y
	} : j(e, n, {
		targetIndex: e.restingIndex,
		motion: {
			extent: e.extent,
			velocity: -b
		},
		time: t.time,
		reason: "imperative"
	});
}
function j(e, t, n) {
	let { targetIndex: r, motion: i, time: a, reason: o } = n, s = t.physics, c = r < 0 ? 0 : t.snapPoints[r].extent, l = Math.abs(i.velocity) >= s.minFlingVelocity ? s.momentumDampingRatio : s.dampingRatio, u = {
		phase: "settling",
		extent: i.extent,
		restingIndex: e.restingIndex,
		targetIndex: r,
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l,
		startTime: a
	}, d = [{
		type: "settle",
		from: i.extent,
		to: c,
		velocity: i.velocity,
		response: s.response,
		dampingRatio: l
	}];
	return r >= 0 && r !== e.restingIndex && d.push({
		type: "snap",
		id: t.snapPoints[r].id,
		reason: o
	}), n.outcome && d.push(n.outcome), {
		state: u,
		effects: d
	};
}
function M(e, t) {
	let n = P(t), { coefficient: r, dimension: i } = N(t);
	if (e > n) return n + m(e - n, i, r);
	if (t.dismissible) return Math.max(0, e);
	let a = t.snapPoints[0].extent;
	return e < a ? a - m(a - e, i, r) : e;
}
function N(e) {
	return {
		coefficient: e.physics.rubberBand,
		dimension: e.physics.rubberBandDimension ?? e.dimension
	};
}
function P(e) {
	return e.snapPoints[e.snapPoints.length - 1].extent;
}
function F(e) {
	return e.snapPoints.map((e) => e.extent);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/content-scroll.js
var I = [], L = {
	claim(e, t, n, r) {
		if (t.scroll && u({
			towardMore: n,
			scrollAtStart: t.scroll.atStart,
			atLargest: e.extent >= P(r) - .5,
			expandOnScroll: r.expandOnScroll
		}) === "scroll") return {
			phase: "scrolling",
			extent: e.extent,
			restingIndex: e.restingIndex,
			lastY: t.y
		};
	},
	move(e, t) {
		return t.y > e.lastY && t.scroll?.atStart ? {
			state: T(e, t.y),
			effects: I
		} : {
			state: {
				...e,
				lastY: t.y
			},
			effects: I
		};
	},
	drag(e, t, n, r, i) {
		let a = t.scroll;
		if (!a) return;
		if (e.isScrollingContent && (n > 0 ? !a.atEnd : !a.atStart)) {
			let r = [{
				type: "scroll",
				delta: n
			}];
			return {
				state: {
					...e,
					lastY: t.y
				},
				effects: r
			};
		}
		let o = P(i);
		if (!(n > 0 && r > o && e.extent <= o && !a.atEnd)) return;
		let s = [{
			type: "scroll",
			delta: r - o
		}];
		return e.extent !== o && s.unshift({
			type: "move",
			extent: o
		}), {
			state: {
				...e,
				extent: o,
				anchorY: t.y,
				anchorExtent: o,
				lastY: t.y,
				isScrollingContent: !0
			},
			effects: s
		};
	},
	release(e, t, n) {
		if (!e.isScrollingContent) return;
		let r = n.snapPoints.length - 1, i = [{
			type: "fling-scroll",
			velocity: -t.velocity
		}];
		return e.restingIndex !== r && i.push({
			type: "snap",
			id: n.snapPoints[r].id,
			reason: "swipe"
		}), {
			state: x(e.extent, r),
			effects: i
		};
	}
}, 
// node_modules/@ui-sdk/core/dist/foundation/motion/physics.js
R = { ios: {
	response: .34,
	dampingRatio: 1,
	momentumDampingRatio: .88,
	projectionRate: .99,
	minFlingVelocity: .5,
	skipSnapPoints: !0,
	rubberBand: 1.9,
	rubberBandDimension: 24,
	touchSlop: 8,
	mouseSlop: 4,
	dim: .2,
	velocityHorizon: 70
} };
// node_modules/@ui-sdk/core/dist/foundation/motion/snap-points.js
function z(e) {
	return String(e);
}
function B(e, t) {
	if (t == null) return -1;
	let n = String(t);
	return e.findIndex((e) => e.ids.includes(n));
}
// node_modules/@ui-sdk/core/dist/foundation/platform/keyboard.js
var V = /* @__PURE__ */ new WeakMap();
function H(e, t) {
	return {
		width: t.width,
		layoutHeight: e.innerHeight,
		height: t.height,
		offsetTop: t.offsetTop,
		scale: t.scale
	};
}
var U = /* @__PURE__ */ new WeakMap(), W = /* @__PURE__ */ new WeakMap();
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-axis.js
function re(e, t) {
	return i(e, e === "start" || e === "end" ? rt(t) : !1);
}
var G = (e) => e === "bottom" || e === "top", K = (e) => e === "bottom" || e === "right" ? 1 : -1;
function q(e, t, n, r) {
	let i = G(e);
	return r.y = (i ? n : t) * K(e), r.x = i ? t : n, r;
}
function ie(e, t) {
	let n = `${Math.round(t * K(e) * 100) / 100}px`;
	return G(e) ? `0 ${n}` : `${n} 0`;
}
function ae(e, t, n) {
	let r = t.ownerDocument.defaultView;
	if (!r || !(e instanceof Element) || !t.contains(e)) return null;
	let i = G(n);
	for (let n = e; n && n !== t.parentElement; n = n.parentElement) {
		if (!(i ? n.scrollHeight > n.clientHeight + 1 : n.scrollWidth > n.clientWidth + 1) || !(n instanceof HTMLElement)) continue;
		let e = i ? r.getComputedStyle(n).overflowY : r.getComputedStyle(n).overflowX;
		if (/auto|scroll/.test(e)) return n;
	}
	return null;
}
function oe(e, t, n) {
	if (G(t)) e.scrollTop += t === "bottom" ? n : -n;
	else {
		let r = t === "right" ? n : -n;
		e.scrollLeft += rt(e) ? -r : r;
	}
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-driver.js
var se = 1e3;
function ce(e, t) {
	e.requestAnimationFrame(() => e.requestAnimationFrame(t));
}
function J(e) {
	return e === "bottom" ? -120 : -32;
}
function le(e, t) {
	let n = [];
	for (let r = 0; r < e.duration; r += 1e3 / 60) n.push(t(e.extentAt(r)));
	return n.push(t(e.extentAt(e.duration))), n;
}
function Y(e, t) {
	let n = Object.entries(t).map(([t, n]) => er(e, t, n));
	return () => n.forEach((e) => e());
}
// node_modules/@ui-sdk/core/dist/foundation/motion/curves.js
var ue = (e) => Math.max(0, Math.min(1, e));
function de(e, t, n = -1) {
	let r = n < 0 ? 0 : t[n], i = n < 0 ? t[0] : t[n + 1];
	return i === void 0 || i <= r ? +(e > r) : ue((e - r) / (i - r));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-effects.js
var et = 1e3 / 60, tt = [
	"--drawer-progress",
	"--drawer-dim",
	"--drawer-expand",
	"--drawer-stack"
], X = /* @__PURE__ */ new WeakSet();
function nt(e) {
	let t = e.defaultView?.CSS;
	if (!X.has(e) && t?.registerProperty) {
		X.add(e);
		for (let e of tt) try {
			t.registerProperty({
				name: e,
				syntax: "<number>",
				inherits: !1,
				initialValue: "0"
			});
		} catch {}
	}
}
function e() {
	typeof document < "u" && !X.has(document) && r(() => nt(document));
}
var it = () => typeof CSS < "u" && CSS.supports("animation-timing-function", "linear(0, 1)"), at = (e) => Math.round(e * 1e4) / 1e4, ot = { pseudoElement: "::backdrop" }, st = (e) => e;
function ct(e) {
	return e.startsWith("--") ? e : e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/velocity.js
var lt = {
	horizon: 70,
	staleAfter: 40,
	maxSpeed: 8,
	capacity: 20
};
function ut(e, t, n = 0, r = e.length) {
	let i = r - n;
	if (i < 2) return 0;
	let a = e[r - 1];
	if (i < 4) return Z(e, t, n, r);
	let o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0;
	for (let i = n; i < r; i++) {
		let n = e[i] - a, r = t[i], m = n * n;
		o += 1, s += n, c += m, l += m * n, u += m * m, d += r, f += r * n, p += r * m;
	}
	let m = o * (c * u - l * l) - s * (s * u - l * c) + c * (s * l - c * c);
	return Math.abs(m) < 1e-9 ? Z(e, t, n, r) : (o * (f * u - l * p) - d * (s * u - l * c) + c * (s * p - f * c)) / m;
}
function Z(e, t, n, r) {
	let i = 0, a = 0, o = r - n;
	for (let s = n; s < r; s++) i += e[s] / o, a += t[s] / o;
	let s = 0, c = 0;
	for (let o = n; o < r; o++) {
		let n = e[o] - i;
		s += n * (t[o] - a), c += n * n;
	}
	return c > 0 ? s / c : 0;
}
function dt(e = {}) {
	let { horizon: t, staleAfter: n, maxSpeed: r, capacity: i } = {
		...lt,
		...e
	}, a = new Float64Array(i), o = new Float64Array(i), s = new Float64Array(i), c = new Float64Array(i), l = 0, u = -1;
	return {
		add: function(e, t) {
			l > 0 && e <= a[u] || (u = (u + 1) % i, a[u] = e, o[u] = t, l = Math.min(l + 1, i));
		},
		velocity: function(e) {
			if (l < 2) return 0;
			let d = a[u];
			if (e - d > n) return 0;
			let f = 0;
			for (let e = l - 1; e >= 0; e--) {
				let n = (u - e + i) % i;
				d - a[n] > t || (s[f] = a[n], c[f] = o[n], f++);
			}
			let p = ut(s, c, 0, f);
			return Math.max(-r, Math.min(r, p));
		},
		reset: function() {
			l = 0, u = -1;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-pointer.js
var en = .998, tn = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), [data-drawer-no-drag]", 
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-scroll-snap.js
nn = 120, rn = 24;
function an(e) {
	let t = e.ownerDocument.defaultView ?? window;
	return Array.from(e.querySelectorAll("*")).filter((e) => /auto|scroll/.test(t.getComputedStyle(e).overflowY));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet.js
var on = "a[href], button, label, summary, [role=\"button\"], [role=\"link\"], [role=\"slider\"], [tabindex]:not([tabindex=\"-1\"])", sn = (e) => !e.closest(on), Q = () => {}, cn = /* @__PURE__ */ new WeakSet(), $ = /* @__PURE__ */ new WeakMap(), ln = 24, un = {
	duration: 250,
	easing: "cubic-bezier(0.38, 0.7, 0.125, 1)"
};
function dn(e, t, n) {
	let r = G(t), i = r ? t === "bottom" : t === "right" != (n.ownerDocument.defaultView?.getComputedStyle(e).direction === "rtl");
	return Y(e, {
		position: "fixed",
		inset: "0 0 var(--keyboard-inset, 0px) 0",
		width: "auto",
		height: "auto",
		"max-width": "none",
		"max-height": "none",
		margin: "0",
		padding: "0",
		border: "0",
		background: "transparent",
		color: "inherit",
		overflow: "visible",
		display: "flex",
		"flex-direction": r ? "column" : "row",
		"justify-content": i ? "flex-end" : "flex-start",
		"pointer-events": "none"
	});
}
function t(e, t, r) {
	if (r.drillIn) return function(e, t, n) {
		let r, i = t.bind(e, {
			...n,
			position: void 0,
			inline: !0,
			onShow() {
				let [t, i] = n.drillIn();
				return t && (r = function(e, t) {
					let n = [], r = (e) => {
						for (let i of Array.from(e.children)) t.includes(i) || (t.some((e) => e && i.contains(e)) ? r(i) : i instanceof HTMLElement && n.push(er(i, "display", "none")));
					};
					return r(e), () => n.forEach((e) => e());
				}(t, [e, i])), () => r?.();
			},
			onClose() {
				r?.(), r = er(e, "display", "none");
			}
		});
		return () => {
			i(), r?.();
		};
	}(e, t, r);
	let i = e.parentElement;
	if (!i) return;
	{
		let e = i.getAttribute("data-slot");
		e && a(i.ownerDocument, `ui-sdk-sheet-${e}`, `@layer ui-sdk { :where([data-slot="${e}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`);
	}
	let s;
	return t.bind(e, {
		...r,
		position: void 0,
		host: () => i,
		onShow(a) {
			let d = function(e, t, r, i, a) {
				let s = null, d = function(e) {
					for (let t = e.parent; t; t = t.parent) {
						let e = $.get(t);
						if (e) return e;
					}
				}(a), p = !i.backdrop?.(), m = function(e, t) {
					let r = function(e) {
						return {
							side: () => "bottom",
							snapPoints: () => ["content"],
							snapPoint: () => null,
							dismissible: () => !0,
							modalAbove: () => void 0,
							driver: () => "auto",
							expandOnScroll: () => !0,
							physics: () => void 0,
							backdrop: () => void 0,
							hostBackdrop: !1,
							outlets: () => [],
							parent: () => void 0,
							themeColor: () => !1,
							preventEdgeSwipe: () => !1,
							canMouseDrag: sn,
							onSnap: Q,
							onRest: Q,
							onDismissAttempt: Q,
							onDragChange: Q,
							onLayout: Q,
							...function(e) {
								return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
							}(e)
						};
					}(t), { host: i } = r, a = e.ownerDocument, s = a.defaultView ?? window, d = s.matchMedia?.("(prefers-reduced-motion: reduce)"), p = re(r.side(), e), m = [], h = 0, g, v = R.ios, y, b, S = {
						snapPoints: [],
						dimension: 0,
						dismissible: !0,
						expandOnScroll: !0,
						physics: v,
						contentScroll: L
					}, C = p === "bottom" && function(e, t) {
						let n = t.driver();
						return n === "auto" ? t.modalAbove() === void 0 && t.expandOnScroll() && !!e.matchMedia?.("(hover: none) and (pointer: coarse)").matches : n === "scroll-snap";
					}(s, r);
					cn.add(e);
					let w = [dn(i, p, e), function(e) {
						return Y(e, {
							"pointer-events": "auto",
							"overscroll-behavior": "contain",
							"will-change": "translate"
						});
					}(e)], T = [], E = function(e) {
						nt(e.sheet.ownerDocument);
						let t = [1], n = -1, r = [], i = /* @__PURE__ */ new Map(), a = {
							dim: 0,
							progress: 0,
							expand: 0
						}, o;
						function s(e, r = a) {
							return r.dim = at(de(e, t, n)), r.progress = at(function(e, t) {
								let n = t[t.length - 1];
								return n > 0 ? ue(e / n) : 0;
							}(e, t)), r.expand = at(function(e, t) {
								let n = t[t.length - 1], r = t.length > 1 ? t[t.length - 2] : 0;
								return n <= r ? +(e >= n) : ue((e - r) / (n - r));
							}(e, t)), r;
						}
						let c = !1;
						function l(t, { rest: n = !1 } = {}) {
							if (!c) {
								_(), s(t), u(a.dim), p(e.sheet, a), f(a.progress);
								for (let t of e.outlets()) p(t.el, a), t.keyframes && m(t, a.expand, n);
								n && e.themeColor?.(a.dim);
							}
						}
						function u(t) {
							let n = e.backdrop();
							n && (n.style.opacity = String(t));
							let r = d();
							r && (r.currentTime = t * 1e3);
						}
						function d() {
							return !e.dimmed || o || (o = e.dimmed.animate({ opacity: [0, 1] }, {
								...ot,
								duration: 1e3,
								fill: "both"
							}), o.pause(), o.currentTime = 0), o;
						}
						function f(t) {
							let n = e.ancestors();
							for (let e = 0; e < n.length; e++) n[e].style.setProperty("--drawer-stack", String(e + t));
						}
						function p(e, { dim: t, progress: n, expand: r }) {
							e.style.setProperty("--drawer-progress", String(n)), e.style.setProperty("--drawer-dim", String(t)), e.style.setProperty("--drawer-expand", String(r));
						}
						function m(e, t, n) {
							let r = i.get(e.el);
							r || ((r = e.el.animate(st(e.keyframes), {
								duration: 1e3,
								fill: "both"
							})).pause(), i.set(e.el, r)), r.currentTime = t * 1e3, n && (r.commitStyles?.(), r.cancel(), i.delete(e.el));
						}
						function h(t) {
							if (c) return;
							if (_(), ee(), !it()) return l(t.type === "settle" ? t.extentAt(t.duration) : 0, { rest: !0 });
							let n = function(e) {
								let t = {
									dim: [],
									progress: [],
									expand: []
								}, n = {
									dim: 0,
									progress: 0,
									expand: 0
								}, r = e.type === "settle" ? Math.max(2, Math.ceil(e.duration / et) + 1) : 61;
								for (let i = 0; i < r; i++) {
									let a = i / (r - 1);
									s(e.type === "settle" ? e.extentAt(Math.min(e.duration, i * et)) : e.extentAt(a), n), t.dim.push(n.dim), t.progress.push(n.progress), t.expand.push(n.expand);
								}
								return t;
							}(t);
							d();
							let i = t.type === "settle" ? {
								duration: Math.max(1, t.duration),
								fill: "both"
							} : {
								timeline: t.timeline,
								fill: "both"
							}, a = (e, n, a, o) => {
								let s = e.animate(n, {
									...i,
									...o,
									easing: function(e) {
										return `linear(${e.map(at).join(", ")})`;
									}(a)
								});
								t.type === "settle" && (s.startTime = t.startTime), r.push(s);
							}, o = e.backdrop();
							o && a(o, { opacity: [0, 1] }, n.dim), e.dimmed && a(e.dimmed, { opacity: [0, 1] }, n.dim, ot), g(e.sheet, n, a), e.ancestors().forEach((e, t) => a(e, { "--drawer-stack": [t, t + 1] }, n.progress));
							for (let t of e.outlets()) g(t.el, n, a), t.keyframes && a(t.el, st(t.keyframes), n.expand);
							if (t.type !== "settle") return;
							{
								let n = s(t.extentAt(t.duration), {
									dim: 0,
									progress: 0,
									expand: 0
								});
								u(n.dim), p(e.sheet, n), f(n.progress);
								for (let t of e.outlets()) if (p(t.el, n), t.keyframes) for (let [e, r] of Object.entries(t.keyframes)) {
									let i = r[n.expand >= .5 ? r.length - 1 : 0];
									t.el.style.setProperty(ct(e), String(i));
								}
								e.themeColor?.(n.dim);
							}
							let m = r;
							m[0] && (m[0].onfinish = () => r === m && _());
						}
						function g(e, t, n) {
							n(e, { "--drawer-progress": [0, 1] }, t.progress), n(e, { "--drawer-dim": [0, 1] }, t.dim), n(e, { "--drawer-expand": [0, 1] }, t.expand);
						}
						function _() {
							if (r.length) {
								for (let e of r) e.cancel();
								r = [];
							}
						}
						function ee() {
							for (let e of i.values()) e.cancel();
							i.clear();
						}
						return {
							configure: function(e) {
								t = e.snapExtents.length ? e.snapExtents : [1], n = e.undimmedIndex;
							},
							compute: s,
							apply: l,
							play: h,
							sync: function(e) {
								for (let t of r) t.startTime = e;
							},
							follow: h,
							stop: _,
							destroy: function() {
								c = !0, _(), ee(), e.backdrop()?.style.removeProperty("opacity"), o?.cancel();
								for (let t of tt.slice(0, 3)) e.sheet.style.removeProperty(t);
								for (let t of e.outlets()) {
									for (let e of tt.slice(0, 3)) t.el.style.removeProperty(e);
									for (let e of Object.keys(t.keyframes ?? {})) t.el.style.removeProperty(ct(e));
								}
							}
						};
					}({
						sheet: e,
						backdrop: r.backdrop,
						dimmed: r.hostBackdrop ? i : void 0,
						outlets: r.outlets,
						ancestors: () => T,
						themeColor: (e) => y?.write(e)
					});
					function D() {
						let e = r.physics();
						return e !== g && (g = e, v = e ? {
							...R.ios,
							...e
						} : R.ios), S.physics = v, S.dismissible = r.dismissible(), S.expandOnScroll = r.expandOnScroll(), S;
					}
					let O = !1;
					function k() {
						O = !0;
						let t = re(r.side(), e);
						t !== p && (p = t, w[0](), w[0] = dn(i, p, e));
						let n = (G(p) ? i.clientHeight : i.clientWidth) - (C ? 120 : 0);
						K ??= s.visualViewport?.height, h = function(e, t) {
							return G(t) ? e.offsetHeight : e.offsetWidth;
						}(e, p);
						let o = parseFloat(s.getComputedStyle(a.documentElement).fontSize) || 16, c = function(e, t) {
							let n = e.map((e, n) => ({
								value: e,
								index: n,
								extent: Math.min(function(e, t) {
									if (typeof e == "number") return e <= 1 ? e * t.container : e;
									if (e === "content") return t.content;
									let n = parseFloat(e);
									return e.endsWith("rem") ? n * t.rootFontSize : e.endsWith("%") ? n / 100 * t.container : e.endsWith("px") ? n : NaN;
								}(e, t), t.content)
							})).filter((e) => e.extent > 0).sort((e, t) => e.extent - t.extent || e.index - t.index), r = [];
							for (let e of n) {
								let t = z(e.value), n = r[r.length - 1];
								n && e.extent - n.extent < 1 ? (n.ids.push(t), e.index > n.index && Object.assign(n, {
									id: t,
									value: e.value,
									index: e.index
								}), n.extent = Math.max(n.extent, e.extent)) : r.push({
									id: t,
									value: e.value,
									extent: Math.round(e.extent * 100) / 100,
									ids: [t],
									index: e.index
								});
							}
							return r.map(({ index: e, ...t }) => t);
						}(r.snapPoints(), {
							container: n,
							content: h,
							rootFontSize: o
						});
						c.length || c.push({
							id: "content",
							value: "content",
							extent: h,
							ids: ["content"]
						});
						let l = n !== S.dimension || c.length !== m.length || c.some((e, t) => e.id !== m[t].id || Math.abs(e.extent - m[t].extent) >= .5);
						return m = c, S.dimension = n, S.snapPoints = m.map(({ id: e, extent: t }) => ({
							id: e,
							extent: t
						})), E.configure({
							snapExtents: S.snapPoints.map((e) => e.extent),
							undimmedIndex: B(m, r.modalAbove())
						}), l && function() {
							if (!N) return r.onLayout({
								side: p,
								snapPoints: m
							});
							queueMicrotask(() => A || r.onLayout({
								side: p,
								snapPoints: m
							}));
						}(), l;
					}
					let A = !1, j = (e) => e === null ? null : m.find((t) => t.id === e)?.value ?? null, M = {
						sheet: e,
						host: i,
						side: () => p,
						config: D,
						size: () => h,
						closedExtent: () => J(p),
						reducedMotion: () => !!d?.matches,
						owns: (t) => function(e) {
							for (let t = e instanceof Element ? e : null; t;) {
								if (cn.has(t)) return t;
								let e = t.getRootNode();
								t = t.parentElement ?? (e instanceof ShadowRoot ? e.host : null);
							}
							return null;
						}(t) === e,
						canMouseDrag: r.canMouseDrag,
						onSnap: (e, t, n) => {
							let i = j(e);
							i !== null && r.onSnap(i, t, n);
						},
						onRest(e) {
							if (A) return;
							let t = m.find((t) => t.id === e);
							E.apply(t?.extent ?? J(p), { rest: !0 }), r.onRest(j(e)), ut && e !== null && Z(), ut = !1;
						},
						onDismiss: r.onDismiss,
						onDismissAttempt: r.onDismissAttempt,
						onDragChange: r.onDragChange,
						isInteractive: (e) => $.isInteractiveAt(j(e)),
						onFrame: (e) => A || E.apply(e),
						onMotion: (e) => A || E.play(e),
						onMotionStart: (e) => A || E.sync(e)
					}, N = !0;
					D();
					let P = C ? function(e) {
						let { sheet: t, host: n } = e, r = t.ownerDocument, i = r.defaultView ?? window, a = x(0, -1), s = 0, c = [], l = null, u = !1, d = !1, p = !1, m = null, h = 0, g = 0, v = null, y = /* @__PURE__ */ new Map(), b = null, S = Y(n, {
							inset: "0 0 calc(var(--keyboard-inset, 0px) - 120px) 0",
							display: "block",
							"overflow-y": "scroll",
							"overflow-x": "hidden",
							"scroll-snap-type": "y mandatory",
							"scrollbar-width": "none",
							"overscroll-behavior": "contain",
							"pointer-events": "auto"
						}), C = Y(t, {
							position: "absolute",
							left: "0",
							right: "0"
						}), w = "onscrollend" in n, T = i.ScrollTimeline, E = [
							o(n, "scroll", function() {
								l || m || (b && u && Math.abs(n.scrollTop - b.offsetTop) > 1 && L(), u && !p && F(!0), T || (g ||= i.requestAnimationFrame(N)), i.clearTimeout(h), !w && !u && (h = i.setTimeout(I, nn)));
							}, { passive: !0 }),
							...w ? [o(n, "scrollend", I)] : [],
							o(n, "touchstart", () => {
								u = !0, d = !1, l && !m && function() {
									if (!l) return;
									let e = Math.max(0, l.extentAt(performance.now() - l.startTime) - s);
									z(), b = M(e, "start"), n.append(b), n.scrollTop = e, N(), V();
								}();
							}, { passive: !0 }),
							o(n, "touchend", P, { passive: !0 }),
							o(n, "touchcancel", P, { passive: !0 })
						], D = new IntersectionObserver(function(t) {
							t[t.length - 1].isIntersecting || l || m || v === null || !e.config().dismissible || (m = "swipe", v = null, e.onDismiss());
						}, {
							root: n,
							rootMargin: "0px 0px -1px 0px",
							threshold: 0
						});
						D.observe(t);
						let O = () => e.config().snapPoints.at(-1)?.extent ?? 0, k = () => O() + rn - s, A = () => Math.min(n.scrollTop + s, O());
						function j() {
							let r = e.config();
							s = r.dismissible ? -120 : r.snapPoints[0].extent, t.style.top = `${e.config().dimension - s}px`;
							for (let e of c) e.remove();
							let i = r.snapPoints.map((e) => e.extent);
							c = (r.dismissible ? [s, ...i] : i).map((e) => M(e - s, "start")), c.push(M(k() + n.clientHeight - 1, "none")), n.append(...c);
							for (let e of y.keys()) t.contains(e) || y.delete(e);
							for (let e of an(t)) y.has(e) || y.set(e, [e.style.getPropertyValue("overflow-y"), e.style.getPropertyPriority("overflow-y")]);
						}
						function M(e, t) {
							let n = r.createElement("div");
							return n.setAttribute("aria-hidden", "true"), n.style.cssText = `position:absolute;left:0;width:1px;height:1px;top:${e}px;scroll-snap-align:${t};pointer-events:none`, n;
						}
						function N() {
							g = 0, e.onFrame(A());
						}
						function P() {
							if (u = !1, F(!1), b) {
								L();
								let t = e.config().snapPoints;
								return H(t[f(t.map((e) => e.extent), A())].id, "swipe");
							}
							!e.config().dismissible && n.scrollTop < -2 && e.onDismissAttempt(), (d || !w) && (h = i.setTimeout(I, nn)), d = !1;
						}
						function F(t) {
							p !== t && (p = t, e.onDragChange(t));
						}
						function I() {
							if (u) {
								d = !0;
								return;
							}
							if (l || m) return;
							let t = e.config(), n = ne(a, {
								type: "rest",
								extent: A()
							}, t);
							a = n.state;
							for (let t of n.effects) t.type === "snap" && (v = t.id, e.onSnap(t.id, t.reason));
							a.restingIndex >= 0 && B(t.snapPoints[a.restingIndex].id);
						}
						function L() {
							b?.remove(), b = null;
						}
						function R(r, i, a, o) {
							z();
							let c = e.config().physics, u = _(c.response, c.dampingRatio, i - r, 0), d = Math.max(1, ee(u)), f = Math.max(s, r);
							n.scrollTop = f - s;
							let p = (e) => r + u.position(Math.max(0, e)), m = Math.abs(r - i) < .5, h = !m && !it(), g = t.animate({ translate: h ? le({
								duration: d,
								extentAt: p
							}, (e) => `0 ${f - e}px`) : [`0 ${f - i}px`, `0 ${f - r}px`] }, {
								duration: d,
								easing: m || h ? "linear" : te(u, i, r, d),
								fill: "both"
							});
							g.startTime = a, l = {
								animation: g,
								to: r,
								extentAt: p,
								startTime: a
							}, e.onMotion({
								type: "settle",
								extentAt: p,
								startTime: a,
								duration: d
							}), g.onfinish = () => {
								l?.animation === g && (l = null, o(), g.cancel());
							};
						}
						function z() {
							l?.animation.cancel(), l = null;
						}
						function B(t) {
							let r = e.config(), i = r.snapPoints.findIndex((e) => e.id === t);
							a = x(r.snapPoints[i].extent, i), v = t, n.style.pointerEvents = e.isInteractive(t) ? "none" : "auto";
							let o = i === r.snapPoints.length - 1;
							for (let [e, [t, n]] of y) o ? e.style.setProperty("overflow-y", t, n) : e.style.overflowY = "hidden";
							e.onRest(t), V();
						}
						function V() {
							if (!T) return;
							let t = k(), r = new T({
								source: n,
								axis: "block"
							});
							e.onMotion({
								type: "timeline",
								timeline: r,
								extentAt: (e) => Math.min(O(), e * t + s)
							});
						}
						function H(t, n) {
							let r = e.config().snapPoints.find((e) => e.id === t);
							if (!r || m === "close") return;
							m = null, t !== v && (v = t, e.onSnap(t, n));
							let i = l ? l.extentAt(performance.now() - l.startTime) : A();
							R(r.extent, i, performance.now(), () => B(t));
						}
						return {
							open(t, r) {
								m = null, v = t, j();
								let a = e.config().snapPoints.find((e) => e.id === t);
								if (!a) return;
								if (!r) return n.scrollTop = a.extent - s, B(t);
								R(a.extent, -120, performance.now() + se, () => B(t));
								let o = l;
								ce(i, (t) => {
									o && l === o && (o.animation.startTime = t, o.startTime = t, e.onMotionStart(t));
								});
							},
							close() {
								let t = m;
								m = "close", t || (v = null, R(-120, l ? l.extentAt(performance.now() - l.startTime) : A(), performance.now(), () => e.onRest(null)));
							},
							snapTo: H,
							nudge() {
								if (m || e.reducedMotion() || v === null) return;
								let t = e.config().snapPoints.find((e) => e.id === v);
								t && R(t.extent, t.extent - 20, performance.now(), () => B(t.id));
							},
							relayout(t, r) {
								if (m || u) return;
								let i = e.config().snapPoints, a = i.findIndex((e) => e.id === v), o = i.findIndex((e) => e.id === r), c = a >= 0 ? a : o >= 0 ? o : f(i.map((e) => e.extent), A()), d = s;
								j();
								let p = i[c];
								if (p.id !== v && (v = p.id, e.onSnap(p.id, "content-resize")), l) {
									let e = l, t = performance.now();
									(e.to !== p.extent || s !== d) && (R(p.extent, e.extentAt(t - e.startTime), Math.max(t, e.startTime), () => B(p.id)), l = Object.assign(e, l));
								} else n.scrollTop = p.extent - s, B(p.id);
							},
							target: () => m ? null : v,
							isMoving: () => !!l || p,
							destroy() {
								z(), L(), i.clearTimeout(h), g && i.cancelAnimationFrame(g), D.disconnect(), E.forEach((e) => e());
								for (let e of c) e.remove();
								for (let [e, [t, n]] of y) e.style.setProperty("overflow-y", t, n);
								p && e.onDragChange(!1), t.style.removeProperty("top"), C(), S();
							}
						};
					}(M) : function(e) {
						let { sheet: t } = e, n = t.ownerDocument, r = n.defaultView ?? window, i = x(0, -1), a = 0, s = null, d = 0, p = 0, m = null, h = null, g = null, v = null, y = null, b = null, S = null, C = !1, w = !1, T = null, E = null, D = null, O = {
							x: 0,
							y: 0
						}, k = dt({ horizon: e.config().physics.velocityHorizon }), A = [
							o(n, "touchstart", function(t) {
								let n = T !== null && c(T);
								if (T = null, b || t.touches.length > 1 || g || n || !e.owns(t.target) || B(t.target)) return;
								let r = t.changedTouches[0];
								b = {
									id: r.identifier,
									originX: r.clientX,
									originY: r.clientY
								}, v = null, k.reset(), q(e.side(), r.clientX, r.clientY, O), k.add(t.timeStamp, O.y), N({
									type: "down",
									time: t.timeStamp,
									x: O.x,
									y: O.y,
									pointer: "touch"
								}, t);
							}, {
								capture: !0,
								passive: !0
							}),
							o(n, "touchmove", function(t) {
								let n = U(t.changedTouches);
								if (!n) return;
								q(e.side(), n.clientX, n.clientY, O), k.add(t.timeStamp, O.y);
								let r = i.phase === "dragging", o = V(t.target);
								if (N({
									type: "move",
									time: t.timeStamp,
									x: O.x,
									y: O.y,
									scroll: o
								}, t), i.phase === "pending") return function(t, n, r) {
									if (!t.cancelable || !b) return;
									let i = q(e.side(), b.originX, b.originY, {
										x: 0,
										y: 0
									});
									if (Math.abs(O.y - i.y) < Math.abs(O.x - i.x)) return;
									let o = e.config().snapPoints.at(-1)?.extent ?? 0;
									(r ? u({
										towardMore: O.y < i.y,
										scrollAtStart: r.atStart,
										atLargest: a >= o - .5,
										expandOnScroll: e.config().expandOnScroll
									}) : "sheet") === "sheet" && t.preventDefault();
								}(t, n, o);
								i.phase === "dragging" && (t.cancelable ? t.preventDefault() : !r && y && (y.style.overscrollBehavior = "none"));
							}, {
								capture: !0,
								passive: !1
							}),
							o(n, "touchend", H, {
								capture: !0,
								passive: !0
							}),
							o(n, "touchcancel", H, {
								capture: !0,
								passive: !0
							}),
							o(t, "pointerdown", function(t) {
								if (T = t, t.pointerType === "touch" || t.button !== 0 || S !== null || g) return;
								let r = t.target;
								if (!e.owns(r) || B(r) || !(r instanceof Element) || !e.canMouseDrag(r)) return;
								S = t.pointerId, w = !1, D = i.phase === "settling" && i.targetIndex >= 0 ? E : null, v = null, k.reset(), q(e.side(), t.clientX, t.clientY, O), k.add(t.timeStamp, O.y), W = [
									o(n, "pointermove", re, { capture: !0 }),
									o(n, "pointerup", K, { capture: !0 }),
									o(n, "pointercancel", K, { capture: !0 })
								];
								let a = t.pointerType === "pen" ? "pen" : "mouse";
								N({
									type: "down",
									time: t.timeStamp,
									x: O.x,
									y: O.y,
									pointer: a
								}, t);
							})
						], j = !1;
						function M(n) {
							j || (t.style.translate = ie(e.side(), e.size() - n), a = n);
						}
						function N(t, n) {
							if (j) return;
							let r = ne(i, t, e.config());
							i = r.state;
							let a = "time" in t ? t.time : performance.now();
							for (let e of r.effects) P(e, a, n);
							let o = i.phase === "dragging";
							o !== C && (C = o, e.onDragChange(C));
						}
						function P(t, n, r) {
							switch (t.type) {
								case "move":
									m ? (I(), M(t.extent), e.onFrame(t.extent)) : (s = t.extent, R());
									return;
								case "settle": return F(t, n);
								case "scroll": return d += t.delta, R();
								case "fling-scroll": return y && (v = {
									velocity: t.velocity,
									startTime: n,
									startScroll: 0,
									area: y
								}), R();
								case "snap": return E = t.id, e.onSnap(t.id, t.reason, r);
								case "dismiss": return t.reason === "swipe" ? (g = "swipe", e.onDismiss(r)) : void 0;
								case "attempt-dismiss": return e.onDismissAttempt(r);
							}
						}
						function F(n, r) {
							I(), s = null;
							let i = e.closedExtent(), a = n.from <= 0 ? i : n.from, o = n.to <= 0 ? i : n.to, c = e.reducedMotion() && (a === i || o === i), l = e.reducedMotion() ? function(e, t, n) {
								let r = n ? 150 : 200;
								return {
									duration: r,
									easing: "cubic-bezier(0.33, 1, 0.68, 1)",
									extentAt: (n) => e + (t - e) * ((e) => 1 - (1 - e) ** 3)(Math.min(1, n / r))
								};
							}(a, o, c) : function(e, t, n) {
								let r = _(n.response, n.dampingRatio, e - t, n.velocity), i = ee(r);
								return {
									duration: i,
									easing: te(r, e, t, i),
									extentAt: (e) => t + r.position(e)
								};
							}(a, o, n);
							if (M(c ? Math.max(o, 0) : o), Math.abs(o - a) < .5 && n.velocity === 0 || l.duration === 0) return L();
							let u = e.size(), d = e.side();
							m = c ? t.animate({ opacity: a === i ? [0, 1] : [1, 0] }, {
								duration: l.duration,
								fill: "both"
							}) : Math.abs(o - a) < 1 || !it() ? t.animate({ translate: le(l, (e) => ie(d, u - e)) }, {
								duration: l.duration,
								fill: "backwards"
							}) : t.animate({ translate: [ie(d, u - a), ie(d, u - o)] }, {
								duration: l.duration,
								easing: l.easing,
								fill: "backwards"
							}), c && (h = m);
							let f = m;
							m.onfinish = () => {
								m === f && L();
							}, m.startTime = r, e.onMotion({
								type: "settle",
								extentAt: l.extentAt,
								startTime: r,
								duration: l.duration
							});
						}
						function I() {
							m?.cancel(), m = null, h &&= (h.cancel(), null);
						}
						function L() {
							if (I(), N({ type: "settled" }), i.phase === "idle") {
								if (i.restingIndex < 0) return g = null, E = null, e.onRest(null);
								E = e.config().snapPoints[i.restingIndex].id, e.onRest(E);
							}
						}
						function R() {
							p ||= r.requestAnimationFrame(z);
						}
						function z(t) {
							p = 0, d && y && (oe(y, e.side(), d), d = 0), v && function(t) {
								if (!v) return;
								let n = Math.max(0, t - v.startTime), r = v.velocity * (en ** n - 1) / Math.log(en);
								oe(v.area, e.side(), r - v.startScroll), v.startScroll = r, Math.abs(v.velocity * en ** n) < .01 ? v = null : R();
							}(t), s !== null && (M(s), s = null, e.onFrame(a));
						}
						function B(e) {
							return e instanceof Element && e.closest(tn) !== null;
						}
						function V(n) {
							let r = function(e, t, n) {
								let r = ae(e, t, n);
								if (!r) return null;
								let { start: i, end: a } = function(e, t) {
									let { position: n, max: r } = function(e, t) {
										if (G(t)) {
											let n = e.scrollHeight - e.clientHeight;
											return {
												position: t === "bottom" ? e.scrollTop : n - e.scrollTop,
												max: n
											};
										}
										let n = e.scrollWidth - e.clientWidth, r = Math.abs(e.scrollLeft), i = rt(e) ? n - r : r;
										return {
											position: t === "right" ? i : n - i,
											max: n
										};
									}(e, t);
									return {
										start: n <= .5,
										end: n >= r - 1
									};
								}(r, n);
								return {
									atStart: i,
									atEnd: a,
									area: r
								};
							}(n, t, e.side());
							return y = r?.area ?? null, r && {
								atStart: r.atStart,
								atEnd: r.atEnd
							};
						}
						function H(e) {
							if (!U(e.changedTouches)) return;
							b = null, y && y.style.removeProperty("overscroll-behavior");
							let t = e.type === "touchcancel" ? 0 : k.velocity(e.timeStamp);
							N({
								type: "up",
								time: e.timeStamp,
								velocity: t
							}, e);
						}
						function U(e) {
							if (!b) return null;
							for (let t = 0; t < e.length; t++) if (e[t].identifier === b.id) return e[t];
							return null;
						}
						let W = [];
						function re(r) {
							if (r.pointerId !== S) return;
							if (T && c(T)) return J(r, 0, D);
							let a = r.getCoalescedEvents?.();
							for (let t of a?.length ? a : [r]) k.add(t.timeStamp, q(e.side(), t.clientX, t.clientY, O).y);
							if (q(e.side(), r.clientX, r.clientY, O), N({
								type: "move",
								time: r.timeStamp,
								x: O.x,
								y: O.y,
								scroll: V(r.target)
							}, r), !(i.phase !== "dragging" || w)) {
								w = !0, n.getSelection()?.removeAllRanges(), t.style.userSelect = "none";
								try {
									t.setPointerCapture(r.pointerId);
								} catch {}
							}
						}
						function K(e) {
							if (e.pointerId === S) {
								if (T && c(T)) return J(e, 0, D);
								J(e, e.type === "pointercancel" ? 0 : k.velocity(e.timeStamp));
							}
						}
						function J(r, a, o = null) {
							S = null, T = null, W.forEach((e) => e()), W = [], t.style.removeProperty("user-select");
							let s = r.timeStamp, c = e.config().snapPoints.findIndex((e) => e.id === o);
							o !== null && c >= 0 ? (i = x(i.extent, c), N({
								type: "snap-to",
								time: s,
								id: o,
								reason: "imperative"
							})) : N({
								type: "up",
								time: s,
								velocity: a
							}, r), w && l(n);
						}
						return {
							open(t, n) {
								g = null, E = t, I();
								let a = e.config().snapPoints.findIndex((e) => e.id === t);
								if (!n && a >= 0) return i = x(e.config().snapPoints[a].extent, a), M(i.extent), e.onRest(t);
								i = x(0, -1), M(e.closedExtent()), N({
									type: "snap-to",
									time: performance.now() + se,
									id: t,
									reason: "imperative"
								});
								let o = m;
								o && ce(r, (t) => {
									m === o && i.phase === "settling" && (o.startTime = t, i = {
										...i,
										startTime: t
									}, e.onMotionStart(t));
								});
							},
							close() {
								let e = g;
								g = "close", e || N({
									type: "close",
									time: performance.now()
								});
							},
							snapTo(e, t) {
								g !== "close" && (g = null, N({
									type: "snap-to",
									time: performance.now(),
									id: e,
									reason: t
								}));
							},
							nudge() {
								!g && !e.reducedMotion() && N({
									type: "nudge",
									time: performance.now()
								});
							},
							relayout(t, n) {
								let r = e.config().snapPoints;
								if (g || E === null || i.phase === "dragging" || i.phase === "pending") return M(a);
								let o = r.findIndex((e) => e.id === E), s = r.findIndex((e) => e.id === n), c = o >= 0 ? o : s >= 0 ? s : f(r.map((e) => e.extent), a), { id: l, extent: u } = r[c];
								if (i.phase === "idle" && (i = x(a, o), t || Math.abs(u - a) < .5)) return i = x(u, c), M(u), t ? (l !== E && P({
									type: "snap",
									id: l,
									reason: "content-resize"
								}, performance.now()), e.onRest(l)) : void 0;
								N({
									type: "snap-to",
									time: performance.now(),
									id: l,
									reason: "content-resize"
								});
							},
							target: () => g ? null : E,
							isMoving: () => i.phase !== "idle",
							destroy() {
								j = !0, I(), p && r.cancelAnimationFrame(p), A.forEach((e) => e()), W.forEach((e) => e()), C && e.onDragChange(!1);
								for (let e of [
									"translate",
									"user-select",
									"opacity"
								]) t.style.removeProperty(e);
							}
						};
					}(M);
					e.setAttribute("data-driver", C ? "scroll-snap" : "pointer"), N = !1;
					let F = new ResizeObserver(() => {
						on(!1);
					});
					F.observe(e), F.observe(i);
					let I = 0, K, X = null, lt = [
						function(e, t) {
							let n = e.ownerDocument.defaultView, r = n?.visualViewport;
							if (!n || !r) return () => {};
							let i = null, a = (r) => {
								let a = function(e, t, n) {
									let r = Math.max(0, t.layoutHeight - t.offsetTop - t.height);
									return Math.abs(t.height - t.layoutHeight) <= 1 && V.set(e, t.scale), t.scale > (V.get(e) ?? 1) + .01 ? 0 : Math.round(r);
								}(n, r, 0), o = i !== null && a !== i;
								i = a, o && t?.before(), e.style.setProperty("--keyboard-inset", `${a}px`), e.style.setProperty("--visual-viewport-height", `${Math.round(r.height)}px`), a > 0 ? e.setAttribute("data-keyboard", "") : e.removeAttribute("data-keyboard"), o && t?.after();
							}, o = W.get(n);
							a(o && o.layoutHeight - o.offsetTop - o.height <= 1 ? o : H(n, r));
							let s = function(e, t, n) {
								let { followers: r, stop: i } = U.get(t) ?? function(e, t) {
									let n = /* @__PURE__ */ new Set(), r = (r) => {
										let i = H(e, t);
										for (let e of n) e(i, r);
									};
									t.addEventListener("resize", r), t.addEventListener("scroll", r);
									let i = {
										followers: n,
										stop: () => {
											t.removeEventListener("resize", r), t.removeEventListener("scroll", r), U.delete(t);
										}
									};
									return U.set(t, i), i;
								}(e, t);
								return r.add(n), () => {
									r.delete(n) && !r.size && i();
								};
							}(n, r, a);
							return () => {
								s(), e.style.removeProperty("--keyboard-inset"), e.style.removeProperty("--visual-viewport-height"), e.removeAttribute("data-keyboard");
							};
						}(i, {
							before: () => I = e.getBoundingClientRect().top,
							after: function() {
								on(!0), Z();
								let t = s.visualViewport?.height;
								if (t === K) return;
								K = t, X?.cancel(), X = null;
								let n = I - e.getBoundingClientRect().top;
								Math.abs(n) < 1 || d?.matches || (X = i.animate({ translate: [`0 ${n}px`, "0 0"] }, un));
							}
						}),
						...r.preventEdgeSwipe() ? [o(a, "touchstart", function(e) {
							if (!e.cancelable) return;
							let t = e.touches[0];
							if (!t || t.clientX > ln && t.clientX < s.innerWidth - ln) return;
							let n = e.target;
							n && (i.contains(n) || r.backdrop()?.contains(n)) && e.preventDefault();
						}, {
							capture: !0,
							passive: !1
						})] : [],
						...n() ? [o(a, "touchend", function(t) {
							let n = t.target;
							(n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) && e.contains(n) && n !== a.activeElement && !P.isMoving() && t.cancelable && (t.preventDefault(), n.focus({ preventScroll: !0 }));
						}, {
							capture: !0,
							passive: !1
						})] : [],
						o(e, "focusin", function() {
							P.isMoving() ? ut = !0 : Z();
						})
					], ut = !1;
					function Z() {
						let t = a.activeElement;
						if (!(t instanceof HTMLElement) || !e.contains(t) || t === e) return;
						let n = ae(t, e, "bottom");
						if (!n) return;
						let r = s.visualViewport, i = Math.min(n.getBoundingClientRect().bottom, r ? r.offsetTop + r.height : s.innerHeight), { top: o, bottom: c } = t.getBoundingClientRect(), l = n.getBoundingClientRect().top, u = c + 16 > i ? c + 16 - i : o - 16 < l ? o - 16 - l : 0;
						u && n.scrollBy({
							top: u,
							behavior: d?.matches ? "instant" : "smooth"
						});
					}
					function on(e) {
						let t = !O;
						k() && !t && P.relayout(e, m[B(m, r.snapPoint())]?.id);
					}
					let $ = {
						element: e,
						parent: r.parent,
						open(e) {
							if (A) return;
							T = [];
							for (let e = r.parent(); e; e = e.parent()) T.push(e.element);
							k(), D(), r.themeColor() && (y ??= function(e, t) {
								let n = Array.from(e.querySelectorAll("meta[name=\"theme-color\"]")), r = n.map((e) => e.content), i = r.map((t) => (
								// node_modules/@ui-sdk/core/dist/foundation/popups/theme-color.js
								function(e) {
									let t = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(e);
									return t ? [
										t[1],
										t[2],
										t[3]
									].map(Number) : null;
								})(function(e, t) {
									let n = e.createElement("span");
									n.style.color = t, n.style.display = "none", e.body.append(n);
									let r = e.defaultView?.getComputedStyle(n).color ?? t;
									return n.remove(), r;
								}(e, t))), a = -1;
								return {
									write: function(e) {
										let o = Math.round(e * t * 100) / 100;
										o !== a && (a = o, n.forEach((e, t) => {
											let n = i[t];
											n && (e.content = o ? `rgb(${n.map((e) => Math.round(e * (1 - o))).join(" ")})` : r[t]);
										}));
									},
									restore: function() {
										n.forEach((e, t) => e.content = r[t]), a = -1;
									}
								};
							}(a, v.dim)), e && E.apply(J(p)), b?.();
							let t = r.backdrop();
							b = t && Y(t, { "will-change": "opacity" }), P.open(function(e) {
								let t = B(m, e);
								return m[t >= 0 ? t : 0]?.id;
							}(r.snapPoint()), e);
						},
						close: () => A || P.close(),
						snapTo(e, t) {
							let n = B(m, e);
							n >= 0 && m[n].id !== P.target() && P.snapTo(m[n].id, t);
						},
						nudge: () => P.nudge(),
						snapPoints: () => m,
						target: () => j(P.target()),
						isInteractiveAt: (e) => function(e, t, n) {
							let r = B(e, n), i = B(e, t);
							return r >= 0 && i >= 0 && i <= r;
						}(m, e, r.modalAbove()),
						refresh() {
							on(!1);
						},
						destroy() {
							A = !0, F.disconnect(), X?.cancel(), lt.forEach((e) => e()), P.destroy(), E.destroy(), b?.(), y?.restore(), w.forEach((e) => e()), e.removeAttribute("data-driver"), cn.delete(e);
						}
					};
					return $;
				}(e, {
					host: t,
					snapPoints: () => i.snapPoints ?? ["content"],
					snapPoint: () => s,
					backdrop: i.backdrop,
					hostBackdrop: p,
					dismissible: i.dismissible,
					onDismissAttempt: i.onDismissAttempt,
					parent: () => d?.(),
					onSnap: (e) => s = e,
					onDismiss(e) {
						r.requestClose("swipe", e), requestAnimationFrame(() => {
							let e = s ?? m.snapPoints()[0]?.value;
							a.active() && e !== void 0 && m.snapTo(e, "imperative");
						});
					}
				});
				$.set(a, () => m), i.onSheet?.(m);
				let h = o(e, "focusin", (e) => {
					let t = m.snapPoints().at(-1);
					t && m.snapPoints().length > 1 && e.target.matches("input, textarea") && m.snapTo(t.value, "imperative");
				}), g = p ? getComputedStyle(e).getPropertyValue("--sheet-backdrop") : "transparent";
				return g && t.style.setProperty("--sheet-backdrop", g), a.active() && m.open(r.opener() !== "initial"), {
					sheet: m,
					hide() {
						h(), $.delete(a), m.destroy(), i.onSheet?.(void 0), t.style.removeProperty("--sheet-backdrop");
					}
				};
			}(e, i, t, r, a);
			return s = d.sheet, () => {
				d.hide(), s = void 0;
			};
		},
		onClose: () => s?.close()
	});
}
export { e as prepareVariables, t as presentSheet };
