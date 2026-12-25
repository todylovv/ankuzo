import { a as Z, c as dn, f as n, g as r, h as i, n as a, r as o, s, u as c } from "./pointer-Bvc_HRXV.js";
// node_modules/@ui-sdk/core/dist/foundation/motion/handoff.js
function l(e) {
	return e.towardMore ? !e.atLargest && e.expandOnScroll ? "sheet" : "scroll" : e.scrollAtStart ? "sheet" : "scroll";
}
function u(e) {
	let { extent: t, velocity: n, candidates: r } = e;
	if (Math.abs(n) < e.minFlingVelocity) return d(r, t);
	let i = t + (
	// node_modules/@ui-sdk/core/dist/foundation/motion/projection.js
	function(e, t) {
		return e * t / (1 - t);
	})(n, e.rate), a = function(e, t, n) {
		if (n > 0) return e.findIndex((e) => e > t + .5);
		for (let n = e.length - 1; n >= 0; n--) if (e[n] < t - .5) return n;
		return -1;
	}(r, t, Math.sign(n)), o = d(r, i);
	return (n > 0 ? r[o] <= t + .5 : r[o] >= t - .5) && a !== -1 && (o = a), !e.skipSnapPoints && a !== -1 && (o = n > 0 ? Math.min(o, a) : Math.max(o, a)), o;
}
function d(e, t) {
	let n = 0;
	for (let r = 1; r < e.length; r++) Math.abs(e[r] - t) < Math.abs(e[n] - t) && (n = r);
	return n;
}
// node_modules/@ui-sdk/core/dist/foundation/motion/rubber-band.js
var f = .55;
function p(e, t, n = f) {
	return e <= 0 ? 0 : (1 - 1 / (e * n / t + 1)) * t;
}
function m(e, t, n = f) {
	return e <= 0 ? 0 : (1 / (1 - Math.min(e / t, .999999)) - 1) * t / n;
}
function h(e, t, n = f) {
	if (e <= 0) return 1;
	let r = e * n / t + 1;
	return n / (r * r);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/spring.js
function g(e, t, n, r) {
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
function _(e, { positionTolerance: t = .5, velocityTolerance: n = .02, step: r = 1, limit: i = 1e4 } = {}) {
	for (let a = 0; a <= i; a += r) if (Math.abs(e.position(a)) <= t && Math.abs(e.velocity(a)) <= n) return a;
	return i;
}
function ee(e, t, n, r, i = 1e3 / 120) {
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
function te(e, t, n) {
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
	let n = g(e.response, e.dampingRatio, e.from - e.to, e.velocity), r = Math.max(0, t - e.startTime);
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
				if (e > n) return n + m(e - n, i, r);
				let a = t.snapPoints[0].extent;
				return !t.dismissible && e < a ? a - m(a - e, i, r) : e;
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
		return o <= 0 ? 1 : h(m(o, r, n), r, n);
	}(e.extent, n), a = [0, ...F(n)], o = n.physics, s = {
		candidates: a,
		rate: o.projectionRate,
		minFlingVelocity: o.minFlingVelocity,
		skipSnapPoints: o.skipSnapPoints
	}, c = u({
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
	let d = e.anchorExtent + (e.anchorY - e.lastY), f = u({
		...s,
		extent: d,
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
	let r = d(F(n), t.extent), i = r === e.restingIndex ? [] : [{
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
	if (e > n) return n + p(e - n, i, r);
	if (t.dismissible) return Math.max(0, e);
	let a = t.snapPoints[0].extent;
	return e < a ? a - p(a - e, i, r) : e;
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
		if (t.scroll && l({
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
var U = /* @__PURE__ */ new WeakMap(), ne = /* @__PURE__ */ new WeakMap();
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-axis.js
function W(e, t) {
	return Z(e, e === "start" || e === "end" ? dn(t) : !1);
}
var G = (e) => e === "bottom" || e === "top", K = (e) => e === "bottom" || e === "right" ? 1 : -1;
function q(e, t, n, r) {
	let i = G(e);
	return r.y = (i ? n : t) * K(e), r.x = i ? t : n, r;
}
function re(e, t) {
	let n = `${Math.round(t * K(e) * 100) / 100}px`;
	return G(e) ? `0 ${n}` : `${n} 0`;
}
function ie(e, t, n) {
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
function ae(e, t, n) {
	if (G(t)) e.scrollTop += t === "bottom" ? n : -n;
	else {
		let r = t === "right" ? n : -n;
		e.scrollLeft += dn(e) ? -r : r;
	}
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-driver.js
var oe = 1e3;
function se(e, t) {
	e.requestAnimationFrame(() => e.requestAnimationFrame(t));
}
function J(e) {
	return e === "bottom" ? -120 : -32;
}
function ce(e, t) {
	let n = [];
	for (let r = 0; r < e.duration; r += 1e3 / 60) n.push(t(e.extentAt(r)));
	return n.push(t(e.extentAt(e.duration))), n;
}
function Y(e, t) {
	let n = Object.entries(t).map(([t, n]) => i(e, t, n));
	return () => n.forEach((e) => e());
}
// node_modules/@ui-sdk/core/dist/foundation/motion/curves.js
var le = (e) => Math.max(0, Math.min(1, e));
function ue(e, t, n = -1) {
	let r = n < 0 ? 0 : t[n], i = n < 0 ? t[0] : t[n + 1];
	return i === void 0 || i <= r ? +(e > r) : le((e - r) / (i - r));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-effects.js
var de = 1e3 / 60, et = [
	"--drawer-progress",
	"--drawer-dim",
	"--drawer-expand",
	"--drawer-stack"
], X = /* @__PURE__ */ new WeakSet();
function tt(e) {
	let t = e.defaultView?.CSS;
	if (!X.has(e) && t?.registerProperty) {
		X.add(e);
		for (let e of et) try {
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
	typeof document < "u" && !X.has(document) && n(() => tt(document));
}
var nt = () => typeof CSS < "u" && CSS.supports("animation-timing-function", "linear(0, 1)"), rt = (e) => Math.round(e * 1e4) / 1e4, it = { pseudoElement: "::backdrop" }, at = (e) => e;
function ot(e) {
	return e.startsWith("--") ? e : e.replace(/[A-Z]/g, (e) => `-${e.toLowerCase()}`);
}
// node_modules/@ui-sdk/core/dist/foundation/motion/velocity.js
var st = {
	horizon: 70,
	staleAfter: 40,
	maxSpeed: 8,
	capacity: 20
};
function ct(e, t, n = 0, r = e.length) {
	let i = r - n;
	if (i < 2) return 0;
	let a = e[r - 1];
	if (i < 4) return Q(e, t, n, r);
	let o = 0, s = 0, c = 0, l = 0, u = 0, d = 0, f = 0, p = 0;
	for (let i = n; i < r; i++) {
		let n = e[i] - a, r = t[i], m = n * n;
		o += 1, s += n, c += m, l += m * n, u += m * m, d += r, f += r * n, p += r * m;
	}
	let m = o * (c * u - l * l) - s * (s * u - l * c) + c * (s * l - c * c);
	return Math.abs(m) < 1e-9 ? Q(e, t, n, r) : (o * (f * u - l * p) - d * (s * u - l * c) + c * (s * p - f * c)) / m;
}
function Q(e, t, n, r) {
	let i = 0, a = 0, o = r - n;
	for (let s = n; s < r; s++) i += e[s] / o, a += t[s] / o;
	let s = 0, c = 0;
	for (let o = n; o < r; o++) {
		let n = e[o] - i;
		s += n * (t[o] - a), c += n * n;
	}
	return c > 0 ? s / c : 0;
}
function lt(e = {}) {
	let { horizon: t, staleAfter: n, maxSpeed: r, capacity: i } = {
		...st,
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
			let p = ct(s, c, 0, f);
			return Math.max(-r, Math.min(r, p));
		},
		reset: function() {
			l = 0, u = -1;
		}
	};
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-pointer.js
var ut = .998, dt = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), [data-drawer-no-drag]", 
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet-scroll-snap.js
en = 120, tn = 24;
function nn(e) {
	let t = e.ownerDocument.defaultView ?? window;
	return Array.from(e.querySelectorAll("*")).filter((e) => /auto|scroll/.test(t.getComputedStyle(e).overflowY));
}
// node_modules/@ui-sdk/core/dist/foundation/popups/sheet.js
var rn = "a[href], button, label, summary, [role=\"button\"], [role=\"link\"], [role=\"slider\"], [tabindex]:not([tabindex=\"-1\"])", an = (e) => !e.closest(rn), $ = () => {}, on = /* @__PURE__ */ new WeakSet(), sn = /* @__PURE__ */ new WeakMap(), cn = 24, ln = {
	duration: 250,
	easing: "cubic-bezier(0.38, 0.7, 0.125, 1)"
};
function un(e, t, n) {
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
function t(e, t, n) {
	if (n.drillIn) return function(e, t, n) {
		let r, a = t.bind(e, {
			...n,
			position: void 0,
			inline: !0,
			onShow() {
				let [t, a] = n.drillIn();
				return t && (r = function(e, t) {
					let n = [], r = (e) => {
						for (let a of Array.from(e.children)) t.includes(a) || (t.some((e) => e && a.contains(e)) ? r(a) : a instanceof HTMLElement && n.push(i(a, "display", "none")));
					};
					return r(e), () => n.forEach((e) => e());
				}(t, [e, a])), () => r?.();
			},
			onClose() {
				r?.(), r = i(e, "display", "none");
			}
		});
		return () => {
			a(), r?.();
		};
	}(e, t, n);
	let u = e.parentElement;
	if (!u) return;
	{
		let e = u.getAttribute("data-slot");
		e && r(u.ownerDocument, `ui-sdk-sheet-${e}`, `@layer ui-sdk { :where([data-slot="${e}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`);
	}
	let f;
	return t.bind(e, {
		...n,
		position: void 0,
		host: () => u,
		onShow(r) {
			let i = function(e, t, n, r, i) {
				let u = null, f = function(e) {
					for (let t = e.parent; t; t = t.parent) {
						let e = sn.get(t);
						if (e) return e;
					}
				}(i), p = !r.backdrop?.(), m = function(e, t) {
					let n = function(e) {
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
							canMouseDrag: an,
							onSnap: $,
							onRest: $,
							onDismissAttempt: $,
							onDragChange: $,
							onLayout: $,
							...function(e) {
								return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
							}(e)
						};
					}(t), { host: r } = n, i = e.ownerDocument, u = i.defaultView ?? window, f = u.matchMedia?.("(prefers-reduced-motion: reduce)"), p = W(n.side(), e), m = [], h = 0, v, y = R.ios, b, S, C = {
						snapPoints: [],
						dimension: 0,
						dismissible: !0,
						expandOnScroll: !0,
						physics: y,
						contentScroll: L
					}, w = p === "bottom" && function(e, t) {
						let n = t.driver();
						return n === "auto" ? t.modalAbove() === void 0 && t.expandOnScroll() && !!e.matchMedia?.("(hover: none) and (pointer: coarse)").matches : n === "scroll-snap";
					}(u, n);
					on.add(e);
					let T = [un(r, p, e), function(e) {
						return Y(e, {
							"pointer-events": "auto",
							"overscroll-behavior": "contain",
							"will-change": "translate"
						});
					}(e)], E = [], D = function(e) {
						tt(e.sheet.ownerDocument);
						let t = [1], n = -1, r = [], i = /* @__PURE__ */ new Map(), a = {
							dim: 0,
							progress: 0,
							expand: 0
						}, o;
						function s(e, r = a) {
							return r.dim = rt(ue(e, t, n)), r.progress = rt(function(e, t) {
								let n = t[t.length - 1];
								return n > 0 ? le(e / n) : 0;
							}(e, t)), r.expand = rt(function(e, t) {
								let n = t[t.length - 1], r = t.length > 1 ? t[t.length - 2] : 0;
								return n <= r ? +(e >= n) : le((e - r) / (n - r));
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
								...it,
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
							r || ((r = e.el.animate(at(e.keyframes), {
								duration: 1e3,
								fill: "both"
							})).pause(), i.set(e.el, r)), r.currentTime = t * 1e3, n && (r.commitStyles?.(), r.cancel(), i.delete(e.el));
						}
						function h(t) {
							if (c) return;
							if (_(), ee(), !nt()) return l(t.type === "settle" ? t.extentAt(t.duration) : 0, { rest: !0 });
							let n = function(e) {
								let t = {
									dim: [],
									progress: [],
									expand: []
								}, n = {
									dim: 0,
									progress: 0,
									expand: 0
								}, r = e.type === "settle" ? Math.max(2, Math.ceil(e.duration / de) + 1) : 61;
								for (let i = 0; i < r; i++) {
									let a = i / (r - 1);
									s(e.type === "settle" ? e.extentAt(Math.min(e.duration, i * de)) : e.extentAt(a), n), t.dim.push(n.dim), t.progress.push(n.progress), t.expand.push(n.expand);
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
										return `linear(${e.map(rt).join(", ")})`;
									}(a)
								});
								t.type === "settle" && (s.startTime = t.startTime), r.push(s);
							}, o = e.backdrop();
							o && a(o, { opacity: [0, 1] }, n.dim), e.dimmed && a(e.dimmed, { opacity: [0, 1] }, n.dim, it), g(e.sheet, n, a), e.ancestors().forEach((e, t) => a(e, { "--drawer-stack": [t, t + 1] }, n.progress));
							for (let t of e.outlets()) g(t.el, n, a), t.keyframes && a(t.el, at(t.keyframes), n.expand);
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
									t.el.style.setProperty(ot(e), String(i));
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
								for (let t of et.slice(0, 3)) e.sheet.style.removeProperty(t);
								for (let t of e.outlets()) {
									for (let e of et.slice(0, 3)) t.el.style.removeProperty(e);
									for (let e of Object.keys(t.keyframes ?? {})) t.el.style.removeProperty(ot(e));
								}
							}
						};
					}({
						sheet: e,
						backdrop: n.backdrop,
						dimmed: n.hostBackdrop ? r : void 0,
						outlets: n.outlets,
						ancestors: () => E,
						themeColor: (e) => b?.write(e)
					});
					function O() {
						let e = n.physics();
						return e !== v && (v = e, y = e ? {
							...R.ios,
							...e
						} : R.ios), C.physics = y, C.dismissible = n.dismissible(), C.expandOnScroll = n.expandOnScroll(), C;
					}
					let k = !1;
					function A() {
						k = !0;
						let t = W(n.side(), e);
						t !== p && (p = t, T[0](), T[0] = un(r, p, e));
						let a = (G(p) ? r.clientHeight : r.clientWidth) - (w ? 120 : 0);
						X ??= u.visualViewport?.height, h = function(e, t) {
							return G(t) ? e.offsetHeight : e.offsetWidth;
						}(e, p);
						let o = parseFloat(u.getComputedStyle(i.documentElement).fontSize) || 16, s = function(e, t) {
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
						}(n.snapPoints(), {
							container: a,
							content: h,
							rootFontSize: o
						});
						s.length || s.push({
							id: "content",
							value: "content",
							extent: h,
							ids: ["content"]
						});
						let c = a !== C.dimension || s.length !== m.length || s.some((e, t) => e.id !== m[t].id || Math.abs(e.extent - m[t].extent) >= .5);
						return m = s, C.dimension = a, C.snapPoints = m.map(({ id: e, extent: t }) => ({
							id: e,
							extent: t
						})), D.configure({
							snapExtents: C.snapPoints.map((e) => e.extent),
							undimmedIndex: B(m, n.modalAbove())
						}), c && function() {
							if (!P) return n.onLayout({
								side: p,
								snapPoints: m
							});
							queueMicrotask(() => j || n.onLayout({
								side: p,
								snapPoints: m
							}));
						}(), c;
					}
					let j = !1, M = (e) => e === null ? null : m.find((t) => t.id === e)?.value ?? null, N = {
						sheet: e,
						host: r,
						side: () => p,
						config: O,
						size: () => h,
						closedExtent: () => J(p),
						reducedMotion: () => !!f?.matches,
						owns: (t) => function(e) {
							for (let t = e instanceof Element ? e : null; t;) {
								if (on.has(t)) return t;
								let e = t.getRootNode();
								t = t.parentElement ?? (e instanceof ShadowRoot ? e.host : null);
							}
							return null;
						}(t) === e,
						canMouseDrag: n.canMouseDrag,
						onSnap: (e, t, r) => {
							let i = M(e);
							i !== null && n.onSnap(i, t, r);
						},
						onRest(e) {
							if (j) return;
							let t = m.find((t) => t.id === e);
							D.apply(t?.extent ?? J(p), { rest: !0 }), n.onRest(M(e)), ct && e !== null && Q(), ct = !1;
						},
						onDismiss: n.onDismiss,
						onDismissAttempt: n.onDismissAttempt,
						onDragChange: n.onDragChange,
						isInteractive: (e) => sn.isInteractiveAt(M(e)),
						onFrame: (e) => j || D.apply(e),
						onMotion: (e) => j || D.play(e),
						onMotionStart: (e) => j || D.sync(e)
					}, P = !0;
					O();
					let F = w ? function(e) {
						let { sheet: t, host: n } = e, r = t.ownerDocument, i = r.defaultView ?? window, a = x(0, -1), o = 0, s = [], l = null, u = !1, f = !1, p = !1, m = null, h = 0, v = 0, y = null, b = /* @__PURE__ */ new Map(), S = null, C = Y(n, {
							inset: "0 0 calc(var(--keyboard-inset, 0px) - 120px) 0",
							display: "block",
							"overflow-y": "scroll",
							"overflow-x": "hidden",
							"scroll-snap-type": "y mandatory",
							"scrollbar-width": "none",
							"overscroll-behavior": "contain",
							"pointer-events": "auto"
						}), w = Y(t, {
							position: "absolute",
							left: "0",
							right: "0"
						}), T = "onscrollend" in n, E = i.ScrollTimeline, D = [
							c(n, "scroll", function() {
								l || m || (S && u && Math.abs(n.scrollTop - S.offsetTop) > 1 && R(), u && !p && I(!0), E || (v ||= i.requestAnimationFrame(P)), i.clearTimeout(h), !T && !u && (h = i.setTimeout(L, en)));
							}, { passive: !0 }),
							...T ? [c(n, "scrollend", L)] : [],
							c(n, "touchstart", () => {
								u = !0, f = !1, l && !m && function() {
									if (!l) return;
									let e = Math.max(0, l.extentAt(performance.now() - l.startTime) - o);
									B(), S = N(e, "start"), n.append(S), n.scrollTop = e, P(), H();
								}();
							}, { passive: !0 }),
							c(n, "touchend", F, { passive: !0 }),
							c(n, "touchcancel", F, { passive: !0 })
						], O = new IntersectionObserver(function(t) {
							t[t.length - 1].isIntersecting || l || m || y === null || !e.config().dismissible || (m = "swipe", y = null, e.onDismiss());
						}, {
							root: n,
							rootMargin: "0px 0px -1px 0px",
							threshold: 0
						});
						O.observe(t);
						let k = () => e.config().snapPoints.at(-1)?.extent ?? 0, A = () => k() + tn - o, j = () => Math.min(n.scrollTop + o, k());
						function M() {
							let r = e.config();
							o = r.dismissible ? -120 : r.snapPoints[0].extent, t.style.top = `${e.config().dimension - o}px`;
							for (let e of s) e.remove();
							let i = r.snapPoints.map((e) => e.extent);
							s = (r.dismissible ? [o, ...i] : i).map((e) => N(e - o, "start")), s.push(N(A() + n.clientHeight - 1, "none")), n.append(...s);
							for (let e of b.keys()) t.contains(e) || b.delete(e);
							for (let e of nn(t)) b.has(e) || b.set(e, [e.style.getPropertyValue("overflow-y"), e.style.getPropertyPriority("overflow-y")]);
						}
						function N(e, t) {
							let n = r.createElement("div");
							return n.setAttribute("aria-hidden", "true"), n.style.cssText = `position:absolute;left:0;width:1px;height:1px;top:${e}px;scroll-snap-align:${t};pointer-events:none`, n;
						}
						function P() {
							v = 0, e.onFrame(j());
						}
						function F() {
							if (u = !1, I(!1), S) {
								R();
								let t = e.config().snapPoints;
								return U(t[d(t.map((e) => e.extent), j())].id, "swipe");
							}
							!e.config().dismissible && n.scrollTop < -2 && e.onDismissAttempt(), (f || !T) && (h = i.setTimeout(L, en)), f = !1;
						}
						function I(t) {
							p !== t && (p = t, e.onDragChange(t));
						}
						function L() {
							if (u) {
								f = !0;
								return;
							}
							if (l || m) return;
							let t = e.config(), n = te(a, {
								type: "rest",
								extent: j()
							}, t);
							a = n.state;
							for (let t of n.effects) t.type === "snap" && (y = t.id, e.onSnap(t.id, t.reason));
							a.restingIndex >= 0 && V(t.snapPoints[a.restingIndex].id);
						}
						function R() {
							S?.remove(), S = null;
						}
						function z(r, i, a, s) {
							B();
							let c = e.config().physics, u = g(c.response, c.dampingRatio, i - r, 0), d = Math.max(1, _(u)), f = Math.max(o, r);
							n.scrollTop = f - o;
							let p = (e) => r + u.position(Math.max(0, e)), m = Math.abs(r - i) < .5, h = !m && !nt(), v = t.animate({ translate: h ? ce({
								duration: d,
								extentAt: p
							}, (e) => `0 ${f - e}px`) : [`0 ${f - i}px`, `0 ${f - r}px`] }, {
								duration: d,
								easing: m || h ? "linear" : ee(u, i, r, d),
								fill: "both"
							});
							v.startTime = a, l = {
								animation: v,
								to: r,
								extentAt: p,
								startTime: a
							}, e.onMotion({
								type: "settle",
								extentAt: p,
								startTime: a,
								duration: d
							}), v.onfinish = () => {
								l?.animation === v && (l = null, s(), v.cancel());
							};
						}
						function B() {
							l?.animation.cancel(), l = null;
						}
						function V(t) {
							let r = e.config(), i = r.snapPoints.findIndex((e) => e.id === t);
							a = x(r.snapPoints[i].extent, i), y = t, n.style.pointerEvents = e.isInteractive(t) ? "none" : "auto";
							let o = i === r.snapPoints.length - 1;
							for (let [e, [t, n]] of b) o ? e.style.setProperty("overflow-y", t, n) : e.style.overflowY = "hidden";
							e.onRest(t), H();
						}
						function H() {
							if (!E) return;
							let t = A(), r = new E({
								source: n,
								axis: "block"
							});
							e.onMotion({
								type: "timeline",
								timeline: r,
								extentAt: (e) => Math.min(k(), e * t + o)
							});
						}
						function U(t, n) {
							let r = e.config().snapPoints.find((e) => e.id === t);
							if (!r || m === "close") return;
							m = null, t !== y && (y = t, e.onSnap(t, n));
							let i = l ? l.extentAt(performance.now() - l.startTime) : j();
							z(r.extent, i, performance.now(), () => V(t));
						}
						return {
							open(t, r) {
								m = null, y = t, M();
								let a = e.config().snapPoints.find((e) => e.id === t);
								if (!a) return;
								if (!r) return n.scrollTop = a.extent - o, V(t);
								z(a.extent, -120, performance.now() + oe, () => V(t));
								let s = l;
								se(i, (t) => {
									s && l === s && (s.animation.startTime = t, s.startTime = t, e.onMotionStart(t));
								});
							},
							close() {
								let t = m;
								m = "close", t || (y = null, z(-120, l ? l.extentAt(performance.now() - l.startTime) : j(), performance.now(), () => e.onRest(null)));
							},
							snapTo: U,
							nudge() {
								if (m || e.reducedMotion() || y === null) return;
								let t = e.config().snapPoints.find((e) => e.id === y);
								t && z(t.extent, t.extent - 20, performance.now(), () => V(t.id));
							},
							relayout(t, r) {
								if (m || u) return;
								let i = e.config().snapPoints, a = i.findIndex((e) => e.id === y), s = i.findIndex((e) => e.id === r), c = a >= 0 ? a : s >= 0 ? s : d(i.map((e) => e.extent), j()), f = o;
								M();
								let p = i[c];
								if (p.id !== y && (y = p.id, e.onSnap(p.id, "content-resize")), l) {
									let e = l, t = performance.now();
									(e.to !== p.extent || o !== f) && (z(p.extent, e.extentAt(t - e.startTime), Math.max(t, e.startTime), () => V(p.id)), l = Object.assign(e, l));
								} else n.scrollTop = p.extent - o, V(p.id);
							},
							target: () => m ? null : y,
							isMoving: () => !!l || p,
							destroy() {
								B(), R(), i.clearTimeout(h), v && i.cancelAnimationFrame(v), O.disconnect(), D.forEach((e) => e());
								for (let e of s) e.remove();
								for (let [e, [t, n]] of b) e.style.setProperty("overflow-y", t, n);
								p && e.onDragChange(!1), t.style.removeProperty("top"), w(), C();
							}
						};
					}(N) : function(e) {
						let { sheet: t } = e, n = t.ownerDocument, r = n.defaultView ?? window, i = x(0, -1), s = 0, u = null, f = 0, p = 0, m = null, h = null, v = null, y = null, b = null, S = null, C = null, w = !1, T = !1, E = null, D = null, O = null, k = {
							x: 0,
							y: 0
						}, A = lt({ horizon: e.config().physics.velocityHorizon }), j = [
							c(n, "touchstart", function(t) {
								let n = E !== null && a(E);
								if (E = null, S || t.touches.length > 1 || v || n || !e.owns(t.target) || V(t.target)) return;
								let r = t.changedTouches[0];
								S = {
									id: r.identifier,
									originX: r.clientX,
									originY: r.clientY
								}, y = null, A.reset(), q(e.side(), r.clientX, r.clientY, k), A.add(t.timeStamp, k.y), P({
									type: "down",
									time: t.timeStamp,
									x: k.x,
									y: k.y,
									pointer: "touch"
								}, t);
							}, {
								capture: !0,
								passive: !0
							}),
							c(n, "touchmove", function(t) {
								let n = ne(t.changedTouches);
								if (!n) return;
								q(e.side(), n.clientX, n.clientY, k), A.add(t.timeStamp, k.y);
								let r = i.phase === "dragging", a = H(t.target);
								if (P({
									type: "move",
									time: t.timeStamp,
									x: k.x,
									y: k.y,
									scroll: a
								}, t), i.phase === "pending") return function(t, n, r) {
									if (!t.cancelable || !S) return;
									let i = q(e.side(), S.originX, S.originY, {
										x: 0,
										y: 0
									});
									if (Math.abs(k.y - i.y) < Math.abs(k.x - i.x)) return;
									let a = e.config().snapPoints.at(-1)?.extent ?? 0;
									(r ? l({
										towardMore: k.y < i.y,
										scrollAtStart: r.atStart,
										atLargest: s >= a - .5,
										expandOnScroll: e.config().expandOnScroll
									}) : "sheet") === "sheet" && t.preventDefault();
								}(t, n, a);
								i.phase === "dragging" && (t.cancelable ? t.preventDefault() : !r && b && (b.style.overscrollBehavior = "none"));
							}, {
								capture: !0,
								passive: !1
							}),
							c(n, "touchend", U, {
								capture: !0,
								passive: !0
							}),
							c(n, "touchcancel", U, {
								capture: !0,
								passive: !0
							}),
							c(t, "pointerdown", function(t) {
								if (E = t, t.pointerType === "touch" || t.button !== 0 || C !== null || v) return;
								let r = t.target;
								if (!e.owns(r) || V(r) || !(r instanceof Element) || !e.canMouseDrag(r)) return;
								C = t.pointerId, T = !1, O = i.phase === "settling" && i.targetIndex >= 0 ? D : null, y = null, A.reset(), q(e.side(), t.clientX, t.clientY, k), A.add(t.timeStamp, k.y), W = [
									c(n, "pointermove", K, { capture: !0 }),
									c(n, "pointerup", J, { capture: !0 }),
									c(n, "pointercancel", J, { capture: !0 })
								];
								let a = t.pointerType === "pen" ? "pen" : "mouse";
								P({
									type: "down",
									time: t.timeStamp,
									x: k.x,
									y: k.y,
									pointer: a
								}, t);
							})
						], M = !1;
						function N(n) {
							M || (t.style.translate = re(e.side(), e.size() - n), s = n);
						}
						function P(t, n) {
							if (M) return;
							let r = te(i, t, e.config());
							i = r.state;
							let a = "time" in t ? t.time : performance.now();
							for (let e of r.effects) F(e, a, n);
							let o = i.phase === "dragging";
							o !== w && (w = o, e.onDragChange(w));
						}
						function F(t, n, r) {
							switch (t.type) {
								case "move":
									m ? (L(), N(t.extent), e.onFrame(t.extent)) : (u = t.extent, z());
									return;
								case "settle": return I(t, n);
								case "scroll": return f += t.delta, z();
								case "fling-scroll": return b && (y = {
									velocity: t.velocity,
									startTime: n,
									startScroll: 0,
									area: b
								}), z();
								case "snap": return D = t.id, e.onSnap(t.id, t.reason, r);
								case "dismiss": return t.reason === "swipe" ? (v = "swipe", e.onDismiss(r)) : void 0;
								case "attempt-dismiss": return e.onDismissAttempt(r);
							}
						}
						function I(n, r) {
							L(), u = null;
							let i = e.closedExtent(), a = n.from <= 0 ? i : n.from, o = n.to <= 0 ? i : n.to, s = e.reducedMotion() && (a === i || o === i), c = e.reducedMotion() ? function(e, t, n) {
								let r = n ? 150 : 200;
								return {
									duration: r,
									easing: "cubic-bezier(0.33, 1, 0.68, 1)",
									extentAt: (n) => e + (t - e) * ((e) => 1 - (1 - e) ** 3)(Math.min(1, n / r))
								};
							}(a, o, s) : function(e, t, n) {
								let r = g(n.response, n.dampingRatio, e - t, n.velocity), i = _(r);
								return {
									duration: i,
									easing: ee(r, e, t, i),
									extentAt: (e) => t + r.position(e)
								};
							}(a, o, n);
							if (N(s ? Math.max(o, 0) : o), Math.abs(o - a) < .5 && n.velocity === 0 || c.duration === 0) return R();
							let l = e.size(), d = e.side();
							m = s ? t.animate({ opacity: a === i ? [0, 1] : [1, 0] }, {
								duration: c.duration,
								fill: "both"
							}) : Math.abs(o - a) < 1 || !nt() ? t.animate({ translate: ce(c, (e) => re(d, l - e)) }, {
								duration: c.duration,
								fill: "backwards"
							}) : t.animate({ translate: [re(d, l - a), re(d, l - o)] }, {
								duration: c.duration,
								easing: c.easing,
								fill: "backwards"
							}), s && (h = m);
							let f = m;
							m.onfinish = () => {
								m === f && R();
							}, m.startTime = r, e.onMotion({
								type: "settle",
								extentAt: c.extentAt,
								startTime: r,
								duration: c.duration
							});
						}
						function L() {
							m?.cancel(), m = null, h &&= (h.cancel(), null);
						}
						function R() {
							if (L(), P({ type: "settled" }), i.phase === "idle") {
								if (i.restingIndex < 0) return v = null, D = null, e.onRest(null);
								D = e.config().snapPoints[i.restingIndex].id, e.onRest(D);
							}
						}
						function z() {
							p ||= r.requestAnimationFrame(B);
						}
						function B(t) {
							p = 0, f && b && (ae(b, e.side(), f), f = 0), y && function(t) {
								if (!y) return;
								let n = Math.max(0, t - y.startTime), r = y.velocity * (ut ** n - 1) / Math.log(ut);
								ae(y.area, e.side(), r - y.startScroll), y.startScroll = r, Math.abs(y.velocity * ut ** n) < .01 ? y = null : z();
							}(t), u !== null && (N(u), u = null, e.onFrame(s));
						}
						function V(e) {
							return e instanceof Element && e.closest(dt) !== null;
						}
						function H(n) {
							let r = function(e, t, n) {
								let r = ie(e, t, n);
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
										let n = e.scrollWidth - e.clientWidth, r = Math.abs(e.scrollLeft), i = dn(e) ? n - r : r;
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
							return b = r?.area ?? null, r && {
								atStart: r.atStart,
								atEnd: r.atEnd
							};
						}
						function U(e) {
							if (!ne(e.changedTouches)) return;
							S = null, b && b.style.removeProperty("overscroll-behavior");
							let t = e.type === "touchcancel" ? 0 : A.velocity(e.timeStamp);
							P({
								type: "up",
								time: e.timeStamp,
								velocity: t
							}, e);
						}
						function ne(e) {
							if (!S) return null;
							for (let t = 0; t < e.length; t++) if (e[t].identifier === S.id) return e[t];
							return null;
						}
						let W = [];
						function K(r) {
							if (r.pointerId !== C) return;
							if (E && a(E)) return Y(r, 0, O);
							let o = r.getCoalescedEvents?.();
							for (let t of o?.length ? o : [r]) A.add(t.timeStamp, q(e.side(), t.clientX, t.clientY, k).y);
							if (q(e.side(), r.clientX, r.clientY, k), P({
								type: "move",
								time: r.timeStamp,
								x: k.x,
								y: k.y,
								scroll: H(r.target)
							}, r), !(i.phase !== "dragging" || T)) {
								T = !0, n.getSelection()?.removeAllRanges(), t.style.userSelect = "none";
								try {
									t.setPointerCapture(r.pointerId);
								} catch {}
							}
						}
						function J(e) {
							if (e.pointerId === C) {
								if (E && a(E)) return Y(e, 0, O);
								Y(e, e.type === "pointercancel" ? 0 : A.velocity(e.timeStamp));
							}
						}
						function Y(r, a, s = null) {
							C = null, E = null, W.forEach((e) => e()), W = [], t.style.removeProperty("user-select");
							let c = r.timeStamp, l = e.config().snapPoints.findIndex((e) => e.id === s);
							s !== null && l >= 0 ? (i = x(i.extent, l), P({
								type: "snap-to",
								time: c,
								id: s,
								reason: "imperative"
							})) : P({
								type: "up",
								time: c,
								velocity: a
							}, r), T && o(n);
						}
						return {
							open(t, n) {
								v = null, D = t, L();
								let a = e.config().snapPoints.findIndex((e) => e.id === t);
								if (!n && a >= 0) return i = x(e.config().snapPoints[a].extent, a), N(i.extent), e.onRest(t);
								i = x(0, -1), N(e.closedExtent()), P({
									type: "snap-to",
									time: performance.now() + oe,
									id: t,
									reason: "imperative"
								});
								let o = m;
								o && se(r, (t) => {
									m === o && i.phase === "settling" && (o.startTime = t, i = {
										...i,
										startTime: t
									}, e.onMotionStart(t));
								});
							},
							close() {
								let e = v;
								v = "close", e || P({
									type: "close",
									time: performance.now()
								});
							},
							snapTo(e, t) {
								v !== "close" && (v = null, P({
									type: "snap-to",
									time: performance.now(),
									id: e,
									reason: t
								}));
							},
							nudge() {
								!v && !e.reducedMotion() && P({
									type: "nudge",
									time: performance.now()
								});
							},
							relayout(t, n) {
								let r = e.config().snapPoints;
								if (v || D === null || i.phase === "dragging" || i.phase === "pending") return N(s);
								let a = r.findIndex((e) => e.id === D), o = r.findIndex((e) => e.id === n), c = a >= 0 ? a : o >= 0 ? o : d(r.map((e) => e.extent), s), { id: l, extent: u } = r[c];
								if (i.phase === "idle" && (i = x(s, a), t || Math.abs(u - s) < .5)) return i = x(u, c), N(u), t ? (l !== D && F({
									type: "snap",
									id: l,
									reason: "content-resize"
								}, performance.now()), e.onRest(l)) : void 0;
								P({
									type: "snap-to",
									time: performance.now(),
									id: l,
									reason: "content-resize"
								});
							},
							target: () => v ? null : D,
							isMoving: () => i.phase !== "idle",
							destroy() {
								M = !0, L(), p && r.cancelAnimationFrame(p), j.forEach((e) => e()), W.forEach((e) => e()), w && e.onDragChange(!1);
								for (let e of [
									"translate",
									"user-select",
									"opacity"
								]) t.style.removeProperty(e);
							}
						};
					}(N);
					e.setAttribute("data-driver", w ? "scroll-snap" : "pointer"), P = !1;
					let I = new ResizeObserver(() => {
						rn(!1);
					});
					I.observe(e), I.observe(r);
					let K = 0, X, Z = null, st = [
						function(e, t) {
							let n = e.ownerDocument.defaultView, r = n?.visualViewport;
							if (!n || !r) return () => {};
							let i = null, a = (r) => {
								let a = function(e, t, n) {
									let r = Math.max(0, t.layoutHeight - t.offsetTop - t.height);
									return Math.abs(t.height - t.layoutHeight) <= 1 && V.set(e, t.scale), t.scale > (V.get(e) ?? 1) + .01 ? 0 : Math.round(r);
								}(n, r, 0), o = i !== null && a !== i;
								i = a, o && t?.before(), e.style.setProperty("--keyboard-inset", `${a}px`), e.style.setProperty("--visual-viewport-height", `${Math.round(r.height)}px`), a > 0 ? e.setAttribute("data-keyboard", "") : e.removeAttribute("data-keyboard"), o && t?.after();
							}, o = ne.get(n);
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
						}(r, {
							before: () => K = e.getBoundingClientRect().top,
							after: function() {
								rn(!0), Q();
								let t = u.visualViewport?.height;
								if (t === X) return;
								X = t, Z?.cancel(), Z = null;
								let n = K - e.getBoundingClientRect().top;
								Math.abs(n) < 1 || f?.matches || (Z = r.animate({ translate: [`0 ${n}px`, "0 0"] }, ln));
							}
						}),
						...n.preventEdgeSwipe() ? [c(i, "touchstart", function(e) {
							if (!e.cancelable) return;
							let t = e.touches[0];
							if (!t || t.clientX > cn && t.clientX < u.innerWidth - cn) return;
							let i = e.target;
							i && (r.contains(i) || n.backdrop()?.contains(i)) && e.preventDefault();
						}, {
							capture: !0,
							passive: !1
						})] : [],
						...s() ? [c(i, "touchend", function(t) {
							let n = t.target;
							(n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) && e.contains(n) && n !== i.activeElement && !F.isMoving() && t.cancelable && (t.preventDefault(), n.focus({ preventScroll: !0 }));
						}, {
							capture: !0,
							passive: !1
						})] : [],
						c(e, "focusin", function() {
							F.isMoving() ? ct = !0 : Q();
						})
					], ct = !1;
					function Q() {
						let t = i.activeElement;
						if (!(t instanceof HTMLElement) || !e.contains(t) || t === e) return;
						let n = ie(t, e, "bottom");
						if (!n) return;
						let r = u.visualViewport, a = Math.min(n.getBoundingClientRect().bottom, r ? r.offsetTop + r.height : u.innerHeight), { top: o, bottom: s } = t.getBoundingClientRect(), c = n.getBoundingClientRect().top, l = s + 16 > a ? s + 16 - a : o - 16 < c ? o - 16 - c : 0;
						l && n.scrollBy({
							top: l,
							behavior: f?.matches ? "instant" : "smooth"
						});
					}
					function rn(e) {
						let t = !k;
						A() && !t && F.relayout(e, m[B(m, n.snapPoint())]?.id);
					}
					let sn = {
						element: e,
						parent: n.parent,
						open(e) {
							if (j) return;
							E = [];
							for (let e = n.parent(); e; e = e.parent()) E.push(e.element);
							A(), O(), n.themeColor() && (b ??= function(e, t) {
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
							}(i, y.dim)), e && D.apply(J(p)), S?.();
							let t = n.backdrop();
							S = t && Y(t, { "will-change": "opacity" }), F.open(function(e) {
								let t = B(m, e);
								return m[t >= 0 ? t : 0]?.id;
							}(n.snapPoint()), e);
						},
						close: () => j || F.close(),
						snapTo(e, t) {
							let n = B(m, e);
							n >= 0 && m[n].id !== F.target() && F.snapTo(m[n].id, t);
						},
						nudge: () => F.nudge(),
						snapPoints: () => m,
						target: () => M(F.target()),
						isInteractiveAt: (e) => function(e, t, n) {
							let r = B(e, n), i = B(e, t);
							return r >= 0 && i >= 0 && i <= r;
						}(m, e, n.modalAbove()),
						refresh() {
							rn(!1);
						},
						destroy() {
							j = !0, I.disconnect(), Z?.cancel(), st.forEach((e) => e()), F.destroy(), D.destroy(), S?.(), b?.restore(), T.forEach((e) => e()), e.removeAttribute("data-driver"), on.delete(e);
						}
					};
					return sn;
				}(e, {
					host: t,
					snapPoints: () => r.snapPoints ?? ["content"],
					snapPoint: () => u,
					backdrop: r.backdrop,
					hostBackdrop: p,
					dismissible: r.dismissible,
					onDismissAttempt: r.onDismissAttempt,
					parent: () => f?.(),
					onSnap: (e) => u = e,
					onDismiss(e) {
						n.requestClose("swipe", e), requestAnimationFrame(() => {
							let e = u ?? m.snapPoints()[0]?.value;
							i.active() && e !== void 0 && m.snapTo(e, "imperative");
						});
					}
				});
				sn.set(i, () => m), r.onSheet?.(m);
				let h = c(e, "focusin", (e) => {
					let t = m.snapPoints().at(-1);
					t && m.snapPoints().length > 1 && e.target.matches("input, textarea") && m.snapTo(t.value, "imperative");
				}), v = p ? getComputedStyle(e).getPropertyValue("--sheet-backdrop") : "transparent";
				return v && t.style.setProperty("--sheet-backdrop", v), i.active() && m.open(n.opener() !== "initial"), {
					sheet: m,
					hide() {
						h(), sn.delete(i), m.destroy(), r.onSheet?.(void 0), t.style.removeProperty("--sheet-backdrop");
					}
				};
			}(e, u, t, n, r);
			return f = i.sheet, () => {
				i.hide(), f = void 0;
			};
		},
		onClose: () => f?.close()
	});
}
export { e as prepareVariables, t as presentSheet };
