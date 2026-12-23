// @description Create and use your own custom avatar decorations, or pick your favorite from the presets. (Equicord Decor, some features missing)
// @version 1.1.0
// @author Equicord (bridged)
// @permissions gateway discord messages http

(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // runtime/react.js
  var react_exports = {};
  __export(react_exports, {
    Children: () => Children,
    Component: () => Component,
    Fragment: () => Fragment,
    PureComponent: () => PureComponent,
    StrictMode: () => StrictMode,
    Suspense: () => Suspense,
    cloneElement: () => cloneElement,
    createContext: () => createContext,
    createElement: () => createElement,
    default: () => react_default,
    expand: () => expand,
    forwardRef: () => forwardRef,
    isElement: () => isElement,
    isValidElement: () => isValidElement,
    lazy: () => lazy,
    memo: () => memo,
    svgOf: () => svgOf,
    textOf: () => textOf,
    useCallback: () => useCallback,
    useContext: () => useContext,
    useDebugValue: () => useDebugValue,
    useDeferredValue: () => useDeferredValue,
    useEffect: () => useEffect,
    useId: () => useId,
    useImperativeHandle: () => useImperativeHandle,
    useInsertionEffect: () => useInsertionEffect,
    useLayoutEffect: () => useLayoutEffect,
    useMemo: () => useMemo,
    useReducer: () => useReducer,
    useRef: () => useRef,
    useState: () => useState,
    useSyncExternalStore: () => useSyncExternalStore,
    useTransition: () => useTransition
  });
  var Fragment = Symbol.for("bridge.fragment");
  var isElement = (x) => x && typeof x === "object" && x.$$typeof === "bridge.element";
  function createElement(type, props, ...children) {
    props = { ...props ?? {} };
    if (children.length) props.children = children.length === 1 ? children[0] : children;
    const key = props.key ?? null;
    delete props.key;
    return { $$typeof: "bridge.element", type, props, key };
  }
  var hooks = {
    useState: (init) => {
      let v = typeof init === "function" ? init() : init;
      return [v, (n) => {
        v = typeof n === "function" ? n(v) : n;
      }];
    },
    useReducer: (r, init) => [init, () => {
    }],
    useEffect: () => {
    },
    useLayoutEffect: () => {
    },
    useInsertionEffect: () => {
    },
    useMemo: (fn) => fn(),
    useCallback: (fn) => fn(),
    useRef: (v) => ({ current: v }),
    useContext: (c) => c?._default,
    useId: () => "id",
    useDebugValue: () => {
    },
    useImperativeHandle: () => {
    },
    useSyncExternalStore: (_s, get2) => get2(),
    useTransition: () => [false, (f) => f()],
    useDeferredValue: (v) => v
  };
  var { useState, useReducer, useEffect, useLayoutEffect, useInsertionEffect, useMemo, useCallback, useRef, useContext, useId, useDebugValue, useImperativeHandle, useSyncExternalStore, useTransition, useDeferredValue } = hooks;
  var createContext = (d) => ({ _default: d, Provider: (p) => p.children, Consumer: (p) => p.children?.(d) });
  var memo = (c) => c;
  var forwardRef = (fn) => (props) => fn(props, null);
  var lazy = (f) => f;
  var Children = { map: (c, f) => [].concat(c ?? []).map(f), forEach: (c, f) => [].concat(c ?? []).forEach(f), toArray: (c) => [].concat(c ?? []), count: (c) => [].concat(c ?? []).length, only: (c) => c };
  var cloneElement = (el, props, ...ch) => createElement(el.type, { ...el.props, ...props }, ...ch.length ? ch : [].concat(el.props.children ?? []));
  var isValidElement = isElement;
  var Component = class {
    constructor(props) {
      this.props = props;
      this.state = {};
    }
    setState() {
    }
    forceUpdate() {
    }
  };
  var PureComponent = class extends Component {
  };
  var StrictMode = Fragment;
  var Suspense = Fragment;
  function expand(node, depth = 0) {
    if (node == null || node === false || node === true) return [];
    if (Array.isArray(node)) return node.flatMap((n) => expand(n, depth));
    if (!isElement(node)) return [node];
    if (depth > 30) return [];
    const { type, props } = node;
    if (typeof type === "function" && !type.__bridgeStub) {
      try {
        const out = type.prototype?.render ? new type(props).render() : type(props);
        return expand(out, depth + 1);
      } catch {
        return expand(props.children, depth + 1);
      }
    }
    if (type && typeof type === "object" && typeof type.render === "function") return expand(type.render(props), depth + 1);
    return [{ ...node, props: { ...props, children: expand(props.children, depth + 1) } }];
  }
  function textOf(node) {
    return expand(node).map((n) => isElement(n) ? textOf(n.props.children) : typeof n === "string" || typeof n === "number" ? String(n) : "").join("");
  }
  var attr = (k2) => k2 === "className" ? "class" : /^(viewBox|preserveAspectRatio|gradientUnits|gradientTransform|patternUnits|clipPathUnits|maskUnits)$/.test(k2) ? k2 : k2.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  var markup = (n) => {
    if (!isElement(n)) return typeof n === "string" ? n.replace(/[<>&]/g, "") : "";
    if (typeof n.type !== "string") return n.props.children.map(markup).join("");
    const props = Object.entries(n.props).filter(([k2, v]) => k2 !== "children" && k2 !== "style" && ["string", "number"].includes(typeof v)).map(([k2, v]) => ` ${attr(k2)}="${String(v).replace(/"/g, "&quot;")}"`).join("");
    return `<${n.type}${props}>${n.props.children.map(markup).join("")}</${n.type}>`;
  };
  function svgOf(node) {
    const find2 = (nodes) => {
      for (const n of nodes) {
        if (!isElement(n)) continue;
        if (n.type === "svg") return n;
        const inner = find2(n.props.children);
        if (inner) return inner;
      }
      return null;
    };
    try {
      const svg = find2(expand(node));
      return svg ? markup(svg) : "";
    } catch {
      return "";
    }
  }
  var react_default = { createElement, Fragment, Children, cloneElement, isValidElement, createContext, memo, forwardRef, lazy, Component, PureComponent, StrictMode, Suspense, ...hooks };

  // runtime/jsx.js
  var __h = createElement;

  // runtime/stub.js
  var seen = /* @__PURE__ */ new Set();
  var used = [];
  function note(path) {
    if (seen.has(path)) return;
    seen.add(path);
    used.push(path);
    try {
      phoenix.log.debug(`[bridge] ${path} is not available on Phoenix`);
    } catch {
    }
  }
  function stub(path = "stub") {
    const target = function() {
    };
    return new Proxy(target, {
      get(_, key) {
        if (key === Symbol.toPrimitive) return () => "";
        if (key === Symbol.iterator) return function* () {
        };
        if (key === Symbol.asyncIterator) return async function* () {
        };
        if (key === "then" || key === "__esModule" || typeof key === "symbol") return void 0;
        if (key === "__bridgeStub") return true;
        if (key === "prototype") return {};
        if (key === "name") return path;
        if (key === "length") return 0;
        if (key === "toString") return () => "";
        if (key === "toJSON") return () => void 0;
        return stub(`${path}.${key}`);
      },
      apply() {
        note(path);
        return stub(`${path}()`);
      },
      construct() {
        note(path);
        return stub(`${path}()`);
      },
      has() {
        return true;
      },
      set() {
        return true;
      },
      deleteProperty() {
        return true;
      }
    });
  }

  // runtime/globals.js
  var P = phoenix;
  var g = globalThis;
  var safe = (x) => {
    try {
      return typeof x === "object" ? JSON.stringify(x) : String(x);
    } catch {
      return String(x);
    }
  };
  var mk = (level) => (...a) => P.log[level](...a.map((x) => typeof x === "string" ? x : safe(x)));
  var none = () => {
  };
  var console = {
    log: mk("info"),
    info: mk("info"),
    debug: mk("debug"),
    warn: mk("warn"),
    error: mk("error"),
    trace: mk("debug"),
    group: none,
    groupEnd: none,
    groupCollapsed: none,
    table: none,
    time: none,
    timeEnd: none,
    assert: none,
    dir: none,
    count: none
  };
  var next = 1;
  var live = /* @__PURE__ */ new Map();
  var arm = (id, fn, ms, repeat, args) => {
    const tick = () => {
      if (!live.has(id)) return;
      P.sleep(Math.max(0, ms | 0)).then(() => {
        if (!live.has(id)) return;
        if (!repeat) live.delete(id);
        try {
          fn(...args);
        } catch (e) {
          P.log.error("timer:", e?.message ?? e);
        }
        if (repeat && live.has(id)) tick();
      });
    };
    tick();
  };
  var setTimeout = (fn, ms = 0, ...args) => {
    const id = next++;
    live.set(id, 1);
    arm(id, fn, ms, false, args);
    return id;
  };
  var setInterval = (fn, ms = 0, ...args) => {
    const id = next++;
    live.set(id, 1);
    arm(id, fn, Math.max(ms, 1), true, args);
    return id;
  };
  var clearTimeout = (id) => {
    live.delete(id);
  };
  var clearInterval = (id) => {
    live.delete(id);
  };
  var requestAnimationFrame = (fn) => setTimeout(() => fn(Date.now()), 16);
  var cancelAnimationFrame = (id) => clearTimeout(id);
  var queueMicrotask = (fn) => {
    Promise.resolve().then(fn);
  };
  P.onUnload(() => live.clear());
  var performance = { now: () => Date.now(), mark() {
  }, measure() {
  } };
  var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  var btoa = (s2) => {
    s2 = String(s2);
    let out = "";
    for (let i = 0; i < s2.length; i += 3) {
      const a = s2.charCodeAt(i), b = s2.charCodeAt(i + 1), c = s2.charCodeAt(i + 2);
      out += A[a >> 2] + A[(a & 3) << 4 | (b || 0) >> 4] + (i + 1 < s2.length ? A[(b & 15) << 2 | (c || 0) >> 6] : "=") + (i + 2 < s2.length ? A[c & 63] : "=");
    }
    return out;
  };
  var atob = (s2) => {
    s2 = String(s2).replace(/[=\s]+/g, "");
    let out = "", bits = 0, acc = 0;
    for (const ch of s2) {
      acc = acc << 6 | A.indexOf(ch);
      bits += 6;
      if (bits >= 8) {
        bits -= 8;
        out += String.fromCharCode(acc >> bits & 255);
        acc &= (1 << bits) - 1;
      }
    }
    return out;
  };
  var URLSearchParams = class _URLSearchParams {
    constructor(init = "") {
      this._l = [];
      if (typeof init === "string") {
        for (const pair of init.replace(/^\?/, "").split("&")) {
          if (!pair) continue;
          const i = pair.indexOf("=");
          const dec = (x) => {
            try {
              return decodeURIComponent(x.replace(/\+/g, " "));
            } catch {
              return x;
            }
          };
          this._l.push([dec(i < 0 ? pair : pair.slice(0, i)), i < 0 ? "" : dec(pair.slice(i + 1))]);
        }
      } else if (init && typeof init === "object") {
        for (const [k2, v] of init instanceof _URLSearchParams ? init._l : Array.isArray(init) ? init : Object.entries(init)) this._l.push([String(k2), String(v)]);
      }
    }
    get(k2) {
      return this._l.find((p) => p[0] === k2)?.[1] ?? null;
    }
    getAll(k2) {
      return this._l.filter((p) => p[0] === k2).map((p) => p[1]);
    }
    has(k2) {
      return this._l.some((p) => p[0] === k2);
    }
    set(k2, v) {
      const i = this._l.findIndex((p) => p[0] === k2);
      if (i < 0) this._l.push([k2, String(v)]);
      else {
        this._l[i][1] = String(v);
        this._l = this._l.filter((p, j) => p[0] !== k2 || j === i);
      }
    }
    append(k2, v) {
      this._l.push([k2, String(v)]);
    }
    delete(k2) {
      this._l = this._l.filter((p) => p[0] !== k2);
    }
    forEach(fn) {
      for (const [k2, v] of this._l) fn(v, k2, this);
    }
    keys() {
      return this._l.map((p) => p[0])[Symbol.iterator]();
    }
    values() {
      return this._l.map((p) => p[1])[Symbol.iterator]();
    }
    entries() {
      return this._l.map((p) => [...p])[Symbol.iterator]();
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    toString() {
      return this._l.map(([k2, v]) => `${encodeURIComponent(k2)}=${encodeURIComponent(v)}`).join("&");
    }
  };
  var URL = class _URL {
    constructor(url, base) {
      let s2 = String(url);
      if (!/^[a-z][a-z0-9+.-]*:/i.test(s2)) {
        if (!base) throw new TypeError(`Invalid URL: ${s2}`);
        const b = new _URL(base);
        s2 = s2.startsWith("//") ? `${b.protocol}${s2}` : s2.startsWith("/") ? `${b.origin}${s2}` : `${b.origin}${b.pathname.replace(/[^/]*$/, "")}${s2}`;
      }
      const m = /^([a-z][a-z0-9+.-]*:)(?:\/\/(?:([^@/?#]*)@)?([^/?#:]*)(?::(\d+))?)?([^?#]*)(\?[^#]*)?(#.*)?$/i.exec(s2);
      if (!m) throw new TypeError(`Invalid URL: ${s2}`);
      this.protocol = m[1].toLowerCase();
      this.username = (m[2] ?? "").split(":")[0];
      this.password = (m[2] ?? "").split(":")[1] ?? "";
      this.hostname = (m[3] ?? "").toLowerCase();
      this.port = m[4] ?? "";
      this.pathname = m[5] || (m[3] !== void 0 ? "/" : "");
      this.hash = m[7] && m[7] !== "#" ? m[7] : "";
      this.searchParams = new URLSearchParams(m[6] ?? "");
    }
    get host() {
      return this.port ? `${this.hostname}:${this.port}` : this.hostname;
    }
    get origin() {
      return this.hostname ? `${this.protocol}//${this.host}` : "null";
    }
    get search() {
      const q = this.searchParams.toString();
      return q ? `?${q}` : "";
    }
    set search(v) {
      this.searchParams = new URLSearchParams(v);
    }
    get href() {
      return `${this.protocol}${this.hostname ? "//" : ""}${this.username ? this.username + (this.password ? ":" + this.password : "") + "@" : ""}${this.host}${this.pathname}${this.search}${this.hash}`;
    }
    toString() {
      return this.href;
    }
    toJSON() {
      return this.href;
    }
  };
  var navigator = { userAgent: "Mozilla/5.0 (Phoenix) Sunbird", language: "en-US", languages: ["en-US"], platform: String(P.platform), hardwareConcurrency: 4, onLine: true, clipboard: { writeText: async (t) => P.ui.copy(String(t)) } };
  var location = { href: "https://discord.com/app", host: "discord.com", hostname: "discord.com", origin: "https://discord.com", pathname: "/app", search: "", hash: "", reload() {
  }, assign() {
  } };
  var document = stub("document");
  var localStorage = { getItem: (k2) => P.storage.get(`ls:${k2}`) ?? null, setItem: (k2, v) => P.storage.set(`ls:${k2}`, String(v)), removeItem: (k2) => P.storage.delete(`ls:${k2}`) };
  var addEventListener = () => {
  };
  var removeEventListener = () => {
  };
  var Vencord = stub("Vencord");
  var Equicord = stub("Equicord");
  var fetch = async (url, init = {}) => {
    if (!P.fetch) throw new TypeError("fetch isn't available: the plugin has no http permission");
    const res = await P.fetch(String(url), { method: init.method, headers: init.headers && !(typeof init.headers.forEach === "function" && !Array.isArray(init.headers)) ? init.headers : void 0, body: init.body });
    return { ok: res.ok, status: res.status, statusText: "", headers: { get: () => null }, json: async () => res.json(), text: async () => res.text(), clone() {
      return this;
    }, url: String(url) };
  };
  var VencordNative = new Proxy({}, {
    get(_, k2) {
      if (k2 === "native") return { openExternal: (u) => {
        try {
          P.ui.openUrl?.(u);
        } catch (e) {
          P.log.warn("openExternal:", e.message);
        }
      }, getVersions: () => ({}) };
      if (k2 === "pluginHelpers") return new Proxy({}, { get: () => new Proxy({}, { get: (_2, fn) => async () => {
        throw new Error(`native helper ${String(fn)} isn't available on Phoenix`);
      } }) });
      return stub(`VencordNative.${String(k2)}`);
    }
  });
  var AudioContext = stub("AudioContext");
  var Audio = stub("Audio");
  var Image = stub("Image");
  var Blob = stub("Blob");
  var File = stub("File");
  var FileReader = stub("FileReader");
  var MutationObserver = stub("MutationObserver");
  var ResizeObserver = stub("ResizeObserver");
  var IntersectionObserver = stub("IntersectionObserver");
  var WebSocket = stub("WebSocket");
  var XMLHttpRequest = stub("XMLHttpRequest");
  var Worker = stub("Worker");
  var Notification = stub("Notification");
  var indexedDB = stub("indexedDB");
  var matchMedia = () => ({ matches: false, addEventListener() {
  }, removeEventListener() {
  }, addListener() {
  }, removeListener() {
  } });
  var getComputedStyle = () => ({ getPropertyValue: () => "" });
  var win = {
    addEventListener,
    removeEventListener,
    requestAnimationFrame,
    cancelAnimationFrame,
    setTimeout,
    setInterval,
    clearTimeout,
    clearInterval,
    queueMicrotask,
    location,
    navigator,
    document,
    localStorage,
    performance,
    fetch,
    URL,
    URLSearchParams,
    atob,
    btoa,
    matchMedia,
    getComputedStyle,
    console,
    innerWidth: 1280,
    innerHeight: 720,
    devicePixelRatio: 1,
    Vencord,
    Equicord,
    VencordNative,
    open: (u) => {
      try {
        P.ui.openUrl?.(String(u));
      } catch {
      }
    },
    dispatchEvent: () => true,
    focus() {
    },
    blur() {
    },
    getSelection: () => ({ toString: () => "" })
  };
  var window = new Proxy(win, { get: (t, k2) => k2 in t ? t[k2] : g[k2], set: (t, k2, v) => {
    t[k2] = v;
    return true;
  }, has: () => true });
  var utf8Encode = (s2) => {
    const out = [];
    for (const ch of String(s2)) {
      let c = ch.codePointAt(0);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(192 | c >> 6, 128 | c & 63);
      else if (c < 65536) out.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
      else out.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63);
    }
    return new Uint8Array(out);
  };
  var utf8Decode = (bytes) => {
    let out = "";
    for (let i = 0; i < bytes.length; ) {
      const b = bytes[i++];
      let cp = b, n = 0;
      if (b >= 240) {
        cp = b & 7;
        n = 3;
      } else if (b >= 224) {
        cp = b & 15;
        n = 2;
      } else if (b >= 192) {
        cp = b & 31;
        n = 1;
      }
      while (n-- > 0 && i < bytes.length) cp = cp << 6 | bytes[i++] & 63;
      out += String.fromCodePoint(cp);
    }
    return out;
  };
  var TextEncoder = globalThis.TextEncoder ?? class {
    encode(s2 = "") {
      return utf8Encode(s2);
    }
  };
  var TextDecoder = globalThis.TextDecoder ?? class {
    decode(b = new Uint8Array()) {
      return utf8Decode(b instanceof Uint8Array ? b : new Uint8Array(b.buffer ?? b));
    }
  };
  var crypto = globalThis.crypto ?? {
    getRandomValues: (a) => {
      for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256 ** (a.BYTES_PER_ELEMENT ?? 1));
      return a;
    },
    randomUUID: () => "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : r & 3 | 8).toString(16);
    }),
    subtle: stub("crypto.subtle")
  };

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/decor/index.tsx
  var decor_default = stub("@components/ErrorBoundary");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k2) => dev(String(k2)) });
  var utils_constants_default = stub("constants");

  // runtime/state.js
  var P2 = phoenix;
  var quiet = (fn) => {
    try {
      return fn();
    } catch {
      return void 0;
    }
  };
  var parse = (t) => quiet(() => JSON.parse(t)) ?? null;
  var list = (v) => typeof v === "string" ? parse(v) ?? [] : v ?? [];
  var dry = false;
  var lastChannel = null;
  var here = () => dry ? { channelId: "1", guildId: "1", userId: null } : quiet(() => P2.here?.()) ?? null;
  var setDry = (on2) => {
    dry = on2;
  };
  var state = {
    me: null,
    get channelId() {
      return here()?.channelId ?? lastChannel;
    },
    set channelId(id) {
      lastChannel = id;
    },
    get guildId() {
      const h = here();
      return h ? h.guildId ?? null : state.channels.get(lastChannel)?.guild_id ?? null;
    },
    users: /* @__PURE__ */ new Map(),
    channels: /* @__PURE__ */ new Map(),
    guilds: /* @__PURE__ */ new Map(),
    members: /* @__PURE__ */ new Map(),
    // `${guildId}:${userId}`
    messages: /* @__PURE__ */ new Map(),
    // channelId -> raw messages, oldest first
    voice: /* @__PURE__ */ new Map(),
    // userId -> voice state
    relationships: /* @__PURE__ */ new Map(),
    // userId -> { type, nickname, since }
    presences: /* @__PURE__ */ new Map(),
    // userId -> presence
    settings: null,
    pluginName: ""
  };
  var noteChannel = (id) => {
    if (id && !dry) lastChannel = id;
  };
  function vcUser(u) {
    if (!u) return u;
    return { ...u, globalName: u.global_name ?? null, publicFlags: u.public_flags ?? 0, avatarDecorationData: u.avatar_decoration_data ?? null, bot: !!u.bot, system: !!u.system, tag: u.discriminator && u.discriminator !== "0" ? `${u.username}#${u.discriminator}` : u.username, createdAt: quiet(() => new Date(Number((BigInt(u.id) >> 22n) + 1420070400000n))), isNonUserBot: () => !!u.system, toString() {
      return u.username;
    } };
  }
  function vcGuild(g2) {
    if (!g2 || "ownerId" in g2) return g2;
    const out = { ...g2, ownerId: g2.owner_id, vanityURLCode: g2.vanity_url_code ?? null, premiumTier: g2.premium_tier ?? 0, premiumSubscriberCount: g2.premium_subscription_count ?? 0, features: new Set(g2.features ?? []), joinedAt: g2.joined_at_ms ? new Date(g2.joined_at_ms) : g2.joined_at ? new Date(g2.joined_at) : void 0, toString() {
      return g2.name;
    } };
    let roles = g2.roles ?? null, byId = null;
    Object.defineProperty(out, "roleList", { get: () => roles = list(roles) });
    Object.defineProperty(out, "roles", { enumerable: true, get: () => byId ?? (byId = Object.fromEntries(out.roleList.map((r) => [r.id, { ...r, colorString: r.color ? `#${r.color.toString(16).padStart(6, "0")}` : void 0, guildId: g2.id }]))) });
    return out;
  }
  var setMe = (u) => {
    if (u?.id) {
      state.me = vcUser(u);
      state.users.set(u.id, state.me);
    }
  };
  var setUser = (u) => {
    if (u?.id) state.users.set(u.id, vcUser(u));
  };
  var setChannel = (c, guild) => {
    if (c?.id) state.channels.set(c.id, { ...state.channels.get(c.id) ?? {}, ...c, guild_id: c.guild_id ?? guild ?? state.channels.get(c.id)?.guild_id ?? null });
  };
  var setMember = (guild, m) => {
    const id = m?.user_id ?? m?.user?.id;
    if (guild && id) state.members.set(`${guild}:${id}`, { ...state.members.get(`${guild}:${id}`) ?? {}, ...m, user_id: id, guildId: guild });
  };
  var setVoice = (v) => {
    if (v?.user_id) v.channel_id ? state.voice.set(v.user_id, v) : state.voice.delete(v.user_id);
  };
  var setPresence = (p) => {
    const id = p?.user?.id ?? p?.user_id;
    if (id) state.presences.set(id, { ...p, userId: id });
  };
  var setRelationship = (r) => {
    const id = r?.user_id ?? r?.id;
    if (id) state.relationships.set(id, { type: r.type, nickname: r.nickname ?? null, since: r.since, ignored: !!r.user_ignored });
  };
  var on = (name, fn) => {
    const sig = P2.gateway?.[name];
    if (sig) P2.on(sig, (p) => {
      try {
        fn(p ?? {});
      } catch {
      }
    });
  };
  var sql = async (query, ...args) => {
    try {
      return P2.stores?.sql ? await P2.stores.sql(query, ...args) : null;
    } catch (e) {
      P2.log.debug(`[bridge] cache: ${e?.message ?? e}`);
      return null;
    }
  };
  var J = "CAST(v AS TEXT)";
  var pick = (...keys) => keys.map((k2) => `json_extract(${J}, '$.${k2}') AS ${k2}`).join(", ");
  var authors = (m) => {
    setUser(m.author);
    for (const u of m.mentions ?? []) setUser(u);
    if (m.guild_id && m.member && m.author) setMember(m.guild_id, { ...m.member, user_id: m.author.id });
  };
  var LOAD = {
    users() {
      on("messageCreate", authors);
      on("userUpdate", setMe);
      on("presenceUpdate", (p) => {
        if (p.user?.username) setUser({ ...state.users.get(p.user.id) ?? {}, ...p.user });
      });
    },
    members() {
      on("messageCreate", authors);
      on("guildMemberUpdate", (m) => setMember(m.guild_id, m));
      on("guildMemberAdd", (m) => setMember(m.guild_id, m));
      on("guildMemberRemove", (m) => state.members.delete(`${m.guild_id}:${m.user?.id}`));
      want("guilds");
    },
    async channels() {
      on("guildCreate", (g2) => {
        for (const c of g2.channels ?? []) setChannel(c, g2.id);
      });
      for (const e of ["channelCreate", "channelUpdate", "threadCreate", "threadUpdate"]) on(e, (c) => setChannel(c));
      for (const e of ["channelDelete", "threadDelete"]) on(e, (c) => state.channels.delete(c.id));
      const rows = await sql(`SELECT ${pick("id", "guild_id", "type", "name", "parent_id", "position", "user_limit", "nsfw", "last_message_id", "recipient_ids", "icon", "owner_id")} FROM channels`);
      for (const c of rows ?? []) if (!state.channels.get(c.id)?.name) setChannel({ ...c, recipient_ids: list(c.recipient_ids) });
    },
    async guilds() {
      const set2 = (g2) => {
        if (g2?.id) state.guilds.set(g2.id, vcGuild({ ...g2.properties ?? {}, ...g2 }));
      };
      on("guildCreate", set2);
      on("guildUpdate", (g2) => set2({ ...g2, roles: g2.roles ?? state.guilds.get(g2.id)?.roleList }));
      on("guildDelete", (g2) => {
        if (!g2.unavailable) state.guilds.delete(g2.id);
      });
      const rows = await sql(`SELECT k AS id, json_extract(${J}, '$.properties') AS properties, json_extract(${J}, '$.roles') AS roles, json_extract(${J}, '$.member_count') AS member_count, json_extract(${J}, '$.joined_at_ms') AS joined_at_ms FROM guilds`);
      for (const g2 of rows ?? []) if (!state.guilds.has(g2.id)) set2({ ...g2, properties: void 0, ...parse(g2.properties) ?? {}, id: g2.id, roles: g2.roles });
    },
    async relationships() {
      for (const e of ["relationshipAdd", "relationshipUpdate"]) on(e, (r2) => {
        setRelationship({ ...state.relationships.get(r2.id) ?? {}, ...r2 });
        setUser(r2.user);
      });
      on("relationshipRemove", (r2) => state.relationships.delete(r2.user_id ?? r2.id));
      const rows = await sql(`SELECT k AS id, ${pick("type", "nickname", "since", "user_ignored")} FROM relationships`);
      if (rows) return rows.forEach(setRelationship);
      const r = await P2.discord?.get?.("/users/@me/relationships");
      if (r?.ok) for (const x of r.json()) {
        setRelationship(x);
        setUser(x.user);
      }
    },
    messages() {
      want("users");
      const add = (m) => {
        if (!m.channel_id) return;
        const all = state.messages.get(m.channel_id) ?? [], i = all.findIndex((x) => x.id === m.id);
        if (i >= 0) all[i] = { ...all[i], ...m };
        else {
          all.push(m);
          if (all.length > 200) all.shift();
        }
        state.messages.set(m.channel_id, all);
      };
      on("messageCreate", add);
      on("messageUpdate", add);
      on("messageDelete", (d) => {
        const l = state.messages.get(d.channel_id);
        if (l) state.messages.set(d.channel_id, l.filter((m) => m.id !== d.id));
      });
    },
    voice() {
      on("voiceStateUpdate", setVoice);
      on("voiceStateUpdateBatch", (b) => {
        for (const v of b.updated_voice_states ?? []) setVoice({ guild_id: b.guild_id, ...v });
      });
      on("guildCreate", (g2) => {
        for (const v of g2.voice_states ?? []) setVoice({ ...v, guild_id: g2.id });
      });
    },
    presences() {
      on("presenceUpdate", setPresence);
      on("readySupplemental", (r) => {
        for (const p of r.merged_presences?.friends ?? []) setPresence(p);
      });
    }
  };
  var wanted = /* @__PURE__ */ new Set();
  function want(kind) {
    if (wanted.has(kind) || !LOAD[kind]) return;
    wanted.add(kind);
    try {
      LOAD[kind]()?.catch?.(() => {
      });
    } catch {
    }
  }
  var batch = (load) => {
    let ids = /* @__PURE__ */ new Set();
    const asked = /* @__PURE__ */ new Set();
    return (id) => {
      if (dry || !id || asked.has(id)) return;
      asked.add(id);
      ids.add(id);
      if (ids.size > 1) return;
      Promise.resolve().then(() => {
        const now = [...ids];
        ids = /* @__PURE__ */ new Set();
        for (let i = 0; i < now.length; i += 200) load(now.slice(i, i + 200));
      });
    };
  };
  var marks = (a) => a.map(() => "?").join(",");
  var askUser = batch(async (ids) => {
    for (const r of await sql(`SELECT ${J} AS v FROM users WHERE k IN (${marks(ids)})`, ...ids) ?? []) {
      const u = parse(r.v);
      if (u && !state.users.has(u.id)) setUser(u);
    }
  });
  var askMember = batch(async (keys) => {
    for (const r of await sql(`SELECT k, ${J} AS v FROM members WHERE k IN (${marks(keys)})`, ...keys) ?? []) if (!state.members.has(r.k)) setMember(r.k.split(":")[0], parse(r.v));
  });
  var userOf = (id) => {
    want("users");
    if (!id) return void 0;
    const u = state.users.get(id);
    if (!u) askUser(String(id));
    return u;
  };
  var askGuildMembers = batch(async ([...guilds]) => {
    for (const g2 of guilds) for (const r of await sql(`SELECT ${J} AS v FROM members WHERE k LIKE ?`, `${g2}:%`) ?? []) setMember(g2, parse(r.v));
  });
  function observe(needs = []) {
    const refresh = () => P2.discord?.me?.()?.then(setMe).catch(() => {
    });
    refresh();
    on("ready", (r) => setMe(r.user));
    for (const k2 of needs) want(k2);
    quiet(() => P2.onAccountSwitch?.(() => {
      state.me = null;
      lastChannel = null;
      for (const m of [state.relationships, state.members]) m.clear();
      refresh();
      if (wanted.delete("relationships")) want("relationships");
    }));
  }
  function go(path) {
    const m = /^(?:https?:\/\/(?:\w+\.)?discord\.com)?(\/(?:channels|users)\/.*)$/.exec(String(path));
    if (!m) return false;
    try {
      P2.ui.openUrl(`discord://-${m[1]}`);
      return true;
    } catch (e) {
      P2.log.warn(`[bridge] couldn't open ${m[1]}: ${e?.message ?? e}`);
      return false;
    }
  }

  // runtime/core.js
  var P3 = phoenix;
  var OptionType = { STRING: 0, NUMBER: 1, BIGINT: 2, BOOLEAN: 3, SELECT: 4, SLIDER: 5, COMPONENT: 6, CUSTOM: 7 };
  var report = { name: "", patches: 0, commands: [], flux: [], interceptors: 0, sendListeners: 0, editListeners: 0, menus: [], rendered: [], settings: [], skipped: [], errors: [], started: false };
  var skip = (what) => {
    if (!report.skipped.includes(what)) report.skipped.push(what);
  };
  var warn = (msg) => {
    try {
      P3.log.warn(`[bridge] ${msg}`);
    } catch {
    }
  };
  var cleanups = [];
  var onCleanup = (fn) => cleanups.push(fn);
  P3.onUnload(() => {
    for (const fn of cleanups.splice(0).reverse()) {
      try {
        fn();
      } catch {
      }
    }
  });
  function vcMessage(m) {
    if (!m) return m;
    return { ...m, channelId: m.channel_id, guildId: m.guild_id, messageReference: m.message_reference, referencedMessage: m.referenced_message, editedTimestamp: m.edited_timestamp, mentionEveryone: m.mention_everyone, mentionRoles: m.mention_roles, stickerItems: m.sticker_items, author: vcUser(m.author), isEdited: () => !!m.edited_timestamp };
  }
  function channelObj(id) {
    want("channels");
    const c = state.channels.get(id) ?? {};
    const guild_id = c.guild_id ?? (id === state.channelId ? state.guildId : null);
    const type = c.type ?? (guild_id ? 0 : 1);
    return { ...c, id, guild_id, guildId: guild_id, type, name: c.name ?? "", parentId: c.parent_id ?? null, userLimit: c.user_limit ?? 0, lastMessageId: c.last_message_id ?? null, recipients: c.recipient_ids ?? [], ownerId: c.owner_id, getGuildId: () => guild_id, getRecipientId: () => c.recipient_ids?.[0], isGuildStageVoice: () => type === 13, isGuildVoice: () => type === 2, isThread: () => type >= 10 && type <= 12, isMultiUserDM: () => type === 3, isDM: () => type === 1, isGroupDM: () => type === 3, isThread: () => type >= 10 && type <= 12, isVoice: () => type === 2 || type === 13, isPrivate: () => type === 1 || type === 3, isCategory: () => type === 4, toString: () => `<#${id}>` };
  }
  var quietCopy = (v) => {
    try {
      return JSON.parse(JSON.stringify(v));
    } catch {
      return v;
    }
  };
  function definePluginSettings(def, _checks) {
    const schema = {};
    const meta = {};
    const memory = {};
    const saved = P3.storage.get("bridge.settings") ?? {};
    const persist = () => P3.storage.set("bridge.settings", { ...saved });
    const watch = (v, touched) => v && typeof v === "object" && [Object.prototype, Array.prototype].includes(Object.getPrototypeOf(v)) ? new Proxy(v, {
      get: (t, k2) => typeof k2 === "symbol" ? t[k2] : watch(t[k2], touched),
      set: (t, k2, x) => {
        t[k2] = x;
        touched();
        return true;
      },
      deleteProperty: (t, k2) => {
        delete t[k2];
        touched();
        return true;
      }
    }) : v;
    for (const [key, opt] of Object.entries(def ?? {})) {
      const title = String(opt.description ?? opt.label ?? key).slice(0, 120);
      const common = { title };
      const changed = (v) => {
        delete saved[key];
        persist();
        opt.onChange?.(meta[key].fromSunbird(v));
      };
      let m;
      switch (opt.type) {
        case OptionType.STRING:
          schema[key] = { ...common, type: "text", default: String(opt.default ?? ""), ...opt.multiline || String(opt.default ?? "").includes("\n") ? { multiline: true } : {}, onChange: changed };
          m = { fromSunbird: (v) => v };
          break;
        case OptionType.SLIDER: {
          const marks2 = (opt.markers ?? []).map(Number).filter(Number.isFinite), min = Math.min(...marks2), max = Math.max(...marks2);
          if (marks2.length > 1 && min < max) {
            schema[key] = { ...common, type: "slider", min, max, default: Math.min(Math.max(Number(opt.default ?? min), min), max), onChange: changed };
            const near = (v) => opt.stickToMarkers === false ? v : marks2.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a);
            m = { fromSunbird: (v) => near(Number(v)), toSunbird: (v) => Math.min(Math.max(Number(v), min), max), assign: true };
            break;
          }
        }
        // falls through: no usable range, so a plain number
        case OptionType.NUMBER:
          schema[key] = { ...common, type: "number", default: Number(opt.default ?? 0), onChange: changed };
          m = { fromSunbird: (v) => v };
          break;
        case OptionType.BIGINT:
          schema[key] = { ...common, type: "text", default: String(opt.default ?? "0"), onChange: changed };
          m = { fromSunbird: (v) => {
            try {
              return BigInt(v);
            } catch {
              return 0n;
            }
          } };
          break;
        case OptionType.BOOLEAN:
          schema[key] = { ...common, type: "switch", default: !!opt.default, onChange: changed };
          m = { fromSunbird: (v) => !!v, assign: true };
          break;
        case OptionType.SELECT: {
          const options = (opt.options ?? []).map((o) => ({ value: String(o.value), label: String(o.label ?? o.value) }));
          if (!options.length) {
            m = null;
            break;
          }
          const back = new Map((opt.options ?? []).map((o) => [String(o.value), o.value]));
          const dflt = (opt.options.find((o) => o.default) ?? opt.options[0]).value;
          schema[key] = { ...common, type: "select", options, default: String(dflt), onChange: changed };
          m = { fromSunbird: (v) => back.get(String(v)) ?? v, toSunbird: String, assign: true };
          break;
        }
        default:
          m = null;
      }
      if (m) meta[key] = m;
      else memory[key] = saved[key] ?? (opt.default && typeof opt.default === "object" ? quietCopy(opt.default) : opt.default);
      report.settings.push(key);
    }
    let live2 = {};
    try {
      live2 = P3.settings.define(schema);
    } catch (e) {
      warn(`settings: ${e.message}`);
    }
    const read = (key) => {
      if (key in memory) return watch(memory[key], () => {
        saved[key] = memory[key];
        persist();
      });
      if (key in saved) return saved[key];
      if (key in meta) return meta[key].fromSunbird(live2[key]);
      return void 0;
    };
    const write = (key, value) => {
      const m = meta[key];
      if (m?.assign) {
        try {
          live2[key] = m.toSunbird ? m.toSunbird(value) : value;
          delete saved[key];
        } catch {
          saved[key] = value;
        }
      } else if (m) saved[key] = typeof value === "bigint" ? value.toString() : value;
      else saved[key] = memory[key] = value;
      persist();
      def[key]?.onChange?.(value);
    };
    const store3 = new Proxy({}, {
      get: (_, k2) => typeof k2 === "string" ? read(k2) : void 0,
      set: (_, k2, v) => {
        if (typeof k2 === "string") write(k2, v);
        return true;
      },
      has: (_, k2) => k2 in def,
      ownKeys: () => Object.keys(def),
      getOwnPropertyDescriptor: (_, k2) => k2 in def ? { enumerable: true, configurable: true, value: read(k2) } : void 0
    });
    const settings2 = { def, store: store3, plain: store3, use: () => store3, pluginName: "", onChange() {
    }, withPrivateSettings: () => settings2, get: (k2) => read(k2), set: (k2, v) => write(k2, v) };
    state.settings = settings2;
    return settings2;
  }
  var TYPE_NAME = { 3: "text", 4: "integer", 5: "boolean", 6: "user", 7: "channel", 8: "role", 9: "mentionable", 10: "number", 11: "attachment" };
  function buildOpts(defs = [], args, sctx) {
    let values = sctx?.options;
    if (!values) {
      values = {};
      let rest2 = (args ?? "").trim();
      defs.forEach((o, i) => {
        if (!rest2) return;
        const m = i === defs.length - 1 ? [0, rest2, ""] : /^(\S+)\s*([\s\S]*)$/.exec(rest2);
        values[safeName(o.name)] = m[1];
        rest2 = m[2];
      });
    }
    return defs.filter((o) => values[safeName(o.name)] !== void 0).map((o) => {
      let value = values[safeName(o.name)];
      if (o.type === 4 || o.type === 10) value = Number(value);
      else if (o.type === 5 && typeof value === "string") value = /^(true|yes|on|1)$/i.test(value);
      return { name: o.name, type: o.type, value, focused: false };
    });
  }
  var safeName = (n) => String(n).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "command";
  var said = (x, fallback) => String(x || fallback).slice(0, 100);
  var isSub = (o) => o.type === 1 || o.type === 2;
  var optionsOf = (defs = []) => defs.filter((o) => !isSub(o)).sort((a, b) => !!b.required - !!a.required).slice(0, 25).map((o) => {
    const type = TYPE_NAME[o.type] ?? "text", choices = (o.choices ?? []).slice(0, 25).map((c) => ({ name: said(c.name ?? c.label, c.value), value: type === "text" ? String(c.value) : Number(c.value) }));
    return { name: safeName(o.name), description: said(o.description, o.name), type, required: !!o.required, ...choices.length && ["text", "integer", "number"].includes(type) ? { choices } : {} };
  });
  var subsOf = (defs) => defs.filter(isSub).slice(0, 25).map((o) => ({ name: safeName(o.name), description: said(o.description, o.name), ...o.type === 2 ? { subcommands: subsOf(o.options ?? []) } : { options: optionsOf(o.options) } }));
  function bridgeCommand(cmd) {
    const defs = cmd.options ?? [], subs2 = subsOf(defs);
    const argsOf = (args, sctx) => {
      if (!subs2.length) return buildOpts(defs, args, sctx);
      const at = (level, path) => {
        const o = level.find((x) => isSub(x) && safeName(x.name) === path[0]);
        return o ? [{ name: o.name, type: o.type, options: o.type === 2 ? at(o.options ?? [], path.slice(1)) : buildOpts(o.options ?? [], args, sctx) }] : [];
      };
      return at(defs, sctx?.subcommand ?? []);
    };
    const remove = P3.commands.register({
      name: safeName(cmd.name),
      description: said(cmd.description, cmd.name),
      ...subs2.length ? { subcommands: subs2 } : { options: optionsOf(defs) },
      execute(args, sctx) {
        const channelId = sctx?.channelId ?? state.channelId;
        noteChannel(channelId);
        const guild = state.guildId;
        const failed = (e) => {
          warn(`/${cmd.name}: ${e?.message ?? e}`);
          sctx?.reply?.(`/${cmd.name} failed: ${e?.message ?? e}`);
        };
        const text = (r) => (typeof r === "string" ? r : r?.cancel ? "" : typeof r?.content === "string" ? r.content : "") || void 0;
        let res;
        try {
          res = cmd.execute(argsOf(args, sctx), { channel: channelObj(channelId), guild: guild ? state.guilds.get(guild) ?? { id: guild } : void 0, _sunbird: sctx });
        } catch (e) {
          return void failed(e);
        }
        if (typeof res?.then !== "function") return text(res);
        return void res.then(async (r) => {
          const content = text(r);
          if (!content) return;
          const sent = await P3.discord.post(`/channels/${channelId}/messages`, { content });
          if (!sent.ok) throw new Error(`Discord answered HTTP ${sent.status}`);
        }).catch(failed);
      }
    });
    report.commands.push(cmd.name);
    const off = typeof remove === "function" ? remove : () => {
    };
    onCleanup(off);
    return off;
  }
  function fluxDispatch(e) {
    const m = e?.message;
    if (e?.type === "MESSAGE_DELETE" && P3.messages) P3.messages.deleteLocal(e.channelId, e.id);
    else if (e?.type === "MESSAGE_UPDATE" && m && P3.messages) P3.messages.updateLocal({ ...m, channel_id: m.channel_id ?? m.channelId });
    else warn(`FluxDispatcher.dispatch(${e?.type}) can't reach Phoenix`);
    return Promise.resolve();
  }
  var sendListeners = [];
  var editListeners = [];
  var sendHooked = false;
  var editHooked = false;
  function ensureSendHook() {
    if (sendHooked || !P3.messages) return;
    sendHooked = true;
    P3.messages.onSend((text, ctx) => {
      noteChannel(ctx.channelId);
      const msg = { content: text, invalidEmojis: [], tts: false, validNonShortcutEmojis: [] };
      const extra = {};
      for (const l of sendListeners.slice()) {
        let r;
        try {
          r = l(ctx.channelId, msg, extra);
        } catch (e) {
          warn(`send listener: ${e.message}`);
          continue;
        }
        if (r && typeof r.then === "function") {
          r.catch?.(() => {
          });
          continue;
        }
        if (r?.cancel) return false;
      }
      return msg.content !== text ? msg.content : void 0;
    });
  }
  function ensureEditHook() {
    if (editHooked || !P3.discord?.onRequest) return;
    editHooked = true;
    P3.discord.onRequest({ method: "PATCH", pathIncludes: "/messages/" }, (req) => {
      const m = /^\/channels\/(\d+)\/messages\/(\d+)$/.exec(req.path.split("?")[0]);
      const body = req.json();
      if (!m || typeof body?.content !== "string") return;
      const msg = { content: body.content, invalidEmojis: [], tts: false, validNonShortcutEmojis: [] };
      for (const l of editListeners.slice()) {
        try {
          const r = l(m[1], m[2], msg);
          if (r?.cancel) return false;
        } catch (e) {
          warn(`edit listener: ${e.message}`);
        }
      }
      return msg.content !== body.content ? { body: { ...body, content: msg.content } } : void 0;
    });
  }
  function addMessagePreSendListener(l) {
    sendListeners.push(l);
    ensureSendHook();
    report.sendListeners++;
    return l;
  }
  function addMessagePreEditListener(l) {
    editListeners.push(l);
    ensureEditHook();
    report.editListeners++;
    return l;
  }
  function aliasUser(u) {
    if (!u || typeof u !== "object" || "globalName" in u) return u;
    u.globalName = u.global_name ?? null;
    u.publicFlags = u.public_flags ?? 0;
    u.avatarDecorationData = u.avatar_decoration_data ?? null;
    return u;
  }
  function aliasMessage(m) {
    if (!m || typeof m !== "object") return m;
    aliasUser(m.author);
    for (const u of m.mentions ?? []) aliasUser(u);
    if (m.referenced_message) aliasMessage(m.referenced_message);
    return m;
  }
  var camelType = (t) => t.toLowerCase().replace(/_([a-z])/g, (_, c) => c.toUpperCase());
  var FLUX = {
    MESSAGE_CREATE: { sig: "messageCreate", wrap: (m) => ({ type: "MESSAGE_CREATE", message: aliasMessage(m), channelId: m.channel_id, guildId: m.guild_id, optimistic: false, isPushNotification: false }) },
    MESSAGE_UPDATE: { sig: "messageUpdate", wrap: (m) => ({ type: "MESSAGE_UPDATE", message: aliasMessage(m), channelId: m.channel_id, guildId: m.guild_id }) },
    MESSAGE_DELETE: { sig: "messageDelete", wrap: (d) => ({ type: "MESSAGE_DELETE", id: d.id, channelId: d.channel_id, guildId: d.guild_id }) },
    MESSAGE_DELETE_BULK: { sig: "messageDeleteBulk", wrap: (d) => ({ type: "MESSAGE_DELETE_BULK", ids: d.ids, channelId: d.channel_id, guildId: d.guild_id }) },
    GUILD_CREATE: { sig: "guildCreate", wrap: (g2) => ({ type: "GUILD_CREATE", guild: g2 }) },
    GUILD_EMOJIS_UPDATE: { sig: "guildEmojisUpdate", wrap: (d) => ({ type: "GUILD_EMOJIS_UPDATE", guildId: d.guild_id, emojis: d.emojis }) },
    CONNECTION_OPEN: { sig: "ready", wrap: (r) => ({ type: "CONNECTION_OPEN", user: r.user, sessionId: r.session_id }) },
    CURRENT_USER_UPDATE: { sig: "userUpdate", wrap: (u) => ({ type: "CURRENT_USER_UPDATE", user: u }) },
    VOICE_STATE_UPDATES: {
      sig: "voiceStateUpdate",
      wrap: (v) => ({ type: "VOICE_STATE_UPDATES", voiceStates: [{ guildId: v.guild_id, channelId: v.channel_id, userId: v.user_id, sessionId: v.session_id, mute: !!v.mute, deaf: !!v.deaf, selfMute: !!v.self_mute, selfDeaf: !!v.self_deaf, selfVideo: !!v.self_video, selfStream: !!v.self_stream, suppress: !!v.suppress }] })
    }
  };
  var relationship = (type) => ({ wrap: (r) => ({ type, relationship: { id: r.user_id ?? r.id, type: r.type, nickname: r.nickname ?? null, since: r.since, user: aliasUser(r.user) } }) });
  var channelEvent = (type) => ({ wrap: (c) => ({ type, channel: { ...c, ...channelObj(c.id), name: c.name, guild_id: c.guild_id ?? null, type: c.type } }) });
  var memberEvent = (type) => ({ wrap: (m) => ({ type, guildId: m.guild_id, user: aliasUser(m.user), nick: m.nick ?? null, roles: m.roles ?? [], joinedAt: m.joined_at }) });
  var voiceOf = (v, guild) => ({ guildId: v.guild_id ?? guild, channelId: v.channel_id, userId: v.user_id, sessionId: v.session_id, mute: !!v.mute, deaf: !!v.deaf, selfMute: !!v.self_mute, selfDeaf: !!v.self_deaf, selfVideo: !!v.self_video, selfStream: !!v.self_stream, suppress: !!v.suppress });
  Object.assign(FLUX, {
    RELATIONSHIP_ADD: relationship("RELATIONSHIP_ADD"),
    RELATIONSHIP_REMOVE: relationship("RELATIONSHIP_REMOVE"),
    RELATIONSHIP_UPDATE: relationship("RELATIONSHIP_UPDATE"),
    CHANNEL_CREATE: channelEvent("CHANNEL_CREATE"),
    CHANNEL_DELETE: channelEvent("CHANNEL_DELETE"),
    THREAD_CREATE: channelEvent("THREAD_CREATE"),
    THREAD_DELETE: channelEvent("THREAD_DELETE"),
    THREAD_UPDATE: channelEvent("THREAD_UPDATE"),
    CHANNEL_UPDATES: { sig: "channelUpdate", wrap: (c) => ({ type: "CHANNEL_UPDATES", channels: [channelEvent("").wrap(c).channel] }) },
    GUILD_DELETE: { wrap: (g2) => ({ type: "GUILD_DELETE", guild: { id: g2.id, unavailable: !!g2.unavailable } }) },
    GUILD_UPDATE: { wrap: (g2) => ({ type: "GUILD_UPDATE", guild: vcGuild(g2) }) },
    GUILD_MEMBER_ADD: memberEvent("GUILD_MEMBER_ADD"),
    GUILD_MEMBER_REMOVE: memberEvent("GUILD_MEMBER_REMOVE"),
    GUILD_MEMBER_UPDATE: memberEvent("GUILD_MEMBER_UPDATE"),
    PRESENCE_UPDATES: { sig: "presenceUpdate", wrap: (p) => ({ type: "PRESENCE_UPDATES", updates: [{ guildId: p.guild_id, user: aliasUser(p.user), status: p.status, activities: p.activities ?? [], clientStatus: p.client_status ?? {} }] }) },
    POST_CONNECTION_OPEN: { sig: "ready", wrap: () => ({ type: "POST_CONNECTION_OPEN" }) }
  });
  Object.assign(FLUX.VOICE_STATE_UPDATES, {
    wrap: (v) => ({ type: "VOICE_STATE_UPDATES", voiceStates: [voiceOf(v)] }),
    also: ["voiceStateUpdateBatch", (b) => ({ type: "VOICE_STATE_UPDATES", voiceStates: (b.updated_voice_states ?? []).map((v) => voiceOf(v, b.guild_id)) })]
  });
  var fluxInfo = (type) => ({ sig: camelType(type), wrap: (p) => ({ type, ...camelShallow(p) }), ...FLUX[type] });
  function camelShallow(p) {
    if (!p || typeof p !== "object") return {};
    const o = {};
    for (const [k2, v] of Object.entries(p)) o[k2.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
    return o;
  }
  var LOCAL = {
    CHANNEL_SELECT(emit) {
      if (!P3.here) return false;
      let last = state.channelId, live2 = true;
      onCleanup(() => {
        live2 = false;
      });
      (async () => {
        while (live2) {
          await P3.sleep(700);
          const now = state.channelId;
          if (live2 && now !== last) {
            last = now;
            emit({ type: "CHANNEL_SELECT", channelId: now, guildId: state.guildId });
          }
        }
      })();
    },
    VOICE_CHANNEL_SELECT(emit) {
      if (!P3.gateway?.voiceStateUpdate) return false;
      let last = null;
      P3.on(P3.gateway.voiceStateUpdate, (v) => {
        if (!v || v.user_id !== (state.me?.id ?? P3.here?.()?.userId) || (v.channel_id ?? null) === last) return;
        emit({ type: "VOICE_CHANNEL_SELECT", channelId: v.channel_id ?? null, currentVoiceChannelId: last, guildId: v.guild_id ?? null });
        last = v.channel_id ?? null;
      });
    }
  };
  var subs = /* @__PURE__ */ new Map();
  function fluxSubscribe(type, cb) {
    const entry = { cb, alive: true };
    const call = (e) => {
      if (!entry.alive) return;
      try {
        const r = cb(e);
        r?.catch?.((x) => warn(`flux ${type}: ${x?.message ?? x}`));
      } catch (x) {
        warn(`flux ${type}: ${x.message}`);
      }
    };
    if (LOCAL[type]) {
      if (LOCAL[type](call) === false) return skip(`flux ${type}`);
    } else {
      const info = fluxInfo(type), sig = P3.gateway?.[info.sig];
      if (!sig) return skip(`flux ${type}`);
      P3.on(sig, (p) => call(info.wrap(p ?? {})));
      if (info.also && P3.gateway[info.also[0]]) P3.on(P3.gateway[info.also[0]], (p) => call(info.also[1](p ?? {})));
    }
    subs.set(type, [...subs.get(type) ?? [], entry]);
    report.flux.push(type);
  }
  function fluxUnsubscribe(type, cb) {
    for (const e of subs.get(type) ?? []) if (e.cb === cb) e.alive = false;
  }
  var INTERCEPTED = ["MESSAGE_CREATE", "MESSAGE_UPDATE", "MESSAGE_DELETE"];
  function fluxAddInterceptor(fn) {
    report.interceptors++;
    for (const type of INTERCEPTED) {
      const info = FLUX[type];
      const sig = P3.gateway?.[info.sig];
      if (!sig) continue;
      try {
        P3.hook(sig, { before(p) {
          try {
            return fn(info.wrap(p)) === true ? false : void 0;
          } catch (e) {
            warn(`interceptor: ${e.message}`);
          }
        } });
      } catch (e) {
        skip(`interceptor ${type}`);
      }
    }
  }
  var MENU_ITEM = /* @__PURE__ */ new Set(["MenuItem", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem"]);
  function collectRows(nodes) {
    const rows = [];
    for (const n of expand(nodes)) {
      if (!isElement(n)) continue;
      const { type, props } = n;
      if (MENU_ITEM.has(type)) {
        const nested = collectRows(props.children);
        const label = typeof props.label === "string" ? props.label : textOf(props.label) || (nested.length ? "" : textOf(props.children));
        rows.push({ id: props.id, label, danger: props.color === "danger", action: props.action ?? props.onClick, children: nested });
      } else rows.push(...collectRows(props.children));
    }
    return rows;
  }
  var rowKey = (r) => r.id ?? r.label;
  function runMenuPatch(patches, navId, props, errors) {
    const children = [];
    for (const patch of patches) {
      try {
        patch(children, props);
      } catch (e) {
        errors?.push(String(e?.message ?? e));
      }
    }
    return collectRows(children);
  }
  var DRY_MESSAGE = { id: "1", channel_id: "1", guild_id: "1", content: "x", type: 0, flags: 0, pinned: false, author: { id: "2", username: "u", bot: false }, attachments: [{ id: "1", url: "https://cdn.discordapp.com/attachments/1/1/x.txt", proxy_url: "https://media.discordapp.net/x.txt", filename: "x.txt", content_type: "text/plain", size: 1 }], embeds: [{ type: "rich", url: "https://example.com", title: "t" }], reactions: [{ emoji: { id: null, name: "\u{1F44D}" }, count: 1 }], sticker_items: [{ id: "1", name: "s", format_type: 1 }], mentions: [], components: [], message_snapshots: [], messageSnapshots: [] };
  function withDryState(fn) {
    var _a;
    const keep = { ch: state.channels.get("1"), g: state.guilds.get("1"), u: state.users.get("2"), m: state.me };
    setDry(true);
    state.channels.set("1", { id: "1", guild_id: "1", type: 0, name: "channel" });
    state.guilds.set("1", vcGuild({ id: "1", name: "guild", owner_id: "2", roles: [{ id: "1", name: "@everyone", position: 0, permissions: "0", color: 0 }, { id: "3", name: "role", position: 1, permissions: "0", color: 255 }] }));
    state.users.set("2", vcUser({ id: "2", username: "user" }));
    (_a = state).me ?? (_a.me = vcUser({ id: "9", username: "me" }));
    const hadRel = state.relationships.get("2"), hadVoice = state.voice.get("2");
    if (!hadRel) state.relationships.set("2", { type: 1, nickname: null });
    if (!hadVoice) state.voice.set("2", { user_id: "2", channel_id: "1", guild_id: "1" });
    try {
      return fn();
    } finally {
      hadRel ? state.relationships.set("2", hadRel) : state.relationships.delete("2");
      hadVoice ? state.voice.set("2", hadVoice) : state.voice.delete("2");
      setDry(false);
      keep.ch ? state.channels.set("1", keep.ch) : state.channels.delete("1");
      keep.g ? state.guilds.set("1", keep.g) : state.guilds.delete("1");
      keep.u ? state.users.set("2", keep.u) : state.users.delete("2");
      state.me = keep.m;
    }
  }
  function bridgeContextMenu(navId, patch) {
    const patches = [].concat(patch);
    const target = { message: "message", "user-context": "user", "guild-context": "guild", "channel-context": "channel", "thread-context": "channel", "gdm-context": null }[navId];
    if (target === void 0 || target === null) {
      skip(`contextMenu ${navId}`);
      return;
    }
    const msg = (o = {}) => vcMessage({ ...DRY_MESSAGE, ...o });
    const msgProps = (m, extra = {}) => ({ message: m, msg: m, channel: channelObj("1"), guildId: m.guild_id, itemSrc: void 0, itemHref: void 0, id: "1", target: void 0, ...extra });
    const variants = target === "message" ? [
      msgProps(msg()),
      msgProps(msg({ author: { id: state.me?.id ?? "9", username: "me", bot: false } })),
      msgProps(msg({ guild_id: void 0, attachments: [], embeds: [], reactions: [], sticker_items: [], content: "plain text" }), { guildId: void 0 }),
      msgProps(msg(), { itemSrc: "https://cdn.discordapp.com/attachments/1/1/x.png", itemHref: "https://cdn.discordapp.com/attachments/1/1/x.png", attachment: { id: "1", filename: "x.png", content_type: "image/png", url: "https://cdn.discordapp.com/attachments/1/1/x.png" }, mediaItem: { type: "IMAGE", url: "https://cdn.discordapp.com/attachments/1/1/x.png" } }),
      msgProps(msg({ deleted: true, editHistory: [{ content: "before", timestamp: "2026-01-01T00:00:00Z" }], flags: 4 }))
    ] : target === "user" ? [
      { user: vcUser({ id: "2", username: "user" }), channel: channelObj("1"), guildId: "1", channelId: "1", id: "2" },
      { user: vcUser({ id: "2", username: "user" }), channel: channelObj("1"), guildId: void 0, channelId: "1", id: "2" }
    ] : target === "guild" ? [
      { guild: { id: "1", name: "guild", icon: "abc", banner: "def" }, guildId: "1", id: "1" }
    ] : [0, 2, 4, 13].map((type) => ({ channel: { ...channelObj("1"), type, name: "channel", parent_id: "1", guild_id: "1" }, guild: { id: "1" }, guildId: "1", id: "1" }));
    const errors = [];
    const missing = /* @__PURE__ */ new Set();
    const track = (o, prefix) => o && typeof o === "object" ? new Proxy(o, { get(t, k2, r) {
      const v = Reflect.get(t, k2, r);
      if (v === void 0 && typeof k2 === "string" && !(k2 in t)) missing.add(prefix + k2);
      return v;
    } }) : o;
    const rows = [];
    withDryState(() => {
      for (const v of variants) {
        const tracked = { ...v };
        for (const k2 of ["message", "msg", "user", "channel", "guild"]) if (tracked[k2]) tracked[k2] = track(tracked[k2], `${k2}.`);
        for (const r of runMenuPatch(patches, navId, track(tracked, ""), errors)) if (r.label && !rows.some((x) => rowKey(x) === rowKey(r))) rows.push(r);
      }
    });
    if (!rows.length) {
      skip(`contextMenu ${navId} (no rows found${errors.length ? `: ${errors[0].slice(0, 80)}` : ""}${missing.size ? `; read ${[...missing].slice(0, 8).join(",")}` : ""})`);
      return;
    }
    const propsFor = (ctx) => {
      if (target === "message") {
        const m = ctx.message ?? { id: ctx.messageId, channel_id: ctx.channelId, content: "", author: {}, attachments: [], embeds: [] };
        const att = (m.attachments ?? [])[0];
        const link = att?.url ?? m.embeds?.find((e) => e?.url)?.url ?? /https?:\/\/\S+/.exec(m.content ?? "")?.[0];
        const media = att && String(att.content_type ?? "").startsWith("image") ? att.url : m.embeds?.find((e) => e?.image?.url)?.image.url;
        return { message: vcMessage(m), msg: vcMessage(m), channel: channelObj(ctx.channelId), guildId: m.guild_id ?? state.channels.get(ctx.channelId)?.guild_id ?? state.guildId, itemSrc: media, itemHref: link, attachment: att, mediaItem: media ? { type: "IMAGE", url: media } : void 0 };
      }
      if (target === "user") {
        const id = ctx.userId ?? ctx.id;
        return { user: userOf(id) ?? vcUser({ id, username: id }), channel: channelObj(state.channelId), guildId: state.guildId ?? void 0, channelId: state.channelId };
      }
      if (target === "guild") return { guild: (want("guilds"), state.guilds.get(ctx.guildId ?? ctx.id)) ?? { id: ctx.guildId ?? ctx.id }, guildId: ctx.guildId ?? ctx.id };
      {
        const channel = channelObj(ctx.channelId ?? ctx.id);
        return { channel, guildId: ctx.guildId ?? channel.guild_id ?? void 0, guild: state.guilds.get(ctx.guildId ?? channel.guild_id) };
      }
    };
    const find2 = (ctx, key) => runMenuPatch(patches, navId, propsFor(ctx)).find((r) => rowKey(r) === key);
    const press = (r) => {
      try {
        const out = r?.action?.({});
        if (out?.catch) out.catch((e) => warn(`menu action: ${e?.message ?? e}`));
      } catch (e) {
        warn(`menu action: ${e.message}`);
      }
    };
    for (const row of rows) {
      const key = rowKey(row);
      const opts = {
        label: row.label,
        danger: row.danger,
        visible: (ctx) => {
          if (target === "message") noteChannel(ctx.channelId);
          return !!find2(ctx, key);
        }
      };
      if (row.children.length) opts.children = row.children.map((c, i) => ({ label: c.label, danger: c.danger, onPress: (ctx) => press(find2(ctx, key)?.children[i]) }));
      else opts.onPress = (ctx) => press(find2(ctx, key));
      if (target === "message") P3.ui.addMessageAction(opts);
      else if (P3.ui.addMenuAction) P3.ui.addMenuAction({ target, ...opts });
      else {
        skip(`contextMenu ${navId} (desktop only)`);
        continue;
      }
      report.menus.push(`${navId}: ${row.label}`);
    }
  }
  var GUARD = (what, fn) => {
    try {
      return fn();
    } catch (e) {
      report.errors.push(`${what}: ${e?.message ?? e}`);
      warn(`${what}: ${e?.message ?? e}`);
    }
  };
  function definePlugin(def) {
    return def;
  }
  function startPlugin(def, needs = []) {
    report.name = def.name;
    report.description = typeof def.description === "string" ? def.description : "";
    state.pluginName = def.name;
    GUARD("observe", () => observe(needs));
    if (!P3.here) GUARD("send hook", ensureSendHook);
    report.patches = Array.isArray(def.patches) ? def.patches.length : def.patches ? 1 : 0;
    for (const k2 of ["toolboxActions", "userProfileBadge", "renderChatBarButton", "managedStyle"]) if (def[k2]) skip(k2);
    if (def.options && !def.settings) def.settings = definePluginSettings(def.options);
    if (def.settings) def.settings.pluginName = def.name;
    for (const cmd of def.commands ?? []) GUARD(`command ${cmd?.name}`, () => bridgeCommand(cmd));
    if (def.onBeforeMessageSend) GUARD("onBeforeMessageSend", () => addMessagePreSendListener((c, m, e) => def.onBeforeMessageSend(c, m, e)));
    if (def.onBeforeMessageEdit) GUARD("onBeforeMessageEdit", () => addMessagePreEditListener((c, id, m) => def.onBeforeMessageEdit(c, id, m)));
    for (const [type, handler2] of Object.entries(def.flux ?? {})) GUARD(`flux ${type}`, () => fluxSubscribe(type, handler2.bind(def)));
    for (const [navId, patch] of Object.entries(def.contextMenus ?? {})) GUARD(`contextMenu ${navId}`, () => bridgeContextMenu(navId, patch));
    if (def.messagePopoverButton?.render) GUARD("messagePopoverButton", () => {
      const pb = def.messagePopoverButton;
      const probe = (m) => {
        try {
          return pb.render(vcMessage(m));
        } catch {
          return null;
        }
      };
      const dry2 = withDryState(() => probe({ ...DRY_MESSAGE }) ?? probe({ ...DRY_MESSAGE, author: { id: state.me?.id ?? "9", username: "me", bot: false } }));
      P3.ui.addMessageAction({
        label: dry2?.label ?? def.name,
        visible: (ctx) => {
          noteChannel(ctx.channelId);
          return !!ctx.message && !!probe(ctx.message);
        },
        onPress: (ctx) => {
          try {
            const out = probe(ctx.message)?.onClick?.({ shiftKey: false, ctrlKey: false });
            out?.catch?.((e) => warn(`popover button: ${e?.message ?? e}`));
          } catch (e) {
            warn(`popover button: ${e?.message ?? e}`);
          }
        }
      });
      report.menus.push(`popover: ${dry2?.label ?? def.name}`);
    });
    if (def.chatBarButton?.render && P3.ui?.addComposerButton) GUARD("chatBarButton", () => {
      const cb = def.chatBarButton;
      const button = (ctx) => {
        const channel = channelObj(ctx?.channelId ?? state.channelId ?? "1");
        const tree = expand(cb.render({ channel, type: { analyticsName: "normal", attachments: true, submit: { disabled: false } }, isEmpty: false, isMainChat: true, disabled: false }, true));
        const walk = (nodes) => {
          for (const n of [].concat(nodes ?? [])) {
            if (!isElement(n)) continue;
            if (typeof n.props?.onClick === "function") return n;
            const inner = walk(n.props.children);
            if (inner) return inner;
          }
          return null;
        };
        return walk(tree);
      };
      const first = withDryState(() => button({ channelId: "1" }));
      if (!first) {
        skip("chatBarButton (nothing clickable)");
        return;
      }
      const label = String(first.props.tooltip ?? first.props.label ?? def.name);
      P3.ui.addComposerButton({
        icon: cb.icon && svgOf(createElement(cb.icon, {})) || svgOf(first) || '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v4h4v2h-4v4h-2v-4H7v-2h4V7z"/></svg>',
        label,
        onPress: (ctx) => {
          try {
            const out = button(ctx)?.props.onClick({ shiftKey: false });
            out?.catch?.((e) => warn(`chat bar button: ${e?.message ?? e}`));
          } catch (e) {
            warn(`chat bar button: ${e?.message ?? e}`);
          }
        }
      });
      report.menus.push(`composer: ${label}`);
    });
    const ctxMsg = (ctx) => ({ message: vcMessage(ctx.message), channel: channelObj(ctx.channelId), channelId: ctx.channelId, guildId: ctx.message?.guild_id });
    const text = (node) => textOf(node).trim();
    if (def.renderMessageAccessory && P3.ui?.addMessageAccessory) GUARD("renderMessageAccessory", () => {
      report.rendered.push("renderMessageAccessory");
      P3.ui.addMessageAccessory({ placement: "content", render: (ctx) => ctx.message ? text(def.renderMessageAccessory(ctxMsg(ctx))) || null : null });
    });
    if (def.renderMessageDecoration && P3.ui?.addMessageAccessory) GUARD("renderMessageDecoration", () => {
      report.rendered.push("renderMessageDecoration");
      P3.ui.addMessageAccessory({ placement: "header", render: (ctx) => ctx.message ? text(def.renderMessageDecoration(ctxMsg(ctx))) || null : null });
    });
    if (def.renderMemberListDecorator && P3.ui?.addMemberDecoration) GUARD("renderMemberListDecorator", () => {
      report.rendered.push("renderMemberListDecorator");
      P3.ui.addMemberDecoration({ render: ({ userId }) => {
        const tree = def.renderMemberListDecorator({ user: userOf(userId) ?? vcUser({ id: userId }), activities: state.presences.get(userId)?.activities ?? [], isMobile: false });
        const svg = svgOf(tree), said2 = text(tree);
        return svg ? { text: said2, icons: [{ svg }] } : said2 || null;
      } });
    });
    if (def.start) GUARD("start", () => {
      const r = def.start();
      if (r?.catch) r.catch((e) => {
        report.errors.push(`start: ${e?.message ?? e}`);
        warn(`start: ${e?.message ?? e}`);
      });
    });
    report.started = true;
    if (def.stop) onCleanup(() => GUARD("stop", () => def.stop()));
    globalThis.__bridgeReport = report;
  }

  // shims/utils-types.js
  var utils_types_default = definePlugin;

  // shims/webpack-common.js
  var React = react_default;
  var { useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports;
  var noop = () => {
  };
  var NEEDS = { UserStore: "users", ChannelStore: "channels", GuildStore: "guilds", GuildRoleStore: "guilds", GuildMemberStore: "members", MessageStore: "messages", RelationshipStore: "relationships", VoiceStateStore: "voice", PresenceStore: "presences" };
  var store = (name, impl) => new Proxy({ addChangeListener: noop, removeChangeListener: noop, addReactChangeListener: noop, removeReactChangeListener: noop, ...impl }, {
    get: (t, k2) => (NEEDS[name] && want(NEEDS[name]), k2 in t ? t[k2] : typeof k2 === "symbol" || k2 === "then" ? void 0 : stub(`${name}.${String(k2)}`))
  });
  var UserStore = /* @__PURE__ */ store("UserStore", {
    getCurrentUser: () => state.me,
    getUser: userOf,
    getUsers: () => Object.fromEntries(state.users),
    getUserCount: () => state.users.size,
    findByTag: (name) => [...state.users.values()].find((u) => u.username === name),
    filter: (fn) => [...state.users.values()].filter(fn),
    forEach: (fn) => state.users.forEach(fn)
  });
  var GuildStore = /* @__PURE__ */ store("GuildStore", {
    getGuild: (id) => state.guilds.get(id),
    getGuilds: () => Object.fromEntries(state.guilds),
    getGuildsArray: () => [...state.guilds.values()],
    getGuildIds: () => [...state.guilds.keys()],
    getGuildCount: () => state.guilds.size,
    getRoles: (id) => state.guilds.get(id)?.roles ?? {},
    getRole: (g2, r) => state.guilds.get(g2)?.roles[r]
  });
  var FluxDispatcher = {
    subscribe: fluxSubscribe,
    unsubscribe: fluxUnsubscribe,
    addInterceptor: fluxAddInterceptor,
    dispatch: fluxDispatch,
    _interceptors: [],
    isDispatching: () => false,
    waitForDispatch: () => Promise.resolve(),
    wait: (f) => f()
  };
  var withQuery = (url, query) => {
    if (!query) return url;
    const q = typeof query === "string" ? query : new URLSearchParams(query).toString();
    return q ? `${url}${url.includes("?") ? "&" : "?"}${q}` : url;
  };
  var rest = (method) => async (req) => {
    const path = withQuery(typeof req === "string" ? req : req.url, req?.query);
    const body = typeof req === "string" ? void 0 : req.body;
    const res = await P3.discord.request(path, { method, body, headers: req?.headers });
    let data;
    try {
      data = res.json();
    } catch {
      data = res.text();
    }
    const out = { ok: res.ok, status: res.status, body: data, text: res.text?.() ?? "", headers: {} };
    if (!res.ok) throw out;
    return out;
  };
  var RestAPI = { get: rest("GET"), post: rest("POST"), put: rest("PUT"), patch: rest("PATCH"), del: rest("DELETE"), delete: rest("DELETE") };
  var E = {
    CHANNEL: (c) => `/channels/${c}`,
    CHANNEL_MESSAGES: (c) => `/channels/${c}/messages`,
    CHANNEL_MESSAGE: (c, m) => `/channels/${c}/messages/${m}`,
    CHANNEL_PINS: (c) => `/channels/${c}/pins`,
    CHANNEL_INVITES: (c) => `/channels/${c}/invites`,
    GUILD: (g2) => `/guilds/${g2}`,
    GUILD_CHANNELS: (g2) => `/guilds/${g2}/channels`,
    GUILD_MEMBERS: (g2) => `/guilds/${g2}/members`,
    GUILD_MEMBER: (g2, u) => `/guilds/${g2}/members/${u}`,
    GUILD_ROLES: (g2) => `/guilds/${g2}/roles`,
    GUILD_EMOJIS: (g2) => `/guilds/${g2}/emojis`,
    USER: (u) => `/users/${u}`,
    USER_PROFILE: (u) => `/users/${u}/profile`,
    ME: "/users/@me",
    USER_SETTINGS: "/users/@me/settings",
    USER_RELATIONSHIPS: "/users/@me/relationships",
    USER_CHANNELS: "/users/@me/channels",
    REACTION: (c, m, e, t = "@me") => `/channels/${c}/messages/${m}/reactions/${e}/${t}`,
    INVITE: (c) => `/invites/${c}`,
    WEBHOOKS: (c) => `/channels/${c}/webhooks`
  };
  var Constants = { Endpoints: new Proxy(E, { get: (t, k2) => t[k2] ?? ((...a) => `/${String(k2).toLowerCase()}/${a.join("/")}`) }), ChannelTypes: { GUILD_TEXT: 0, DM: 1, GUILD_VOICE: 2, GROUP_DM: 3, GUILD_CATEGORY: 4, GUILD_ANNOUNCEMENT: 5, ANNOUNCEMENT_THREAD: 10, PUBLIC_THREAD: 11, PRIVATE_THREAD: 12, GUILD_STAGE_VOICE: 13, GUILD_FORUM: 15 }, MessageFlags: { CROSSPOSTED: 1, IS_CROSSPOST: 2, SUPPRESS_EMBEDS: 4, EPHEMERAL: 64, LOADING: 128, URGENT: 16, SUPPRESS_NOTIFICATIONS: 4096, IS_VOICE_MESSAGE: 8192 }, RelationshipTypes: { NONE: 0, FRIEND: 1, BLOCKED: 2, INCOMING_REQUEST: 3, OUTGOING_REQUEST: 4, IMPLICIT: 5 } };
  var PermissionsBits = {
    CREATE_INSTANT_INVITE: 1n << 0n,
    KICK_MEMBERS: 1n << 1n,
    BAN_MEMBERS: 1n << 2n,
    ADMINISTRATOR: 1n << 3n,
    MANAGE_CHANNELS: 1n << 4n,
    MANAGE_GUILD: 1n << 5n,
    ADD_REACTIONS: 1n << 6n,
    VIEW_AUDIT_LOG: 1n << 7n,
    PRIORITY_SPEAKER: 1n << 8n,
    STREAM: 1n << 9n,
    VIEW_CHANNEL: 1n << 10n,
    SEND_MESSAGES: 1n << 11n,
    SEND_TTS_MESSAGES: 1n << 12n,
    MANAGE_MESSAGES: 1n << 13n,
    EMBED_LINKS: 1n << 14n,
    ATTACH_FILES: 1n << 15n,
    READ_MESSAGE_HISTORY: 1n << 16n,
    MENTION_EVERYONE: 1n << 17n,
    USE_EXTERNAL_EMOJIS: 1n << 18n,
    VIEW_GUILD_INSIGHTS: 1n << 19n,
    CONNECT: 1n << 20n,
    SPEAK: 1n << 21n,
    MUTE_MEMBERS: 1n << 22n,
    DEAFEN_MEMBERS: 1n << 23n,
    MOVE_MEMBERS: 1n << 24n,
    USE_VAD: 1n << 25n,
    CHANGE_NICKNAME: 1n << 26n,
    MANAGE_NICKNAMES: 1n << 27n,
    MANAGE_ROLES: 1n << 28n,
    MANAGE_WEBHOOKS: 1n << 29n,
    MANAGE_GUILD_EXPRESSIONS: 1n << 30n,
    USE_APPLICATION_COMMANDS: 1n << 31n,
    MODERATE_MEMBERS: 1n << 40n
  };
  var showToast = (m) => P3.ui.toast(typeof m === "string" ? m : String(m?.text ?? m?.message ?? ""));
  var visit = (path) => {
    if (!go(path)) warn(`can't open ${path}`);
  };
  var NavigationRouter = { transitionTo: visit, transitionToGuild: (g2, c, m) => visit(`/channels/${g2 ?? "@me"}${c ? `/${c}` : ""}${m ? `/${m}` : ""}`), back: noop, forward: noop, getHistory: () => ({ location: { pathname: state.channelId ? `/channels/${state.guildId ?? "@me"}/${state.channelId}` : "/" } }) };
  var Parser = { parse: (s2) => s2, parseTopic: (s2) => s2, defaultRules: {}, reactParserFor: () => (s2) => s2 };
  var UserUtils = { getUser: async (id) => {
    const r = await P3.discord.get(`/users/${id}`);
    if (!r.ok) return void 0;
    const u = vcUser(r.json());
    state.users.set(id, u);
    return u;
  } };
  var openModal = (render) => {
    let open = true;
    const props = { transitionState: 1, onClose: () => {
      open = false;
    } };
    try {
      const lines = [], buttons = [];
      const walk = (nodes, line) => {
        for (const n of nodes) {
          if (!isElement(n)) {
            line.push(String(n));
            continue;
          }
          const { props: p } = n, label = textOf(p.children).trim() || (typeof p.text === "string" ? p.text : typeof p.label === "string" ? p.label : "");
          if (typeof p.onClick === "function" && label) {
            if (!buttons.some((b) => b.label === label)) buttons.push({ label, run: p.onClick });
            continue;
          }
          if (typeof n.type === "string" && /^(span|b|i|strong|em|a|code)$/.test(n.type)) walk(p.children, line);
          else {
            const own = [];
            walk(p.children, own);
            const t = own.join("").trim();
            if (t) lines.push(t);
          }
        }
      };
      const rest2 = [];
      walk(expand(render(props)), rest2);
      if (rest2.join("").trim()) lines.push(rest2.join("").trim());
      if (!lines.length && !buttons.length) {
        warn("this window has nothing Phoenix can show");
        P3.ui.toast("Phoenix can't show this plugin's window");
        return "modal";
      }
      P3.ui.showSheet({ title: lines.length > 1 ? lines.shift().slice(0, 120) : void 0, text: lines.join("\n") || " ", options: buttons.slice(0, 8).map((b) => b.label) }).then((i) => {
        if (open && i >= 0) buttons[i]?.run({});
      });
    } catch (e) {
      warn(`window: ${e?.message ?? e}`);
      P3.ui.toast("Phoenix can't show this plugin's window");
    }
    return "modal";
  };
  var closeAllModals = noop;
  var ContextMenuApi = { openContextMenu: noop, closeContextMenu: noop, openContextMenuLazy: noop };
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;
  var Tooltip = ({ children }) => typeof children === "function" ? children({}) : children;
  var TextInput = /* @__PURE__ */ stub("TextInput");
  var SettingsRouter = /* @__PURE__ */ stub("SettingsRouter");

  // vendor/Equicord/src/plugins/decor/lib/constants.ts
  var BASE_URL = "https://decor.fieryflames.dev";
  var API_URL = BASE_URL + "/api";
  var AUTHORIZE_URL = API_URL + "/authorize";
  var CDN_URL = "https://ugc.decor.fieryflames.dev";
  var CLIENT_ID = "1096966363416899624";
  var SKU_ID = "100101099111114";
  var RAW_SKU_ID = "11497119";
  var GUILD_ID = "1096357702931841148";
  var INVITE_KEY = "dXp2SdxDcP";
  var DECORATION_FETCH_COOLDOWN = 1e3 * 60 * 60 * 4;
  async function setBaseUrl(baseUrl) {
    try {
      const config = await fetch(`${baseUrl}/api/config`).then((res) => res.json());
      BASE_URL = baseUrl;
      API_URL = BASE_URL + "/api";
      AUTHORIZE_URL = API_URL + "/authorize";
      CDN_URL = config.CDN_URL;
      CLIENT_ID = config.CLIENT_ID;
    } catch (e) {
      console.error("failed to fetch decor config");
    }
  }

  // shims/api-datastore.js
  var k = (key) => `ds:${typeof key === "string" ? key : JSON.stringify(key)}`;
  var get = async (key) => P3.storage.get(k(key));
  var set = async (key, value) => {
    P3.storage.set(k(key), value);
  };
  var del = async (key) => {
    P3.storage.delete(k(key));
  };

  // vendor/Equicord/src/utils/lazy.ts
  var unconfigurable = ["arguments", "caller", "prototype"];
  var handler = {};
  var SYM_LAZY_GET = Symbol.for("vencord.lazy.get");
  var SYM_LAZY_CACHED = Symbol.for("vencord.lazy.cached");
  for (const method of [
    "apply",
    "construct",
    "defineProperty",
    "deleteProperty",
    "getOwnPropertyDescriptor",
    "getPrototypeOf",
    "has",
    "isExtensible",
    "ownKeys",
    "preventExtensions",
    "set",
    "setPrototypeOf"
  ]) {
    handler[method] = (target, ...args) => Reflect[method](target[SYM_LAZY_GET](), ...args);
  }
  handler.ownKeys = (target) => {
    const v = target[SYM_LAZY_GET]();
    const keys = Reflect.ownKeys(v);
    for (const key of unconfigurable) {
      if (!keys.includes(key)) keys.push(key);
    }
    return keys;
  };
  handler.getOwnPropertyDescriptor = (target, p) => {
    if (typeof p === "string" && unconfigurable.includes(p))
      return Reflect.getOwnPropertyDescriptor(target, p);
    const descriptor = Reflect.getOwnPropertyDescriptor(target[SYM_LAZY_GET](), p);
    if (descriptor) Object.defineProperty(target, p, descriptor);
    return descriptor;
  };
  function proxyLazy(factory, attempts = 5, isChild = false) {
    let isSameTick = true;
    if (!isChild)
      setTimeout(() => isSameTick = false, 0);
    let tries = 0;
    const proxyDummy = Object.assign(function() {
    }, {
      [SYM_LAZY_CACHED]: void 0,
      [SYM_LAZY_GET]() {
        if (!proxyDummy[SYM_LAZY_CACHED] && attempts > tries++) {
          proxyDummy[SYM_LAZY_CACHED] = factory();
          if (!proxyDummy[SYM_LAZY_CACHED] && attempts === tries)
            console.error("Lazy factory failed:", factory);
        }
        return proxyDummy[SYM_LAZY_CACHED];
      }
    });
    return new Proxy(proxyDummy, {
      ...handler,
      get(target, p, receiver) {
        if (p === SYM_LAZY_CACHED || p === SYM_LAZY_GET)
          return Reflect.get(target, p, receiver);
        if (!isChild && isSameTick)
          return proxyLazy(
            () => Reflect.get(target[SYM_LAZY_GET](), p, receiver),
            attempts,
            true
          );
        const lazyTarget = target[SYM_LAZY_GET]();
        if (typeof lazyTarget === "object" || typeof lazyTarget === "function") {
          return Reflect.get(lazyTarget, p, receiver);
        }
        throw new Error("proxyLazy called on a primitive value");
      }
    });
  }

  // shims/utils-logger.js
  var Logger = class {
    constructor(name, color = "white") {
      this.name = name;
      this.color = color;
    }
    fmt(a) {
      return [`[${this.name}]`, ...a.map((x) => typeof x === "string" ? x : (() => {
        try {
          return JSON.stringify(x);
        } catch {
          return String(x);
        }
      })())].join(" ");
    }
    log(...a) {
      P3.log.info(this.fmt(a));
    }
    info(...a) {
      P3.log.info(this.fmt(a));
    }
    debug(...a) {
      P3.log.debug(this.fmt(a));
    }
    warn(...a) {
      P3.log.warn(this.fmt(a));
    }
    error(...a) {
      P3.log.error(this.fmt(a));
    }
    errorCustomFmt(_c, ...a) {
      P3.log.error(this.fmt(a));
    }
  };

  // bridge-shim:@webpack/common::Equicord/src/plugins/decor/lib/stores/AuthorizationStore.tsx
  var OAuth2AuthorizeModal = stub("@webpack/common.OAuth2AuthorizeModal");
  var zustandCreate = stub("@webpack/common.zustandCreate");
  var zustandPersist = stub("@webpack/common.zustandPersist");

  // vendor/Equicord/src/plugins/decor/lib/stores/AuthorizationStore.tsx
  var indexedDBStorage = {
    async getItem(name) {
      return get(name).then((v) => v ?? null);
    },
    async setItem(name, value) {
      await set(name, value);
    },
    async removeItem(name) {
      await del(name);
    }
  };
  var useAuthorizationStore = proxyLazy(() => zustandCreate(
    zustandPersist(
      (set2, get2) => ({
        token: null,
        tokens: {},
        init: () => {
          set2({ token: get2().tokens[UserStore.getCurrentUser().id] ?? null });
        },
        setToken: (token) => set2({ token, tokens: { ...get2().tokens, [UserStore.getCurrentUser().id]: token } }),
        remove: (id) => {
          const { tokens, init } = get2();
          const newTokens = { ...tokens };
          delete newTokens[id];
          set2({ tokens: newTokens });
          init();
        },
        async authorize() {
          return new Promise((resolve, reject) => openModal(
            (props) => /* @__PURE__ */ __h(
              OAuth2AuthorizeModal,
              {
                ...props,
                scopes: ["identify"],
                responseType: "code",
                redirectUri: AUTHORIZE_URL,
                permissions: 0n,
                clientId: CLIENT_ID,
                cancelCompletesFlow: false,
                callback: async (response) => {
                  try {
                    const url = new URL(response.location);
                    url.searchParams.append("client", "vencord");
                    const req = await fetch(url);
                    if (req?.ok) {
                      const token = await req.text();
                      get2().setToken(token);
                    } else {
                      throw new Error("Request not OK");
                    }
                    resolve(void 0);
                  } catch (e) {
                    if (e instanceof Error) {
                      showToast({ text: `Failed to authorize: ${e.message}`, variant: "critical" });
                      new Logger("Decor").error("Failed to authorize", e);
                      reject(e);
                    }
                  }
                }
              }
            ),
            {
              onCloseCallback() {
                reject(new Error("Authorization cancelled"));
              }
            }
          ));
        },
        isAuthorized: () => !!get2().token
      }),
      {
        name: "decor-auth",
        storage: indexedDBStorage,
        partialize: (state2) => ({ tokens: state2.tokens }),
        onRehydrateStorage: () => (state2) => state2?.init()
      }
    )
  ));

  // vendor/Equicord/src/plugins/decor/lib/api.ts
  async function fetchApi(url, options) {
    const res = await fetch(url, {
      ...options,
      headers: {
        ...options?.headers,
        Authorization: `Bearer ${useAuthorizationStore.getState().token}`
      }
    });
    if (res.ok) return res;
    else throw new Error(await res.text());
  }
  var getUsersDecorations = async (ids) => {
    if (ids?.length === 0) return {};
    const url = new URL(API_URL + "/users");
    if (ids && ids.length !== 0) url.searchParams.set("ids", JSON.stringify(ids));
    return await fetch(url).then((c) => c.json());
  };
  var getUserDecorations = async (id = "@me") => fetchApi(API_URL + `/users/${id}/decorations`).then((c) => c.json());
  var getUserDecoration = async (id = "@me") => fetchApi(API_URL + `/users/${id}/decoration`).then((c) => c.json());
  var setUserDecoration = async (decoration, id = "@me") => {
    const formData = new FormData();
    if (!decoration) {
      formData.append("hash", "null");
    } else if ("hash" in decoration) {
      formData.append("hash", decoration.hash);
    } else if ("file" in decoration) {
      formData.append("image", decoration.file);
      formData.append("alt", decoration.alt ?? "null");
    }
    return fetchApi(API_URL + `/users/${id}/decoration`, { method: "PUT", body: formData }).then(
      (c) => decoration && "file" in decoration ? c.json() : c.text()
    );
  };
  var deleteDecoration = async (hash) => {
    await fetchApi(API_URL + `/decorations/${hash}`, { method: "DELETE" });
  };
  var getPresets = async () => fetch(API_URL + "/decorations/presets").then((c) => c.json());

  // vendor/Equicord/src/plugins/decor/lib/utils/decoration.ts
  function decorationToAsset(decoration) {
    return `${decoration.animated ? "a_" : ""}${decoration.hash}`;
  }
  function decorationToAvatarDecoration(decoration) {
    return { asset: decorationToAsset(decoration), skuId: SKU_ID };
  }

  // bridge-shim:@webpack/common::Equicord/src/plugins/decor/lib/stores/CurrentUserDecorationsStore.ts
  var zustandCreate2 = stub("@webpack/common.zustandCreate");

  // vendor/Equicord/src/shared/debounce.ts
  function debounce(func, delay = 300) {
    let timeout;
    return function(...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        func(...args);
      }, delay);
    };
  }

  // bridge-shim:@webpack/common::Equicord/src/plugins/decor/lib/stores/UsersDecorationsStore.ts
  var zustandCreate3 = stub("@webpack/common.zustandCreate");

  // vendor/Equicord/src/plugins/decor/lib/stores/UsersDecorationsStore.ts
  var useUsersDecorationsStore = proxyLazy(() => zustandCreate3((set2, get2) => ({
    usersDecorations: /* @__PURE__ */ new Map(),
    fetchQueue: /* @__PURE__ */ new Set(),
    bulkFetch: debounce(async () => {
      const { fetchQueue, usersDecorations } = get2();
      if (fetchQueue.size === 0) return;
      set2({ fetchQueue: /* @__PURE__ */ new Set() });
      const fetchIds = [...fetchQueue];
      const fetchedUsersDecorations = await getUsersDecorations(fetchIds);
      const newUsersDecorations = new Map(usersDecorations);
      const now = /* @__PURE__ */ new Date();
      for (const fetchId of fetchIds) {
        const newDecoration = fetchedUsersDecorations[fetchId] ?? null;
        newUsersDecorations.set(fetchId, { asset: newDecoration, fetchedAt: now });
      }
      set2({ usersDecorations: newUsersDecorations });
    }),
    async fetch(userId, force = false) {
      const { usersDecorations, fetchQueue, bulkFetch } = get2();
      const { fetchedAt } = usersDecorations.get(userId) ?? {};
      if (fetchedAt) {
        if (!force && Date.now() - fetchedAt.getTime() < DECORATION_FETCH_COOLDOWN) return;
      }
      set2({ fetchQueue: new Set(fetchQueue).add(userId) });
      bulkFetch();
    },
    async fetchMany(userIds) {
      if (!userIds.length) return;
      const { usersDecorations, fetchQueue, bulkFetch } = get2();
      const newFetchQueue = new Set(fetchQueue);
      const now = Date.now();
      for (const userId of userIds) {
        const { fetchedAt } = usersDecorations.get(userId) ?? {};
        if (fetchedAt) {
          if (now - fetchedAt.getTime() < DECORATION_FETCH_COOLDOWN) continue;
        }
        newFetchQueue.add(userId);
      }
      set2({ fetchQueue: newFetchQueue });
      bulkFetch();
    },
    get(userId) {
      return get2().usersDecorations.get(userId);
    },
    getAsset(userId) {
      return get2().usersDecorations.get(userId)?.asset;
    },
    has(userId) {
      return get2().usersDecorations.has(userId);
    },
    set(userId, decoration) {
      const { usersDecorations } = get2();
      const newUsersDecorations = new Map(usersDecorations);
      newUsersDecorations.set(userId, { asset: decoration, fetchedAt: /* @__PURE__ */ new Date() });
      set2({ usersDecorations: newUsersDecorations });
    }
  })));
  function useUserDecorAvatarDecoration(user) {
    try {
      const userId = user?.id;
      const asset = useUsersDecorationsStore(
        (state2) => userId ? state2.getAsset(userId) : null
      );
      useEffect2(() => {
        if (!userId) {
          return;
        }
        useUsersDecorationsStore.getState().fetch(userId);
      }, [userId]);
      return asset ? { asset, skuId: SKU_ID } : null;
    } catch (e) {
      console.error(e);
    }
    return null;
  }

  // vendor/Equicord/src/plugins/decor/lib/stores/CurrentUserDecorationsStore.ts
  var useCurrentUserDecorationsStore = proxyLazy(() => zustandCreate2((set2, get2) => ({
    decorations: [],
    selectedDecoration: null,
    async fetch() {
      const decorations = await getUserDecorations();
      const selectedDecoration = await getUserDecoration();
      set2({ decorations, selectedDecoration });
    },
    async create(newDecoration) {
      const decoration = await setUserDecoration(newDecoration);
      set2({ decorations: [...get2().decorations, decoration] });
    },
    async delete(decoration) {
      const hash = typeof decoration === "object" ? decoration.hash : decoration;
      await deleteDecoration(hash);
      const { selectedDecoration, decorations } = get2();
      const newState = {
        decorations: decorations.filter((d) => d.hash !== hash),
        selectedDecoration: selectedDecoration?.hash === hash ? null : selectedDecoration
      };
      set2(newState);
    },
    async select(decoration) {
      if (get2().selectedDecoration === decoration) return;
      set2({ selectedDecoration: decoration });
      setUserDecoration(decoration);
      useUsersDecorationsStore.getState().set(UserStore.getCurrentUser().id, decoration ? decorationToAsset(decoration) : null);
    },
    clear: () => set2({ decorations: [], selectedDecoration: null })
  })));

  // shims/api-settings.js
  var store2 = new Proxy({}, { get: (_, k2) => state.settings?.store?.[k2], set: (_, k2, v) => {
    if (state.settings) state.settings.store[k2] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k2) => k2 === "plugins" ? new Proxy({}, { get: () => store2 }) : k2 === "store" ? store2 : store2[k2]
  });
  var SettingsStore = stub("SettingsStore");

  // bridge-stub:@components/Button::Equicord/src/plugins/decor/settings.tsx
  var settings_default = stub("@components/Button");
  var TextButton = stub("@components/Button.TextButton");

  // bridge-stub:@components/margins::Equicord/src/plugins/decor/settings.tsx
  var settings_default2 = stub("@components/margins");
  var Margins = stub("@components/margins.Margins");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/decor/settings.tsx
  var settings_default3 = stub("@components/Paragraph");
  var Paragraph = stub("@components/Paragraph.Paragraph");

  // bridge-stub:@debug/loadLazyChunks::Equicord/src/utils/misc.ts
  var misc_default = stub("@debug/loadLazyChunks");
  var loadLazyChunks = stub("@debug/loadLazyChunks.loadLazyChunks");

  // bridge-stub:~plugins::Equicord/src/utils/misc.ts
  var misc_default2 = stub("~plugins");
  var PluginMeta = stub("~plugins.PluginMeta");

  // vendor/Equicord/src/utils/constants.ts
  var platform = navigator.platform.toLowerCase();
  var IS_WINDOWS = platform.startsWith("win");
  var IS_MAC = platform.startsWith("mac");
  var IS_LINUX = platform.startsWith("linux");
  var IS_MOBILE = navigator.userAgent.includes("Mobi");
  var EquicordDevs = Object.freeze({
    lethied: {
      name: "lethied",
      id: 892246841016590386n
    },
    nobody: {
      name: "nobody",
      id: 0n
    },
    dotdas: {
      name: "dotdas",
      id: 353229259482857475n
    },
    Cortex: {
      name: "Cortex",
      id: 913205935319691335n
    },
    KrystalSkull: {
      name: "krystalskullofficial",
      id: 929208515883569182n
    },
    Naibuu: {
      name: "hs50",
      id: 1120045713867423835n
    },
    nexpid: {
      name: "Nexpid",
      id: 853550207039832084n
    },
    FoxStorm1: {
      name: "FoxStorm1",
      id: 789872551731527690n
    },
    camila314: {
      name: "camila314",
      id: 738592270617542716n
    },
    nickwoah: {
      name: "nickwoah",
      id: 644298972420374528n
    },
    Wolfie: {
      name: "wolfieeeeeeee",
      id: 347096063569559553n
    },
    ryan: {
      name: "ryan",
      id: 479403382994632704n
    },
    MrDiamond: {
      name: "MrDiamond",
      id: 523338295644782592n
    },
    Fres: {
      name: "fres",
      id: 843448897737064448n
    },
    Dams: {
      name: "Dams",
      id: 769939285792653325n
    },
    KawaiianPizza: {
      name: "KawaiianPizza",
      id: 501000986735673347n
    },
    Perny: {
      name: "Perny",
      id: 1101508982570504244n
    },
    Jaxx: {
      name: "Jaxx",
      id: 901016640253227059n
    },
    Balaclava: {
      name: "Balaclava",
      id: 854886148455399436n
    },
    tt: {
      name: "_.tt",
      id: 497966466617049089n
    },
    dat_insanity: {
      name: "dat_insanity",
      id: 0n
    },
    coolesding: {
      name: "cooles",
      id: 406084422308331522n
    },
    MaxHerbold: {
      name: "MaxHerbold",
      id: 1189527130611138663n
    },
    Combatmaster: {
      name: "Combatmaster331",
      id: 790562534503612437n
    },
    Megal: {
      name: "Megal",
      id: 387790666484285441n
    },
    Synth: {
      name: "synthxcx",
      id: 1116836557396119613n
    },
    Hanzy: {
      name: "hanzydev",
      id: 1093131781043126322n
    },
    zoodogood: {
      name: "zoodogood",
      id: 921403577539387454n
    },
    Drag: {
      name: "dragalt_",
      id: 1189903210564038697n
    },
    bhop: {
      name: "femeie",
      id: 442626774841556992n
    },
    Panniku: {
      name: "Panniku",
      id: 703634705152606318n
    },
    Tolgchu: {
      name: "\u2728Tolgchu\u2728",
      id: 329671025312923648n
    },
    DaBluLite: {
      name: "DaBluLite",
      id: 582170007505731594n
    },
    meowabyte: {
      name: "meowabyte",
      id: 105170831130234880n
    },
    Fafa: {
      name: "Fafa",
      id: 428188716641812481n
    },
    Colorman: {
      name: "colorman",
      id: 298842558610800650n
    },
    walrus: {
      name: "walrus",
      id: 305317288775778306n
    },
    Prince527: {
      name: "Prince527",
      id: 364105797162237952n
    },
    ThePirateStoner: {
      name: "ThePirateStoner",
      id: 1196220620376121381n
    },
    Sampath: {
      name: "Sampath",
      id: 984015688807100419n
    },
    catcraft: {
      name: "catcraft",
      id: 290162449213292546n
    },
    ShadyGoat: {
      name: "Shady Goat",
      id: 376079696489742338n
    },
    SimplyData: {
      name: "SimplyData",
      id: 301494563514613762n
    },
    keifufu: {
      name: "keifufu",
      id: 469588398110146590n
    },
    Blackilykat: {
      name: "Blackilykat",
      id: 442033332952498177n
    },
    x3rt: {
      name: "x3rt",
      id: 131602100332396544n
    },
    Hen: {
      name: "Hen",
      id: 279266228151779329n
    },
    Crxa: {
      name: "Crxa",
      id: 711604934201704469n
    },
    vmohammad: {
      name: "vMohammad",
      id: 840854894881538079n
    },
    SpikeHD: {
      name: "SpikeHD",
      id: 221757857836564485n
    },
    bep: {
      name: "bep",
      id: 0n
    },
    llytz: {
      name: "llytz",
      id: 1271128098301022240n
    },
    Grzesiek11: {
      name: "Grzesiek11",
      id: 368475654662127616n
    },
    ProffDea: {
      name: "ProffDea",
      id: 609329952180928513n
    },
    HappyEnderman: {
      name: "Happy enderman",
      id: 1083437693347827764n
    },
    arHSM: {
      name: "arHSM",
      id: 841509053422632990n
    },
    Leko: {
      name: "Leko",
      id: 108153734541942784n
    },
    nvhhr: {
      name: "nvhhr",
      id: 165098921071345666n
    },
    Z1xus: {
      name: "Z1xus",
      id: 377450600797044746n
    },
    Oggetto: {
      name: "Oggetto",
      id: 619203349954166804n
    },
    zyqunix: {
      name: "zyqunix",
      id: 1201415921802170388n
    },
    examplegit: {
      name: "example.user",
      id: 175411535357673473n
    },
    Loukios: {
      name: "Loukios",
      id: 211461918127292416n
    },
    vappstar: {
      name: "vappstar",
      id: 747192967311261748n
    },
    voidbbg: {
      name: "voidbbg",
      id: 117126234588184582n
    },
    OIRNOIR: {
      name: "OIRNOIR",
      id: 720842469024989195n
    },
    cassie: {
      name: "cassie",
      id: 280411966126948353n
    },
    mochienya: {
      name: "mochie",
      id: 1043599230247374869n
    },
    okiso: {
      name: "okiso",
      id: 274178934143451137n
    },
    port22exposed: {
      name: "port",
      id: 1318383159645311009n
    },
    PhoenixAceVFX: {
      name: "PhoenixAceVFX",
      id: 1016895892055396484n
    },
    TheArmagan: {
      name: "TheArmagan",
      id: 707309693449535599n
    },
    seth: {
      name: "S\u20ACth",
      id: 1273447359417942128n
    },
    SteelTech: {
      name: "SteelTech",
      id: 1344190786476183643n
    },
    talhakf: {
      name: "talhakf",
      id: 1140716160560676976n
    },
    xijexo: {
      name: "xijexo",
      id: 1284113557201620995n
    },
    omaw: {
      name: "omaw",
      id: 1155026301791514655n
    },
    WKoA: {
      name: "WKoA",
      id: 724416180097384498n
    },
    smuki: {
      name: "smuki",
      id: 691517398523576331n
    },
    ItsAlex: {
      name: "ItsAlex",
      id: 551023598203043840n
    },
    Byeoon: {
      name: "byeoon",
      id: 495683688474869781n
    },
    Skully: {
      name: "Skully",
      id: 150298098516754432n
    },
    Buzzy: {
      name: "Buzzy",
      id: 1273353654644117585n
    },
    Reycko: {
      name: "Reycko",
      id: 1123725368004726794n
    },
    Campfire: {
      name: "Campfire",
      id: 376414446840578081n
    },
    Cootshk: {
      name: "Cootshk",
      id: 921605971577548820n
    },
    sliwka: {
      name: "sliwka",
      id: 1165286199628419129n
    },
    bbgaming25k: {
      name: "bbgaming25k",
      id: 851222385528274964n
    },
    davidkra230: {
      name: "davidkra230",
      id: 652699312631054356n
    },
    GroupXyz: {
      name: "GroupXyz",
      id: 950033410229944331n
    },
    Suffocate: {
      name: "Suffocate",
      id: 772601756776923187n
    },
    veygax: {
      name: "veygax",
      id: 1119938236245094521n
    },
    secp192k1: {
      name: "secp192k1",
      id: 477497542205243392n
    },
    VillainsRule: {
      name: "VillainsRule",
      id: 0n
    },
    Etorix: {
      name: "Etorix",
      id: 94597845868355584n
    },
    Johannes7k75: {
      name: "Johannes7k75",
      id: 587701169103699994n
    },
    DiabeloDEV: {
      name: "DiabeloDEV",
      id: 1231342375465390100n
    },
    ryanamay: {
      name: "ryanamay",
      id: 1262793452236570667n
    },
    Mocha: {
      name: "Mocha",
      id: 808802000224518264n
    },
    justjxke: {
      name: "justjxke",
      id: 852558183087472640n
    },
    nicola02nb: {
      name: "nicola02nb",
      id: 257900031351193600n
    },
    qouesm: {
      name: "qouesm",
      id: 130388483494641664n
    },
    CallMeGii: {
      name: "gii",
      id: 156481332652802048n
    },
    mmeta: {
      name: "mmeta",
      id: 297075664530440192n
    },
    SSnowly: {
      name: "Snowy",
      id: 1183482753375809537n
    },
    ZcraftElite: {
      name: "ZcraftElite",
      id: 926788037785047050n
    },
    mart: {
      name: "mja00",
      id: 108698087769260032n
    },
    vei: {
      name: "Vei",
      id: 239414094799699968n
    },
    square: {
      name: "square",
      id: 219363409097916416n
    },
    neoarz: {
      name: "neoarz",
      id: 218675193592283137n
    },
    KamiRu: {
      name: "KamiRu",
      id: 819191621676695563n
    },
    soapphia: {
      name: "soap phia",
      id: 1012095822957133976n
    },
    benjii: {
      name: "Benjii",
      id: 463702169443368970n
    },
    keircn: {
      name: "Key",
      id: 1230319937155760131n
    },
    PWall: {
      name: "PWall",
      id: 0n
    },
    busyboxkitty: {
      name: "busyboxkitty",
      id: 1312185484159483948n
    },
    BioTomateDE: {
      name: "BioTomateDE",
      id: 553499669226061844n
    },
    korzi: {
      name: "korzi",
      id: 740966310875365416n
    },
    yash: {
      name: "yash",
      id: 889150838658977874n
    },
    Leon135: {
      name: "Leon135",
      id: 309275452231385088n
    },
    luqenov: {
      name: "luqenov",
      id: 279448683672502274n
    },
    mshl: {
      name: "m.shl",
      id: 1025245410224263258n
    },
    Ape: {
      name: "Ape",
      id: 722832640360841308n
    },
    Kiri: {
      name: "Kiri",
      id: 310525496771346434n
    },
    pointy: {
      name: "pointy",
      id: 99914384989519872n
    },
    dka: {
      name: "DKA",
      id: 119386840624005121n
    },
    Gir0fa: {
      name: "gir0fa",
      id: 1282734265955520545n
    },
    yonn2222: {
      name: "yonn2222",
      id: 821835831844012103n
    },
    Moowi: {
      name: "Moowi",
      id: 246128594756173824n
    },
    sketchmyname: {
      name: "sketchmyname",
      id: 1412164910443663491n
    },
    NassCT: {
      name: "NassCT",
      id: 354996937868705793n
    },
    yafyx: {
      name: "kiniyaku",
      id: 658209494609821699n
    },
    dhopcs: {
      name: "dhopcs",
      id: 206309860038410240n
    },
    qdnx: {
      name: "qdnx",
      id: 1374803023506702508n
    },
    BachLe2000: {
      name: "BachLe2000",
      id: 624091967625625610n
    },
    pandaptable: {
      name: "pandaptable",
      id: 97153209843335168n
    },
    SobakinTech: {
      name: "sobakintech",
      id: 745203026335236178n
    },
    Nyro: {
      name: "zeyno36",
      id: 1325431712406179962n
    },
    Jahsohsani: {
      name: "jahsohsani",
      id: 806442568564604968n
    },
    dawn: {
      name: "dawn",
      id: 604653220341743618n
    },
    Willow: {
      name: "Willow",
      id: 965933914092888074n
    },
    kat: {
      name: "kat",
      id: 665120188047556609n
    },
    Star123451: {
      name: "Star123451",
      id: 1037526188039618560n
    },
    auggeeo: {
      name: "August (auggeeo)",
      id: 594864203102158859n
    },
    bastih18: {
      name: "bastih18",
      id: 273797150880563201n
    },
    lucabeyer: {
      name: "luca.beyer",
      id: 405090676771127317n
    },
    benjas333: {
      name: "benjas333",
      id: 456577284464443394n
    },
    k304: {
      name: "k304",
      id: 255004979637649408n
    },
    ELJoOker: {
      name: "ELJoOker",
      id: 605894319408283678n
    },
    penguinwokrs: {
      name: "penguinwokrs",
      id: 385266832136863746n
    },
    Kurt: {
      name: "Kurt",
      id: 112222963276750848n
    },
    heart_menace: {
      name: "heart_menace",
      id: 281162701303185408n
    },
    tie: {
      name: "tie",
      id: 783087994419675201n
    },
    itzmeshadow999: {
      name: "ItzMeShadow999",
      id: 1065604516399026176n
    },
    rot: {
      name: "rot",
      id: 1021210809164111932n
    },
    dev0xz02: {
      name: "dev0xz02",
      id: 1135547862533550141n
    },
    ShaunLWM: {
      name: "sprxsheep",
      id: 130964561900732416n
    },
    Rockykln: {
      name: "Rockykln",
      id: 722068753617125466n
    },
    greyxp1: {
      name: "greyxp1",
      id: 1233920168196046892n
    }
  });

  // vendor/Equicord/src/utils/misc.ts
  function classes(...classes2) {
    return classes2.filter(Boolean).join(" ");
  }

  // bridge-stub:@components/Button::Equicord/src/plugins/decor/ui/components/DecorSection.tsx
  var DecorSection_default = stub("@components/Button");
  var Button = stub("@components/Button.Button");

  // bridge-stub:@components/Flex::Equicord/src/plugins/decor/ui/components/DecorSection.tsx
  var DecorSection_default2 = stub("@components/Flex");
  var Flex = stub("@components/Flex.Flex");

  // shims/utils-css.js
  var classNameFactory = (prefix = "") => (...args) => {
    const out = [];
    for (const a of args) {
      if (!a) continue;
      if (typeof a === "string") out.push(prefix + a);
      else if (typeof a === "object") {
        for (const [k2, v] of Object.entries(a)) if (v) out.push(prefix + k2);
      }
    }
    return out.join(" ");
  };

  // shims/webpack.js
  var s = (n) => () => stub(`webpack.${n}`);
  var find = s("find");
  var findLazy = s("findLazy");
  var findByProps = s("findByProps");
  var findByPropsLazy = s("findByPropsLazy");
  var findByCode = s("findByCode");
  var findByCodeLazy = s("findByCodeLazy");
  var findComponent = s("findComponent");
  var findComponentLazy = s("findComponentLazy");
  var findComponentByCode = s("findComponentByCode");
  var findComponentByCodeLazy = s("findComponentByCodeLazy");
  var findExportedComponent = s("findExportedComponent");
  var findExportedComponentLazy = s("findExportedComponentLazy");
  var findStore = s("findStore");
  var findStoreLazy = s("findStoreLazy");
  var findCssClasses = s("findCssClasses");
  var findCssClassesLazy = s("findCssClassesLazy");
  var mapMangledModule = s("mapMangledModule");
  var mapMangledModuleLazy = s("mapMangledModuleLazy");
  var proxyLazyWebpack = s("proxyLazyWebpack");
  var extractAndLoadChunksLazy = () => async () => {
  };
  var onceReady = Promise.resolve();
  var webpackDependantLazy = s("webpackDependantLazy");
  var wreq = stub("wreq");
  var filters = new Proxy({}, { get: () => () => () => false });
  var DefaultExtractAndLoadChunksRegex = /./;
  var Webpack = stub("Webpack");

  // vendor/Equicord/src/plugins/decor/ui/index.ts
  var cl = classNameFactory("vc-decor-");
  var DecorationModalClasses = findCssClassesLazy("modalPreview", "modalCloseButton", "spinner", "modal");
  var requireAvatarDecorationModal = extractAndLoadChunksLazy(["initialSelectedDecoration:", /initialSelectedDecoration:\i,.{0,300}\i\.e\(/]);
  var requireCreateStickerModal = extractAndLoadChunksLazy(
    [".CREATE_STICKER_MODAL,", "isDisplayingIndividualStickers"],
    new RegExp(String.raw`\.CREATE_STICKER_MODAL,.+?${DefaultExtractAndLoadChunksRegex.source}`)
  );

  // vendor/Equicord/src/plugins/decor/ui/components/index.ts
  var DecorationGridItem;
  var setDecorationGridItem = (v) => DecorationGridItem = v;
  var AvatarDecorationModalPreview = () => null;
  var setAvatarDecorationModalPreview = (v) => AvatarDecorationModalPreview = v;
  var DecorationGridDecoration;
  var setDecorationGridDecoration = (v) => DecorationGridDecoration = v;
  var ProfileEditorSection = () => null;
  var setProfileEditorSection = (v) => ProfileEditorSection = v;
  var DecorationTilePreview = () => null;
  var setDecorationTilePreview = (v) => DecorationTilePreview = v;

  // bridge-stub:@components/Button::Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  var ChangeDecorationModal_default = stub("@components/Button");
  var Button2 = stub("@components/Button.Button");

  // bridge-stub:@components/Flex::Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  var ChangeDecorationModal_default2 = stub("@components/Flex");
  var Flex2 = stub("@components/Flex.Flex");

  // bridge-stub:@components/Heading::Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  var ChangeDecorationModal_default3 = stub("@components/Heading");
  var Heading = stub("@components/Heading.Heading");

  // bridge-stub:@components/margins::Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  var ChangeDecorationModal_default4 = stub("@components/margins");
  var Margins2 = stub("@components/margins.Margins");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  var ChangeDecorationModal_default5 = stub("@components/Paragraph");
  var Paragraph2 = stub("@components/Paragraph.Paragraph");

  // bridge-stub:@components/Icons::Equicord/src/plugins/decor/ui/components/DecorationGridCreate.tsx
  var DecorationGridCreate_default = stub("@components/Icons");
  var PlusIcon = stub("@components/Icons.PlusIcon");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/decor/ui/components/DecorationGridCreate.tsx
  var DecorationGridCreate_default2 = stub("@components/Paragraph");
  var Paragraph3 = stub("@components/Paragraph.Paragraph");

  // shims/utils-discord.js
  var openInviteModal = async () => {
  };
  var getIntlMessage = (k2) => String(k2);

  // vendor/Equicord/src/plugins/decor/ui/components/DecorationGridCreate.tsx
  function DecorationGridCreate(props) {
    return /* @__PURE__ */ __h(
      DecorationGridItem,
      {
        ...props,
        isSelected: false
      },
      /* @__PURE__ */ __h(PlusIcon, null),
      /* @__PURE__ */ __h(
        Paragraph3,
        {
          size: "xs",
          color: "text-strong"
        },
        getIntlMessage("CREATE")
      )
    );
  }

  // bridge-stub:@components/Icons::Equicord/src/plugins/decor/ui/components/DecorationGridNone.tsx
  var DecorationGridNone_default = stub("@components/Icons");
  var NoEntrySignIcon = stub("@components/Icons.NoEntrySignIcon");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/decor/ui/components/DecorationGridNone.tsx
  var DecorationGridNone_default2 = stub("@components/Paragraph");
  var Paragraph4 = stub("@components/Paragraph.Paragraph");

  // vendor/Equicord/src/plugins/decor/ui/components/DecorationGridNone.tsx
  function DecorationGridNone(props) {
    return /* @__PURE__ */ __h(
      DecorationGridItem,
      {
        ...props
      },
      /* @__PURE__ */ __h(NoEntrySignIcon, null),
      /* @__PURE__ */ __h(
        Paragraph4,
        {
          size: "xs",
          color: "text-strong"
        },
        getIntlMessage("NONE")
      )
    );
  }

  // bridge-stub:@components/Icons::Equicord/src/plugins/decor/ui/components/DecorationContextMenu.tsx
  var DecorationContextMenu_default = stub("@components/Icons");
  var CopyIcon = stub("@components/Icons.CopyIcon");
  var DeleteIcon = stub("@components/Icons.DeleteIcon");

  // shims/utils-clipboard.js
  var copyToClipboard = async (text) => {
    P3.ui.copy(String(text));
  };

  // bridge-shim:@utils/discord::Equicord/src/plugins/decor/ui/components/DecorationContextMenu.tsx
  var confirmAction = stub("@utils/discord.confirmAction");

  // vendor/Equicord/src/plugins/decor/ui/components/DecorationContextMenu.tsx
  function DecorationContextMenu({ decoration }) {
    const { delete: deleteDecoration2 } = useCurrentUserDecorationsStore();
    return /* @__PURE__ */ __h(
      Menu.Menu,
      {
        navId: cl("decoration-context-menu"),
        onClose: ContextMenuApi.closeContextMenu,
        "aria-label": "Decoration Options"
      },
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: cl("decoration-context-menu-copy-hash"),
          label: "Copy Decoration Hash",
          icon: CopyIcon,
          leadingAccessory: { type: "icon", icon: CopyIcon },
          action: () => copyToClipboard(decoration.hash)
        }
      ),
      decoration.authorId === UserStore.getCurrentUser().id && /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: cl("decoration-context-menu-delete"),
          label: "Delete Decoration",
          color: "danger",
          icon: DeleteIcon,
          leadingAccessory: { type: "icon", icon: DeleteIcon },
          action: () => {
            confirmAction({
              title: "Delete Decoration",
              subtitle: `Are you sure you want to delete ${decoration.alt}?`,
              confirmText: "Delete",
              cancelText: "Cancel",
              onConfirm: () => deleteDecoration2(decoration)
            });
          }
        }
      )
    );
  }

  // vendor/Equicord/src/plugins/decor/ui/components/DecorDecorationGridDecoration.tsx
  function DecorDecorationGridDecoration(props) {
    const { decoration } = props;
    return /* @__PURE__ */ __h(
      DecorationGridDecoration,
      {
        ...props,
        onContextMenu: (e) => {
          ContextMenuApi.openContextMenu(e, () => /* @__PURE__ */ __h(
            DecorationContextMenu,
            {
              decoration
            }
          ));
        },
        avatarDecoration: decorationToAvatarDecoration(decoration)
      }
    );
  }

  // vendor/Equicord/src/plugins/decor/ui/components/Grid.tsx
  function Grid({ renderItem, getItemKey, itemKeyPrefix: ikp, items }) {
    return /* @__PURE__ */ __h("div", { className: cl("sectioned-grid-list-grid") }, items.map(
      (item) => /* @__PURE__ */ __h(
        React.Fragment,
        {
          key: `${ikp ? `${ikp}-` : ""}${getItemKey(item)}`
        },
        renderItem(item)
      )
    ));
  }

  // vendor/Equicord/src/plugins/decor/ui/components/SectionedGridList.tsx
  var ScrollerClasses = findCssClassesLazy("managedReactiveScroller", "thin");
  function SectionedGridList(props) {
    return /* @__PURE__ */ __h("div", { className: classes(cl("sectioned-grid-list-container"), ScrollerClasses.thin) }, props.sections.map((section) => /* @__PURE__ */ __h("div", { key: props.getSectionKey(section), className: cl("sectioned-grid-list-section") }, props.renderSectionHeader(section), /* @__PURE__ */ __h(
      Grid,
      {
        renderItem: props.renderItem,
        getItemKey: props.getItemKey,
        itemKeyPrefix: props.getSectionKey(section),
        items: section.items
      }
    ))));
  }

  // bridge-shim:@utils/discord::Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  var confirmAction2 = stub("@utils/discord.confirmAction");
  var copyWithToast = stub("@utils/discord.copyWithToast");

  // vendor/Equicord/src/utils/Queue.ts
  var Queue = class {
    /**
     * @param maxSize The maximum amount of functions that can be queued at once.
     *                If the queue is full, the oldest function will be removed.
     */
    constructor(maxSize = Infinity) {
      this.maxSize = maxSize;
      __publicField(this, "queue", []);
      __publicField(this, "promise");
    }
    next() {
      const func = this.queue.shift();
      if (func)
        this.promise = Promise.resolve().then(func).finally(() => this.next());
      else
        this.promise = void 0;
    }
    run() {
      if (!this.promise)
        this.next();
    }
    /**
     * Append a task at the end of the queue. This task will be executed after all other tasks
     * If the queue exceeds the specified maxSize, the first task in queue will be removed.
     * @param func Task
     */
    push(func) {
      if (this.size >= this.maxSize)
        this.queue.shift();
      this.queue.push(func);
      this.run();
    }
    /**
     * Prepend a task at the beginning of the queue. This task will be executed next
     * If the queue exceeds the specified maxSize, the last task in queue will be removed.
     * @param func Task
     */
    unshift(func) {
      if (this.size >= this.maxSize)
        this.queue.pop();
      this.queue.unshift(func);
      this.run();
    }
    /**
     * The amount of tasks in the queue
     */
    get size() {
      return this.queue.length;
    }
  };

  // bridge-shim:@webpack/common::Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  var Modal = stub("@webpack/common.Modal");
  var UserSummaryItem = stub("@webpack/common.UserSummaryItem");

  // bridge-stub:@components/Card::Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var CreateDecorationModal_default = stub("@components/Card");
  var Card = stub("@components/Card.Card");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var CreateDecorationModal_default2 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Heading::Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var CreateDecorationModal_default3 = stub("@components/Heading");
  var Heading2 = stub("@components/Heading.Heading");

  // bridge-stub:@components/Link::Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var CreateDecorationModal_default4 = stub("@components/Link");
  var Link = stub("@components/Link.Link");

  // bridge-stub:@components/margins::Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var CreateDecorationModal_default5 = stub("@components/margins");
  var Margins3 = stub("@components/margins.Margins");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var CreateDecorationModal_default6 = stub("@components/Paragraph");
  var Paragraph5 = stub("@components/Paragraph.Paragraph");

  // bridge-shim:@webpack/common::Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var Modal2 = stub("@webpack/common.Modal");

  // vendor/Equicord/src/plugins/decor/ui/modals/CreateDecorationModal.tsx
  var FileUpload = findComponentByCodeLazy(".currentTarget.files", "lineClamp:1");
  function useObjectURL(object) {
    const [url, setUrl] = useState2(null);
    useEffect2(() => {
      if (!object) return;
      const objectUrl = URL.createObjectURL(object);
      setUrl(objectUrl);
      return () => {
        URL.revokeObjectURL(objectUrl);
        setUrl(null);
      };
    }, [object]);
    return url;
  }
  function CreateDecorationModal(props) {
    const [name, setName] = useState2("");
    const [file, setFile] = useState2(null);
    const [submitting, setSubmitting] = useState2(false);
    const [error, setError] = useState2(null);
    useEffect2(() => {
      if (error) setError(null);
    }, [file]);
    const { create: createDecoration } = useCurrentUserDecorationsStore();
    const fileUrl = useObjectURL(file);
    const decoration = useMemo2(() => fileUrl ? { asset: fileUrl, skuId: RAW_SKU_ID } : null, [fileUrl]);
    return /* @__PURE__ */ __h(
      Modal2,
      {
        ...props,
        size: "lg",
        title: "Create Decoration",
        actions: [
          {
            text: "Cancel",
            variant: "secondary",
            onClick: props.onClose
          },
          {
            text: "Submit for Review",
            variant: "primary",
            onClick: () => {
              setSubmitting(true);
              createDecoration({ alt: name, file }).then(props.onClose).catch((e) => {
                setSubmitting(false);
                setError(e);
              });
            },
            disabled: !file || !name || submitting
          }
        ]
      },
      /* @__PURE__ */ __h("div", { className: cl("create-decoration-modal-content", DecorationModalClasses.modal) }, /* @__PURE__ */ __h(CreateDecorationModal_default2, null, /* @__PURE__ */ __h(Card, { variant: "warning" }, "Make sure your decoration does not violate ", /* @__PURE__ */ __h(
        Link,
        {
          href: "https://github.com/decor-discord/.github/blob/main/GUIDELINES.md"
        },
        "the guidelines"
      ), " before submitting it."), /* @__PURE__ */ __h("div", { className: cl("create-decoration-modal-form-preview-container") }, /* @__PURE__ */ __h("div", { className: cl("create-decoration-modal-form") }, error !== null && /* @__PURE__ */ __h(Paragraph5, { size: "xs", style: { color: "var(--text-danger, var(--text-default))" } }, error.message), /* @__PURE__ */ __h("section", null, /* @__PURE__ */ __h(Heading2, { className: Margins3.bottom8 }, "File"), /* @__PURE__ */ __h(
        FileUpload,
        {
          filename: file?.name,
          placeholder: "Choose a file",
          buttonText: "Browse",
          filters: [{ name: "Decoration file", extensions: ["png", "apng"] }],
          onFileSelect: setFile
        }
      ), /* @__PURE__ */ __h(Paragraph5, { className: Margins3.top8 }, "File should be APNG or PNG.")), /* @__PURE__ */ __h("section", null, /* @__PURE__ */ __h(Heading2, { className: Margins3.bottom8 }, "Name"), /* @__PURE__ */ __h(
        TextInput,
        {
          placeholder: "Companion Cube",
          value: name,
          onChange: setName
        }
      ), /* @__PURE__ */ __h(Paragraph5, { className: Margins3.top8 }, "This name will be used when referring to this decoration."))), /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(
        AvatarDecorationModalPreview,
        {
          avatarDecoration: decoration,
          user: UserStore.getCurrentUser()
        }
      ))), /* @__PURE__ */ __h(Card, { variant: "brand", defaultPadding: true, className: Margins3.bottom8 }, "To receive updates on your decoration's review, join ", /* @__PURE__ */ __h(
        Link,
        {
          href: `https://discord.gg/${INVITE_KEY}`,
          onClick: async (e) => {
            e.preventDefault();
            if (!GuildStore.getGuild(GUILD_ID)) {
              const inviteAccepted = await openInviteModal(INVITE_KEY);
              if (inviteAccepted) {
                closeAllModals();
                FluxDispatcher.dispatch({ type: "LAYER_POP_ALL" });
              }
            } else {
              closeAllModals();
              FluxDispatcher.dispatch({ type: "LAYER_POP_ALL" });
              NavigationRouter.transitionToGuild(GUILD_ID);
            }
          }
        },
        "Decor's Discord server"
      ), " and allow direct messages.")))
    );
  }
  var openCreateDecorationModal = () => Promise.all([requireAvatarDecorationModal(), requireCreateStickerModal()]).then(() => openModal((props) => /* @__PURE__ */ __h(CreateDecorationModal, { ...props })));

  // bridge-stub:@components/ConfirmModal::Equicord/src/plugins/decor/ui/modals/GuidelinesModal.tsx
  var GuidelinesModal_default = stub("@components/ConfirmModal");
  var ConfirmModal = stub("@components/ConfirmModal.ConfirmModal");

  // bridge-stub:@components/Link::Equicord/src/plugins/decor/ui/modals/GuidelinesModal.tsx
  var GuidelinesModal_default2 = stub("@components/Link");
  var Link2 = stub("@components/Link.Link");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/decor/ui/modals/GuidelinesModal.tsx
  var GuidelinesModal_default3 = stub("@components/Paragraph");
  var Paragraph6 = stub("@components/Paragraph.Paragraph");

  // vendor/Equicord/src/plugins/decor/ui/modals/GuidelinesModal.tsx
  function GuidelinesModal(props) {
    return /* @__PURE__ */ __h(
      ConfirmModal,
      {
        ...props,
        title: "Hold on",
        confirmText: "Continue",
        variant: "primary",
        onConfirm: () => {
          settings.store.agreedToGuidelines = true;
          props.onClose();
          openCreateDecorationModal();
        }
      },
      /* @__PURE__ */ __h("div", { className: DecorationModalClasses.modal }, /* @__PURE__ */ __h(Paragraph6, null, "By submitting a decoration, you agree to ", /* @__PURE__ */ __h(
        Link2,
        {
          href: "https://github.com/decor-discord/.github/blob/main/GUIDELINES.md"
        },
        "the guidelines"
      ), ". Not reading these guidelines may get your account suspended from creating more decorations in the future."))
    );
  }
  var openGuidelinesModal = () => requireAvatarDecorationModal().then(() => openModal((props) => /* @__PURE__ */ __h(GuidelinesModal, { ...props })));

  // vendor/Equicord/src/plugins/decor/ui/modals/ChangeDecorationModal.tsx
  function usePresets() {
    const [presets, setPresets] = useState2([]);
    useEffect2(() => {
      getPresets().then(setPresets);
    }, []);
    return presets;
  }
  var fetchAuthorsQueue = new Queue();
  function SectionHeader({ section }) {
    const hasSubtitle = typeof section.subtitle !== "undefined";
    const hasAuthorIds = typeof section.authorIds !== "undefined";
    const [authors2, setAuthors] = useState2([]);
    useEffect2(() => {
      fetchAuthorsQueue.push(async () => {
        if (!section.authorIds) return;
        for (const authorId of section.authorIds) {
          const author = UserStore.getUser(authorId) ?? await UserUtils.getUser(authorId).catch(() => null);
          if (author == null) continue;
          setAuthors((authors3) => [...authors3, author]);
        }
      });
    }, [section.authorIds]);
    return /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(Flex2, null, /* @__PURE__ */ __h(Heading, { className: Margins2.bottom8, style: { flexGrow: 1 } }, section.title), hasAuthorIds && /* @__PURE__ */ __h(
      UserSummaryItem,
      {
        users: authors2,
        guildId: void 0,
        renderIcon: false,
        max: 5,
        showDefaultAvatarsForNullUsers: true,
        size: 16,
        showUserPopout: true,
        className: Margins2.bottom8
      }
    )), hasSubtitle && /* @__PURE__ */ __h(Paragraph2, { className: Margins2.bottom8 }, section.subtitle));
  }
  function ChangeDecorationModal(props) {
    const [tryingDecoration, setTryingDecoration] = useState2(void 0);
    const isTryingDecoration = typeof tryingDecoration !== "undefined";
    const avatarDecoration = tryingDecoration != null ? decorationToAvatarDecoration(tryingDecoration) : tryingDecoration;
    const {
      decorations,
      selectedDecoration,
      fetch: fetchUserDecorations,
      select: selectDecoration
    } = useCurrentUserDecorationsStore();
    useEffect2(() => {
      fetchUserDecorations();
    }, []);
    const activeSelectedDecoration = isTryingDecoration ? tryingDecoration : selectedDecoration;
    const activeDecorationHasAuthor = typeof activeSelectedDecoration?.authorId !== "undefined";
    const hasDecorationPendingReview = decorations.some((d) => d.reviewed === false);
    const presets = usePresets();
    const presetDecorations = presets.flatMap((preset) => preset.decorations);
    const activeDecorationPreset = presets.find((preset) => preset.id === activeSelectedDecoration?.presetId);
    const isActiveDecorationPreset = typeof activeDecorationPreset !== "undefined";
    const ownDecorations = decorations.filter((d) => !presetDecorations.some((p) => p.hash === d.hash));
    const data = [
      {
        title: "Your Decorations",
        subtitle: "You can delete your own decorations by right clicking on them.",
        sectionKey: "ownDecorations",
        items: ["none", ...ownDecorations, "create"]
      },
      ...presets.map((preset) => ({
        title: preset.name,
        subtitle: preset.description || void 0,
        sectionKey: `preset-${preset.id}`,
        items: preset.decorations,
        authorIds: preset.authorIds
      }))
    ];
    return /* @__PURE__ */ __h(
      Modal,
      {
        ...props,
        title: "Change Decoration",
        size: "lg",
        actions: [
          {
            text: "Cancel",
            variant: "secondary",
            onClick: props.onClose
          },
          {
            text: "Apply",
            variant: "primary",
            onClick: () => {
              selectDecoration(tryingDecoration).then(props.onClose);
            },
            disabled: !isTryingDecoration
          }
        ],
        preview: /* @__PURE__ */ __h("div", { className: cl("modal-footer-btn-container", Margins2.top8) }, /* @__PURE__ */ __h(Tooltip, { text: "Join Decor's Discord Server for notifications on your decoration's review, and when new presets are released" }, (tooltipProps) => /* @__PURE__ */ __h(
          Button2,
          {
            ...tooltipProps,
            onClick: async () => {
              if (!GuildStore.getGuild(GUILD_ID)) {
                const inviteAccepted = await openInviteModal(INVITE_KEY);
                if (inviteAccepted) {
                  closeAllModals();
                  FluxDispatcher.dispatch({ type: "LAYER_POP_ALL" });
                }
              } else {
                props.onClose();
                FluxDispatcher.dispatch({ type: "LAYER_POP_ALL" });
                NavigationRouter.transitionToGuild(GUILD_ID);
              }
            },
            variant: "link"
          },
          "Discord Server"
        )), /* @__PURE__ */ __h(
          Button2,
          {
            onClick: () => {
              confirmAction2({
                title: "Log Out",
                subtitle: "Are you sure you want to log out of Decor?",
                confirmText: "Log Out",
                cancelText: "Cancel",
                onConfirm() {
                  useAuthorizationStore.getState().remove(UserStore.getCurrentUser().id);
                  props.onClose();
                }
              });
            },
            variant: "dangerSecondary"
          },
          "Log Out"
        ))
      },
      /* @__PURE__ */ __h("div", { className: cl("change-decoration-modal-content", DecorationModalClasses.modal) }, /* @__PURE__ */ __h(
        SectionedGridList,
        {
          renderItem: (item) => {
            if (typeof item === "string") {
              switch (item) {
                case "none":
                  return /* @__PURE__ */ __h(
                    DecorationGridNone,
                    {
                      className: cl("change-decoration-modal-decoration"),
                      isSelected: activeSelectedDecoration === null,
                      onSelect: () => setTryingDecoration(null)
                    }
                  );
                case "create":
                  return /* @__PURE__ */ __h(Tooltip, { text: "You already have a decoration pending review", shouldShow: hasDecorationPendingReview }, (tooltipProps) => /* @__PURE__ */ __h(
                    DecorationGridCreate,
                    {
                      className: cl("change-decoration-modal-decoration"),
                      ...tooltipProps,
                      onSelect: !hasDecorationPendingReview ? settings.store.agreedToGuidelines ? openCreateDecorationModal : openGuidelinesModal : () => {
                      }
                    }
                  ));
              }
            } else {
              return /* @__PURE__ */ __h(Tooltip, { text: "Pending review", shouldShow: item.reviewed === false }, (tooltipProps) => /* @__PURE__ */ __h(
                DecorDecorationGridDecoration,
                {
                  ...tooltipProps,
                  className: cl("change-decoration-modal-decoration"),
                  onSelect: item.reviewed !== false ? () => setTryingDecoration(item) : () => {
                  },
                  isSelected: activeSelectedDecoration?.hash === item.hash,
                  decoration: item
                }
              ));
            }
          },
          getItemKey: (item) => typeof item === "string" ? item : item.hash,
          getSectionKey: (section) => section.sectionKey,
          renderSectionHeader: (section) => /* @__PURE__ */ __h(SectionHeader, { section }),
          sections: data
        }
      ), /* @__PURE__ */ __h("div", { className: cl("change-decoration-modal-preview") }, /* @__PURE__ */ __h(
        AvatarDecorationModalPreview,
        {
          avatarDecoration,
          user: UserStore.getCurrentUser()
        }
      ), isActiveDecorationPreset && /* @__PURE__ */ __h(Heading, { className: Margins2.bottom8, style: { color: "var(--text-strong, var(--text-default))" } }, "Part of the ", activeDecorationPreset.name, " Preset"), typeof activeSelectedDecoration === "object" && /* @__PURE__ */ __h(
        Paragraph2,
        {
          weight: "semibold",
          style: { color: "var(--text-strong, var(--text-default))" }
        },
        activeSelectedDecoration?.alt
      ), activeDecorationHasAuthor && /* @__PURE__ */ __h(Paragraph2, { key: `createdBy-${activeSelectedDecoration.authorId}` }, "Created by ", Parser.parse(`<@${activeSelectedDecoration.authorId}>`)), isActiveDecorationPreset && /* @__PURE__ */ __h(Button2, { onClick: () => copyWithToast(activeDecorationPreset.id) }, "Copy Preset ID")))
    );
  }
  var openChangeDecorationModal = () => requireAvatarDecorationModal().then(() => openModal((props) => /* @__PURE__ */ __h(ChangeDecorationModal, { ...props })));

  // vendor/Equicord/src/plugins/decor/ui/components/DecorSection.tsx
  var CustomizationSection = findComponentByCodeLazy(".DESCRIPTION", "hasBackground:");
  var ProfileEditorTile = findComponentByCodeLazy("showOverlayOnHover:", "isHoveringOrFocusing");
  function DecorSection({ hideTitle = false, hideDivider = false, noMargin = false }) {
    const authorization = useAuthorizationStore();
    const { selectedDecoration, select: selectDecoration, fetch: fetchDecorations } = useCurrentUserDecorationsStore();
    useEffect2(() => {
      if (authorization.isAuthorized()) fetchDecorations();
    }, [authorization.token]);
    return /* @__PURE__ */ __h(
      CustomizationSection,
      {
        title: !hideTitle && "Decor",
        hasBackground: true,
        hideDivider,
        className: noMargin && cl("section-remove-margin")
      },
      /* @__PURE__ */ __h(Flex, { gap: "4px" }, /* @__PURE__ */ __h(
        Button,
        {
          onClick: () => {
            if (!authorization.isAuthorized()) {
              authorization.authorize().then(openChangeDecorationModal).catch(() => {
              });
            } else openChangeDecorationModal();
          },
          variant: "primary",
          size: "small"
        },
        "Change Decoration"
      ), selectedDecoration && authorization.isAuthorized() && /* @__PURE__ */ __h(
        Button,
        {
          onClick: () => selectDecoration(null),
          variant: "secondary",
          size: "small"
        },
        "Remove Decoration"
      ))
    );
  }
  function DecorProfileEditorSection() {
    const authorization = useAuthorizationStore();
    const { selectedDecoration, select: selectDecoration, fetch: fetchDecorations } = useCurrentUserDecorationsStore();
    useEffect2(() => {
      if (authorization.isAuthorized()) {
        fetchDecorations();
      }
    }, [authorization.token]);
    function changeDecoration() {
      if (!authorization.isAuthorized()) {
        authorization.authorize().then(openChangeDecorationModal).catch(() => {
        });
      } else {
        openChangeDecorationModal();
      }
    }
    const user = UserStore.getCurrentUser();
    const currentDecoration = useUserDecorAvatarDecoration(user);
    function removeDecoration() {
      if (!authorization.isAuthorized()) {
        authorization.authorize().then(() => selectDecoration(null)).catch(() => {
        });
      } else {
        selectDecoration(null);
      }
    }
    const affordance = currentDecoration != null ? { onClick: removeDecoration, type: "remove", accessibleLabel: "Remove Decor decoration" } : "add";
    return /* @__PURE__ */ __h(ProfileEditorSection, { heading: "Decor" }, /* @__PURE__ */ __h(
      ProfileEditorTile,
      {
        affordance,
        variant: "square",
        onClick: changeDecoration,
        fieldA11yLabel: "Decor",
        editButtonA11yLabel: "Change Decor decoration",
        currentValueA11yLabel: selectedDecoration?.alt ?? (currentDecoration != null ? "Decor decoration" : "None"),
        "aria-haspopup": "dialog",
        renderPreview: (isInteracting) => /* @__PURE__ */ __h(
          DecorationTilePreview,
          {
            user,
            isEmpty: false,
            isPreviewingMainProfileFallback: false,
            hasPendingChange: true,
            avatarDecorationPreview: currentDecoration,
            isInteracting
          }
        )
      }
    ));
  }

  // vendor/Equicord/src/plugins/decor/settings.tsx
  var settings = definePluginSettings({
    changeDecoration: {
      type: OptionType.COMPONENT,
      component({ closePluginSettings }) {
        if (!decor_default2.started) return /* @__PURE__ */ __h(Paragraph, null, "Enable Decor and restart your client to change your avatar decoration.");
        return /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(DecorSection, { hideTitle: true, hideDivider: true, noMargin: true }), /* @__PURE__ */ __h(Paragraph, { className: classes(Margins.top8, Margins.bottom8) }, "You can also access Decor decorations from the ", /* @__PURE__ */ __h(
          TextButton,
          {
            variant: "link",
            onClick: async () => {
              closePluginSettings();
              SettingsRouter.openUserSettings("profile_panel");
            }
          },
          "Profiles"
        ), " page."));
      }
    },
    baseUrl: {
      type: OptionType.STRING,
      hidden: true,
      description: "Decor api url",
      default: "https://decor.fieryflames.dev"
    },
    agreedToGuidelines: {
      type: OptionType.BOOLEAN,
      description: "Agreed to guidelines",
      hidden: true,
      default: false
    }
  });

  // vendor/Equicord/src/plugins/decor/index.tsx
  var decor_default2 = utils_types_default({
    name: "Decor",
    description: "Create and use your own custom avatar decorations, or pick your favorite from the presets.",
    tags: ["Appearance", "Customisation"],
    authors: [Devs.FieryFlames],
    isModified: true,
    patches: [
      // Patch MediaResolver to return correct URL for Decor avatar decorations
      {
        find: "getAvatarDecorationURL:",
        replacement: {
          match: /(?<=function \i\((\i)\){)(?=.{0,20}let{avatarDecoration)/,
          replace: "const vcDecorDecoration=$self.getDecorAvatarDecorationURL($1);if(vcDecorDecoration)return vcDecorDecoration;"
        }
      },
      // Patch profile customization settings to include Decor section
      {
        find: "PROFILE_SIDEBAR_ITEM_WYSIWYG,",
        replacement: {
          match: /(?<=#{intl::USER_SETTINGS_AVATAR_DECORATION}\)},"decoration"\),)/,
          replace: "$self.DecorSection(),"
        }
      },
      // Profile editor: add a Decor section after Avatar & Decoration
      {
        find: "UserProfileModalV2EditingPanel",
        replacement: [
          // Get the section wrapper
          {
            match: /function (\i)\(\i\){let{heading:\i,description:\i,children:\i,/,
            replace: "$self.ProfileEditorSection=$1;$&"
          },
          {
            match: /(?<=avatarDecorationErrorMessage:\i\}\),)/,
            replace: "$self.DecorProfileEditorSection(),"
          }
        ]
      },
      {
        find: "showPending:!0,avatarDecorationOverride:",
        replacement: [
          // Get the decoration tile preview
          {
            match: /function (\i)\(\i\){let{user:\i,guildId:\i,isEmpty:/,
            replace: "$self.DecorationTilePreview=$1;$&"
          },
          // Always preview what the tile has, so Decor decorations never leak into it
          {
            match: /(avatarDecorationOverride:\i\?\i:)\i\?(\i):void 0/,
            replace: "$1$2"
          }
        ]
      },
      // Decoration modal module
      {
        find: "80,onlyAnimateOnHoverOrFocus:!",
        replacement: [
          {
            match: /(?=function (\i)\(\i\){let{children.{20,200}isSelected:\i,\.\.\.\i\}=\i)/,
            replace: "$self.DecorationGridItem=$1;"
          },
          {
            match: /(?<=(?:(\i)=)?)(?:\i=>|function (\i)\(\i\)){let{user:\i,avatarDecoration/,
            replace: (m, arrowFunctionName, functionName) => `$self.DecorationGridDecoration=${arrowFunctionName ?? functionName}${arrowFunctionName ? "" : ";"}${m}`
          },
          // Remove NEW label from decor avatar decorations
          {
            match: /(?<=\i\.PURCHASE)(?=,)(?<=avatarDecoration:(\i).+?)/,
            replace: "||$1.skuId===$self.SKU_ID"
          }
        ]
      },
      {
        find: "isAvatarDecorationAnimating:",
        group: true,
        replacement: [
          // Add Decor avatar decoration hook to avatar decoration hook
          {
            match: /(?<=\.avatarDecoration,guildId:\i\}\)\),)(?<=user:(\i).+?)/,
            replace: "vcDecorAvatarDecoration=$self.useUserDecorAvatarDecoration($1),"
          },
          // Use added hook
          {
            match: /(?<={avatarDecoration:).{1,20}?(?=,)(?<=avatarDecorationOverride:(\i).+?)/,
            replace: "$1===void 0?vcDecorAvatarDecoration??($&):$1"
          },
          // Make memo depend on added hook
          {
            match: /(?<=size:\i}\),\[)/,
            replace: "vcDecorAvatarDecoration,"
          }
        ]
      },
      // Current user area, at bottom of channels/dm list
      {
        find: "#{intl::USER_PROFILE_ACCOUNT_POPOUT_BUTTON_A11Y_LABEL}",
        replacement: [
          // Use Decor avatar decoration hook
          {
            match: /(?<=\i\)\({avatarDecoration:)\i(?=,)(?<=currentUser:(\i).+?)/,
            replace: "$self.useUserDecorAvatarDecoration($1)??$&"
          }
        ]
      },
      ...[
        "#{intl::COLLECTIBLES_NAMEPLATE_PREVIEW_A11Y}",
        // Nameplate preview
        "#{intl::COLLECTIBLES_PROFILE_PREVIEW_A11Y}"
        // Avatar preview
      ].map((find2) => ({
        find: find2,
        replacement: {
          match: /(?<=userValue:)((\i(?:\.author)?)\?\.avatarDecoration)/,
          replace: "$self.useUserDecorAvatarDecoration($2)??$1"
        }
      })),
      // Patch avatar decoration preview to display Decor avatar decorations as if they are purchased
      {
        find: "#{intl::PREMIUM_UPSELL_PROFILE_AVATAR_DECO_INLINE_UPSELL_DESCRIPTION}",
        replacement: [
          {
            match: /(?<==)function\(\i\){let{user:\i,guildId:\i,avatarDecoration:/,
            replace: "$self.AvatarDecorationModalPreview=$&"
          }
        ]
      }
    ],
    settings,
    flux: {
      CONNECTION_OPEN: () => {
        useAuthorizationStore.getState().init();
        useCurrentUserDecorationsStore.getState().clear();
        useUsersDecorationsStore.getState().fetch(UserStore.getCurrentUser().id, true);
      },
      USER_PROFILE_MODAL_OPEN: (data) => {
        useUsersDecorationsStore.getState().fetch(data.userId, true);
      }
    },
    set DecorationGridItem(e) {
      setDecorationGridItem(e);
    },
    set DecorationGridDecoration(e) {
      setDecorationGridDecoration(e);
    },
    set ProfileEditorSection(e) {
      setProfileEditorSection(e);
    },
    set DecorationTilePreview(e) {
      setDecorationTilePreview(e);
    },
    set AvatarDecorationModalPreview(e) {
      setAvatarDecorationModalPreview(e);
    },
    SKU_ID,
    RAW_SKU_ID,
    useUserDecorAvatarDecoration,
    async start() {
      await setBaseUrl(settings.store.baseUrl);
      useUsersDecorationsStore.getState().fetch(UserStore.getCurrentUser().id, true);
    },
    getDecorAvatarDecorationURL({ avatarDecoration, canAnimate }) {
      if (avatarDecoration?.skuId === SKU_ID) {
        const parts = avatarDecoration.asset.split("_");
        if (avatarDecoration.asset.startsWith("a_") && !canAnimate) parts.shift();
        return `${CDN_URL}/${parts.join("_")}.png`;
      } else if (avatarDecoration?.skuId === RAW_SKU_ID) {
        return avatarDecoration.asset;
      }
    },
    DecorProfileEditorSection: decor_default.wrap(DecorProfileEditorSection, { noop: true }),
    DecorSection: decor_default.wrap(DecorSection, { noop: true })
  });

  // bridge-entry:entry
  startPlugin(decor_default2, "".split(" "));
})();
