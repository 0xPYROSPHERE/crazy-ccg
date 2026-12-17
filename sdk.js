(() => {
    var e = {
        620(e, t, n) {
            var r = 1 / 0,
                i = 9007199254740991,
                s = 17976931348623157e292,
                a = NaN,
                o = "[object Arguments]",
                d = "[object Map]",
                u = "[object Promise]",
                c = "[object Set]",
                l = "[object String]",
                h = "[object Symbol]",
                f = "[object WeakMap]",
                g = "[object DataView]",
                p = /^\s+|\s+$/g,
                b = /^[-+]0x[0-9a-f]+$/i,
                y = /^0b[01]+$/i,
                m = /^\[object .+?Constructor\]$/,
                v = /^0o[0-7]+$/i,
                w = /^(?:0|[1-9]\d*)$/,
                I = "\\ud800-\\udfff",
                E = "\\u0300-\\u036f\\ufe20-\\ufe23",
                S = "\\u20d0-\\u20f0",
                A = "\\ufe0e\\ufe0f",
                T = "[" + I + "]",
                k = "[" + E + S + "]",
                L = "\\ud83c[\\udffb-\\udfff]",
                D = "[^" + I + "]",
                _ = "(?:\\ud83c[\\udde6-\\uddff]){2}",
                C = "[\\ud800-\\udbff][\\udc00-\\udfff]",
                B = "\\u200d",
                O = "(?:" + k + "|" + L + ")" + "?",
                P = "[" + A + "]?",
                z = P + O + ("(?:" + B + "(?:" + [D, _, C].join("|") + ")" + P + O + ")*"),
                M = "(?:" + [D + k + "?", k, _, C, T].join("|") + ")",
                j = RegExp(L + "(?=" + L + ")|" + M + z, "g"),
                q = RegExp("[" + B + I + E + S + A + "]"),
                R = parseInt,
                x = "object" == typeof n.g && n.g && n.g.Object === Object && n.g,
                F = "object" == typeof self && self && self.Object === Object && self,
                N = x || F || Function("return this")();
            function $(e, t) {
                return (function (e, t) {
                    for (var n = -1, r = e ? e.length : 0, i = Array(r); ++n < r; ) i[n] = t(e[n], n, e);
                    return i;
                })(t, function (t) {
                    return e[t];
                });
            }
            function K(e) {
                var t = -1,
                    n = Array(e.size);
                return (
                    e.forEach(function (e, r) {
                        n[++t] = [r, e];
                    }),
                    n
                );
            }
            function G(e) {
                var t = -1,
                    n = Array(e.size);
                return (
                    e.forEach(function (e) {
                        n[++t] = e;
                    }),
                    n
                );
            }
            function V(e) {
                return (function (e) {
                    return q.test(e);
                })(e)
                    ? (function (e) {
                          return e.match(j) || [];
                      })(e)
                    : (function (e) {
                          return e.split("");
                      })(e);
            }
            var U,
                Y,
                Z,
                W = Function.prototype,
                Q = Object.prototype,
                H = N["__core-js_shared__"],
                J = (U = /[^.]+$/.exec((H && H.keys && H.keys.IE_PROTO) || "")) ? "Symbol(src)_1." + U : "",
                X = W.toString,
                ee = Q.hasOwnProperty,
                te = Q.toString,
                ne = RegExp(
                    "^" +
                        X.call(ee)
                            .replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")
                            .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") +
                        "$"
                ),
                re = N.Symbol,
                ie = re ? re.iterator : void 0,
                se = Q.propertyIsEnumerable,
                ae = Math.floor,
                oe =
                    ((Y = Object.keys),
                    (Z = Object),
                    function (e) {
                        return Y(Z(e));
                    }),
                de = Math.random,
                ue = Se(N, "DataView"),
                ce = Se(N, "Map"),
                le = Se(N, "Promise"),
                he = Se(N, "Set"),
                fe = Se(N, "WeakMap"),
                ge = ke(ue),
                pe = ke(ce),
                be = ke(le),
                ye = ke(he),
                me = ke(fe);
            function ve(e, t) {
                var n =
                        De(e) ||
                        (function (e) {
                            return (
                                (function (e) {
                                    return Oe(e) && _e(e);
                                })(e) &&
                                ee.call(e, "callee") &&
                                (!se.call(e, "callee") || te.call(e) == o)
                            );
                        })(e)
                            ? (function (e, t) {
                                  for (var n = -1, r = Array(e); ++n < e; ) r[n] = t(n);
                                  return r;
                              })(e.length, String)
                            : [],
                    r = n.length,
                    i = !!r;
                for (var s in e) (!t && !ee.call(e, s)) || (i && ("length" == s || Te(s, r))) || n.push(s);
                return n;
            }
            function we(e) {
                if (
                    !Be(e) ||
                    (function (e) {
                        return !!J && J in e;
                    })(e)
                )
                    return !1;
                var t =
                    Ce(e) ||
                    (function (e) {
                        var t = !1;
                        if (null != e && "function" != typeof e.toString)
                            try {
                                t = !!(e + "");
                            } catch (e) {}
                        return t;
                    })(e)
                        ? ne
                        : m;
                return t.test(ke(e));
            }
            function Ie(e) {
                if (((n = (t = e) && t.constructor), (r = ("function" == typeof n && n.prototype) || Q), t !== r))
                    return oe(e);
                var t,
                    n,
                    r,
                    i = [];
                for (var s in Object(e)) ee.call(e, s) && "constructor" != s && i.push(s);
                return i;
            }
            function Ee(e, t) {
                return e + ae(de() * (t - e + 1));
            }
            function Se(e, t) {
                var n = (function (e, t) {
                    return null == e ? void 0 : e[t];
                })(e, t);
                return we(n) ? n : void 0;
            }
            var Ae = function (e) {
                return te.call(e);
            };
            function Te(e, t) {
                return !!(t = t ?? i) && ("number" == typeof e || w.test(e)) && e > -1 && e % 1 == 0 && e < t;
            }
            function ke(e) {
                if (null != e) {
                    try {
                        return X.call(e);
                    } catch (e) {}
                    try {
                        return e + "";
                    } catch (e) {}
                }
                return "";
            }
            function Le(e, t, n) {
                var i,
                    o,
                    u,
                    f = -1,
                    g = (function (e) {
                        if (!e) return [];
                        if (_e(e))
                            return (function (e) {
                                return "string" == typeof e || (!De(e) && Oe(e) && te.call(e) == l);
                            })(e)
                                ? V(e)
                                : (function (e, t) {
                                      var n = -1,
                                          r = e.length;
                                      for (t || (t = Array(r)); ++n < r; ) t[n] = e[n];
                                      return t;
                                  })(e);
                        if (ie && e[ie])
                            return (function (e) {
                                for (var t, n = []; !(t = e.next()).done; ) n.push(t.value);
                                return n;
                            })(e[ie]());
                        var t = Ae(e),
                            n = t == d ? K : t == c ? G : Pe;
                        return n(e);
                    })(e),
                    m = g.length,
                    w = m - 1;
                for (
                    (
                        n
                            ? (function (e, t, n) {
                                  if (!Be(n)) return !1;
                                  var r = typeof t;
                                  return (
                                      !!("number" == r ? _e(n) && Te(t, n.length) : "string" == r && (t in n)) &&
                                      (function (e, t) {
                                          return e === t || (e != e && t != t);
                                      })(n[t], e)
                                  );
                              })(e, t, n)
                            : void 0 === t
                    )
                        ? (t = 1)
                        : ((i = (function (e) {
                              var t = (function (e) {
                                      return e
                                          ? (e = (function (e) {
                                                if ("number" == typeof e) return e;
                                                if (
                                                    (function (e) {
                                                        return "symbol" == typeof e || (Oe(e) && te.call(e) == h);
                                                    })(e)
                                                )
                                                    return a;
                                                if (Be(e)) {
                                                    var t = "function" == typeof e.valueOf ? e.valueOf() : e;
                                                    e = Be(t) ? t + "" : t;
                                                }
                                                if ("string" != typeof e) return 0 === e ? e : +e;
                                                e = e.replace(p, "");
                                                var n = y.test(e);
                                                return n || v.test(e) ? R(e.slice(2), n ? 2 : 8) : b.test(e) ? a : +e;
                                            })(e)) === r || e === -1 / 0
                                              ? (e < 0 ? -1 : 1) * s
                                              : e == e
                                                ? e
                                                : 0
                                          : 0 === e
                                            ? e
                                            : 0;
                                  })(e),
                                  n = t % 1;
                              return t == t ? (n ? t - n : t) : 0;
                          })(t)),
                          (o = 0),
                          (u = m),
                          i == i && (void 0 !== u && (i = i <= u ? i : u), void 0 !== o && (i = i >= o ? i : o)),
                          (t = i));
                    ++f < t;

                ) {
                    var I = Ee(f, w),
                        E = g[I];
                    (g[I] = g[f]), (g[f] = E);
                }
                return (g.length = t), g;
            }
            ((ue && Ae(new ue(new ArrayBuffer(1))) != g) ||
                (ce && Ae(new ce()) != d) ||
                (le && Ae(le.resolve()) != u) ||
                (he && Ae(new he()) != c) ||
                (fe && Ae(new fe()) != f)) &&
                (Ae = function (e) {
                    var t = te.call(e),
                        n = "[object Object]" == t ? e.constructor : void 0,
                        r = n ? ke(n) : void 0;
                    if (r)
                        switch (r) {
                            case ge:
                                return g;
                            case pe:
                                return d;
                            case be:
                                return u;
                            case ye:
                                return c;
                            case me:
                                return f;
                        }
                    return t;
                });
            var De = Array.isArray;
            function _e(e) {
                return (
                    null != e &&
                    (function (e) {
                        return "number" == typeof e && e > -1 && e % 1 == 0 && e <= i;
                    })(e.length) &&
                    !Ce(e)
                );
            }
            function Ce(e) {
                var t = Be(e) ? te.call(e) : "";
                return "[object Function]" == t || "[object GeneratorFunction]" == t;
            }
            function Be(e) {
                var t = typeof e;
                return !!e && ("object" == t || "function" == t);
            }
            function Oe(e) {
                return !!e && "object" == typeof e;
            }
            function Pe(e) {
                return e
                    ? $(
                          e,
                          (function (e) {
                              return _e(e) ? ve(e) : Ie(e);
                          })(e)
                      )
                    : [];
            }
            e.exports = function (e) {
                return Le(e, 4294967295);
            };
        },
        112(e, t, n) {
            "use strict";
            var r =
                (this && this.__importDefault) ||
                function (e) {
                    return e && e.__esModule ? e : { default: e };
                };
            Object.defineProperty(t, "__esModule", { value: !0 }), (t.INIT_STATE = void 0);
            const i = n(783),
                s = n(733),
                a = r(n(620));
            var o;
            !(function (e) {
                (e[(e.UNINITIALIZED = 0)] = "UNINITIALIZED"),
                    (e[(e.REQUESTED = 1)] = "REQUESTED"),
                    (e[(e.INITIALIZED = 2)] = "INITIALIZED");
            })(o || (t.INIT_STATE = o = {}));
            const d = [
                { width: 970, height: 90 },
                { width: 320, height: 50 },
                { width: 160, height: 600 },
                { width: 336, height: 280 },
                { width: 728, height: 90 },
                { width: 300, height: 600 },
                { width: 468, height: 60 },
                { width: 970, height: 250 },
                { width: 300, height: 250 },
                { width: 250, height: 250 },
                { width: 120, height: 600 },
            ];
            t.default = class {
                constructor() {
                    (this.initState = o.UNINITIALIZED),
                        (this.requestInProgress = !1),
                        (this.eventListeners = {}),
                        (this.adblockDetectionExecuted = !1),
                        (this.hasAdblock = !1),
                        (this.gameLink = null);
                }
                addEventListener(e, t) {
                    if (!this.isValidCrazyEvent(e)) return void console.error("[CrazySDK] Invalid Event", e);
                    const n = this.eventListeners[e] || [];
                    (this.eventListeners = { ...this.eventListeners, [e]: [...n, t] }),
                        this.callListenersForTriggeredEvents(e, t);
                }
                removeEventListener(e, t) {
                    if (!this.isValidCrazyEvent(e)) return void console.error("[CrazySDK] Invalid Event", e);
                    const n = this.eventListeners[e] || [];
                    this.eventListeners = { ...this.eventListeners, [e]: n.filter((e) => e !== t) };
                }
                callListenersForTriggeredEvents(e, t) {
                    switch (e) {
                        case "adblockDetectionExecuted":
                            return this.adblockDetectionEventCallback(t);
                        case "initialized":
                            return this.initEventCallback(t);
                    }
                }
                adblockDetectionEventCallback(e) {
                    this.adblockDetectionExecuted && e({ hasAdblock: this.hasAdblock });
                }
                inviteLink(e = {}) {
                    (0, i.debug)("Requesting invite link"), this.ensureInit(!1);
                    let t = "czy_invite=true&utm_source=invite";
                    Object.keys(e).forEach((n) => {
                        const r = `${n}=${e[n]}`;
                        t = `${t}&${r}`;
                    });
                    const n = this.gameLink || "https://www.crazygames.com/game/your-game-will-appear-here",
                        r = n.includes("?") ? `${n}&${t}` : `${n}?${t}`;
                    return (0, i.debug)(`Invite link is ${r}`), r;
                }
                async checkBannerContainers(e, t) {
                    let n;
                    (e && 0 !== e.length) || (0, i.debug)("Container id not specified"),
                        (n = "string" == typeof e ? [e] : e);
                    const r = [];
                    for (const e of n) {
                        const n = await this.checkVisible(e, t);
                        n.isVisible && r.push({ id: e, width: n.size.width, height: n.size.height });
                    }
                    return r;
                }
                async checkVisible(e, t = !1) {
                    return (0, s.checkContainerVisible)(
                        e,
                        (t) => {
                            this.callListeners("bannerError", { containerId: e, error: t });
                        },
                        t
                    );
                }
                getBannerForContainers(e) {
                    const t = [];
                    return (
                        e.forEach((e) => {
                            const n = (0, a.default)(d).find((t) => e.width >= t.width && e.height >= t.height);
                            n
                                ? t.push({ containerId: e.id, size: `${n.width}x${n.height}` })
                                : (0, i.debug)(`No available banner size has been found for container ${e.id}`);
                        }),
                        t
                    );
                }
                initEventCallback(e) {
                    this.initState === o.INITIALIZED && e({ userInfo: this.userInfo });
                }
                callListeners(e, t) {
                    (this.eventListeners[e] || []).forEach((e) => e(t));
                }
                isValidCrazyEvent(e) {
                    switch (e) {
                        case "adStarted":
                        case "adFinished":
                        case "adError":
                        case "adblockDetectionExecuted":
                        case "bannerRendered":
                        case "bannerError":
                        case "requestBanner":
                        case "initialized":
                            return !0;
                        default:
                            return !1;
                    }
                }
                renderFakeBanner(e) {
                    const [t, n] = e.size.split("x"),
                        r = document.getElementById(e.containerId);
                    if (!r) return;
                    r.innerHTML = "";
                    const i = document.createElement("img");
                    i.setAttribute("src", `https://images.crazygames.com/crazygames-sdk/${e.size}.png`),
                        i.setAttribute("width", `${t}px`),
                        i.setAttribute("height", `${n}px`),
                        r.appendChild(i),
                        (r.style.backgroundColor = "rgb(191, 173, 255, 0.25)");
                }
            };
        },
        992(e, t, n) {
            "use strict";
            var r,
                i =
                    (this && this.__createBinding) ||
                    (Object.create
                        ? function (e, t, n, r) {
                              void 0 === r && (r = n);
                              var i = Object.getOwnPropertyDescriptor(t, n);
                              (i && !("get" in i ? !t.__esModule : i.writable || i.configurable)) ||
                                  (i = {
                                      enumerable: !0,
                                      get: function () {
                                          return t[n];
                                      },
                                  }),
                                  Object.defineProperty(e, r, i);
                          }
                        : function (e, t, n, r) {
                              void 0 === r && (r = n), (e[r] = t[n]);
                          }),
                s =
                    (this && this.__setModuleDefault) ||
                    (Object.create
                        ? function (e, t) {
                              Object.defineProperty(e, "default", { enumerable: !0, value: t });
                          }
                        : function (e, t) {
                              e.default = t;
                          }),
                a =
                    (this && this.__importStar) ||
                    ((r = function (e) {
                        return (
                            (r =
                                Object.getOwnPropertyNames ||
                                function (e) {
                                    var t = [];
                                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[t.length] = n);
                                    return t;
                                }),
                            r(e)
                        );
                    }),
                    function (e) {
                        if (e && e.__esModule) return e;
                        var t = {};
                        if (null != e) for (var n = r(e), a = 0; a < n.length; a++) "default" !== n[a] && i(t, e, n[a]);
                        return s(t, e), t;
                    });
            Object.defineProperty(t, "__esModule", { value: !0 });
            const o = a(n(112)),
                d = n(660),
                u = n(783),
                c = n(714),
                l = n(258),
                h = n(384);
            class f extends o.default {
                constructor() {
                    super(),
                        (this.queuedBanners = []),
                        (this.initCallbacks = []),
                        (this.rafvertizingUrl = ""),
                        (this.clientInfo = {}),
                        (this.inGameRenderedBannerIds = new Set()),
                        (this.configCatValues = {}),
                        (this.bannerAvailability = { allowed: !0 }),
                        (this.receiveMessage = (e) => {
                            const { type: t, data: n } = e.data;
                            if (t)
                                return "initialized" === t
                                    ? ((this.gfWindow = e.source), void this.initializeReply(n))
                                    : void (t !== l.FOCUS_STEAL_ATTEMPT
                                          ? this.isValidCrazyEvent(t) && this.callListeners(t, e.data)
                                          : this.restoreGameFocus());
                        }),
                        (this.queuedRequest = null),
                        this.registerDefaultListeners(),
                        (this.restoreGameFocus = (0, h.keepGameFocus)(".crazy-banner-container", {
                            log: u.debug,
                            error: (e) => console.error(`[JS-SDK] ${e}`),
                        }));
                }
                init() {
                    this.initState === o.INIT_STATE.UNINITIALIZED &&
                        ((0, u.debug)("Initializing"),
                        this.registerMessageListener(),
                        this.sendInit(),
                        (this.initState = o.INIT_STATE.REQUESTED));
                }
                async requestAd(e = "midgame") {
                    (0, u.debug)(`Requesting ${e} ad`),
                        await this.ensureInit(),
                        this.requestInProgress ||
                            ((this.requestInProgress = !0), this.postMessage("requestAd", { adType: e }));
                }
                async requestBanner(e) {
                    if (!(await this.ensureBannersAllowed(e.map((e) => e.containerId)))) return;
                    (0, u.debug)("Requesting banners to gameframe", e);
                    const t = [];
                    for (const n of e) {
                        (await this.checkVisible(n.containerId)).isVisible && t.push(n);
                    }
                    t.length > 0 &&
                        ((0, u.debug)("Valid banners", e),
                        this.queuedBanners.push(...t),
                        this.postMessage("requestBanner", t));
                }
                async requestResponsiveBanner(e) {
                    if (!(await this.ensureBannersAllowed("string" == typeof e ? [e] : e))) return;
                    (0, u.debug)("Requesting responsive banner to gameframe", e);
                    const t = await this.checkBannerContainers(e, !0);
                    t.length > 0 &&
                        ((0, u.debug)("Valid containers", t),
                        this.queuedBanners.push(...this.getBannerForContainers(t)),
                        this.postMessage("requestResponsiveBanner", t));
                }
                async ensureBannersAllowed(e) {
                    await this.ensureInit();
                    const t = this.bannerAvailability;
                    return t.allowed
                        ? (await this.ensureInit(!0), !0)
                        : ((0, u.debug)("Banners are not allowed", t.reason),
                          e.forEach((e) => this.callListeners("bannerError", { containerId: e, error: t.reason })),
                          !1);
                }
                clearBanner(e) {
                    const t = document.querySelector(`#${e}`);
                    if ((this.postMessage("clearBanner", {}), t)) {
                        for (; t.firstChild; ) t.removeChild(t.firstChild);
                        this.inGameRenderedBannerIds.delete(e);
                    }
                }
                clearAllBanners() {
                    const e = Array.from(this.inGameRenderedBannerIds.values());
                    this.postMessage("clearAllBanners", {}),
                        e.forEach((e) => {
                            this.clearBanner(e);
                        });
                }
                inviteLink(e = {}) {
                    const t = super.inviteLink(e);
                    return this.postMessage("inviteUrl", { inviteUrl: t }), t;
                }
                async happytime() {
                    (0, u.debug)("Requesting happytime"), await this.ensureInit(), this.postMessage("happytime", {});
                }
                async gameplayStart() {
                    (0, u.debug)("Requesting gameplay start"),
                        await this.ensureInit(),
                        this.postMessage("gameplayStart", {});
                }
                async gameplayStop() {
                    (0, u.debug)("Requesting gameplay stop"),
                        await this.ensureInit(),
                        this.postMessage("gameplayStop", {});
                }
                async sdkGameLoadingStart() {
                    (0, u.debug)("Requesting start of game loading from sdk"),
                        await this.ensureInit(),
                        this.postMessage("sdkGameLoadingStart", {});
                }
                async sdkGameLoadingStop() {
                    (0, u.debug)("Requesting stop of game loading from sdk"),
                        await this.ensureInit(),
                        this.postMessage("sdkGameLoadingStop", {});
                }
                sendInit() {
                    const e = { type: "init", data: { version: "1.30.0", sdkType: "js" } };
                    window.parent.postMessage(e, "*"),
                        window.parent.parent.postMessage(e, "*"),
                        window.parent.parent.parent.postMessage(e, "*");
                }
                registerDefaultListeners() {
                    (0, u.debug)("Registering default listeners"),
                        this.addEventListener("adFinished", () => {
                            this.requestInProgress = !1;
                        }),
                        this.addEventListener("adError", () => {
                            this.requestInProgress = !1;
                        }),
                        this.addEventListener("adblockDetectionExecuted", (e) => {
                            this.adblockDetectionExecuted = !0;
                            const { hasAdblock: t } = e;
                            this.hasAdblock = !!t;
                        }),
                        this.addEventListener("bannerError", (e) => {
                            (0, u.debug)(e.error, e.containerId);
                        }),
                        this.addEventListener("bannerRendered", (e) => {
                            this.inGameRenderedBannerIds.add(e.containerId),
                                (0, u.debug)(`Banner rendered for container ${e.containerId}`);
                        }),
                        this.addEventListener("requestBanner", async (e) => {
                            (0, u.debug)("Banner request answer from gameframe received", e.request),
                                this.buildBannerRequestCallback(e.request),
                                await (0, d.requestInGameBanner)(e.request);
                        });
                }
                buildBannerRequestCallback(e) {
                    e.options.banner = {
                        callback: (e) => {
                            if (e.empty) {
                                if (this.useTestAds) {
                                    const t = this.queuedBanners.find((t) => t.containerId === e.code);
                                    return void (
                                        t &&
                                        (this.renderFakeBanner(t),
                                        this.removeBannerFromQueue(e.code, e.minPrice, e.houseAd, e.empty),
                                        this.callListeners("bannerRendered", { containerId: e.code }))
                                    );
                                }
                                const t = `Sorry, no banner is available for the moment for ${e.code}, please retry`;
                                this.callListeners("bannerError", { containerId: e.code, error: t }),
                                    this.removeBannerFromQueue(
                                        e.code,
                                        e.minPrice,
                                        e.houseAd,
                                        e.empty,
                                        "UnitNotRendered" === e.type ? "Unit ignored for rendering" : t
                                    );
                            } else
                                this.removeBannerFromQueue(e.code, e.minPrice, e.houseAd, e.empty),
                                    this.callListeners("bannerRendered", { containerId: e.code });
                        },
                    };
                }
                removeBannerFromQueue(e, t, n, r, i) {
                    const s = this.queuedBanners.find((t) => t.containerId === e);
                    if (((this.queuedBanners = this.queuedBanners.filter((t) => t.containerId !== e)), s)) {
                        const [e, a] = s.size.split("x").map((e) => parseInt(e));
                        this.postMessage("bannerProcessed", {
                            containerId: s.containerId,
                            width: e,
                            height: a,
                            error: i,
                            minPrice: t,
                            houseAd: n,
                            empty: r,
                        });
                    }
                }
                registerMessageListener() {
                    window.addEventListener("message", this.receiveMessage, !1);
                }
                async initializeReply(e) {
                    var t;
                    e && void 0 !== e.debug && (0, u.forceDebug)(e.debug),
                        (0, u.debug)("Initialize reply received from gameframe", e),
                        this.initState !== o.INIT_STATE.INITIALIZED &&
                            (e &&
                                ((this.gameLink = e.gameLink),
                                (this.rafvertizingUrl = e.rafvertizingUrl),
                                (this.useTestAds = e.useTestAds),
                                (this.userInfo = e.userInfo),
                                (this.clientInfo = e.clientInfo),
                                (this.configCatValues = null !== (t = e.configCatValues) && void 0 !== t ? t : {}),
                                (this.bannerAvailability = (0, c.adAvailabilityFromInitReply)(e, "ingameBanner"))),
                            (this.initState = o.INIT_STATE.INITIALIZED),
                            this.initCallbacks.length > 0 &&
                                ((0, u.debug)("Calling init callbacks"),
                                this.initCallbacks.forEach((e) => e()),
                                (this.initCallbacks = [])),
                            this.callListeners("initialized", { userInfo: this.userInfo }));
                }
                async ensureInit(e = !1) {
                    return this.initState === o.INIT_STATE.INITIALIZED
                        ? e
                            ? (0, d.loadCrazyAdsIfNeeded)(this.rafvertizingUrl, this.clientInfo, this.configCatValues)
                            : Promise.resolve()
                        : (this.init(),
                          new Promise((t) => {
                              this.initCallbacks.push(async () => {
                                  e
                                      ? (await (0, d.loadCrazyAdsIfNeeded)(
                                            this.rafvertizingUrl,
                                            this.clientInfo,
                                            this.configCatValues
                                        ),
                                        t())
                                      : t();
                              });
                          }));
                }
                postMessage(e, t) {
                    this.gfWindow
                        ? this.gfWindow.postMessage({ type: e, data: t }, "*")
                        : (0, u.debug)("CrazyGames gameframe hasn't been detected");
                }
                isValidCrazyEvent(e) {
                    switch (e) {
                        case "adStarted":
                        case "adFinished":
                        case "adError":
                        case "adblockDetectionExecuted":
                        case "bannerRendered":
                        case "bannerError":
                        case "requestBanner":
                        case "initialized":
                            return !0;
                        default:
                            return !1;
                    }
                }
            }
            t.default = f;
        },
        38(e, t, n) {
            "use strict";
            var r,
                i =
                    (this && this.__createBinding) ||
                    (Object.create
                        ? function (e, t, n, r) {
                              void 0 === r && (r = n);
                              var i = Object.getOwnPropertyDescriptor(t, n);
                              (i && !("get" in i ? !t.__esModule : i.writable || i.configurable)) ||
                                  (i = {
                                      enumerable: !0,
                                      get: function () {
                                          return t[n];
                                      },
                                  }),
                                  Object.defineProperty(e, r, i);
                          }
                        : function (e, t, n, r) {
                              void 0 === r && (r = n), (e[r] = t[n]);
                          }),
                s =
                    (this && this.__setModuleDefault) ||
                    (Object.create
                        ? function (e, t) {
                              Object.defineProperty(e, "default", { enumerable: !0, value: t });
                          }
                        : function (e, t) {
                              e.default = t;
                          }),
                a =
                    (this && this.__importStar) ||
                    ((r = function (e) {
                        return (
                            (r =
                                Object.getOwnPropertyNames ||
                                function (e) {
                                    var t = [];
                                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[t.length] = n);
                                    return t;
                                }),
                            r(e)
                        );
                    }),
                    function (e) {
                        if (e && e.__esModule) return e;
                        var t = {};
                        if (null != e) for (var n = r(e), a = 0; a < n.length; a++) "default" !== n[a] && i(t, e, n[a]);
                        return s(t, e), t;
                    });
            Object.defineProperty(t, "__esModule", { value: !0 });
            const o = a(n(112)),
                d = n(783);
            class u extends o.default {
                constructor() {
                    super(...arguments), (this.overlay = null), (this.adDurationInMs = 5e3);
                }
                init() {
                    this.initState !== o.INIT_STATE.INITIALIZED &&
                        ((this.initState = o.INIT_STATE.INITIALIZED),
                        (this.overlay = document.createElement("div")),
                        this.createOverlayStyle(),
                        document.body.appendChild(this.overlay),
                        (0, d.debug)("initializing"));
                }
                async requestAd(e = "midgame") {
                    await this.ensureInit(), this.requestInProgress || this.renderFakeAd(e);
                }
                happytime() {
                    (0, d.debug)("happy time");
                }
                gameplayStart() {
                    (0, d.debug)("gameplay start");
                }
                gameplayStop() {
                    (0, d.debug)("gameplay stop");
                }
                sdkGameLoadingStart() {
                    (0, d.debug)("game load start from sdk");
                }
                sdkGameLoadingStop() {
                    (0, d.debug)("game load stop from sdk");
                }
                async requestBanner(e) {
                    (0, d.debug)("Requesting banners to gameframe", e);
                    const t = [];
                    for (const n of e) {
                        (await this.checkVisible(n.containerId)).isVisible && t.push(n);
                    }
                    t.length > 0 && ((0, d.debug)("Valid banners", t), this.renderFakeBanners(t));
                }
                async requestResponsiveBanner(e) {
                    (0, d.debug)("Requesting responsive banner", e);
                    const t = await this.checkBannerContainers(e, !0);
                    this.renderFakeBanners(this.getBannerForContainers(t));
                }
                async ensureInit(e = !1) {}
                initEventCallback(e) {
                    (0, d.debug)("Cannot get user info outside of CrazyGames"),
                        this.initState === o.INIT_STATE.INITIALIZED &&
                            e({
                                userInfo: {
                                    browser: { name: "Chrome", version: "89.0.4389.82" },
                                    countryCode: "FR",
                                    locale: "en-US",
                                    os: { name: "Windows", version: "10" },
                                },
                            });
                }
                renderFakeBanners(e) {
                    e.forEach((e) => {
                        this.renderFakeBanner(e);
                    });
                }
                renderFakeAd(e) {
                    (0, d.debug)(`requesting ${e} ad`),
                        (this.requestInProgress = !0),
                        this.showOverlay(),
                        (this.overlay.innerHTML = `<h1>A ${e} ad would appear here</h1>`),
                        this.callListeners("adStarted", {}),
                        window.setTimeout(() => {
                            (this.requestInProgress = !1), this.callListeners("adFinished", {}), this.hideOverlay();
                        }, this.adDurationInMs);
                }
                showOverlay() {
                    this.overlay.style.display = "flex";
                }
                hideOverlay() {
                    (this.overlay.style.display = "none"), (this.overlay.innerHTML = "");
                }
                createOverlayStyle() {
                    const e = {
                        position: "fixed",
                        display: "none",
                        width: "100%",
                        height: "100%",
                        top: "0",
                        left: "0",
                        right: "0",
                        bottom: "0",
                        "align-items": "center",
                        "justify-content": "center",
                        "background-color": "rgba(0,0,0,0.5)",
                        "z-index": "10000",
                    };
                    for (const t in e) this.overlay.style[t] = e[t];
                }
                clearBanner(e) {
                    (0, d.debug)(`clearBanner ${e}`);
                }
                clearAllBanners() {
                    (0, d.debug)("clearAllBanners");
                }
            }
            t.default = u;
        },
        960(e, t, n) {
            "use strict";
            var r,
                i =
                    (this && this.__createBinding) ||
                    (Object.create
                        ? function (e, t, n, r) {
                              void 0 === r && (r = n);
                              var i = Object.getOwnPropertyDescriptor(t, n);
                              (i && !("get" in i ? !t.__esModule : i.writable || i.configurable)) ||
                                  (i = {
                                      enumerable: !0,
                                      get: function () {
                                          return t[n];
                                      },
                                  }),
                                  Object.defineProperty(e, r, i);
                          }
                        : function (e, t, n, r) {
                              void 0 === r && (r = n), (e[r] = t[n]);
                          }),
                s =
                    (this && this.__setModuleDefault) ||
                    (Object.create
                        ? function (e, t) {
                              Object.defineProperty(e, "default", { enumerable: !0, value: t });
                          }
                        : function (e, t) {
                              e.default = t;
                          }),
                a =
                    (this && this.__importStar) ||
                    ((r = function (e) {
                        return (
                            (r =
                                Object.getOwnPropertyNames ||
                                function (e) {
                                    var t = [];
                                    for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (t[t.length] = n);
                                    return t;
                                }),
                            r(e)
                        );
                    }),
                    function (e) {
                        if (e && e.__esModule) return e;
                        var t = {};
                        if (null != e) for (var n = r(e), a = 0; a < n.length; a++) "default" !== n[a] && i(t, e, n[a]);
                        return s(t, e), t;
                    });
            Object.defineProperty(t, "__esModule", { value: !0 });
            const o = a(n(112)),
                d = n(660),
                u = n(783);
            class c extends o.default {
                constructor() {
                    super(...arguments), (this.yandexPromise = null);
                }
                init() {
                    this.installYandex();
                }
                async requestAd(e = "midgame") {
                    if (((0, u.debug)(`Requesting ${e} ad`), !this.requestInProgress))
                        return (
                            (this.requestInProgress = !0),
                            "rewarded" === e ? this.requestRewardedAd() : this.requestMidrollAd()
                        );
                }
                async requestBanner(e) {
                    (0, u.debug)("Banner not supported with YandexSDK");
                }
                async requestResponsiveBanner(e) {
                    (0, u.debug)("Responsive banner not supported with YandexSDK");
                }
                inviteLink(e = {}) {
                    return (0, u.debug)("Invite link not supported with YandexSDK"), "";
                }
                async happytime() {
                    (0, u.debug)("Happytime not supported with YandexSDK");
                }
                async gameplayStart() {
                    (0, u.debug)("Gameplay start not supported with YandexSDK");
                }
                async gameplayStop() {
                    (0, u.debug)("Gameplay stop not supported with YandexSDK");
                }
                async sdkGameLoadingStart() {
                    (0, u.debug)("Game load start from SDK is not supported with YandexSDK");
                }
                async sdkGameLoadingStop() {
                    (0, u.debug)("Game load stop from SDK is not supported with YandexSDK");
                }
                async ensureInit() {
                    return this.yandexSDKObj
                        ? this.yandexSDKObj
                        : this.initState !== o.INIT_STATE.UNINITIALIZED && this.yandexPromise
                          ? ((this.yandexSDKObj = await this.yandexPromise), this.yandexSDKObj)
                          : this.installYandex();
                }
                async installYandex() {
                    (0, u.debug)("Initializing"),
                        (this.initState = o.INIT_STATE.REQUESTED),
                        await (0, d.loadScript)("https://yandex.ru/games/sdk/v2");
                    const e = window.YaGames.init();
                    this.yandexPromise = e;
                    const t = await Promise.race([
                        e,
                        new Promise((e, t) => {
                            setTimeout(() => {
                                t("Yandex SDK was unable to init within the timeout");
                            }, 5e3);
                        }),
                    ]);
                    return (
                        (this.yandexSDKObj = t),
                        (0, u.debug)("Yandex SDK initialized"),
                        (this.initState = o.INIT_STATE.INITIALIZED),
                        this.callListeners("initialized", { userInfo: void 0, locale: t.environment.i18n.lang }),
                        t
                    );
                }
                async requestMidrollAd() {
                    (await this.ensureInit()).adv.showFullscreenAdv({
                        callbacks: {
                            onOpen: () => {
                                (this.requestInProgress = !1), this.callListeners("adStarted", {});
                            },
                            onClose: () => {
                                (this.requestInProgress = !1), this.callListeners("adFinished", {});
                            },
                            onError: (e) => {
                                (this.requestInProgress = !1), this.callListeners("adError", e);
                            },
                        },
                    });
                }
                async requestRewardedAd() {
                    (await this.ensureInit()).adv.showRewardedVideo({
                        callbacks: {
                            onOpen: () => {
                                (this.requestInProgress = !1), this.callListeners("adStarted", {});
                            },
                            onRewarded: () => {
                                (this.requestInProgress = !1), this.callListeners("adFinished", {});
                            },
                            onClose: () => {
                                (this.requestInProgress = !1), this.callListeners("adFinished", {});
                            },
                            onError: (e) => {
                                (this.requestInProgress = !1), this.callListeners("adError", e);
                            },
                        },
                    });
                }
                clearBanner(e) {
                    (0, u.debug)("clearBanner not supported with YandexSDK");
                }
                clearAllBanners() {
                    (0, u.debug)("clearAllBanners not supported with YandexSDK");
                }
            }
            t.default = c;
        },
        660(e, t, n) {
            "use strict";
            (t.requestInGameBanner = async function (e) {
                const t = (0, r.getCrazygamesAdsFromWindow)();
                if (((0, i.debug)("Requesting banner to CrazyAds"), !t)) {
                    const e = "CrazygamesAds not found, maybe using an adblocker.";
                    throw ((0, i.debug)(e), new Error(e));
                }
                t.requestAds(e.request, e.options);
            }),
                (t.loadScript = a),
                (t.loadCrazyAdsIfNeeded = function (e, t, n) {
                    if ((0, s.isDefined)((0, r.getCrazygamesAdsFromWindow)())) return Promise.resolve();
                    return (function (e, t, n) {
                        if (o) return o;
                        return (
                            (o = a(e).then(() => {
                                const e = (0, r.getCrazygamesAdsFromWindow)();
                                if (!e) {
                                    const e = "CrazygamesAds not found, maybe using an adblocker.";
                                    throw ((0, i.debug)(e), new Error(e));
                                }
                                e.initAds({
                                    source: "sdk",
                                    analyticsEventHandler: () => {},
                                    clientInfo: t,
                                    configCatValues: n,
                                });
                            })),
                            o
                        );
                    })(e, t, n);
                });
            const r = n(654),
                i = n(783),
                s = n(792);
            function a(e) {
                return new Promise((t, n) => {
                    const r = document.createElement("script");
                    (r.onload = () => t()),
                        (r.onerror = (e) => n(e)),
                        (r.src = e),
                        (r.async = !0),
                        document.head.appendChild(r);
                });
            }
            let o;
        },
        783(e, t, n) {
            "use strict";
            var r =
                (this && this.__importDefault) ||
                function (e) {
                    return e && e.__esModule ? e : { default: e };
                };
            Object.defineProperty(t, "__esModule", { value: !0 }),
                (t.CrazyEventTypeMap = t.CrazyAdTypeMap = void 0),
                (t.forceDebug = function (e) {
                    o = e;
                }),
                (t.debug = u);
            const i = r(n(992)),
                s = r(n(38)),
                a = r(n(960));
            let o;
            class d {
                static getInstance() {
                    if (!this.instance)
                        try {
                            const e = window.parent;
                            window.location.origin.endsWith("yandex.net") || "true" === c("useYandexSdk")
                                ? (u("Running with YandexSDK"), (this.instance = new a.default()))
                                : e.Crazygames && e.Crazygames.load
                                  ? (u("Running with CrazySDK"), (this.instance = new i.default()))
                                  : (u("Running with LocalSDK"), (o = !0), (this.instance = new s.default()));
                        } catch {
                            u("Falling back to CrazySDK"), (this.instance = new i.default());
                        }
                    return this.instance;
                }
            }
            function u(e, ...t) {
                void 0 === o && (o = "true" === c("sdk_debug")),
                    o && (t.length > 0 ? console.log(`[JS-SDK] ${e}`, t) : console.log(`[JS-SDK] ${e}`));
            }
            function c(e) {
                return new URLSearchParams(window.spoofLocation.search).get(e);
            }
            (d.instance = null),
                (t.CrazyAdTypeMap = { midgame: "midgame", rewarded: "rewarded" }),
                (t.CrazyEventTypeMap = {
                    adStarted: "adStarted",
                    adFinished: "adFinished",
                    adError: "adError",
                    adblockDetectionExecuted: "adblockDetectionExecuted",
                }),
                (window.CrazyGames = {
                    CrazySDK: d,
                    CrazyAdType: t.CrazyAdTypeMap,
                    CrazyEventType: t.CrazyEventTypeMap,
                }),
                (function (e) {
                    const t = document.createElement("style");
                    (t.textContent = e), document.head.append(t);
                })(
                    "\n.crazy-banner-container {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n"
                ),
                (t.default = i.default);
        },
        733(e, t) {
            "use strict";
            t.checkContainerVisible = async function (e, t, n) {
                const r = document.getElementById(e);
                if (!r) {
                    return (
                        t(`The container ${e} is not present on the page`),
                        { isVisible: !1, size: { width: 0, height: 0 } }
                    );
                }
                const i = await (async function (e) {
                    return new Promise((t) => {
                        const n = new IntersectionObserver(([e]) => {
                            t({
                                isVisible: e.intersectionRatio > 0.95,
                                size: {
                                    width: Math.ceil(e.boundingClientRect.width),
                                    height: Math.ceil(e.boundingClientRect.height),
                                },
                            }),
                                n.disconnect();
                        });
                        n.observe(e);
                    });
                })(r);
                if (!i.isVisible) {
                    return t(`The container ${e} is not entirely visible on the page`), i;
                }
                if (n && (0 === i.size.width || 0 === i.size.height)) {
                    return (
                        t(`The container ${e} must have a non-null width and height to render a responsive banner.`),
                        { isVisible: !1, size: { width: 0, height: 0 } }
                    );
                }
                return r.classList.add("crazy-banner-container"), i;
            };
        },
        714(e, t, n) {
            Object.defineProperty(t, Symbol.toStringTag, { value: "Module" });
            let r = n(792),
                i = n(94);
            function s(e, t) {
                return e.isBot
                    ? { allowed: !1, reason: "Bot, based on the User Agent" }
                    : e.isKids
                      ? { allowed: !1, reason: "Kids mode, where we don't show ads" }
                      : (function (e) {
                              switch (e) {
                                  case "basic":
                                      return !1;
                                  case "full":
                                      return !0;
                              }
                          })(e.launchFlow) || "portalBanner" === t
                        ? e.isApp && "midroll" !== t && "rewarded" !== t
                            ? { allowed: !1, reason: `${t} ads are disabled on the mobile apps` }
                            : e.isDesktop || "portalBanner" !== t
                              ? e.isOfflineGaming && "rewarded" !== t
                                  ? { allowed: !1, reason: "Only rewarded ads are available during offline play" }
                                  : "ingameBanner" === t && e.disableBanners
                                    ? { allowed: !1, reason: "Banner ads are disabled for this game" }
                                    : "midroll" === t && e.disableMidgameAds
                                      ? { allowed: !1, reason: "Midgame ads are disabled for this game" }
                                      : "rewarded" === t && e.disableRewardedAds
                                        ? { allowed: !1, reason: "Rewarded ads are disabled for this game" }
                                        : { allowed: !0 }
                              : { allowed: !1, reason: "Portal banners only run on desktop" }
                        : { allowed: !1, reason: `Ads are not allowed in ${e.launchFlow} launch flow` };
            }
            (t.adAvailabilityFromInitReply = function (e, t) {
                const n = e.adsAllowedByPlacement?.[t];
                return (0, r.isDefined)(n)
                    ? n
                    : s(
                          {
                              isBot: !1,
                              isKids: !1,
                              isOfflineGaming: !1,
                              isDesktop: !0,
                              disableBanners: !1,
                              disableMidgameAds: !1,
                              disableRewardedAds: !1,
                              launchFlow: e.launchFlow,
                              isApp: (0, i.isNativeApplicationType)(e.systemInfo.applicationType),
                          },
                          t
                      );
            }),
                (t.adsAllowedForSession = s);
        },
        654(e, t) {
            Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
                (t.getCrazygamesAdsFromWindow = function () {
                    return window.CrazygamesAds;
                });
        },
        94(e, t) {
            Object.defineProperty(t, Symbol.toStringTag, { value: "Module" });
            const n = ["google_play_store", "apple_store", "pwa", "web"];
            (t.APPLICATION_TYPES = n),
                (t.APPLICATION_TYPE_QUERY_PARAM = "applicationType"),
                (t.isApplicationType = function (e) {
                    return n.includes(e);
                }),
                (t.isNativeApplicationType = function (e) {
                    switch (e) {
                        case "apple_store":
                        case "google_play_store":
                            return !0;
                        case "pwa":
                        case "web":
                        case void 0:
                            return !1;
                    }
                });
        },
        384(e, t, n) {
            Object.defineProperty(t, Symbol.toStringTag, { value: "Module" });
            let r = n(792);
            function i(e) {
                const t = document.getElementsByTagName("canvas");
                return 1 !== t.length
                    ? (e.log(`There are ${t.length} canvases, cannot determine game canvas`), null)
                    : (t[0] ?? null);
            }
            (t.getGameCanvas = i),
                (t.keepGameFocus = function (e, t) {
                    let n = null,
                        s = !1;
                    function a() {
                        s = !0;
                        try {
                            if (
                                (function () {
                                    const e = n;
                                    return !(
                                        !(0, r.isDefined)(e) ||
                                        !e.isConnected ||
                                        (e.focus(),
                                        document.activeElement !== e ||
                                            (t.log("Restore focus to the element that had it"), 0))
                                    );
                                })()
                            )
                                return;
                            const e = i(t);
                            if (!(0, r.isDefined)(e)) {
                                t.log("Restore focus to the game frame");
                                const e = document.activeElement;
                                return e instanceof HTMLElement && e.blur(), void window.focus();
                            }
                            t.log("Restore focus to canvas"), (e.tabIndex = 1), e.focus();
                        } catch {
                            t.error("Failed to restore game focus");
                        } finally {
                            s = !1;
                        }
                    }
                    return (
                        document.addEventListener("focusin", (i) => {
                            const o = i.target;
                            o instanceof HTMLElement &&
                                (s ||
                                    ((0, r.isDefined)(o.closest(e))
                                        ? (t.log("Something stole the focus, giving it back to the game"), a())
                                        : (n = o)));
                        }),
                        document.addEventListener("focusout", (e) => {
                            s ||
                                null !== e.relatedTarget ||
                                setTimeout(() => {
                                    !document.hasFocus() ||
                                        (document.activeElement !== document.body && null !== document.activeElement) ||
                                        (n = null);
                                }, 0);
                        }),
                        window.addEventListener("blur", () => {
                            (0, r.isDefined)(document.activeElement?.closest(e)) &&
                                setTimeout(() => {
                                    (0, r.isDefined)(document.activeElement?.closest(e)) &&
                                        (t.log(
                                            "A banner took the focus from inside its frame, giving it back to the game"
                                        ),
                                        a());
                                }, 0);
                        }),
                        a
                    );
                });
        },
        258(e, t) {
            Object.defineProperty(t, Symbol.toStringTag, { value: "Module" });
            t.FOCUS_STEAL_ATTEMPT = "focusStealAttempt";
        },
        792(e, t) {
            Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
                (t.isDefined = function (e) {
                    return null != e;
                }),
                (t.orUndefined = function (e) {
                    return e ?? void 0;
                });
        },
    };
    const t = {};
    function n(r) {
        const i = t[r];
        if (void 0 !== i) return i.exports;
        const s = (t[r] = { exports: {} });
        return e[r].call(s.exports, s, s.exports, n), s.exports;
    }
    n.g = (function () {
        if ("object" == typeof globalThis) return globalThis;
        try {
            return this || new Function("return this")();
        } catch (e) {
            if ("object" == typeof window) return window;
        }
    })();
    n(783);
})();
