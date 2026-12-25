// src/components/liquid-glass/engine.ts
function e(e, t, { omega: n, zeta: r }, i) {
	let a = e.x - t;
	if (r > .9995) {
		let r = e.v + n * a, o = Math.exp(-n * i);
		e.x = t + (a + r * i) * o, e.v = (e.v - n * r * i) * o;
	} else {
		let o = n * Math.sqrt(1 - r * r), s = (e.v + r * n * a) / o, c = Math.exp(-r * n * i), l = Math.cos(o * i), u = Math.sin(o * i), d = (a * l + s * u) * c;
		e.x = t + d, e.v = c * o * (s * l - a * u) - r * n * d;
	}
	let o = Math.max(1, Math.abs(t)), s = Math.abs(e.x - t) < 5e-4 * o && Math.abs(e.v) < .005 * o;
	return s && (e.x = t, e.v = 0), !s;
}
var t = {
	amount: 3.55,
	stack: 3,
	select: .45,
	selectReach: 1.6,
	selectSpread: 1.2,
	selectLeave: .5,
	reach: 1.65,
	spread: 3,
	hold: .2,
	riseSpeed: 60,
	fadeSpeed: 5.5,
	spreadSpeed: 5,
	cover: .9,
	coverUntil: .1,
	coverFadeSpeed: 10,
	halo: .35
}, n = {
	...t,
	reach: .7,
	spread: .7,
	riseSpeed: 24,
	coverUntil: .5
}, r = {
	hold: .05,
	riseSpeed: 90,
	fadeSpeed: 11,
	spreadSpeed: 10
}, i = {
	...t,
	stack: 3.5,
	hold: .5
}, a = {
	...n,
	stack: i.stack,
	hold: i.hold
}, o = {
	on: !0,
	strength: .3,
	strengthDark: .16,
	press: 1,
	size: .9,
	sizeMin: 36,
	sizeMax: 180,
	rise: .24,
	riseBounce: .2,
	fade: .42
}, s = {
	press: {
		omega: 16,
		zeta: .6
	},
	hoverX: {
		omega: 17,
		zeta: .42
	},
	hoverY: {
		omega: 12,
		zeta: .34
	},
	dropletOut: {
		omega: 5,
		zeta: .72
	},
	dropletIn: {
		omega: 13,
		zeta: .7
	},
	budBody: {
		omega: 9,
		zeta: .6
	},
	budOut: {
		omega: 10.8,
		zeta: .75
	},
	budIn: {
		omega: 31.46,
		zeta: 1
	},
	slide: {
		omega: 14,
		zeta: .75
	},
	drag: {
		omega: 40,
		zeta: .999
	}
}, c = {
	on: !0,
	smallUntil: 72,
	smallReach: 4,
	smallReachPerPx: .15,
	reach: 3,
	reachPerPx: .04,
	reachMax: 10,
	resistance: .55,
	follow: .18,
	followPerPx: 5e-4,
	release: .5,
	releaseBounce: .42,
	stretch: .5,
	stretchPerSpeed: 7e-5,
	stretchPerDrift: 5e-5,
	smallStretchMax: .2,
	stretchMax: .12,
	driftIn: 12,
	driftOut: 10
}, l = {
	on: !0,
	reach: 1.2,
	reachMin: 2,
	reachMax: 6,
	light: .07,
	lightFade: 1
};
function u(e) {
	return l.on ? Math.min(Math.max(l.reach * e, l.reachMin), Math.max(l.reachMin, l.reachMax)) : 0;
}
var d = {
	wait: .117,
	lead: .05,
	stagger: .02,
	from: .5,
	seed: .35,
	grown: .55,
	grownStep: .05,
	overshoot: .06,
	softness: .26
}, f = /* @__PURE__ */ new WeakSet(), p = {
	stretch: {
		open: 2.12,
		close: 1.12
	},
	morph: {
		open: 3.4,
		close: 2.08
	},
	menu: {
		open: .4,
		close: .27
	}
}, m = "default", h = /* @__PURE__ */ new Set();
function g(e) {
	return h.add(e), () => void h.delete(e);
}
var _ = (e) => e ?? m, v = "[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}\n[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}";
function y(e, t, n = .55) {
	return t > 0 ? Math.sign(e) * t * (1 - 1 / (Math.abs(e) * n / t + 1)) : 0;
}
var b = {
	weight: 6,
	openSpeed: 11,
	openDamping: 1,
	closeSpeed: 26,
	detachAt: .1,
	snapSpeed: 5.6,
	neckSoftness: 50,
	neckPull: 11,
	kick: 6,
	recoilSpeed: 4,
	recoilDamping: 1,
	triggerJolt: 0,
	panelJolt: 0,
	triggerSag: 6,
	itemsAt: .85,
	itemsGap: .06,
	itemsFade: .22,
	smallNeckSoftness: 14,
	smallEdgeFade: 1,
	smallEdgeReach: .5,
	smallNeck: .6,
	smallNeckWide: 1.2
}, x = {
	openSpeed: 30,
	openDamping: 1,
	crossSpeed: 16,
	crossDamping: .58,
	pinch: 0,
	calmSpeed: 12,
	closePace: 1.7,
	labelOut: .02,
	contentFade: .75,
	labelBlur: 0,
	contentBlur: 5.5,
	zoom: 1,
	gooey: 0,
	softness: 40,
	seed: 1,
	cornersFrom: .3,
	weight: 8,
	kick: 8,
	swingSpeed: 17.5,
	swingDamping: .6,
	throw: 80,
	openDelay: .1,
	drop: 60,
	dropDelay: .2,
	dropSpeed: 9,
	dropDamping: 1,
	closeDelay: 0,
	closeSoft: 1,
	closeSpeed: 14,
	closeFade: .12,
	closeGlowReach: 1,
	closeKick: 1,
	frostFrom: 0,
	frostTo: .05
}, ee = {
	open: .94,
	openBounce: .18,
	close: .56,
	closeBounce: .1,
	reach: .43,
	reachBounce: .47,
	size: .33,
	sizeBounce: 0,
	reachAcross: .54,
	reachAcrossBounce: .28,
	sizeAcross: .58,
	sizeAcrossBounce: .2,
	round: .5,
	roundFrom: .55,
	roundUntil: .85,
	labelFrom: .01,
	labelTo: .12,
	labelBlur: 3,
	contentFrom: .3,
	contentTo: .7,
	closeFade: .12,
	contentBlur: 8,
	contentZoom: .22,
	contentZoomFrom: .45,
	frostFrom: 0,
	frostTo: .3
}, te = (e, t, n) => e + (t - e) * n, S = (e, t = 0, n = 1) => Math.max(t, Math.min(n, e)), ne = (e, t, n) => {
	let r = S((n - e) / (t - e));
	return r * r * (3 - 2 * r);
}, C = (e, t, n) => [
	te(e[0], t[0], n),
	te(e[1], t[1], n),
	te(e[2], t[2], n)
], re = (e) => `rgb(${Math.round(e[0] * 255)} ${Math.round(e[1] * 255)} ${Math.round(e[2] * 255)})`, w = (e) => !!e && e !== "transparent" && !/rgba\(.*,\s*0\)$/.test(e) && !/\/\s*0\)$/.test(e);
function T(e) {
	for (let t = e; t; t = t.parentElement) {
		let e = getComputedStyle(t).backgroundColor;
		if (w(e)) return e;
	}
	return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
var ie = [
	"uDrops[0]",
	"uDrops[1]",
	"uDrops[2]",
	"uDrops[3]"
], E = "#version 300 es\nin vec2 a;\nvoid main() { gl_Position = vec4(a, 0.0, 1.0); }\n", ae = "#version 300 es\nprecision highp float;\nuniform sampler2D uWas, uNext;\nuniform vec4 uMix;\nout vec4 o;\nvoid main() {\n  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;\n  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);\n}\n", oe = "#version 300 es\nprecision highp float;\nuniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;\nuniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;\n// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom\n// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each\n// (as uRadius and uFieldRadius, which all four equal on every other glass).\nuniform vec4 uCorners, uFieldCorners;\nuniform vec3 uDrop;\n// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.\nuniform vec4 uDrops[4];\nuniform float uDropCount;\nuniform vec4 uBlob;\nuniform vec2 uBlobShape, uBlobNeck, uBlobFade;\nuniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;\nuniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;\nuniform float uLightMix, uEdgeClear;\nuniform vec3 uSurface, uColor, uBorder;\nuniform float uBorderWidth, uBorderAlpha;\n// An outline (GlassLens.outline): its colour and opacity, and its width.\nuniform vec4 uOutline;\nuniform float uOutlineWidth;\nuniform sampler2D uBack, uFront;\nuniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;\nuniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;\nuniform vec2 uRadial;\nuniform vec4 uBezel;\nuniform float uBezelShine;\nuniform vec4 uGlow;\nuniform vec2 uGlowHalo;\nuniform float uGlowBlob;\nuniform vec4 uLight;\nuniform vec4 uBlobMat;\nuniform vec4 uBlobLine;\nuniform vec4 uBlobLook;\n// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the\n// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw\n// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each\n// way, and 1 / (that x the picture's size), to find a pixel in it.\nuniform sampler2D uFrostPic;\nuniform vec4 uFrostPass;\n// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its\n// mip levels are read that many lower.\nuniform float uBackSkip;\nuniform float uCssPx;\nuniform sampler2D uAround;\nuniform vec4 uAroundBox;\nuniform float uAroundScale, uReach;\nuniform vec4 uMirror, uSeen;\nuniform vec2 uBounce;\nuniform float uFall, uSoft;\nuniform vec2 uUnder;\n// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre\n// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as\n// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint\n// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine\n// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),\n// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as\n// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,\n// uNearGlow and uNearLight (as uGlow and uLight).\n// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =\n// the bridge between them has some body: the light of a press on either fills both).\nuniform float uNearCount;\nuniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];\nuniform vec2 uNearPair[4];\n// How far the light of a press runs into the glass it reaches before it has faded (× its half height).\nuniform float uNearFade;\nout vec4 outColor;\n\n// design units -> texture uv (textures are uploaded flipped: top row at v = 1)\nvec2 toUv(vec2 d) {\n  vec2 q = d * uUnit;\n  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));\n}\nvec3 backdrop(vec2 st, float lod) {\n  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and\n// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.\nvec3 around(vec2 d, float spread) {\n  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));\n  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));\n  return c.rgb + (1.0 - c.a) * uSurface;\n}\n// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),\n// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a\n// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.\nvec3 frosted(vec2 p, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    float w = exp(-0.5 * r * r / (sigma * sigma));\n    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;\n    total += w;\n  }\n  return sum / total;\n}\n// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.\nvec3 bent(vec2 p, vec2 bend, float split, float lod) {\n  return vec3(\n    backdrop(toUv(p + bend * (1.0 + split)), lod).r,\n    backdrop(toUv(p + bend), lod).g,\n    backdrop(toUv(p + bend * (1.0 - split)), lod).b);\n}\nfloat roundRect(vec2 p, vec2 b, float r) {\n  vec2 q = abs(p) - b + r;\n  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n}\n// The body: a rounded box with a radius of its own in each corner. (The four distances agree\n// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)\nfloat bodyRect(vec2 p, vec4 r) {\n  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));\n}\nfloat melt(float a, float b, float k) {\n  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);\n  return mix(a, b, h) - k * h * (1.0 - h);\n}\n// The glass shape: a pill body, smoothly unioned with a separating droplet.\nfloat bodyShape(vec2 p) {\n  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);\n  if (uDrop.y > 0.0) {\n    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;\n    float k = max(uDrop.z, 1e-3);\n    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);\n    body = mix(d, body, h) - k * h * (1.0 - h);\n  }\n  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uDropCount) break;\n    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));\n  }\n  return body;\n}\n// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).\nfloat blobSoft(vec2 p) {\n  float k = uBlobShape.y;\n  if (uBlobNeck.y > 0.0) {\n    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;\n    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.\n    k *= exp(0.2 - sqrt(n * n + 0.04));\n  }\n  // On a small body the bridge belongs to the side that faces the second box: towards the far\n  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.\n  if (uBlobFade.x > 0.0) {\n    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));\n    k *= mix(1.0, back, uBlobFade.x);\n  }\n  return max(k, 1e-3);\n}\n// The glass's own shape: the body, its droplet and its blob.\nfloat selfShape(vec2 p) {\n  float s = bodyShape(p);\n  if (uBlobShape.y <= 0.0) return s;\n  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));\n}\n// A glass this one melts into (COHESION): a rounded box.\nfloat nearBox(int i, vec2 p) {\n  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);\n}\n// The shape: its own, melted into every glass within reach.\nfloat shape(vec2 p) {\n  float s = selfShape(p);\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));\n  }\n  return s;\n}\n// What casts the drop shadow: the body alone once a blob has a glass of its own.\nfloat caster(vec2 p) {\n  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);\n}\n// The body with corners at least as round as the bend is deep (see uBand in main).\nfloat field(vec2 p) {\n  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);\n  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));\n  for (int i = 0; i < 4; i++) {\n    if (float(i) >= uNearCount) break;\n    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));\n  }\n  return f;\n}\n// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).\nfloat dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }\nvec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }\nfloat height(vec2 p, float bevel) {\n  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);\n  return sqrt(1.0 - (1.0 - t) * (1.0 - t));\n}\n// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the\n// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.\nfloat radialRatio(float d) {\n  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);\n}\n// d = shape(q): the caller has it already.\nvec2 radialBend(vec2 q, float d) {\n  vec2 c = q - vec2(uBodyX, 0.0);\n  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);\n  return -c / max(length(c), 1e-4) * k * uRadial;\n}\n// Frost after the bend: every tap is bent on its own, and taps outside the glass are left\n// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.\nvec3 frostedRadial(vec2 q, float dq, float sigma) {\n  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);\n  vec3 sum = vec3(0.0);\n  float total = 0.0;\n  for (int i = 0; i < 32; i++) {\n    float f = float(i) + 0.5;\n    float r = sqrt(f / 32.0) * 2.5 * sigma;\n    float a = f * 2.39996323;\n    vec2 t = q + r * vec2(cos(a), sin(a));\n    // One shape per tap: it masks the tap and bends it.\n    float dt = shape(t);\n    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);\n    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;\n    total += w;\n  }\n  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);\n}\n// How much of the frost this deep in the glass is read from the picture (0 = worked out here).\n// Within four of the picture's texels of the rim it is worked out in full: it changes too fast\n// there for a smaller picture. The picture fades in over the inner half of that band.\nfloat frostDeep(float d) {\n  if (uFrostPass.x < 1.5) return 0.0;\n  float band = 4.0 * uFrostPass.y * uDevicePx;\n  return 1.0 - smoothstep(-band, -0.5 * band, d);\n}\nvec3 frostPicture() {\n  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;\n}\n\nvoid main() {\n  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little\n  // past the rim, so that a pixel on the rim finds its neighbours in the picture.\n  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;\n  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;\n  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;\n  vec2 px = vec2(fc.x, uSize.y - fc.y);\n  vec2 local = px / uUnit - uCenter;\n  float dist = shape(local);\n\n  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line\n  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What\n  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none\n  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out\n  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.\n  float side = -1.0;\n  float share = 1.0;\n  float mine = dist;\n  float nearTotal = 1.0;\n  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);\n  float scale = 1.0;\n  float bevel = uBevel;\n  float refract = uRefract;\n  float blurShift = uBlurShift;\n  float shadowAmount = uShadow;\n  float shadowSoft = uShadowSoft;\n  float shadowOffset = uShadowOffset;\n  float ny = local.y / uHalf.y;\n  float nx = (local.x - uBodyX) / uHalf.x;\n  float ly = local.y;\n  vec2 lightDir = uLightDir;\n  vec3 lineColor = uBorder;\n  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;\n  float lineWidth = uBorderWidth;\n  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);\n  float glowNear = 0.0;\n  float lightNear = 0.0;\n  float ownLight = 1.0;\n  if (uNearCount > 0.0) {\n    mine = selfShape(local);\n    float nearest = 1e9;\n    float sumScale = 1.0;\n    float sumBevel = uBevel;\n    float sumRefract = uRefract;\n    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);\n    vec3 sumPlace = vec3(ny, nx, ly);\n    vec2 sumDir = uLightDir;\n    vec3 sumLine = uBorder * lineAlpha;\n    float sumAlpha = lineAlpha;\n    float sumWidth = uBorderWidth * lineAlpha;\n    vec3 sumMirror = mirrorShape;\n    float apartAll = 0.0;\n    float glowJoined = 0.0;\n    float lightJoined = 0.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float d = nearBox(i, local);\n      nearD[i] = d;\n      nearest = min(nearest, d);\n      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.\n      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);\n      nearT[i] = t;\n      float r = t / max(1.0 - t, 1e-4);\n      nearTotal += r;\n      vec4 n = uNear[i];\n      sumScale += r * uNearShade[i].w;\n      sumBevel += r * uNearShape[i].w;\n      sumRefract += r * uNearLook[i].x;\n      sumShadow += r * uNearShade[i].xyz;\n      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);\n      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));\n      float a = uNearLine[i].w;\n      sumLine += r * a * uNearLine[i].rgb;\n      sumAlpha += r * a;\n      sumWidth += r * a * uNearLook[i].z;\n      sumMirror += r * uNearMirror[i].xyz;\n      // The light of a press on either glass: shared like the rest while they are apart, and all of\n      // it everywhere once they are joined, so it runs on through the whole body.\n      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.\n      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));\n      float apart = r * (1.0 - join);\n      apartAll += apart;\n      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);\n      float glow = uNearGlow[i].w * exp(-dot(gd, gd));\n      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);\n      glowNear += apart * glow;\n      lightNear += apart * light;\n      glowJoined += join * glow;\n      lightJoined += join * light;\n    }\n    side = mine - nearest;\n    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);\n    // Lengths built into the look (in design units) follow the shared design unit.\n    scale = sumScale / nearTotal;\n    bevel = sumBevel / nearTotal;\n    refract = sumRefract / nearTotal;\n    blurShift = uBlurShift + log2(max(scale, 1e-3));\n    shadowAmount = sumShadow.x / nearTotal;\n    shadowSoft = sumShadow.y / nearTotal;\n    shadowOffset = sumShadow.z / nearTotal;\n    ny = sumPlace.x / nearTotal;\n    nx = sumPlace.y / nearTotal;\n    ly = sumPlace.z / nearTotal;\n    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);\n    lineAlpha = sumAlpha / nearTotal;\n    if (sumAlpha > 1e-4) {\n      lineColor = sumLine / sumAlpha;\n      lineWidth = sumWidth / sumAlpha;\n    }\n    mirrorShape = sumMirror / nearTotal;\n    glowNear = glowNear / nearTotal + glowJoined;\n    lightNear = lightNear / nearTotal + lightJoined;\n    ownLight = 1.0 - apartAll / nearTotal;\n  }\n\n  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.\n  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;\n  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)\n  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);\n  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));\n  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));\n  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)\n  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));\n  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n  // One glass over the other, the upper one's shadow falls across the line between the two, onto\n  // the lower one's side, and the shared place (ny) there says \"above my middle: no shadow\": the\n  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both\n  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses\n  // side by side, where nothing of this is done, to 1 for one right over the other.\n  float stacked = 0.0;\n  if (uNearCount > 0.0) {\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      vec4 n = uNear[i];\n      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;\n      float gapY = abs(n.y) - uHalf.y - n.w;\n      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));\n    }\n    if (stacked > 0.0) {\n      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;\n      vec2 nearAt = local - vec2(0.0, uShadowOffset);\n      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);\n      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));\n      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));\n      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;\n      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);\n      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);\n      sh = mix(sh, own, stacked);\n    }\n  }\n  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));\n\n  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for\n  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).\n  float glowAt = 0.0;\n  if (uGlow.w > 0.0) {\n    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);\n    glowAt = uGlow.w * exp(-dot(gd, gd));\n    if (uGlowHalo.x > 0.5) {\n      // Past that edge it brightens the page the same way: the page's own colour at its\n      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).\n      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);\n      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);\n      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);\n      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);\n      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));\n    }\n  }\n\n  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas\n  // stops here, before the bevel, the bend and the light are worked out.\n  float aa = max(fwidth(dist), 1e-4);\n  float mask = 1.0 - smoothstep(-aa, aa, dist);\n  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the\n  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the\n  // one beneath draws its glass a little past the line, and the one above fades in over it, so\n  // what little the two pictures differ by (each blurs its own picture of the page) does not show\n  // as a line. cover: how much of the glass this canvas draws here.\n  float cover = 1.0;\n  if (uNearCount > 0.0) {\n    // (Stacked, each casts its own shadow on both sides: see stacked above.)\n    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;\n    float fade = 4.0 * uCssPx;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      float s = mine - nearD[i];\n      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);\n      else cover *= smoothstep(fade, -fade, s);\n    }\n    if (cover <= 0.0 && !pre) {\n      outColor = outsideCol * (1.0 - mask);\n      return;\n    }\n  }\n  if (mask <= 0.0 && !pre) {\n    outColor = outsideCol;\n    return;\n  }\n\n  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner\n  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.\n  float lit = 1.0;\n  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));\n  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.\n  float own = (1.0 - lit) * uBlobLine.z;\n  float frostCover = mix(uFrost, uBlobMat.x, own);\n  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);\n  float bendCurve = mix(uBendCurve, uBlobMat.z, own);\n  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);\n\n  // Surface normal from the bevel height field.\n  float e = 1.25 * scale;\n  float h = height(local, bevel);\n  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;\n  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));\n  float depth = clamp(1.0 - h, 0.0, 1.0);\n  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);\n  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);\n\n  vec3 glass;\n  if (uTextured > 0.5 && uBezel.x > 0.0) {\n    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge\n    // (design units), the zoom, and how far apart the colours are read along the pull.\n    // The way in from the rim turns smoothly round each corner: that of a shape whose corners\n    // are at least as round as the bevel is wide (the field; see uFieldRadius).\n    float fd = field(local);\n    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n    float x = clamp(-dist / uBezel.x, 0.0, 1.0);\n    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));\n    vec2 middle = uCenter + vec2(uBodyX, 0.0);\n    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;\n    vec2 spread = way * pull * uBezel.w;\n    // (Read apart by under a fifth of a device px, the colours are one reading.)\n    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted: each colour gathers its own patch, where the weight of its readings lies.\n      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) {\n        vec3 here = split\n          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)\n          : frosted(base, frostBlur);\n        frost = mix(here, frost, deep);\n      }\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = frost;\n    } else if (split) {\n      // Seven readings along the bend: red weighted to the far end, blue to the near, green\n      // between, each as soft as the readings are apart, so the colours run into each other.\n      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);\n      vec3 a = backdrop(toUv(base + spread), wide);\n      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);\n      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);\n      vec3 d = backdrop(toUv(base), wide);\n      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);\n      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);\n      vec3 k = backdrop(toUv(base - spread), wide);\n      glass = vec3(\n        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,\n        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,\n        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);\n    } else {\n      glass = backdrop(toUv(base), 0.0);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {\n    // Radial bend, then frost: the old SVG card's rim.\n    float ratio = radialRatio(dist);\n    float sharpLod = max(uBlurShift, 0.0);\n    if (uFrostBlur > 0.0 && dist < frostReach) {\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);\n    }\n    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);\n  } else if (uTextured > 0.5) {\n    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.\n    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The\n    // bend then follows a shape whose corners are at least that round: on the real\n    // shape its direction would break along the diagonals. Mask and light keep the real shape.\n    float bendEdge = edge;\n    vec2 bendDir = dir;\n    if (uBand > 0.0) {\n      float fd = field(local);\n      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);\n      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);\n    }\n    vec2 magnified = local / (uMag * h + 1.0);\n    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);\n    float split = uDisp * 0.35 * (1.0 - own);\n    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);\n    vec2 at = uCenter + magnified;\n    if (frostBlur > 0.0 && dist < frostReach) {\n      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the\n      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.\n      float deep = frostDeep(dist);\n      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);\n      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);\n      if (pre) {\n        outColor = vec4(frost, 1.0);\n        return;\n      }\n      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;\n    } else {\n      glass = bent(at, bend, split, lod);\n    }\n    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.\n    float vivid = mix(uSaturation, uBlobLook.w, own);\n    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);\n  } else {\n    // Tinted glass: its own colour in the middle, thinning towards the rim.\n    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);\n  }\n\n  // (The frost's own pass ends here: where there is no frost, its picture is empty.)\n  if (pre) {\n    outColor = vec4(0.0);\n    return;\n  }\n\n  // Top reflection.\n  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;\n  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);\n  glass *= topDim;\n  vec3 seenThrough = glass;\n\n  // Frosted resting state: a still lens is the flat highlight colour.\n  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));\n  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the\n  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot\n  // draw what lies behind: that one keeps its own look, and the clear side meets it there.\n  float mirrorShare = 1.0;\n  if (uNearCount > 0.0) {\n    vec3 sumLook = glass;\n    float sumW = 1.0;\n    float sumMirrors = 1.0;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      bool clearNear = uNearLook[i].y > 0.5;\n      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));\n      float w = t / max(1.0 - t, 1e-4);\n      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;\n      sumLook += w * look;\n      sumW += w;\n      sumMirrors += w * uNearMirror[i].w;\n    }\n    glass = sumLook / sumW;\n    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades\n    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across\n    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.\n    mirrorShare = sumMirrors / sumW;\n    for (int i = 0; i < 4; i++) {\n      if (float(i) >= uNearCount) break;\n      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);\n    }\n  }\n\n  // Inner shading: just inside the rim, a wide band on the left, a deep ring.\n  float up = clamp(-dir.y, 0.0, 1.0);\n  float right = clamp(dir.x, 0.0, 1.0);\n  float left = clamp(-dir.x, 0.0, 1.0);\n  float down = clamp(dir.y, 0.0, 1.0);\n  float inner = uInner * lit;\n  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);\n  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);\n  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);\n  glass *= dim(1.0 - deepBand * left * inner * 2.0);\n  float hx = (dist + bevel * 0.45) / (bevel * 0.26);\n  float ring = exp(-hx * hx);\n  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);\n\n  // Rim light + fresnel; leans a little towards the cursor when there is one.\n  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);\n  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;\n  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));\n  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));\n  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;\n  float lightCos = dot(dir, lightDir);\n  float facing = clamp(lightCos, 0.0, 1.0);\n  float away = clamp(-lightCos, 0.0, 1.0);\n  float aimed = facing * facing * 0.9 + away * away * 0.55;\n  float lean = uLightMix * 0.4;\n  float rimDir = mix(studio, aimed, lean);\n  float front = mix(right, facing, lean);\n  float back = mix(left, away, lean);\n  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far\n  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the\n  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest\n  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,\n  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the\n  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.\n  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the\n  // look goes out (no further than the glass's shorter half): the mirror shows what differs from\n  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs\n  // from the page's surface by more than a neighbour's colour can reach in through those soft\n  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.\n  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);\n  float look = mirrorShape.y * (1.0 - into);\n  vec2 rimAt = uCenter + local - dir * dist;\n  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;\n  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;\n  float inside = min(uHalf.x, uHalf.y);\n  vec3 seen = vec3(0.0);\n  vec3 under = mirrors ? vec3(0.0) : uSurface;\n  for (int i = 0; i < 3; i++) {\n    float ahead = look * (0.4 + 0.3 * float(i));\n    vec2 at = rimAt + dir * ahead;\n    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];\n    if (mirrors) {\n      vec2 below = rimAt - dir * min(ahead, inside);\n      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];\n    }\n  }\n  vec3 lies = abs(under - uSurface);\n  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));\n  // The light is white where it lands; the far side and the bottom are lit by what bounces back\n  // from the surroundings, and take their colour (white from anything dark or grey).\n  float seenMax = max(max(seen.r, seen.g), seen.b);\n  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);\n  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);\n  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);\n  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;\n\n  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or\n  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker\n  // one dims it a little. What lies under the glass itself shows through it and is mirrored\n  // nowhere: the tint covers the glass to its edge.\n  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)\n  // much: how far what is seen differs from what is under; hue: that difference at full strength.\n  vec3 differs = (seen - under) * uSeen.w;\n  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));\n  vec3 hue = differs / max(much, 1e-4);\n  much = min(much, 1.0);\n  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.\n  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);\n  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;\n  // What it lacks of the colour under the glass is taken out of the glass; then the glass is\n  // lifted towards the neighbour's colour: dark glass mirrors it on any page.\n  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;\n  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;\n\n  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass\n  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),\n  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).\n  // Melted, the light of a press on a neighbour runs on into this side of the bridge.\n  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);\n  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);\n  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;\n  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;\n\n  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling\n  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)\n  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;\n  if (uNearCount > 0.0) white = white * ownLight + lightNear;\n  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));\n\n  // Caustic: warm light gathering inside the bottom edge.\n  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;\n\n  // Bordered body (outline buttons): a flat line just inside the edge.\n  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);\n  // An outline on the very edge, over that line: what is left of the line shows just inside it.\n  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);\n  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge\n  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the\n  // top, its echo the right side and the bottom; it fades out over the corners between and is a\n  // little wider on the two it faces.\n  if (uBezelShine > 0.0) {\n    float toLight = abs(dir.x + dir.y);\n    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));\n    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));\n  }\n  // ...and the line of a blob with its own glass, in its own shade.\n  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);\n  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);\n  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.\n  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);\n  outColor = fg + col * (1.0 - fg.a);\n}\n", se;
function ce() {
	return typeof window > "u" ? null : (se === void 0 && (se = function() {
		let v = document.createElement("canvas"), C = v.getContext("webgl2", {
			alpha: !0,
			premultipliedAlpha: !0,
			antialias: !1,
			depth: !1,
			stencil: !1
		});
		if (!C) return null;
		let L = (e, t) => {
			let n = C.createShader(e);
			return n ? (C.shaderSource(n, t), C.compileShader(n), n) : null;
		}, nr = L(C.VERTEX_SHADER, E), p = L(C.FRAGMENT_SHADER, oe), m = C.createProgram();
		if (!nr || !p || !m) return null;
		if (C.attachShader(m, nr), C.attachShader(m, p), C.linkProgram(m), !C.getProgramParameter(m, C.LINK_STATUS)) {
			for (let e of [nr, p]) C.getShaderParameter(e, C.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", C.getShaderInfoLog(e));
			return null;
		}
		C.useProgram(m), C.bindBuffer(C.ARRAY_BUFFER, C.createBuffer()), C.bufferData(C.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			3,
			-1,
			-1,
			3
		]), C.STATIC_DRAW);
		let h = C.getAttribLocation(m, "a");
		C.enableVertexAttribArray(h), C.vertexAttribPointer(h, 2, C.FLOAT, !1, 0, 0);
		let g = () => {
			let e = document.createElement("canvas");
			return {
				canvas: e,
				ctx: e.getContext("2d")
			};
		}, _ = (e) => {
			C.texParameteri(C.TEXTURE_2D, C.TEXTURE_WRAP_S, C.CLAMP_TO_EDGE), C.texParameteri(C.TEXTURE_2D, C.TEXTURE_WRAP_T, C.CLAMP_TO_EDGE), C.texParameteri(C.TEXTURE_2D, C.TEXTURE_MAG_FILTER, C.LINEAR), C.texParameteri(C.TEXTURE_2D, C.TEXTURE_MIN_FILTER, e ? C.LINEAR_MIPMAP_LINEAR : C.LINEAR);
		}, i = (e) => {
			let t = C.createTexture();
			return C.bindTexture(C.TEXTURE_2D, t), C.texImage2D(C.TEXTURE_2D, 0, C.RGBA, 1, 1, 0, C.RGBA, C.UNSIGNED_BYTE, /* @__PURE__ */ new Uint8Array(4)), _(e), e && C.generateMipmap(C.TEXTURE_2D), t;
		}, b = g(), x = (e, t, n, r) => e.tex && e.w === t && e.h === n ? (C.bindTexture(C.TEXTURE_2D, e.tex), !1) : (e.tex && C.deleteTexture(e.tex), e.tex = C.createTexture(), C.bindTexture(C.TEXTURE_2D, e.tex), _(r), C.texStorage2D(C.TEXTURE_2D, r ? Math.floor(Math.log2(Math.max(t, n))) + 1 : 1, C.RGBA8, t, n), e.w = t, e.h = n, !0), ee = (e, t, n, r) => {
			let i = t.width, a = t.height;
			if (x(e, i, a, n) && (r = null), r && b.ctx) {
				let e = Math.min(i, Math.max(b.canvas.width, r.w)), n = Math.min(a, Math.max(b.canvas.height, r.h));
				(b.canvas.width !== e || b.canvas.height !== n) && (b.canvas.width = e, b.canvas.height = n), r = {
					x: Math.min(r.x, i - e),
					y: Math.min(r.y, a - n),
					w: e,
					h: n
				};
				let o = b.ctx;
				o.globalCompositeOperation = "copy", o.imageSmoothingEnabled = !1, o.drawImage(t, r.x, r.y, r.w, r.h, 0, 0, r.w, r.h), C.texSubImage2D(C.TEXTURE_2D, 0, r.x, a - r.y - r.h, C.RGBA, C.UNSIGNED_BYTE, b.canvas);
			} else r = null, C.texSubImage2D(C.TEXTURE_2D, 0, 0, 0, C.RGBA, C.UNSIGNED_BYTE, t);
			return n && C.generateMipmap(C.TEXTURE_2D), r ?? null;
		}, a = g(), re = g();
		if (!a.ctx || !re.ctx) return null;
		let w = /* @__PURE__ */ new Map(), T = 0, ce = (e, t) => {
			let n = g();
			return n.canvas.width = e, n.canvas.height = t, n;
		}, le = (e, t, n, r) => {
			let i = `${e}x${t}|${n}x${r}`, a = w.get(i);
			if (!a) {
				if (w.size >= 12) {
					let e = "", t = 1e400;
					for (let [n, r] of w) r.used < t && ([e, t] = [n, r.used]);
					let n = w.get(e);
					for (let e of n ? [n.back, n.front] : []) e && (e.canvas.width = e.canvas.height = 0);
					w.delete(e);
				}
				w.set(i, a = {
					back: ce(e, t),
					front: null,
					used: 0
				});
			}
			return n && !a.front && (a.front = ce(n, r)), a.used = ++T, a;
		}, D = { most: 2 }, ue = (e, t) => {
			let n = e.refraction;
			if (!n || e.blob?.material || S(n.blurMix ?? 1) < 1) return 0;
			let r = Math.max(0, n.blur ?? 0) * Math.min(1, Math.max(.05, e.tune?.frostEdge ?? 1)) * t;
			return r > 0 ? S(Math.floor(Math.log2(r * .8) - .5), 0, D.most) : 0;
		}, de = /* @__PURE__ */ new Map(), O = g();
		if (!O.ctx) return null;
		let et = [], k = /* @__PURE__ */ new Map(), tt = /* @__PURE__ */ new Set(), A = document.createElement("canvas"), nt = A.getContext("2d", { willReadFrequently: !0 }), rt = (e) => {
			if (!nt) return null;
			let t = Math.max(1, Math.round(e.width * .25)), n = Math.max(1, Math.round(e.height * .25));
			return (A.width < t || A.height < n) && (A.width = Math.max(A.width, t), A.height = Math.max(A.height, n)), nt.globalCompositeOperation = "copy", nt.imageSmoothingQuality = "high", nt.drawImage(e, 0, 0, e.width, e.height, 0, 0, t, n), nt.getImageData(0, 0, t, n).data;
		}, it = (e, t) => {
			if (e.length !== t.length) return !0;
			for (let n = 0; n < e.length; n++) if (Math.abs(e[n] - t[n]) > 2) return !0;
			return !1;
		}, j, at = () => {
			if (j !== void 0) return j;
			j = null;
			let e = L(C.FRAGMENT_SHADER, ae), t = C.createProgram(), n = C.createFramebuffer();
			return !e || !t || !n || (C.attachShader(t, nr), C.attachShader(t, e), C.bindAttribLocation(t, h, "a"), C.linkProgram(t), !C.getProgramParameter(t, C.LINK_STATUS)) ? null : (C.useProgram(t), C.uniform1i(C.getUniformLocation(t, "uWas"), 4), C.uniform1i(C.getUniformLocation(t, "uNext"), 5), C.useProgram(m), j = {
				program: t,
				at: C.getUniformLocation(t, "uMix"),
				fbo: n,
				sure: !1
			});
		}, ot = (e) => {
			[e.pic, e.next] = [e.next, e.pic], e.since = 0;
		}, st = (e, t, n, r) => {
			let i = at();
			if (!i) return ot(e);
			if (C.activeTexture(C.TEXTURE4), C.bindTexture(C.TEXTURE_2D, e.was.tex), C.activeTexture(C.TEXTURE5), C.bindTexture(C.TEXTURE_2D, e.next.tex), C.activeTexture(C.TEXTURE2), x(e.pic, e.w, e.h, !0), C.bindFramebuffer(C.FRAMEBUFFER, i.fbo), C.framebufferTexture2D(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, e.pic.tex, 0), !i.sure && (i.sure = !0, C.checkFramebufferStatus(C.FRAMEBUFFER) !== C.FRAMEBUFFER_COMPLETE)) return C.bindFramebuffer(C.FRAMEBUFFER, null), j = null, ot(e);
			C.viewport(0, 0, e.w, e.h), C.useProgram(i.program), C.uniform4f(i.at, e.dx, e.dy, t, 0), C.drawArrays(C.TRIANGLES, 0, 3), C.bindFramebuffer(C.FRAMEBUFFER, null), C.useProgram(m), C.viewport(0, 0, n, r), C.generateMipmap(C.TEXTURE_2D);
		}, ct = !1, lt = !1, ut = {
			back: i(!0),
			front: i(!1)
		};
		C.activeTexture(C.TEXTURE3), C.bindTexture(C.TEXTURE_2D, ut.front), C.activeTexture(C.TEXTURE0);
		let dt = {
			reach: 48,
			after: 600
		};
		C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL, !0), C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), C.uniform1i(C.getUniformLocation(m, "uBack"), 0), C.uniform1i(C.getUniformLocation(m, "uFront"), 1), C.uniform1i(C.getUniformLocation(m, "uAround"), 2);
		let en = {
			area: 15e4,
			sigma: 5,
			texel: 2.5,
			most: 3
		};
		C.uniform1i(C.getUniformLocation(m, "uFrostPic"), 3);
		let tn = C.getUniformLocation(m, "uFrostPass"), nn = 0, M = {
			tex: null,
			fbo: null,
			w: 0,
			h: 0,
			broken: !1
		}, rn = (e, t) => {
			if (M.broken) return !1;
			if (M.tex && M.w >= e && M.h >= t) return !0;
			let n = Math.max(M.w, e), r = Math.max(M.h, t);
			return M.tex && C.deleteTexture(M.tex), M.tex = C.createTexture(), C.activeTexture(C.TEXTURE3), C.bindTexture(C.TEXTURE_2D, M.tex), _(!1), C.texStorage2D(C.TEXTURE_2D, 1, C.RGBA8, n, r), M.fbo ??= C.createFramebuffer(), C.bindFramebuffer(C.FRAMEBUFFER, M.fbo), C.framebufferTexture2D(C.FRAMEBUFFER, C.COLOR_ATTACHMENT0, C.TEXTURE_2D, M.tex, 0), M.broken = C.checkFramebufferStatus(C.FRAMEBUFFER) !== C.FRAMEBUFFER_COMPLETE, C.bindFramebuffer(C.FRAMEBUFFER, null), M.w = n, M.h = r, !M.broken;
		}, an = /* @__PURE__ */ new Map(), on = (e) => (an.has(e) || an.set(e, C.getUniformLocation(m, e)), an.get(e) ?? null), N = [], sn = [], cn = [], P = (e, t, n, r, i) => {
			sn.push(e), cn.push(n === void 0 ? 1 : r === void 0 ? 2 : i === void 0 ? 3 : 4), N.push(t, n ?? 0, r ?? 0, i ?? 0);
		}, ln = /* @__PURE__ */ new Map(), un = () => {
			for (let e = 0; e < sn.length; e++) {
				let t = e * 4, n = N[t], r = N[t + 1], i = N[t + 2], a = N[t + 3], o = ln.get(sn[e]);
				if (o && o[0] === n && o[1] === r && o[2] === i && o[3] === a) continue;
				o ? [o[0], o[1], o[2], o[3]] = [
					n,
					r,
					i,
					a
				] : ln.set(sn[e], o = [
					n,
					r,
					i,
					a
				]);
				let s = on(sn[e]);
				cn[e] === 1 ? C.uniform1f(s, n) : cn[e] === 2 ? C.uniform2f(s, n, r) : cn[e] === 3 ? C.uniform3f(s, n, r, i) : C.uniform4f(s, n, r, i, a);
			}
		}, dn = /* @__PURE__ */ new WeakMap(), F = /* @__PURE__ */ new Set(), er = window.matchMedia("(prefers-reduced-motion: reduce)"), I = !1, s = document.createElement("canvas");
		s.width = s.height = 1;
		let R = s.getContext("2d", { willReadFrequently: !0 }), z = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, tr = /* @__PURE__ */ new Map(), d = (e) => {
			if (!R) return [
				1,
				1,
				1,
				1
			];
			let t = z.test(e) && !/currentcolor/i.test(e), n = t ? tr.get(e) : void 0;
			if (n) return [
				n[0],
				n[1],
				n[2],
				n[3]
			];
			let r = document.createElement("span");
			r.style.color = e, document.body.appendChild(r);
			let i = getComputedStyle(r).color;
			r.remove(), R.clearRect(0, 0, 1, 1), R.fillStyle = i, R.fillRect(0, 0, 1, 1);
			let [a, o, s, c] = R.getImageData(0, 0, 1, 1).data;
			return t && (tr.size > 400 && tr.clear(), tr.set(e, [
				a / 255,
				o / 255,
				s / 255,
				c / 255
			])), [
				a / 255,
				o / 255,
				s / 255,
				c / 255
			];
		}, B = {
			x: 0,
			y: 0,
			active: !1,
			moved: !1,
			mix: 0
		}, V = {
			x: 0,
			y: 0,
			over: null,
			id: -1
		}, H = /* @__PURE__ */ new Map(), rr = !1, U = (e) => e.canvas.parentElement, ir = (e) => !!e.blob && Math.abs(V.x - (e.sx - e.bodyX + e.blob.x)) <= e.blob.hx && Math.abs(V.y - (e.sy + e.blob.y)) <= e.blob.hy, ar = (e, t) => {
			if ((Math.abs(V.x - t.sx) > t.hx || Math.abs(V.y - t.sy) > t.hy) && !ir(t)) return !1;
			if (t.free) return !0;
			let n = U(e);
			return !!n && V.over instanceof Node && n.contains(V.over) && !n.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]");
		}, or = (e) => {
			let t = U(e);
			for (let [n, r] of H) {
				let i = U(n);
				if (n !== e && !r.free && n.visible && t && i && i !== t && t.contains(i) && ar(n, r)) return !1;
			}
			return !0;
		}, sr = (t, n, r) => {
			let i = H.get(t);
			if (!i) return !1;
			let a = i.press || i.key, s = o.on && a ? o.press : 0;
			if (r) {
				let e = i.glow.x !== s;
				return i.glow.x = s, i.glow.v = 0, e;
			}
			return e(i.glow, s, a ? {
				omega: 2 * Math.PI / Math.max(o.rise, .01),
				zeta: S(1 - o.riseBounce, .05, 1)
			} : {
				omega: 2 * Math.PI / Math.max(o.fade, .01),
				zeta: 1
			}, n);
		}, cr = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", W = /* @__PURE__ */ new Map(), G = (e, i = !1) => {
			if (i) return {
				...G(e),
				...r
			};
			if (e <= 0) return t;
			if (e >= 1) return n;
			let a = { ...t };
			for (let r of Object.keys(a)) a[r] = te(t[r], n[r], e);
			return a;
		}, K = (e, t, n, r, i, a = !1, o = !1) => {
			let s = U(e);
			if (!s) return null;
			let c = W.get(e);
			c || W.set(e, c = {
				glow: {
					x: 0,
					v: 0
				},
				spread: {
					x: 0,
					v: 0
				},
				x: 0,
				y: 0,
				hold: 0,
				level: 0,
				small: 0,
				height: 0,
				by: -1,
				key: !1,
				choice: !1,
				halo: !1,
				brief: !1
			});
			let l = s.getBoundingClientRect();
			c.glow.x < .08 && (c.spread.x = c.spread.v = 0), c.x = t === void 0 ? 0 : S(t - (l.left + l.width / 2), -l.width / 2, l.width / 2), c.y = n === void 0 ? 0 : S(n - (l.top + l.height / 2), -l.height / 2, l.height / 2), c.choice = !!r, c.halo = a, c.brief = o, c.height = (r ?? i ?? s).offsetHeight, c.small = r ? 0 : 1 - ne(2, 2.4, (i ?? s).offsetWidth / Math.max(c.height, 1));
			let u = G(c.small, c.brief);
			return c.level = Math.min(Math.max(c.glow.x, 0) + (r ? u.select : 1), u.stack), c.hold = u.hold, Q(), c;
		}, lr = (t, n, r) => {
			let i = W.get(t);
			if (!i) return !1;
			if (r) {
				let e = i.glow.x !== 0;
				return i.glow.x = i.glow.v = i.spread.x = i.spread.v = i.hold = 0, e;
			}
			let a = i.by !== -1 || i.key || i.hold > 0, o = i.hold > 0;
			i.hold = Math.max(0, i.hold - n);
			let s = G(i.small, i.brief), c = e(i.glow, a ? i.level : 0, {
				omega: a ? s.riseSpeed : s.fadeSpeed,
				zeta: 1
			}, n), l = e(i.spread, a || i.glow.x > .004 ? 1 : 0, {
				omega: s.spreadSpeed,
				zeta: 1
			}, n);
			return o || c || l && i.glow.x > .004;
		}, ur = (e) => {
			let t = W.get(e);
			if (!t || t.glow.x <= .004) return;
			let n = G(t.small, t.brief), r = Math.max(.5, e.grow ?? 1), i = S(t.spread.x), a = t.choice ? n.selectReach + n.selectSpread * i : n.reach + n.spread * i;
			return {
				x: t.x / r,
				y: t.y / r,
				r: t.height * a,
				amount: Math.max(0, t.glow.x) * n.amount,
				blob: 1,
				halo: t.halo ? {
					around: "body",
					amount: n.halo
				} : void 0
			};
		}, q = /* @__PURE__ */ new Map(), J = (e) => {
			let t = q.get(e);
			return t || q.set(e, t = {
				x: {
					x: 0,
					v: 0
				},
				y: {
					x: 0,
					v: 0
				},
				by: null,
				driftX: 0,
				driftY: 0,
				own: null,
				moved: "",
				scaled: ""
			}), t;
		}, dr = (e, t) => {
			let n = e.getBoundingClientRect();
			return {
				x: n.left + n.width / 2 - t.x.x,
				y: n.top + n.height / 2 - t.y.x
			};
		}, ei = (e, t) => {
			t.by = null, e.held = !1;
		}, Y = (t, n, r) => {
			let i = q.get(t);
			if (!i && t.grow === void 0) return !1;
			let a = U(t);
			if (!a) return !1;
			let o = i ?? J(t);
			o.by && (t.pull !== !0 || !c.on) && ei(t, o);
			let s = 1, l = 1, u = !1;
			if (r) o.x.x = o.x.v = o.y.x = o.y.v = o.driftX = o.driftY = 0;
			else if (o.by || o.x.x !== 0 || o.y.x !== 0 || o.x.v !== 0 || o.y.v !== 0 || o.driftX !== 0 || o.driftY !== 0) {
				let t = Math.max(a.offsetWidth, 1), r = Math.max(a.offsetHeight, 1), i = Math.max(t, r), d = i <= c.smallUntil, f = 0, p = 0, m = o.by;
				if (m) {
					let e = dr(a, o), s = d ? m.nowX - m.x - (e.x - m.cx) : m.nowX - S(m.nowX, e.x - t / 2, e.x + t / 2), l = d ? m.nowY - m.y - (e.y - m.cy) : m.nowY - S(m.nowY, e.y - r / 2, e.y + r / 2), u = d ? c.smallReach + c.smallReachPerPx * i : Math.min(c.reachMax, c.reach + c.reachPerPx * i);
					f = y(s, u, c.resistance), p = y(l, u, c.resistance), n > 0 && (o.driftX += ((e.x - m.lastX) / n - o.driftX) * Math.min(1, n * c.driftIn), o.driftY += ((e.y - m.lastY) / n - o.driftY) * Math.min(1, n * c.driftIn)), m.lastX = e.x, m.lastY = e.y;
				} else o.driftX = Math.abs(o.driftX) < 1 ? 0 : o.driftX * Math.exp(-n * c.driftOut), o.driftY = Math.abs(o.driftY) < 1 ? 0 : o.driftY * Math.exp(-n * c.driftOut);
				let h = m ? {
					omega: 2 * Math.PI / (c.follow + c.followPerPx * m.size),
					zeta: 1
				} : {
					omega: 2 * Math.PI / c.release,
					zeta: 1 - c.releaseBounce
				}, g = e(o.x, f, h, n), _ = e(o.y, p, h, n), v = d ? c.smallStretchMax : c.stretchMax, b = (e, t, n) => Math.min(v, c.stretch * Math.abs(e.x) / t + c.stretchPerSpeed * Math.abs(e.v) + c.stretchPerDrift * Math.abs(n)), x = b(o.x, t, o.driftX), ee = b(o.y, r, o.driftY);
				s = (1 + x) / Math.sqrt(1 + ee), l = (1 + ee) / Math.sqrt(1 + x), u = !!m || g || _ || o.driftX !== 0 || o.driftY !== 0;
			}
			let d = Math.abs(o.x.x) > .01 || Math.abs(o.y.x) > .01, f = `${o.x.x.toFixed(3)}px`, p = `${o.y.x.toFixed(3)}px`, m = d ? o.own ? `calc(${o.own[0]} + ${f}) calc(${o.own[1] ?? "0px"} + ${p})` : `${f} ${p}` : "", h = t.grow ?? 1, g = Math.abs(s - 1) < 1e-4 && Math.abs(l - 1) < 1e-4, _ = g ? h === 1 ? "" : h.toFixed(4) : `${(h * s).toFixed(5)} ${(h * l).toFixed(5)}`;
			(m !== o.moved || _ !== o.scaled) && (u = !0), m !== o.moved && (a.style.translate = o.moved = m), _ !== o.scaled && (a.style.scale = o.scaled = _);
			let v = t.pulled ??= {
				x: 0,
				y: 0,
				sx: 1,
				sy: 1
			};
			return v.x = d ? o.x.x : 0, v.y = d ? o.y.x : 0, v.sx = g ? 1 : s, v.sy = g ? 1 : l, u;
		}, ti = (e) => {
			let t = B.x - e.screenX, n = B.y - e.screenY, r = Math.hypot(t, n), i = e.cursorLight ? B.mix : 0;
			return {
				aim: i > 0 && r > .5 ? Math.round(360 / Math.PI * Math.atan2(n, t)) * Math.PI / 360 : -Math.PI / 2,
				mix: i
			};
		}, ni = (e, t) => {
			let n = o.on && t.pointerLight !== !1 ? S(e.glow.x) : 0;
			if (n <= 0) return null;
			let r = .2126 * t.surface[0] + .7152 * t.surface[1] + .0722 * t.surface[2], i = e.onBlob && e.blob ? Math.max(e.blob.hx, e.blob.hy) : Math.max(t.hx, t.hy), a = S(o.size * 2 * i, o.sizeMin, Math.max(o.sizeMin, o.sizeMax));
			return [
				e.x,
				e.y,
				a,
				n * S(te(o.strengthDark, o.strength, ne(.25, .6, r)))
			];
		}, ri = Array.from({ length: 4 }, (e, t) => [
			"uNear",
			"uNearShape",
			"uNearTint",
			"uNearLine",
			"uNearLook",
			"uNearShade",
			"uNearMirror",
			"uNearGlow",
			"uNearLight"
		].map((e) => `${e}[${t}]`)), ii = Array.from({ length: 4 }, (e, t) => `uNearPair[${t}]`), ai = ri[0].length * 4 + 2, oi = (e) => e.refraction ? e.strength * Math.max(0, e.tune?.mirror ?? 1) * S((1 - e.refraction.frost) / .4) : 0, si = (e) => {
			let t = e.reflection ? S(e.reflection.height * .55, 24, 96) : 0;
			return {
				deep: .58 * Math.max(1, Math.min(e.hx, e.hy, t || 1e400)),
				reach: oi(e) > 0 && e.reflection ? t : 0,
				soft: +t
			};
		}, X = /* @__PURE__ */ new Map(), Z = /* @__PURE__ */ new Set(), ci = !1, li = (e, t) => {
			let n = U(e);
			if (!n || !t || t.width < 2 || t.height < 2) return null;
			let r = t.scale && t.scale > 0 ? t.scale : 1, i = Math.max(0, Math.min(t.radius, t.hx - .5, t.hy - .5)), a = t.refraction ? (t.band ?? 0) * t.unit : 0;
			return {
				v: e,
				m: t,
				host: n,
				g: r,
				sx: t.screenX,
				sy: t.screenY,
				x: t.screenX + t.bodyX * r,
				y: t.screenY,
				hx: Math.max(t.hx, .5 * t.unit) * r,
				hy: Math.max(t.hy, .5 * t.unit) * r,
				r: i * r,
				fr: Math.min(Math.max(i, a), Math.max(0, Math.min(t.hx, t.hy) - .5)) * r,
				rest: 120 * t.unit * r,
				du: t.unit * r
			};
		}, ui = (e) => Number.parseInt(getComputedStyle(e).zIndex) || 0, di = (e, t, n, r, i) => {
			let a = 1 / e.du, o = t.m, s = o.refraction, c = o.border ? Math.max(0, o.borderWidth ?? 1) : 0, l = o.border ?? o.color;
			i.push((t.x - e.sx) * a, (t.y - e.sy) * a, t.hx * a, t.hy * a), i.push(t.r * a, t.fr * a, Math.max(n * a, .001), Math.max(o.bevel, 2) * t.du * a), i.push(o.color[0], o.color[1], o.color[2], s ? S(s.frost) : 0), i.push(l[0], l[1], l[2], c > 0 ? S(o.borderAlpha ?? 1) : 0), i.push((s?.refract ?? 0) * t.du * a, +!!s, c * t.g * a, ti(o).aim), i.push(o.shadow * o.strength, o.shadowSoftness * t.du * a, o.shadowOffset * t.du * a, t.du * a);
			let u = si(o), d = oi(e.m);
			i.push(u.deep * t.g * a, u.reach * t.g * a, u.soft * t.g * a, d > 0 ? oi(o) / d : 0);
			let f = o.glow ?? ur(t.v);
			f ? i.push((t.sx + f.x * t.g - e.sx) * a, (t.sy + f.y * t.g - e.sy) * a, f.r * t.g * a, Math.max(0, f.amount)) : i.push(0, 0, 1, 0);
			let p = H.get(t.v), m = p ? ni(p, o) : null;
			m ? i.push((t.sx + m[0] * t.g - e.sx) * a, (t.sy + m[1] * t.g - e.sy) * a, m[2] * t.g * a, m[3]) : i.push(0, 0, 1, 0);
			let [h, g] = [ui(e.host), ui(t.host)];
			i.push((h === g ? e.host.compareDocumentPosition(t.host) & Node.DOCUMENT_POSITION_FOLLOWING : g > h) ? 1 : 0, r);
		}, ea = (e) => {
			let t = [], n = /* @__PURE__ */ new Set();
			for (let r of F) {
				if (r.button !== !0 || !r.visible) continue;
				n.add(r);
				let i = e.get(r);
				i === void 0 && e.set(r, i = r.lens(!1));
				let a = li(r, i);
				a && t.push(a);
			}
			Z = n;
			let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
			for (let e of t) {
				let n = [];
				for (let r of t) {
					if (r === e || e.host.contains(r.host) || r.host.contains(e.host)) continue;
					let t = u(Math.min(e.rest, r.rest));
					if (t <= 0) continue;
					let i = Math.max(Math.abs(r.x - e.x) - e.hx - r.hx, Math.abs(r.y - e.y) - e.hy - r.hy), a = t * (1 - ne(.5, 1, i / t));
					a > .05 && n.push({
						b: r,
						gap: i,
						k: a,
						join: (1 - ne(t / 4, t / 2, i)) * S(l.light)
					});
				}
				n.sort((e, t) => e.gap - t.gap);
				let o = [], s = [];
				for (let { b: t, k: r, join: i } of n.slice(0, 4)) di(e, t, r, i, o), s.push(t.host);
				let c = X.get(e.v);
				((c?.length ?? 0) !== o.length || o.some((e, t) => e !== c[t])) && r.add(e.v), o.length ? (X.set(e.v, o), a.add(e.v)) : X.delete(e.v);
				let d = e.v.near ?? [];
				(d.length !== s.length || s.some((e) => !d.includes(e))) && (e.v.near = s.length ? s : void 0, i.add(e.v));
			}
			for (let e of [...X.keys()]) a.has(e) || (X.delete(e), r.add(e));
			return {
				changed: r,
				regrouped: i
			};
		}, ta = {
			grain: 32,
			most: .85
		}, na = (e, t, n, r, i, a) => {
			let o = t.refraction;
			if (!o?.part || a || (o.blur ?? 0) > 0 || (o.radial ?? 0) > 0 || o.bezel && o.bezel.depth > 0 || o.magnify <= -1 || t.blob || t.droplet && t.droplet.r > 0 || t.droplets?.length || e.button === !0 && l.on && X.get(e)?.length) return null;
			let s = t.unit, c = o.magnify >= 0 ? 1 : 1 / (1 + o.magnify), u = Math.max(t.hx, s / 2) + 2, d = Math.max(t.hy, s / 2) + 2, f = Math.abs(o.refract) * (1 + .35 * Math.abs(o.dispersion)) * s, p = Math.max(o.blurCenter, o.blurEdge) + Math.log2(Math.max(s * n / 2.27, .001)), m = 2 ** (Math.ceil(Math.max(p, 0)) + 2) + 4, h = (e, t, r) => {
				let i = Math.max(0, Math.floor(S(e * n, 0, r) - m)), a = Math.min(r, Math.ceil(S(t * n, 0, r) + m)), o = Math.min(r, Math.ceil((a - i) / ta.grain) * ta.grain);
				return [Math.max(0, Math.min(i, r - o)), o];
			}, [g, _] = h(t.cx + Math.min(0, c * (t.bodyX - u)) - f, t.cx + Math.max(0, c * (t.bodyX + u)) + f, r), [v, y] = h(t.cy - c * d - f, t.cy + c * d + f, i);
			return _ * y < ta.most * r * i ? {
				x: g,
				y: v,
				w: _,
				h: y
			} : null;
		}, ra = {
			pad: 3,
			most: .85
		}, ia = (e, t, n, r, i, a) => {
			if (i || a || e.blob || e.droplet && e.droplet.r > 0 || e.droplets?.length) return null;
			let o = e.unit, s = Math.max(e.hx / o, .5), c = Math.max(e.hy / o, .5), l = s, u = c, d = c;
			if (e.shadow * e.strength > 0) {
				let t = e.shadowSoftness, n = e.shadowOffset;
				if (!(t > 0) || !Number.isFinite(n)) return null;
				l = s + 1.5 * t, u = c + Math.max(0, t - n, 1.5 * t - 1.6 * n), d = c + Math.max(0, t + n, 1.5 * t + 1.6 * n);
			}
			let f = o * t, p = (e.cx + e.bodyX) / o, m = e.cy / o, h = Math.max(0, Math.floor((p - l) * f) - ra.pad), g = Math.min(n, Math.ceil((p + l) * f) + ra.pad), _ = Math.max(0, Math.floor((m - u) * f) - ra.pad), v = Math.min(r, Math.ceil((m + d) * f) + ra.pad);
			return g > h && v > _ && (g - h) * (v - _) < ra.most * n * r ? {
				x: h,
				y: _,
				w: g - h,
				h: v - _
			} : null;
		}, aa = (e, t, n, r, i = !1, a = !1) => {
			let s = r === void 0 ? e.lens(t) : r, c = dn.get(e);
			if (c || dn.set(e, c = {
				sent: [],
				box: ""
			}), !s || s.width < 2 || s.height < 2) {
				e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height), c.sent.length = 0;
				return;
			}
			let u = `${s.left}|${s.top}|${s.width}|${s.height}`;
			if (u !== c.box) {
				c.box = u;
				let t = e.canvas.style;
				t.left = `${s.left}px`, t.top = `${s.top}px`, t.width = `${s.width}px`, t.height = `${s.height}px`;
			}
			let d = Math.min(window.devicePixelRatio || 1, 2), f = Math.max(2, Math.round(s.width * d)), p = Math.max(2, Math.round(s.height * d));
			(e.canvas.width !== f || e.canvas.height !== p) && (e.canvas.width = f, e.canvas.height = p, c.sent.length = 0);
			let m = s.unit, h = s.refraction, g = !0, _, y, b = !!h && h.paint.length > 1, x = ue(s, d), te = h?.part ? na(e, s, d, f, p, x) : null;
			if (h) {
				(_ = de.get(e)) || de.set(e, _ = {
					back: {
						tex: null,
						w: 0,
						h: 0
					},
					front: {
						tex: null,
						w: 0,
						h: 0
					},
					w: 0,
					h: 0,
					skip: 0,
					at: 0,
					held: null,
					near: -1e400
				});
				let t = performance.now(), r = _.w === f && _.h === p && _.skip === x, o = ((e, t) => !e || !!t && e.x <= t.x && e.y <= t.y && e.x + e.w >= t.x + t.w && e.y + e.h >= t.y + t.h)(_.held, te);
				B.active && Math.abs(B.x - s.screenX) <= s.width / 2 + dt.reach && Math.abs(B.y - s.screenY) <= s.height / 2 + dt.reach && (_.near = t);
				let c = a && t - _.near > dt.after;
				if (!(g = !n && r && o && (i || c || t - _.at < 120))) {
					let e = x ? Math.max(2, Math.ceil(f / 2 ** x)) : f, n = x ? Math.max(2, Math.ceil(p / 2 ** x)) : p, i = le(e, n, b ? f : 0, b ? p : 0);
					i.back.ctx.setTransform(1, 0, 0, 1, 0, 0), i.back.ctx.clearRect(0, 0, e, n), x ? i.back.ctx.setTransform(e / s.width, 0, 0, n / s.height, 0, 0) : i.back.ctx.setTransform(d, 0, 0, d, 0, 0), b && i.front && (i.front.ctx.setTransform(1, 0, 0, 1, 0, 0), i.front.ctx.clearRect(0, 0, f, p), i.front.ctx.setTransform(d, 0, 0, d, 0, 0)), (g = h.paint(i.back.ctx, (i.front ?? re).ctx) === !1 && r && o) || (y = i, _.w = f, _.h = p, _.skip = x, _.at = t);
				}
			}
			N.length = sn.length = cn.length = 0;
			let ne = h ? S((1 - h.frost) / .4) : 0, w = s.strength * Math.max(0, s.tune?.mirror ?? 1) * ne, T = w > .001 ? s.reflection : void 0;
			if (t && s.reflection && !T) {
				let t = k.get(e);
				t && (t.due = !0);
			}
			let E, ae = !1, oe, se = -1;
			if (T) {
				let r = k.get(e);
				r || (at(), k.set(e, r = {
					pic: {
						tex: null,
						w: 0,
						h: 0
					},
					was: {
						tex: null,
						w: 0,
						h: 0
					},
					next: {
						tex: null,
						w: 0,
						h: 0
					},
					since: 0,
					over: 0,
					even: !1,
					dx: 0,
					dy: 0,
					glance: null,
					w: 0,
					h: 0,
					at: 0,
					left: 0,
					top: 0,
					reach: 0,
					due: !0,
					timer: 0,
					busy: !1
				})), oe = r;
				let i = r, a = S(T.height * .55, 24, 96), o = Math.max(2, Math.ceil((s.width + 2 * a) * .5)), c = Math.max(2, Math.ceil((s.height + 2 * a) * .5)), l = performance.now();
				if ((t || T.live && n || r.w !== o || r.h !== c || r.reach !== a) && (r.due = !0), !(r.due && r.w && e.around === "moving" && !T.live)) {
					if (r.due && r.w && ct && !T.live && l - r.at < 2e3) r.busy = !0;
					else if (r.due && r.w && l - r.at < 400) r.timer || (r.timer = window.setTimeout(() => {
						i.timer = 0, k.get(e) === i && (e.repaint = !0, Q());
					}, 400 - (l - r.at)));
					else if (r.due) {
						r.due = !1, (O.canvas.width !== o || O.canvas.height !== c) && (O.canvas.width = o, O.canvas.height = c);
						let e = O.ctx;
						e.setTransform(1, 0, 0, 1, 0, 0), e.clearRect(0, 0, o, c), e.setTransform(.5, 0, 0, .5, a * .5, a * .5), T.paint(e, a), E = r, r.since && l - r.since >= r.over && ot(r);
						let t = Math.max(0, T.live ? 400 : 600), n = r.pic.tex !== null && r.w === o && r.h === c && r.reach === a, i = t > 0 ? rt(O.canvas) : null;
						n && i && r.glance && it(i, r.glance) && at() ? (ae = !0, r.since = l, r.over = t, r.even = !!T.live, r.dx = (s.left - r.left) * .5 / o, r.dy = -(s.top - r.top) * .5 / c) : n || (r.since = 0), r.glance = i, r.w = o, r.h = c, r.at = l, r.left = s.left, r.top = s.top, r.reach = a, et.push(r), g = !1;
					}
				}
				if (r.since) {
					g = !1;
					let t = (l - r.since) / r.over;
					se = t >= 1 ? 1 : r.even ? t : .5 - .5 * Math.cos(Math.PI * t), t < 1 && tt.add(e);
				}
				P("uAroundBox", (r.left - s.left - r.reach) / m, (r.top - s.top - r.reach) / m, r.w / .5 / m, r.h / .5 / m), P("uAroundScale", .5 * m), P("uReach", a / m);
			} else P("uAroundBox", 0, 0, 1, 1), P("uAroundScale", 1), P("uReach", 0);
			P("uTextured", +!!h), P("uRefract", h?.refract ?? 0), P("uMag", h?.magnify ?? 0), P("uDisp", h?.dispersion ?? 0), P("uBlurCenter", h?.blurCenter ?? 0), P("uBlurEdge", h?.blurEdge ?? 0), P("uBlurShift", Math.log2(Math.max(m * d / 2.27, .001))), P("uFrost", h?.frost ?? 0), P("uBackSkip", x), P("uFrostBlur", Math.max(0, h?.blur ?? 0) / m), P("uFrostMix", S(h?.blurMix ?? 1));
			let ce = Math.max(0, h?.radial ?? 0);
			P("uRadial", ce * window.innerWidth / m, ce * window.innerHeight / m);
			let D = h?.bezel && h.bezel.depth > 0 ? h.bezel : void 0;
			P("uBezel", D ? D.depth / m : 0, D ? D.bend / m : 0, D ? S(D.zoom ?? 1, .25, 8) : 1, D ? Math.max(0, D.split ?? 0) : 0), P("uBezelShine", D ? S(D.shine ?? 0) : 0), P("uCssPx", 1 / m), P("uSize", f, p), P("uRoom", Math.max(0, s.room?.x ?? 0) * d, Math.max(0, s.room?.top ?? 0) * d), P("uUnit", m * d), P("uDevicePx", 1 / (m * d)), P("uCenter", s.cx / m, s.cy / m), P("uHalf", Math.max(s.hx / m, .5), Math.max(s.hy / m, .5));
			let A = Math.max(0, Math.min(s.radius, s.hx - .5, s.hy - .5) / m);
			P("uRadius", A);
			let nt = h ? D ? D.depth / m : s.band ?? 0 : 0;
			P("uBand", nt);
			let j = (e) => Math.min(Math.max(e, nt), Math.max(0, (Math.min(s.hx, s.hy) - .5) / m));
			P("uFieldRadius", j(A));
			let [lt, an, on, ln] = s.corners ? s.corners.map((e) => Math.max(0, Math.min(e, s.hx - .5, s.hy - .5) / m)) : [
				A,
				A,
				A,
				A
			];
			P("uCorners", lt, an, on, ln), P("uFieldCorners", j(lt), j(an), j(on), j(ln)), P("uBodyX", s.bodyX / m), P("uDrop", (s.droplet?.x ?? 0) / m, (s.droplet?.r ?? 0) / m, (s.droplet?.k ?? 0) / m);
			let F = s.droplets, er = F ? Math.min(ie.length, F.length) : 0;
			P("uDropCount", er);
			for (let e = 0; e < er; e++) P(ie[e], F[e].x / m, F[e].y / m, F[e].r / m, F[e].k / m);
			let I = s.blob;
			P("uBlob", (I?.x ?? 0) / m, (I?.y ?? 0) / m, (I?.hx ?? 0) / m, (I?.hy ?? 0) / m), P("uBlobShape", (I?.r ?? 0) / m, (I?.k ?? 0) / m), P("uBlobNeck", (I?.neck?.x ?? 0) / m, (I?.neck?.w ?? 0) / m), P("uBlobFade", I?.fade?.amount ?? 0, I?.fade?.reach ?? .5);
			let L = I?.material;
			P("uBlobMat", S(L?.frost ?? 0), Math.max(0, L?.blur ?? 0) / m, Math.max(.05, L?.bendCurve ?? 1.6), .35 * Math.max(.05, L?.bendDepth ?? 1)), P("uBlobLine", Math.max(0, L?.borderWidth ?? 0) / m, S(L?.borderAlpha ?? 0), +!!L, S(L?.borderShade ?? 1));
			let R = L?.color ?? s.color;
			P("uBlobLook", R[0], R[1], R[2], Math.max(0, L?.saturation ?? s.tune?.saturation ?? 1)), P("uBevel", Math.max(s.bevel, 2));
			let z = s.tune ?? {};
			P("uRim", .55 * s.strength * (z.rim ?? 1)), P("uCaustic", .08 * s.strength * (z.caustic ?? 1)), P("uInner", .1 * s.strength * (z.inner ?? 1)), P("uTopRefl", .3 * s.strength * (z.reflection ?? 1)), P("uTopBase", .02 * s.strength * (z.reflection ?? 1)), P("uRimWidth", Math.max(.05, z.rimWidth ?? 1)), P("uFresnel", .02 * (z.fresnel ?? 1));
			let tr = s.reflection ? S(s.reflection.height * .55, 24, 96) : 0, nr = .58 * Math.max(1, Math.min(s.hx, s.hy, tr || 1e400)) / m;
			P("uMirror", S(1) * w, .7 * w, nr, S(.65)), P("uSoft", +tr / m), P("uSeen", .25, .35, .4, 1.8), P("uBounce", .6, S(1) * ne), P("uFall", 1), P("uUnder", .08, .24), P("uBendCurve", Math.max(.05, z.bendCurve ?? 1.6)), P("uEdgeBand", .35 * Math.max(.05, z.bendDepth ?? 1)), P("uSaturation", Math.max(0, z.saturation ?? 1)), P("uFrostEdge", Math.max(.05, z.frostEdge ?? 1)), P("uShadow", s.shadow * s.strength), P("uShadowSoft", s.shadowSoftness), P("uShadowOffset", s.shadowOffset), P("uShadowFlush", +!!s.shadowFlush), P("uSurface", ...s.surface), P("uColor", ...s.color), P("uEdgeClear", s.edgeClear), P("uBorder", ...s.border ?? s.color);
			let sr = s.outline && s.outline.alpha > 0 ? Math.max(0, s.outline.width) : 0;
			P("uBorderWidth", s.border ? (Math.max(0, s.borderWidth ?? 1) + sr) / m : 0), P("uOutline", ...s.outline?.color ?? s.color, sr ? S(s.outline.alpha) : 0), P("uOutlineWidth", sr / m), P("uBorderAlpha", S(s.borderAlpha ?? 1));
			let { aim: cr, mix: W } = ti(s);
			P("uLightDir", Math.cos(cr), Math.sin(cr)), P("uLightMix", W);
			let G = s.glow ?? ur(e);
			P("uGlow", (G?.x ?? 0) / m, (G?.y ?? 0) / m, (G?.r ?? 0) / m, Math.max(0, G?.amount ?? 0)), P("uGlowHalo", G?.halo ? G.halo.around === "blob" && I ? 2 : 1 : 0, S(G?.halo?.amount ?? 0)), P("uGlowBlob", S(G?.blob ?? 1));
			let K = H.get(e), lr = s.lightOf && s.lightOf !== e ? H.get(s.lightOf) : void 0;
			if (lr) K = {
				...lr,
				x: lr.x + lr.sx - lr.bodyX - s.screenX,
				y: lr.y + lr.sy - s.screenY
			};
			else if (o.on && s.pointerLight !== !1) {
				if (!K) {
					let t = U(e);
					K = {
						glow: {
							x: 0,
							v: 0
						},
						x: 0,
						y: 0,
						press: !1,
						key: !1,
						free: !!t && getComputedStyle(t).pointerEvents === "none",
						sx: 0,
						sy: 0,
						hx: 0,
						hy: 0,
						bodyX: 0,
						blob: null,
						onBlob: !1
					}, H.set(e, K);
				}
				K.sx = s.screenX + s.bodyX, K.sy = s.screenY, K.hx = s.hx, K.hy = s.hy, K.bodyX = s.bodyX, K.blob = I ? {
					x: I.x,
					y: I.y,
					hx: I.hx,
					hy: I.hy
				} : null;
				let t = K.press || V.id !== -1 && ar(e, K) && or(e);
				t !== K.press && (rr = !0, t && (K.x = V.x - s.screenX, K.y = V.y - s.screenY, K.onBlob = ir(K) && (Math.abs(V.x - K.sx) > K.hx || Math.abs(V.y - K.sy) > K.hy))), K.press = t;
			}
			let q = K ? ni(K, s) : null;
			q ? P("uLight", q[0] / m, q[1] / m, q[2] / m, q[3]) : P("uLight", 0, 0, 1, 0);
			let J = e.button === !0 && l.on ? X.get(e) : void 0, dr = J ? Math.min(4, J.length / ai) : 0;
			P("uNearCount", dr), dr && P("uNearFade", Math.max(.01, l.lightFade));
			for (let e = 0; e < dr; e++) {
				let t = ri[e];
				for (let n = 0; n < t.length; n++) {
					let r = e * ai + n * 4;
					P(t[n], J[r], J[r + 1], J[r + 2], J[r + 3]);
				}
				P(ii[e], J[e * ai + ai - 2], J[e * ai + ai - 1]);
			}
			if (g && c.sent.length === N.length && N.every((e, t) => e === c.sent[t])) return;
			c.sent = N.slice(), (v.width < f || v.height < p) && (v.width = Math.max(v.width, f), v.height = Math.max(v.height, p)), C.viewport(0, 0, f, p), C.activeTexture(C.TEXTURE0), _ && y ? _.held = ee(_.back, y.back.canvas, !0, te) : C.bindTexture(C.TEXTURE_2D, _?.back.tex ?? ut.back), C.activeTexture(C.TEXTURE1), _ && y?.front && b ? ee(_.front, y.front.canvas, !1) : C.bindTexture(C.TEXTURE_2D, b && _?.front.tex || ut.front), E && ae ? ([E.pic, E.was] = [E.was, E.pic], C.activeTexture(C.TEXTURE5), ee(E.next, O.canvas, !0)) : E && (C.activeTexture(E.since ? C.TEXTURE5 : C.TEXTURE2), ee(E.since ? E.next : E.pic, O.canvas, !0)), oe?.since && (se >= 1 ? ot(oe) : st(oe, se, f, p)), C.activeTexture(C.TEXTURE2), C.bindTexture(C.TEXTURE_2D, oe?.pic.tex || ut.back), un();
			let ei = h && !I?.material ? Math.max(0, h.blur ?? 0) * Math.min(1, Math.max(.05, z.frostEdge ?? 1)) * d : 0, Y = ei >= en.sigma && 4 * s.hx * s.hy * d * d >= en.area ? Math.min(en.most, Math.floor(ei / en.texel)) : 0, oi = Y >= 2 ? Math.ceil(f / Y) + 1 : 0, si = Y >= 2 ? Math.ceil(p / Y) + 1 : 0;
			if (Y >= 2 && rn(oi, si)) {
				let e = 1 / (Y * M.w), t = 1 / (Y * M.h);
				C.activeTexture(C.TEXTURE3), C.bindTexture(C.TEXTURE_2D, ut.front), C.bindFramebuffer(C.FRAMEBUFFER, M.fbo), C.invalidateFramebuffer(C.FRAMEBUFFER, [C.COLOR_ATTACHMENT0]), C.viewport(0, 0, oi, si), C.uniform4f(tn, 1, Y, e, t), C.drawArrays(C.TRIANGLES, 0, 3), C.bindFramebuffer(C.FRAMEBUFFER, null), C.viewport(0, 0, f, p), C.bindTexture(C.TEXTURE_2D, M.tex), C.uniform4f(tn, 2, Y, e, t), nn = 2;
			} else nn &&= (C.uniform4f(tn, 0, 1, 0, 0), 0);
			let Z = ia(s, d, f, p, dr, !!G?.halo);
			Z && (C.enable(C.SCISSOR_TEST), C.scissor(Z.x, p - Z.y - Z.h, Z.w, Z.h)), C.drawArrays(C.TRIANGLES, 0, 3), e.ctx.clearRect(0, 0, f, p), Z ? (C.disable(C.SCISSOR_TEST), e.ctx.drawImage(v, Z.x, v.height - p + Z.y, Z.w, Z.h, Z.x, Z.y, Z.w, Z.h)) : e.ctx.drawImage(v, 0, v.height - p, f, p, 0, 0, f, p), e.drawn?.();
		}, oa = /* @__PURE__ */ new Set(), sa = (e) => {
			let t = !1;
			for (let n of [...oa]) n(e) ? t = !0 : oa.delete(n);
			return t;
		}, ca = !1, la = 0, ua = (e) => {
			let t = la ? Math.min((e - la) / 1e3, 1 / 30) : 1 / 60;
			la = e, (ca = sa(t)) ? requestAnimationFrame(ua) : la = 0;
		}, da = () => {
			!ca && oa.size && (ca = !0, requestAnimationFrame(ua));
		}, eo = 0, to = 0, no = (e) => {
			if (eo = 0, I) return;
			let t = to ? Math.min((e - to) / 1e3, 1 / 30) : 1 / 60;
			to = e;
			let n = er.matches, r = B.active && !n ? 1 : 0, i = B.mix;
			B.mix += (r - B.mix) * Math.min(1, t * 6), Math.abs(B.mix - r) < .002 && (B.mix = r);
			let a = B.moved || B.mix !== i;
			B.moved = !1;
			let o = B.mix !== r;
			ct = lt || o, sa(t) && (o = ct = !0);
			let s = l.on;
			if (!s && X.size) {
				for (let e of X.keys()) e.near = void 0, e.dirty = !0;
				X.clear();
			}
			let c = [], u = !1, d = !1, f = ci;
			ci = !1;
			for (let e of F) {
				let r = e.step(t, n), i = Y(e, t, n), l = r || i, p = sr(e, t, n), m = lr(e, t, n), h = p || m;
				(l || h) && (o = ct = !0);
				let g = s && e.button === !0;
				g && e.visible !== Z.has(e) && (f = !0);
				let _ = tt.delete(e);
				if (!e.visible) continue;
				let v = e.repaint === !0;
				if (e.around === "changed") {
					let t = k.get(e);
					t && u ? d = !0 : (e.around = void 0, t && (u = _ = t.due = !0));
				}
				if (l || h || e.dirty || v || a || _) {
					let t = !(l || h || e.dirty || v || a), n = e.dirty;
					e.dirty = !1, e.repaint = !1;
					let r = !(l || h || n || v);
					g ? c.push({
						v: e,
						refresh: n,
						repaint: l || n || v,
						kept: t,
						lightOnly: r
					}) : aa(e, n, l || n || v, void 0, t, r);
				}
			}
			if (s && (c.length || f)) {
				let e = /* @__PURE__ */ new Map();
				for (let t of c) e.set(t.v, t.v.lens(t.refresh));
				let { changed: t, regrouped: n } = ea(e);
				for (let r of c) aa(r.v, r.refresh, r.repaint || n.has(r.v), e.get(r.v), r.kept, r.lightOnly && !t.has(r.v) && !n.has(r.v));
				for (let r of t) r.visible && !c.some((e) => e.v === r) && aa(r, !1, n.has(r), e.get(r));
			}
			if (rr && (o = !0), rr = !1, o) for (let e of et) e.busy = !0;
			if (et.length = 0, lt = o, o) Q();
			else {
				eo || (to = 0);
				let e = !1;
				for (let [t, n] of k) n.busy && (n.busy = !1, n.due = !0, n.at = 0, t.repaint = !0, e = !0);
				e && Q();
			}
			(tt.size || d) && Q();
		}, Q = () => {
			!eo && !I && (eo = requestAnimationFrame(no));
		}, ro = () => {
			for (let e of F) e.dirty = !0;
			Q();
		}, $ = {
			at: 0,
			timer: 0,
			boxes: /* @__PURE__ */ new Set(),
			beside: /* @__PURE__ */ new Set()
		}, io = () => {
			let e = 120 - (performance.now() - $.at);
			if (e > 1) {
				$.timer = window.setTimeout(io, e);
				return;
			}
			$.timer = 0, $.boxes.clear();
			let t = !1;
			for (let e of $.beside) F.has(e) && (e.around = "changed", t = !0);
			$.beside.clear(), t && Q();
		};
		window.addEventListener("scroll", (e) => {
			let t = e.target instanceof Element ? e.target : null;
			if (t && k.size) {
				if (!$.boxes.has(t)) {
					$.boxes.add(t);
					let e;
					for (let [n, r] of k) {
						if (!n.visible || !r.w || $.beside.has(n) || t.contains(n.canvas)) continue;
						e ??= t.getBoundingClientRect();
						let i = n.canvas.getBoundingClientRect();
						e.right > i.left - r.reach && e.left < i.right + r.reach && e.bottom > i.top - r.reach && e.top < i.bottom + r.reach && ($.beside.add(n), n.around = "moving");
					}
				}
				$.at = e.timeStamp, $.timer ||= window.setTimeout(io, 120);
			}
		}, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointermove", (e) => {
			e.pointerType === "mouse" && (B.x = e.clientX, B.y = e.clientY, B.active = !0, B.moved = !0, Q());
		}, { passive: !0 }), document.documentElement.addEventListener("pointerleave", () => {
			B.active = !1, B.moved = !0, Q();
		}), window.addEventListener("pointerdown", (e) => {
			if (!c.on || e.button !== 0 || er.matches || !(e.target instanceof Node) || f.has(e)) return;
			let t = null, n = null;
			for (let r of F) {
				let i = U(r);
				if (r.pull === !0 && i && i.contains(e.target) && !i.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
					if (q.get(r)?.by) return;
					(!n || n.contains(i)) && (t = r, n = i);
				}
			}
			if (!t || !n) return;
			let r = J(t);
			if (!r.moved) {
				let e = getComputedStyle(n).translate;
				r.own = !e || e === "none" ? null : e.split(" ");
			}
			let i = dr(n, r);
			r.by = {
				id: e.pointerId,
				x: e.clientX,
				y: e.clientY,
				nowX: e.clientX,
				nowY: e.clientY,
				cx: i.x,
				cy: i.y,
				lastX: i.x,
				lastY: i.y,
				size: Math.max(n.offsetWidth, n.offsetHeight)
			}, r.driftX = r.driftY = 0, t.held = !0, Q();
		}, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointermove", (e) => {
			for (let t of q.values()) t.by?.id === e.pointerId && (t.by.nowX = e.clientX, t.by.nowY = e.clientY, Q());
		}, {
			passive: !0,
			capture: !0
		});
		let ao = (e) => {
			for (let [t, n] of q) n.by?.id === e.pointerId && (ei(t, n), Q());
		};
		window.addEventListener("pointerup", ao, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointercancel", ao, {
			passive: !0,
			capture: !0
		});
		let oo = () => {
			B.moved = !0, Q();
		};
		window.addEventListener("pointermove", (e) => {
			o.on && e.pointerId === V.id && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, oo());
		}, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointerdown", (e) => {
			o.on && e.button === 0 && !f.has(e) && (V.x = e.clientX, V.y = e.clientY, V.over = e.target, V.id = e.pointerId, oo());
		}, {
			passive: !0,
			capture: !0
		});
		let so = (e) => {
			if (e.pointerId === V.id) {
				V.id = -1;
				for (let e of H.values()) e.press = !1;
				oo();
			}
		};
		window.addEventListener("pointerup", so, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointercancel", so, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointerdown", (e) => {
			if (e.button !== 0 || f.has(e) || !(e.target instanceof Node)) return;
			let t = e.target instanceof Element ? e.target.closest(cr) : null, n = t && !t.matches("[data-disabled], [aria-disabled=\"true\"]") ? t : null, r = null, i = null;
			for (let t of F) {
				let a = U(t);
				a && !a.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]") && ((t.button === !0 ? !(t.pressArea ?? a).contains(e.target) : !n || t.choices === !1 || !t.visible || !a.contains(n)) || (!i || i.contains(a)) && (r = t, i = a));
			}
			let a = r && K(r, e.clientX, e.clientY, r.button === !0 ? void 0 : n ?? void 0);
			a && (a.by = e.pointerId);
		}, {
			passive: !0,
			capture: !0
		});
		let co = (e) => {
			for (let t of W.values()) t.by === e.pointerId && (t.by = -1, Q());
		};
		window.addEventListener("pointerup", co, {
			passive: !0,
			capture: !0
		}), window.addEventListener("pointercancel", co, {
			passive: !0,
			capture: !0
		});
		let lo = (e) => {
			if (e.key !== " " && e.key !== "Enter") return;
			let t = e.type === "keydown";
			if (t && e.repeat) return;
			if (!t) {
				for (let e of W.values()) e.key = !1;
				return Q();
			}
			let n = document.activeElement;
			if (!n) return;
			let r = n.closest(cr), i = r && !r.matches("[data-disabled], [aria-disabled=\"true\"]") ? r : null, a = null, o = null;
			for (let e of F) {
				let t = U(e);
				if (t && !t.matches(":disabled, [data-disabled], [aria-disabled=\"true\"]")) {
					if (e.button === !0) {
						if (!n.contains(e.canvas)) continue;
						let t = K(e);
						t && (t.key = !0);
					} else i && e.choices !== !1 && e.visible && t.contains(i) && (!o || o.contains(t)) && (a = e, o = t);
				}
			}
			if (a && i) {
				let e = i.getBoundingClientRect(), t = K(a, e.left + e.width / 2, e.top + e.height / 2, i);
				t && (t.key = !0);
			}
			Q();
		};
		window.addEventListener("keydown", lo, !0), window.addEventListener("keyup", lo, !0), window.addEventListener("focusout", () => {
			for (let e of W.values()) e.key = !1;
			Q();
		}, !0);
		let uo = (e) => {
			if (e.key !== " " && e.key !== "Enter") return;
			let t = e.type === "keydown";
			if (t && (!o.on || e.repeat)) return;
			let n = document.activeElement;
			for (let [e, r] of H) {
				let i = t && !r.free && !!n && n.contains(e.canvas);
				i && !r.key && !r.press && (r.x = r.bodyX, r.y = 0), r.key = i;
			}
			Q();
		};
		return window.addEventListener("keydown", uo, !0), window.addEventListener("keyup", uo, !0), window.addEventListener("focusout", () => {
			for (let e of H.values()) e.key = !1;
			Q();
		}, !0), new MutationObserver(ro).observe(document.documentElement, {
			attributes: !0,
			attributeFilter: [
				"class",
				"data-theme",
				"style"
			]
		}), new MutationObserver(ro).observe(document.body, {
			attributes: !0,
			attributeFilter: ["data-theme"],
			subtree: !0
		}), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", ro), window.addEventListener("resize", ro, { passive: !0 }), v.addEventListener("webglcontextlost", () => {
			I = !0;
			for (let e of F) e.lost(), e.ctx.clearRect(0, 0, e.canvas.width, e.canvas.height);
			for (let [e, t] of q) {
				let n = U(e);
				e.held = !1, n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
			}
			q.clear(), da(), se = void 0;
		}), {
			add: (e) => {
				F.add(e), ci = !0, Q();
			},
			remove: (e) => {
				F.delete(e), H.delete(e), W.delete(e), e.button === !0 && (ci = !0, Q()), X.delete(e), Z.delete(e), e.near = void 0;
				let t = q.get(e);
				if (t) {
					q.delete(e), e.held = !1;
					let n = U(e);
					n && t.moved && (n.style.translate = ""), n && t.scaled && (n.style.scale = "");
				}
				let n = k.get(e);
				n && (k.delete(e), tt.delete(e), clearTimeout(n.timer), C.deleteTexture(n.pic.tex), C.deleteTexture(n.was.tex), C.deleteTexture(n.next.tex));
				let r = de.get(e);
				r && (de.delete(e), C.deleteTexture(r.back.tex), C.deleteTexture(r.front.tex));
			},
			wake: Q,
			light: (e, t) => {
				e.button === !0 || t?.press ? K(e, void 0, void 0, void 0, t?.on, t?.press === !0 && e.button !== !0, t?.brief) : K(e, void 0, void 0, t?.on ?? U(e) ?? void 0, void 0, !1, t?.brief);
			},
			lit: (e) => (W.get(e)?.glow.x ?? 0) > .004 || (H.get(e)?.glow.x ?? 0) > .004,
			drive: (e) => (oa.add(e), I ? da() : Q(), () => void oa.delete(e)),
			resolveColor: d
		};
	}()), se);
}
export { e as C, ne as S, _ as T, ce as _, f as a, g as b, x as c, c as d, p as f, u as g, S as h, b as i, i as l, v as m, t as n, o, s as p, n as r, ee as s, d as t, a as u, te as v, T as w, re as x, C as y };
