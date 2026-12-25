// node_modules/@ui-sdk/core/dist/foundation/platform/style.js
function e(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	e.style.setProperty(t, n);
	let a = e.style.getPropertyValue(t);
	return () => {
		e.style.getPropertyValue(t) === a && (r ? e.style.setProperty(t, r, i) : e.style.removeProperty(t));
	};
}
var t = /* @__PURE__ */ new Set();
function n(e) {
	if (typeof CSS < "u" && CSS.registerProperty) {
		for (let n of e) if (!t.has(n)) {
			t.add(n);
			try {
				CSS.registerProperty({
					name: n,
					syntax: "*",
					inherits: !1
				});
			} catch {}
		}
	}
}
var r = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new WeakMap();
function a(e) {
	if (i.has(e)) return i.get(e);
	let t;
	for (let n = e; n && !t; n = n.defaultView?.frameElement?.ownerDocument) t = n.head?.querySelector("meta[property=\"csp-nonce\"]");
	let n = t ? t.nonce || t.getAttribute("nonce") || "" : null;
	return i.set(e, n), n;
}
function o(e, t, n) {
	if (!e.head) return;
	let i = e.defaultView;
	a(e) === "" && i && "adoptedStyleSheets" in e ? function(e, t, n, i) {
		let a = r().get(e);
		a || r().set(e, a = /* @__PURE__ */ new Map());
		let o = a.get(n);
		o || a.set(n, o = {
			sheet: new t.CSSStyleSheet(),
			css: ""
		}), o.css !== i && (o.sheet.replaceSync(i), o.css = i), e.adoptedStyleSheets.includes(o.sheet) || (e.adoptedStyleSheets = [...e.adoptedStyleSheets, o.sheet]);
	}(e, i, t, n) : function(e, t, n) {
		let r = e.getElementById(t);
		if (r) {
			if (s.get(r) === n) return;
			r.textContent !== n && (r.textContent = n), s.set(r, n);
			return;
		}
		let i = e.createElement("style");
		i.id = t;
		let o = a(e);
		o && (i.nonce = o), i.textContent = n, s.set(i, n);
		let c = e.head.querySelectorAll(":scope > style[id^=\"ui-sdk-\"]");
		c.length ? c[c.length - 1].after(i) : e.head.prepend(i);
	}(e, t, n);
}
var s = /* @__PURE__ */ new WeakMap();
function c(e) {
	o(e, "ui-sdk-hidden", "@layer ui-sdk { :where([data-slot][hidden]:not([hidden=\"until-found\"])) { display: none !important } }");
}
var l;
function u(e) {
	typeof window < "u" && (performance.getEntriesByType("paint").length ? l ? l.push(e) : (l = [e], (window.requestIdleCallback ?? setTimeout)(() => {
		let e = l;
		l = void 0, e.forEach((e) => e());
	})) : e());
}
function d(e) {
	let t, n = requestAnimationFrame(() => {
		t = setTimeout(e);
	});
	return () => {
		cancelAnimationFrame(n), clearTimeout(t);
	};
}
// node_modules/@ui-sdk/core/dist/foundation/kernel/events.js
function f(e, t, n, r) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
function p(e) {
	let t = "nativeEvent" in e ? e.nativeEvent : e;
	return t.isComposing === !0 || t.keyCode === 229;
}
// node_modules/@ui-sdk/core/dist/foundation/platform/env.js
var m = typeof window < "u" && typeof document < "u";
function h() {
	return m && (/iP(hone|ad|od)/.test(navigator.platform) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function g(e) {
	return !!e && m && getComputedStyle(e).direction === "rtl";
}
// node_modules/@ui-sdk/core/dist/foundation/platform/sides.js
function _(e, t = !1) {
	return e === "start" ? t ? "right" : "left" : e === "end" ? t ? "left" : "right" : e;
}
var v = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
}, y = /* @__PURE__ */ new WeakSet(), b = (e) => y.has(e), x = (e) => !e.isPrimary && e.pointerType !== "mouse" && e.pointerType !== "";
function S(e) {
	let t;
	e?.(() => t?.cancel());
	let n = {
		accepts(e) {
			return e.button !== 0 || x(e) || e.defaultPrevented ? !1 : (t && t.down !== e && t.down.pointerType === e.pointerType && t.cancel(), !t);
		},
		start(e, n, r) {
			let i = () => {
				t === s && (t = void 0);
			}, a = r.onStart, o = (
			// node_modules/@ui-sdk/core/dist/foundation/drag-and-drop/pointer.js
			function(e, t, n) {
				y.add(t);
				let r = e.ownerDocument.defaultView ?? window, i = t.pointerId, a = 0, o = !1, s = {
					x: 0,
					y: 0,
					movementX: 0,
					movementY: 0,
					locked: !1,
					event: t
				}, c = t.clientX, l = t.clientY, u = !n.threshold && !n.onStart, d = !1, f = () => {
					try {
						e.setPointerCapture(i);
					} catch {}
				};
				n.threshold || f();
				let p = () => e.ownerDocument.pointerLockElement === e, m = () => {
					a = 0, o && (o = !1, n.onMove(s), s.movementX = 0, s.movementY = 0);
				}, h = (h) => {
					if (h.pointerId !== i) return;
					if (h.pointerType === "mouse" && h.buttons === 0) return S(h, !1);
					if (!u) {
						let r = n.threshold ?? 0, i = Math.abs(h.clientX - t.clientX), a = Math.abs(h.clientY - t.clientY);
						if (r && i < r && a < r) return;
						if (u = !0, n.onStart?.(h) === !1) return x();
						r && f(), n.cancelOnEscape && e.ownerDocument.addEventListener("keydown", v, !0);
					}
					!d && C(h.clientX - t.clientX, h.clientY - t.clientY) && (d = !0, n.lock && t.pointerType === "mouse" && function(e) {
						if (typeof e.requestPointerLock == "function") try {
							let t = e.requestPointerLock();
							t instanceof Promise && t.catch(() => {});
						} catch {}
					}(e));
					let g = p();
					s.movementX += g ? h.movementX : h.clientX - c, s.movementY += g ? h.movementY : h.clientY - l, s.x = c = h.clientX, s.y = l = h.clientY, s.locked = g, s.event = h, o = !0, a ||= r.requestAnimationFrame(m);
				}, g = (t) => {
					t.pointerId === i && (d && w(e.ownerDocument), S(t, !1));
				}, _ = (e) => {
					e.pointerId === i && S(e, !0);
				}, v = (t) => {
					t.key === "Escape" && (t.preventDefault(), t.stopPropagation(), d && w(e.ownerDocument, !0, i), S(s.event, !0));
				}, b = [
					["pointermove", h],
					["pointerup", g],
					["pointercancel", _]
				];
				for (let [t, n] of b) e.ownerDocument.addEventListener(t, n);
				u && n.cancelOnEscape && e.ownerDocument.addEventListener("keydown", v, !0);
				function x() {
					a && r.cancelAnimationFrame(a), a = 0;
					for (let [t, n] of b) e.ownerDocument.removeEventListener(t, n);
					e.ownerDocument.removeEventListener("keydown", v, !0), e.hasPointerCapture?.(i) && e.releasePointerCapture(i), p() && e.ownerDocument.exitPointerLock();
				}
				function S(e, t) {
					m(), x(), n.onEnd(e, t);
				}
				return x;
			})(e, n, {
				...r,
				onStart: a && ((e) => {
					let t = a(e);
					return t === !1 && i(), t;
				}),
				onEnd(e, t) {
					i(), r.onEnd(e, t);
				}
			}), s = {
				down: n,
				cancel() {
					i(), o(), r.onEnd(n, !0);
				}
			};
			t = s;
		},
		startOnMove(e, r, { pick: i, onTap: a, ...o }) {
			let s = e.ownerDocument, c = (e) => e.pointerId === r.pointerId, l = () => {
				u.forEach((e) => e()), t === d && (t = void 0);
			}, u = [
				f(s, "pointermove", (t) => {
					if (!c(t)) return;
					let a = i(t);
					a !== void 0 && (l(), a && n.start(e, t, {
						...o,
						onEnd(e, n) {
							let i = (t) => C(e.clientX - t.clientX, e.clientY - t.clientY);
							!n && i(r) && !i(t) && w(s), o.onEnd(e, n);
						}
					}));
				}),
				f(s, "pointerup", (e) => {
					c(e) && (l(), a?.(e));
				}),
				f(s, "pointercancel", (e) => c(e) && l())
			], d = {
				down: r,
				cancel: l
			};
			t = d;
		},
		cancel: () => t?.cancel()
	};
	return n;
}
function C(e, t) {
	return Math.abs(e) >= 3 || Math.abs(t) >= 3;
}
function w(e, t = !1, n) {
	let r = e.defaultView ?? window, i = (e) => n === void 0 || !("pointerId" in e) || e.pointerId === n, a = (t) => {
		i(t) && (t.preventDefault(), t.stopPropagation(), e.removeEventListener("click", a, !0));
	}, o = () => {
		e.removeEventListener("click", a, !0), e.removeEventListener("pointerdown", s, !0), e.removeEventListener("pointerup", c, !0), e.removeEventListener("pointercancel", c, !0);
	}, s = (e) => i(e) && o(), c = (e) => i(e) && r.setTimeout(o);
	if (e.addEventListener("click", a, !0), e.addEventListener("pointerdown", s, !0), !t) return r.setTimeout(o);
	e.addEventListener("pointerup", c, !0), e.addEventListener("pointercancel", c, !0);
}
export { _ as a, g as c, d, u as f, o as g, e as h, v as i, p as l, n as m, b as n, m as o, c as p, w as r, h as s, S as t, f as u };
