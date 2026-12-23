// @description Improves MessageLogger with edited message history, ghost ping detection and more (Equicord MessageLoggerEnhanced, some features missing)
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
  var __Frag = Fragment;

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

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/messageLoggerEnhanced/index.tsx
  var messageLoggerEnhanced_default = stub("@components/Icons");
  var LogsIcon = stub("@components/Icons.LogsIcon");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k2) => dev(String(k2)) });
  var EquicordDevs = Devs;
  var utils_constants_default = stub("constants");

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
  var pick = (...keys2) => keys2.map((k2) => `json_extract(${J}, '$.${k2}') AS ${k2}`).join(", ");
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
  var askMember = batch(async (keys2) => {
    for (const r of await sql(`SELECT k, ${J} AS v FROM members WHERE k IN (${marks(keys2)})`, ...keys2) ?? []) if (!state.members.has(r.k)) setMember(r.k.split(":")[0], parse(r.v));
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
  var goToMessage = (channel, message, guild = state.channels.get(channel)?.guild_id ?? (channel === state.channelId ? state.guildId : null)) => go(`/channels/${guild ?? "@me"}/${channel}${message ? `/${message}` : ""}`);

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

  // shims/utils-types.js
  var utils_types_default = definePlugin;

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
  var onceReady = Promise.resolve();
  var webpackDependantLazy = s("webpackDependantLazy");
  var wreq = stub("wreq");
  var filters = new Proxy({}, { get: () => () => () => false });
  var Webpack = stub("Webpack");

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
  var ChannelStore = /* @__PURE__ */ store("ChannelStore", {
    getChannel: (id) => id ? channelObj(id) : void 0,
    getBasicChannel: (id) => id ? channelObj(id) : void 0,
    hasChannel: (id) => state.channels.has(id),
    getDMFromUserId: (u) => [...state.channels.values()].find((c) => c.type === 1 && c.recipient_ids?.includes(u))?.id,
    getMutableGuildChannelsForGuild: (g2) => Object.fromEntries([...state.channels].filter(([, c]) => c.guild_id === g2)),
    getChannelIds: (g2) => [...state.channels].filter(([, c]) => c.guild_id === g2).map(([id]) => id),
    getSortedPrivateChannels: () => [...state.channels.values()].filter((c) => c.type === 1 || c.type === 3).sort((a, b) => BigInt(b.last_message_id ?? 0) > BigInt(a.last_message_id ?? 0) ? 1 : -1).map((c) => channelObj(c.id))
  });
  var SelectedChannelStore = /* @__PURE__ */ store("SelectedChannelStore", {
    getChannelId: () => state.channelId,
    getCurrentlySelectedChannelId: () => state.channelId,
    getMostRecentSelectedTextChannelId: () => state.channelId,
    getVoiceChannelId: () => state.voice.get(state.me?.id)?.channel_id ?? null,
    getLastSelectedChannelId: () => state.channelId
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
  var msgList = (id) => {
    const arr = (state.messages.get(id) ?? []).map(vcMessage);
    return Object.assign(arr, {
      toArray: () => arr,
      get: (mid) => arr.find((m) => m.id === mid),
      last: () => arr[arr.length - 1],
      first: () => arr[0],
      getByIndex: (i) => arr[i],
      forEach: (fn) => arr.forEach(fn),
      map: (fn) => arr.map(fn),
      _array: arr,
      hasMoreAfter: false,
      hasMoreBefore: true,
      ready: true
    });
  };
  var MessageStore = /* @__PURE__ */ store("MessageStore", {
    getMessage: (c, id) => vcMessage((state.messages.get(c) ?? []).find((m) => m.id === id)),
    getMessages: msgList,
    getLastMessage: (c) => vcMessage((state.messages.get(c) ?? []).at(-1)),
    getRawMessages: (c) => Object.fromEntries((state.messages.get(c) ?? []).map((m) => [m.id, m])),
    jumpedMessageId: () => void 0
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
  var Alerts = {
    show: async ({ title, body, confirmText = "OK", cancelText, onConfirm, onCancel }) => {
      const text = typeof body === "string" ? body : textOf(body);
      const pick2 = await P3.ui.choose({ title: typeof title === "string" ? title : void 0, message: text || " ", options: cancelText ? [confirmText, cancelText] : [confirmText] });
      if (pick2 === 0) onConfirm?.();
      else onCancel?.();
    },
    close: noop,
    confirm: async () => false
  };
  var visit = (path) => {
    if (!go(path)) warn(`can't open ${path}`);
  };
  var NavigationRouter = { transitionTo: visit, transitionToGuild: (g2, c, m) => visit(`/channels/${g2 ?? "@me"}${c ? `/${c}` : ""}${m ? `/${m}` : ""}`), back: noop, forward: noop, getHistory: () => ({ location: { pathname: state.channelId ? `/channels/${state.guildId ?? "@me"}/${state.channelId}` : "/" } }) };
  var MessageActions = {
    sendMessage: async (c, m) => {
      const r = await P3.discord.post(`/channels/${c}/messages`, { content: m.content });
      return r.json();
    },
    editMessage: async (c, id, m) => (await P3.discord.patch(`/channels/${c}/messages/${id}`, m)).json(),
    deleteMessage: async (c, id) => {
      await P3.discord.delete(`/channels/${c}/messages/${id}`);
    },
    fetchMessages: async ({ channelId, limit = 50, before, after }) => {
      const r = await P3.discord.get(`/channels/${channelId}/messages?limit=${limit}${before ? `&before=${before}` : ""}${after ? `&after=${after}` : ""}`);
      return r.ok ? r.json() : [];
    },
    receiveMessage: noop,
    startEditMessage: noop,
    endEditMessage: noop,
    editMessageOptimistic: noop,
    jumpToMessage: ({ channelId, messageId }) => goToMessage(channelId, messageId)
  };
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
  var moment = /* @__PURE__ */ stub("moment");

  // bridge-stub:@api/HeaderBar::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsButton.tsx
  var LogsButton_default = stub("@api/HeaderBar");
  var HeaderBarButton = stub("@api/HeaderBar.HeaderBarButton");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsButton.tsx
  var LogsButton_default2 = stub("@components/Icons");
  var LogsIcon2 = stub("@components/Icons.LogsIcon");

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsModal.tsx
  var LogsModal_default = stub("@components/Button");
  var Button = stub("@components/Button.Button");

  // bridge-stub:@components/Flex::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsModal.tsx
  var LogsModal_default2 = stub("@components/Flex");
  var Flex = stub("@components/Flex.Flex");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsModal.tsx
  var LogsModal_default3 = stub("@components/Icons");
  var InfoIcon = stub("@components/Icons.InfoIcon");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsModal.tsx
  var LogsModal_default4 = stub("@components/Text");
  var Text = stub("@components/Text.Text");

  // shims/utils-discord.js
  var openUserProfile = async (id) => {
    go(`/users/${id}`);
  };

  // bridge-shim:@utils/discord::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsModal.tsx
  var copyWithToast = stub("@utils/discord.copyWithToast");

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
  var EquicordDevs2 = Object.freeze({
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

  // vendor/Equicord/src/utils/lazy.ts
  function makeLazy(factory, attempts = 5) {
    let tries = 0;
    let cache;
    return () => {
      if (cache === void 0 && attempts > tries++) {
        cache = factory();
        if (cache === void 0 && attempts === tries)
          console.error("Lazy factory failed:", factory);
      }
      return cache;
    };
  }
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
    const keys2 = Reflect.ownKeys(v);
    for (const key of unconfigurable) {
      if (!keys2.includes(key)) keys2.push(key);
    }
    return keys2;
  };
  handler.getOwnPropertyDescriptor = (target, p) => {
    if (typeof p === "string" && unconfigurable.includes(p))
      return Reflect.getOwnPropertyDescriptor(target, p);
    const descriptor = Reflect.getOwnPropertyDescriptor(target[SYM_LAZY_GET](), p);
    if (descriptor) Object.defineProperty(target, p, descriptor);
    return descriptor;
  };

  // vendor/Equicord/src/utils/lazyReact.tsx
  var NoopComponent = () => null;
  function LazyComponent(factory, attempts = 5) {
    const get2 = makeLazy(factory, attempts);
    const LazyComponent2 = (props) => {
      const Component2 = get2() ?? NoopComponent;
      return /* @__PURE__ */ __h(Component2, { ...props });
    };
    LazyComponent2.$$vencordGetWrappedComponent = get2;
    return LazyComponent2;
  }

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsModal.tsx
  var Modal = stub("@webpack/common.Modal");
  var TabBar = stub("@webpack/common.TabBar");

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/db.ts
  var db_exports = {};
  __export(db_exports, {
    DBMessageStatus: () => DBMessageStatus,
    addMessageIDB: () => addMessageIDB,
    addMessagesBulkIDB: () => addMessagesBulkIDB,
    cachedMessages: () => cachedMessages,
    clearMessagesIDB: () => clearMessagesIDB,
    countMessagesByStatusIDB: () => countMessagesByStatusIDB,
    countMessagesIDB: () => countMessagesIDB,
    db: () => db,
    deleteMessageIDB: () => deleteMessageIDB,
    deleteMessagesBulkIDB: () => deleteMessagesBulkIDB,
    getAllMessagesIDB: () => getAllMessagesIDB,
    getDateStortedMessagesByStatusIDB: () => getDateStortedMessagesByStatusIDB,
    getMessageIDB: () => getMessageIDB,
    getMessagesByChannelAndAfterTimestampIDB: () => getMessagesByChannelAndAfterTimestampIDB,
    getMessagesByStatusIDB: () => getMessagesByStatusIDB,
    getMessagesForChannelIDB: () => getMessagesForChannelIDB,
    getOlderThanTimestampForGuildsIDB: () => getOlderThanTimestampForGuildsIDB,
    getOlderThanTimestampIDB: () => getOlderThanTimestampIDB,
    getOldestMessagesIDB: () => getOldestMessagesIDB,
    hasMessageIDB: () => hasMessageIDB,
    initIDB: () => initIDB,
    iterateAllMessagesIDB: () => iterateAllMessagesIDB
  });

  // bridge-stub:idb::Equicord/src/equicordplugins/messageLoggerEnhanced/db.ts
  var db_default = stub("idb");
  var DBSchema = stub("idb.DBSchema");
  var IDBPDatabase = stub("idb.IDBPDatabase");
  var openDB = stub("idb.openDB");

  // shims/api-settings.js
  var store2 = new Proxy({}, { get: (_, k2) => state.settings?.store?.[k2], set: (_, k2, v) => {
    if (state.settings) state.settings.store[k2] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k2) => k2 === "plugins" ? new Proxy({}, { get: () => store2 }) : k2 === "store" ? store2 : store2[k2]
  });
  var SettingsStore = stub("SettingsStore");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/messageLoggerEnhanced/utils/index.ts
  var UserGuildSettingsStore = stub("@webpack/common.UserGuildSettingsStore");

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/constants.ts
  var DEFAULT_IMAGE_CACHE_DIR = "savedImages";
  var DB_NAME = "MessageLoggerIDB";
  var DB_VERSION = 1;

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/memoize.ts
  function memoize(func) {
    const cache = /* @__PURE__ */ new Map();
    const memoizedFunc = (...args) => {
      const key = JSON.stringify(args);
      if (cache.has(key)) {
        return cache.get(key);
      }
      const result = func(...args);
      cache.set(key, result);
      return result;
    };
    memoizedFunc.clear = () => cache.clear();
    return memoizedFunc;
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/misc.ts
  var MessageClass = findLazy((m) => m?.prototype?.isEdited);
  var AuthorClass = findLazy((m) => m?.prototype?.getAvatarURL);
  var sanitizeEmbed = findByCodeLazy('"embed_"),');
  function getGuildIdByChannel(channel_id) {
    return ChannelStore.getChannel(channel_id)?.guild_id;
  }
  var isGhostPinged = (message) => {
    return message?.ghostPinged || message?.deleted && hasPingged(message);
  };
  var hasPingged = (message) => {
    return message && !!(message.mention_everyone || message.mentions?.find((m) => (typeof m === "string" ? m : m.id) === UserStore.getCurrentUser().id));
  };
  var getMessageStatus = (message) => {
    if (isGhostPinged(message)) return "GHOST_PINGED" /* GHOST_PINGED */;
    if (message.deleted) return "DELETED" /* DELETED */;
    if (message.editHistory?.length) return "EDITED" /* EDITED */;
    throw new Error("Unknown message status");
  };
  function findLastIndex(array, predicate) {
    let l = array.length;
    while (l--) {
      if (predicate(array[l], l, array))
        return l;
    }
    return -1;
  }
  var getTimestamp = (timestamp) => {
    return new Date(timestamp);
  };
  var mapTimestamp = (m) => {
    if (m.timestamp) m.timestamp = getTimestamp(m.timestamp);
    if (m.editedTimestamp) m.editedTimestamp = getTimestamp(m.editedTimestamp);
    if (m.embeds) m.embeds = m.embeds.map((e) => sanitizeEmbed(m.channel_id, m.id, e));
    return m;
  };
  var messageJsonToMessageClass = memoize((log) => {
    if (!log?.message) return null;
    const message = new MessageClass(log.message);
    message.timestamp = getTimestamp(message.timestamp);
    const editHistory = message.editHistory?.map(mapTimestamp);
    if (editHistory && editHistory.length > 0) {
      message.editHistory = editHistory;
    }
    if (message.editedTimestamp)
      message.editedTimestamp = getTimestamp(message.editedTimestamp);
    if (message.firstEditTimestamp)
      message.firstEditTimestamp = getTimestamp(message.firstEditTimestamp);
    message.author = UserStore.getUser(message.author.id) ?? new AuthorClass(message.author);
    message.author.nick = message.author.globalName ?? message.author.username;
    message.embeds = message.embeds.map((e) => sanitizeEmbed(message.channel_id, message.id, e));
    if (message.poll)
      message.poll.expiry = moment(message.poll.expiry);
    if (message.messageSnapshots)
      message.messageSnapshots.map((m) => mapTimestamp(m.message));
    return message;
  });
  function getNative() {
    if (false) {
      const Native2 = {
        getDefaultNativeImageDir: async () => DEFAULT_IMAGE_CACHE_DIR2,
        getDefaultNativeDataDir: async () => "",
        getDefaultAttachmentFileExtensions: async () => DEFAULT_ATTACHMENT_FILE_EXTENSIONS,
        updateAllowedExtensions: async () => {
        },
        deleteFileNative: async () => {
        },
        chooseDir: async (x) => "",
        getSettings: async () => ({ imageCacheDir: DEFAULT_IMAGE_CACHE_DIR2, logsDir: "", attachmentFileExtensions: DEFAULT_ATTACHMENT_FILE_EXTENSIONS }),
        init: async () => {
        },
        initDirs: async () => {
        },
        getImageNative: async (x) => new Uint8Array(0),
        getNativeSavedImages: async () => /* @__PURE__ */ new Map(),
        messageLoggerEnhancedUniqueIdThingyIdkMan: async () => {
        },
        showItemInFolder: async () => {
        },
        chooseFile: async () => "",
        downloadAttachment: async () => ({ error: "web", path: null }),
        startNativeLogExport: async () => "",
        finishNativeLogExport: async () => {
        },
        writeNativeLogChunk: async () => {
        },
        startNativeLogImport: async () => "",
        readNativeLogChunk: async () => null,
        closeNativeLogImport: async () => {
        }
      };
      return Native2;
    }
    return Object.values(VencordNative.pluginHelpers).find((m) => m.messageLoggerEnhancedUniqueIdThingyIdkMan);
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/cleanUp.ts
  function stripTransientRenderState(message) {
    delete message.customRenderedContent;
    delete message.__messageloggerDiff;
    delete message.__messageloggerDiffKey;
    delete message.__messageloggerAggregated;
    delete message.__messageloggerLastAppliedKey;
  }
  function cleanupMessage(message, removeDetails = true) {
    const ret = typeof message.toJS === "function" ? JSON.parse(JSON.stringify(message.toJS())) : { ...message };
    stripTransientRenderState(ret);
    if (removeDetails) {
      ret.author.phone = void 0;
      ret.author.email = void 0;
    }
    ret.ghostPinged = ret.mentioned ?? isGhostPinged(message);
    ret.guildId = ret.guild_id ?? getGuildIdByChannel(ret.channel_id);
    ret.embeds = (ret.embeds ?? []).map(cleanupEmbed);
    ret.deleted = ret.deleted ?? false;
    ret.deletedTimestamp = ret.deleted ? (/* @__PURE__ */ new Date()).toISOString() : void 0;
    ret.editHistory = ret.editHistory ?? [];
    if (ret.type === 19) {
      ret.message_reference = message.message_reference || message.messageReference;
      if (ret.message_reference) {
        if (message.referenced_message) {
          ret.referenced_message = cleanupMessage(message.referenced_message);
        } else if (MessageStore.getMessage(ret.message_reference.channel_id, ret.message_reference.message_id)) {
          ret.referenced_message = cleanupMessage(MessageStore.getMessage(ret.message_reference.channel_id, ret.message_reference.message_id));
        }
      }
    }
    return ret;
  }
  function cleanUpCachedMessage(message) {
    const ret = cleanupMessage(message, false);
    ret.ourCache = true;
    return ret;
  }
  function cleanupEmbed(embed) {
    if (!embed.id) return embed;
    const retEmbed = {};
    if (typeof embed.rawTitle === "string") retEmbed.title = embed.rawTitle;
    if (typeof embed.rawDescription === "string") retEmbed.description = embed.rawDescription;
    if (typeof embed.referenceId !== "undefined") retEmbed.reference_id = embed.referenceId;
    if (typeof embed.type !== "undefined") retEmbed.type = embed.type;
    if (typeof embed.url !== "undefined") retEmbed.url = embed.url;
    if (typeof embed.provider === "object") retEmbed.provider = { name: embed.provider.name, url: embed.provider.url };
    if (typeof embed.footer === "object") retEmbed.footer = { text: embed.footer.text, icon_url: embed.footer.iconURL, proxy_icon_url: embed.footer.iconProxyURL };
    if (typeof embed.author === "object") retEmbed.author = { name: embed.author.name, url: embed.author.url, icon_url: embed.author.iconURL, proxy_icon_url: embed.author.iconProxyURL };
    if (typeof embed.timestamp === "object" && embed.timestamp._isAMomentObject) retEmbed.timestamp = embed.timestamp.milliseconds();
    if (typeof embed.thumbnail === "object") {
      if (typeof embed.thumbnail.proxyURL === "string" || typeof embed.thumbnail.url === "string" && !embed.thumbnail.url.endsWith("?format=jpeg")) {
        retEmbed.thumbnail = {
          url: embed.thumbnail.url,
          proxy_url: typeof embed.thumbnail.proxyURL === "string" ? embed.thumbnail.proxyURL.split("?format")[0] : void 0,
          width: embed.thumbnail.width,
          height: embed.thumbnail.height
        };
      }
    }
    if (typeof embed.image === "object") {
      retEmbed.image = {
        url: embed.image.url,
        proxy_url: embed.image.proxyURL,
        width: embed.image.width,
        height: embed.image.height
      };
    }
    if (typeof embed.video === "object") {
      retEmbed.video = {
        url: embed.video.url,
        proxy_url: embed.video.proxyURL,
        width: embed.video.width,
        height: embed.video.height
      };
    }
    if (Array.isArray(embed.fields) && embed.fields.length) {
      retEmbed.fields = embed.fields.map((e) => ({ name: e.rawName, value: e.rawValue, inline: e.inline }));
    }
    return retEmbed;
  }
  function cleanupUserObject(user) {
    return {
      discriminator: user.discriminator,
      username: user.username,
      avatar: user.avatar,
      id: user.id,
      bot: user.bot,
      public_flags: typeof user.publicFlags !== "undefined" ? user.publicFlags : user.public_flags
    };
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/index.ts
  var DISCORD_EPOCH = 14200704e5;
  function reAddDeletedMessages(messages, deletedMessages, channelStart, channelEnd) {
    if (!messages.length || !deletedMessages?.length) return;
    const IDs = [];
    const savedIDs = [];
    for (let i = 0, len = messages.length; i < len; i++) {
      const { id } = messages[i];
      IDs.push({ id, time: parseInt(id) / 4194304 + DISCORD_EPOCH });
    }
    for (let i = 0, len = deletedMessages.length; i < len; i++) {
      const record = deletedMessages[i];
      if (!record) continue;
      savedIDs.push({ id: record.id, time: parseInt(record.id) / 4194304 + DISCORD_EPOCH, message: record });
    }
    savedIDs.sort((a, b) => a.time - b.time);
    if (!savedIDs.length) return;
    const { time: lowestTime } = IDs[IDs.length - 1];
    const [{ time: highestTime }] = IDs;
    const lowestIDX = channelEnd ? 0 : savedIDs.findIndex((e) => e.time > lowestTime);
    if (lowestIDX === -1) return;
    const highestIDX = channelStart ? savedIDs.length - 1 : findLastIndex(savedIDs, (e) => e.time < highestTime);
    if (highestIDX === -1) return;
    const reAddIDs = savedIDs.slice(lowestIDX, highestIDX + 1);
    reAddIDs.push(...IDs);
    reAddIDs.sort((a, b) => b.time - a.time);
    for (let i = 0, len = reAddIDs.length; i < len; i++) {
      const { id, message } = reAddIDs[i];
      if (messages.findIndex((e) => e.id === id) !== -1) continue;
      if (!message) continue;
      messages.splice(i, 0, message);
    }
  }
  var EPHEMERAL = 64;
  function shouldIgnore({ channelId, authorId, guildId, flags, bot, ghostPinged, isCachedByUs, webhookId }) {
    const isEphemeral = ((flags ?? 0) & EPHEMERAL) === EPHEMERAL;
    if (isEphemeral) return true;
    if (channelId && guildId == null)
      guildId = getGuildIdByChannel(channelId);
    const myId = UserStore.getCurrentUser().id;
    const { ignoreUsers, ignoreChannels, ignoreGuilds } = Settings.plugins.MessageLogger;
    const { ignoreBots, ignoreSelf, ignoreWebhooks } = settings.store;
    if (ignoreSelf && authorId === myId)
      return true;
    if (settings.store.alwaysLogDirectMessages && ChannelStore.getChannel(channelId ?? "-1")?.isDM?.())
      return false;
    const shouldLogCurrentChannel = settings.store.alwaysLogCurrentChannel && SelectedChannelStore.getChannelId() === channelId;
    const ids = [authorId, channelId, guildId];
    const whitelistedIds = settings.store.whitelistedIds.split(",");
    const isWhitelisted = settings.store.whitelistedIds.split(",").some((e) => ids.includes(e));
    const isAuthorWhitelisted = whitelistedIds.includes(authorId);
    const isChannelWhitelisted = whitelistedIds.includes(channelId);
    const isGuildWhitelisted = whitelistedIds.includes(guildId);
    const blacklistedIds = [
      ...settings.store.blacklistedIds.split(","),
      ...(ignoreUsers ?? []).split(","),
      ...(ignoreChannels ?? []).split(","),
      ...(ignoreGuilds ?? []).split(",")
    ];
    const isBlacklisted = blacklistedIds.some((e) => ids.includes(e));
    const isAuthorBlacklisted = blacklistedIds.includes(authorId);
    const isChannelBlacklisted = blacklistedIds.includes(channelId);
    const shouldIgnoreMutedGuilds = settings.store.ignoreMutedGuilds;
    const shouldIgnoreMutedCategories = settings.store.ignoreMutedCategories;
    const shouldIgnoreMutedChannels = settings.store.ignoreMutedChannels;
    if (ignoreBots && bot && !isAuthorWhitelisted) return true;
    if (ignoreWebhooks && webhookId && !isAuthorWhitelisted) return true;
    if (ghostPinged) return false;
    if (isAuthorWhitelisted) return false;
    if (isAuthorBlacklisted) return true;
    if (isChannelWhitelisted) return false;
    if (isChannelBlacklisted) return true;
    if (shouldLogCurrentChannel) return false;
    if (isWhitelisted) return false;
    if (isCachedByUs && (!settings.store.cacheMessagesFromServers && guildId != null && !isGuildWhitelisted)) return true;
    if (isBlacklisted && (!isAuthorWhitelisted || !isChannelWhitelisted)) return true;
    if (guildId != null && shouldIgnoreMutedGuilds && UserGuildSettingsStore.isMuted(guildId)) return true;
    if (channelId != null && shouldIgnoreMutedCategories && UserGuildSettingsStore.isCategoryMuted(guildId, channelId)) return true;
    if (channelId != null && shouldIgnoreMutedChannels && UserGuildSettingsStore.isChannelMuted(guildId, channelId)) return true;
    return false;
  }
  function addToXAndRemoveFromOpposite(list2, id) {
    const oppositeListType = list2 === "blacklistedIds" ? "whitelistedIds" : "blacklistedIds";
    removeFromX(oppositeListType, id);
    addToX(list2, id);
  }
  function addToX(list2, id) {
    const items = settings.store[list2] ? settings.store[list2].split(",") : [];
    if (!items.includes(id)) {
      items.push(id);
      settings.store[list2] = items.join(",");
    }
  }
  function removeFromX(list2, id) {
    const items = settings.store[list2] ? settings.store[list2].split(",") : [];
    const index = items.indexOf(id);
    if (index !== -1) {
      items.splice(index, 1);
      settings.store[list2] = items.join(",");
    }
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/saveImage/index.ts
  var saveImage_exports = {};
  __export(saveImage_exports, {
    cacheMessageImages: () => cacheMessageImages,
    deleteMessageImages: () => deleteMessageImages,
    getAttachmentBlobUrl: () => getAttachmentBlobUrl,
    getFileExtension: () => getFileExtension,
    isAttachmentGoodToCache: () => isAttachmentGoodToCache
  });

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/saveImage/ImageManager.ts
  var ImageManager_exports = {};
  __export(ImageManager_exports, {
    deleteImage: () => deleteImage,
    downloadAttachment: () => downloadAttachment,
    getImage: () => getImage
  });

  // shims/api-datastore.js
  var k = (key) => `ds:${typeof key === "string" ? key : JSON.stringify(key)}`;
  var get = async (key) => P3.storage.get(k(key));
  var del = async (key) => {
    P3.storage.delete(k(key));
  };
  var keys = async () => P3.storage.keys().filter((x) => x.startsWith("ds:")).map((x) => x.slice(3));
  var createStore = () => ({});

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/saveImage/ImageManager.ts
  var ImageStore = createStore("MessageLoggerImageData", "MessageLoggerImageStore");
  var idbSavedImages = /* @__PURE__ */ new Map();
  (async () => {
    try {
      const paths = await keys(ImageStore);
      paths.forEach((path) => {
        const str = path.toString();
        if (!str.startsWith(DEFAULT_IMAGE_CACHE_DIR)) return;
        idbSavedImages.set(str.split("/")?.[1]?.split(".")?.[0], { attachmentId: str.split("/")?.[1]?.split(".")?.[0], path: str });
      });
    } catch (err) {
      Flogger.error("Failed to get idb images", err);
    }
  })();
  async function getImage(attachmentId, fileExt) {
    const idbPath = idbSavedImages.get(attachmentId)?.path;
    if (idbPath)
      return get(idbPath, ImageStore);
    if (false) return null;
    return await Native.getImageNative(attachmentId);
  }
  async function downloadAttachment(attachemnt) {
    if (false) {
      return await downloadAttachmentWeb(attachemnt);
    }
    const { path, error } = await Native.downloadAttachment(attachemnt);
    if (error || !path) {
      Flogger.error("Failed to download attachment", error, path);
      return;
    }
    return path;
  }
  async function deleteImage(attachmentId) {
    const idbPath = idbSavedImages.get(attachmentId)?.path;
    if (idbPath)
      return await del(idbPath, ImageStore);
    if (false) return;
    await Native.deleteFileNative(attachmentId);
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/saveImage/index.ts
  function getFileExtension(str) {
    const matches = str.match(/(\.[a-zA-Z0-9]+)(?:\?.*)?$/);
    if (!matches) return null;
    return matches[1];
  }
  function isAttachmentGoodToCache(attachment, fileExtension) {
    if (attachment.size > settings.store.attachmentSizeLimitInMegabytes * 1024 * 1024) {
      Flogger.log("Attachment too large to cache", attachment.filename);
      return false;
    }
    const attachmentFileExtensionsStr = settings.store.attachmentFileExtensions.trim();
    if (attachmentFileExtensionsStr === "")
      return true;
    const allowedFileExtensions = attachmentFileExtensionsStr.split(",");
    if (fileExtension.startsWith(".")) {
      fileExtension = fileExtension.slice(1);
    }
    if (!fileExtension || !allowedFileExtensions.includes(fileExtension)) {
      Flogger.log("Attachment not in allowed file extensions", attachment.filename);
      return false;
    }
    return true;
  }
  async function cacheMessageImages(message) {
    try {
      for (const attachment of message.attachments) {
        const fileExtension = getFileExtension(attachment.filename ?? attachment.url) ?? attachment?.content_type?.split("/")?.[1] ?? ".png";
        if (!isAttachmentGoodToCache(attachment, fileExtension)) {
          Flogger.log("skipping", attachment.filename);
          continue;
        }
        attachment.oldUrl = attachment.url;
        attachment.oldProxyUrl = attachment.proxy_url;
        if (attachment?.content_type?.includes(";")) {
          attachment.proxy_url = attachment.url;
        } else {
          attachment.url = attachment.proxy_url;
          attachment.proxy_url = attachment.url;
        }
        attachment.fileExtension = fileExtension;
        const path = await downloadAttachment(attachment);
        if (!path) {
          Flogger.error("Failed to cache attachment", attachment);
          continue;
        }
        attachment.path = path;
      }
    } catch (error) {
      Flogger.error("Error caching message images:", error);
    }
  }
  async function deleteMessageImages(message) {
    for (let i = 0; i < message.attachments.length; i++) {
      const attachment = message.attachments[i];
      await deleteImage(attachment.id);
    }
  }
  var getAttachmentBlobUrl = memoize(async (attachment) => {
    const imageData = await getImage(attachment.id, attachment.fileExtension);
    if (!imageData) return null;
    const blob = new Blob([imageData]);
    const resUrl = URL.createObjectURL(blob);
    return resUrl;
  });

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/db.ts
  var DBMessageStatus = /* @__PURE__ */ ((DBMessageStatus2) => {
    DBMessageStatus2["DELETED"] = "DELETED";
    DBMessageStatus2["EDITED"] = "EDITED";
    DBMessageStatus2["GHOST_PINGED"] = "GHOST_PINGED";
    return DBMessageStatus2;
  })(DBMessageStatus || {});
  var db;
  var cachedMessages = /* @__PURE__ */ new Map();
  async function cacheRecords(records) {
    for (const r of records) {
      cacheRecord(r);
      for (const att of r.message.attachments) {
        const blobUrl = await getAttachmentBlobUrl(att);
        if (blobUrl) {
          att.url = blobUrl + "#";
          att.proxy_url = blobUrl + "#";
        }
      }
    }
    return records;
  }
  async function cacheRecord(record) {
    if (!record) return record;
    stripTransientRenderState(record.message);
    cachedMessages.set(record.message_id, record.message);
    return record;
  }
  async function initIDB() {
    if (db) return;
    db = await openDB(DB_NAME, DB_VERSION, {
      upgrade(db2) {
        const messageStore = db2.createObjectStore("messages", { keyPath: "message_id" });
        messageStore.createIndex("by_channel_id", "channel_id");
        messageStore.createIndex("by_status", "status");
        messageStore.createIndex("by_timestamp", "message.timestamp");
        messageStore.createIndex("by_timestamp_and_message_id", ["channel_id", "message.timestamp"]);
      }
    });
  }
  initIDB();
  async function hasMessageIDB(message_id) {
    return cachedMessages.has(message_id) || await db.count("messages", message_id) > 0;
  }
  async function countMessagesIDB() {
    return db.count("messages");
  }
  async function countMessagesByStatusIDB(status) {
    return db.countFromIndex("messages", "by_status", status);
  }
  async function getAllMessagesIDB() {
    return cacheRecords(await db.getAll("messages"));
  }
  async function getMessagesForChannelIDB(channel_id) {
    return cacheRecords(await db.getAllFromIndex("messages", "by_channel_id", channel_id));
  }
  async function getMessageIDB(message_id) {
    return cacheRecord(await db.get("messages", message_id));
  }
  async function getMessagesByStatusIDB(status) {
    return cacheRecords(await db.getAllFromIndex("messages", "by_status", status));
  }
  async function getOldestMessagesIDB(limit) {
    return cacheRecords(await db.getAllFromIndex("messages", "by_timestamp", void 0, limit));
  }
  async function* iterateAllMessagesIDB(batchSize = 100) {
    let lastId;
    while (true) {
      const batch2 = [];
      const tx = db.transaction("messages");
      const range = lastId ? IDBKeyRange.lowerBound(lastId, true) : void 0;
      let cursor = await tx.store.openCursor(range);
      while (cursor && batch2.length < batchSize) {
        batch2.push(cursor.value);
        cursor = await cursor.continue();
      }
      if (batch2.length === 0) break;
      lastId = batch2[batch2.length - 1].message_id;
      yield await cacheRecords(batch2);
      if (batch2.length < batchSize) break;
    }
  }
  async function getOlderThanTimestampIDB(timestamp) {
    const tx = db.transaction("messages", "readonly");
    const { store: store3 } = tx;
    const index = store3.index("by_timestamp");
    const cursor = await index.openCursor(IDBKeyRange.upperBound(timestamp));
    if (!cursor) {
      return [];
    }
    const messages = [];
    for await (const c of cursor) {
      messages.push(c.value);
    }
    return cacheRecords(messages);
  }
  async function getOlderThanTimestampForGuildsIDB(timestamp, currentChannelId, preserveCurrentChannel) {
    const allOldMessages = await getOlderThanTimestampIDB(timestamp);
    return allOldMessages.filter((record) => {
      const { message } = record;
      const channel = ChannelStore.getChannel(message.channel_id);
      const isGuildMessage = channel?.guild_id != null;
      const isCurrentChannel = preserveCurrentChannel && currentChannelId && message.channel_id === currentChannelId;
      return isGuildMessage && !isCurrentChannel;
    });
  }
  async function getDateStortedMessagesByStatusIDB(newest, limit, status) {
    const tx = db.transaction("messages", "readonly");
    const { store: store3 } = tx;
    const index = store3.index("by_status");
    const direction = newest ? "prev" : "next";
    const cursor = await index.openCursor(IDBKeyRange.only(status), direction);
    if (!cursor) {
      console.log("No messages found");
      return [];
    }
    const messages = [];
    for await (const c of cursor) {
      messages.push(c.value);
      if (messages.length >= limit) break;
    }
    return cacheRecords(messages);
  }
  async function getMessagesByChannelAndAfterTimestampIDB(channel_id, start) {
    const tx = db.transaction("messages", "readonly");
    const { store: store3 } = tx;
    const index = store3.index("by_timestamp_and_message_id");
    const cursor = await index.openCursor(IDBKeyRange.bound([channel_id, start], [channel_id, "\uFFFF"]));
    if (!cursor) {
      console.log("No messages found in range");
      return [];
    }
    const messages = [];
    for await (const c of cursor) {
      messages.push(c.value);
    }
    return cacheRecords(messages);
  }
  async function addMessageIDB(message, status) {
    stripTransientRenderState(message);
    if (!db) await initIDB();
    await db.put("messages", {
      channel_id: message.channel_id,
      message_id: message.id,
      status,
      message
    });
    cachedMessages.set(message.id, message);
  }
  async function addMessagesBulkIDB(messages, status) {
    messages.forEach(stripTransientRenderState);
    const tx = db.transaction("messages", "readwrite");
    const { store: store3 } = tx;
    await Promise.all([
      ...messages.map((message) => store3.add({
        channel_id: message.channel_id,
        message_id: message.id,
        status: status ?? getMessageStatus(message),
        message
      })),
      tx.done
    ]);
    messages.forEach((message) => cachedMessages.set(message.id, message));
  }
  async function deleteMessageIDB(message_id) {
    await db.delete("messages", message_id);
    cachedMessages.delete(message_id);
  }
  async function deleteMessagesBulkIDB(message_ids) {
    const tx = db.transaction("messages", "readwrite");
    const { store: store3 } = tx;
    await Promise.all([...message_ids.map((id) => store3.delete(id)), tx.done]);
    message_ids.forEach((id) => cachedMessages.delete(id));
  }
  async function clearMessagesIDB(toast = true) {
    cachedMessages.clear();
    const deleted = await new Promise((resolve) => {
      db.close();
      db = void 0;
      const req = indexedDB.deleteDatabase(DB_NAME);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    });
    await initIDB();
    if (!deleted) await clearMessagesChunkedIDB();
    cachedMessages.clear();
    if (!toast) return;
    showToast({ text: "Cleared message log database and cache." });
  }
  async function clearMessagesChunkedIDB() {
    const CLEAR_BATCH_SIZE = 5e3;
    while (true) {
      const tx = db.transaction("messages", "readwrite", { durability: "relaxed" });
      const { store: store3 } = tx;
      const keys2 = await store3.getAllKeys(void 0, CLEAR_BATCH_SIZE);
      if (keys2.length === 0) {
        await tx.done;
        break;
      }
      const range = IDBKeyRange.bound(keys2[0], keys2[keys2.length - 1]);
      await Promise.all([store3.delete(range), tx.done]);
    }
  }

  // bridge-stub:@streamparser/json/jsonparser.js::Equicord/src/equicordplugins/messageLoggerEnhanced/utils/settingsUtils.ts
  var settingsUtils_default = stub("@streamparser/json/jsonparser.js");

  // bridge-stub:native-file-system-adapter::Equicord/src/equicordplugins/messageLoggerEnhanced/utils/settingsUtils.ts
  var settingsUtils_default2 = stub("native-file-system-adapter");
  var showSaveFilePicker = stub("native-file-system-adapter.showSaveFilePicker");

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/settingsUtils.ts
  async function importLogs() {
    try {
      let count = 0;
      const batchSize = 50;
      let batch2 = [];
      let cleared = false;
      for await (const logItems of iterateLogItems()) {
        if (!cleared) {
          await clearLogs(false);
          cleared = true;
        }
        const items = logItems.flat();
        for (const item of items) {
          const { message } = item;
          if (!message || !message.id || !message.channel_id || !message.timestamp) continue;
          batch2.push(message);
          if (batch2.length >= batchSize) {
            await addMessagesBulkIDB(batch2);
            count += batch2.length;
            batch2 = [];
          }
        }
      }
      if (batch2.length > 0) {
        await addMessagesBulkIDB(batch2);
        count += batch2.length;
      }
      if (count === 0) {
        showToast({ text: "No messages found in log file", variant: "critical" });
        return;
      }
      showToast({ text: `Successfully imported ${count} logs`, variant: "success" });
    } catch (e) {
      console.error(e);
      showToast({ text: "Error importing logs. Check the console for more information", variant: "critical" });
    }
  }
  async function exportLogs() {
    const filename = "message-logger-logs-idb.json";
    try {
      if (true) {
        const streamId = await Native.startNativeLogExport(filename);
        await Native.writeNativeLogChunk(streamId, '{\n  "messages": [\n');
        let first = true;
        for await (const record of iterateAllMessagesIDB()) {
          const prefix = first ? "" : ",\n";
          first = false;
          const chunk = prefix + "    " + JSON.stringify(record);
          await Native.writeNativeLogChunk(streamId, chunk);
        }
        await Native.writeNativeLogChunk(streamId, "\n  ]\n}");
        await Native.finishNativeLogExport(streamId);
        showToast({ text: "Successfully exported logs", variant: "success" });
        return;
      }
      if (false) {
        const handle = await showSaveFilePicker2({
          suggestedName: filename,
          types: [{
            description: "JSON File",
            accept: { "application/json": [".json"] }
          }]
        });
        const writable = await handle.createWritable();
        const writer = writable.getWriter();
        const encoder = new TextEncoder();
        await writer.write(encoder.encode('{\n  "messages": [\n'));
        let first = true;
        let count = 0;
        for await (const records of iterateAllMessagesIDB()) {
          const prefix = first ? "" : ",\n";
          first = false;
          const chunk = prefix + "    " + JSON.stringify(records);
          await writer.write(encoder.encode(chunk));
          count++;
        }
        await writer.write(encoder.encode("\n  ]\n}"));
        await writer.close();
        showToast({ text: `Successfully exported ${count} logs`, variant: "success" });
      }
    } catch (e) {
      console.error(e);
      showToast({ text: "Error exporting logs. Check the console for more information", variant: "critical" });
    }
  }
  async function* parseJsonStream(readChunk) {
    const parser = new settingsUtils_default({
      paths: ["$.messages.*"],
      keepStack: false
    });
    const queue = [];
    let error = null;
    parser.onValue = ({ value }) => {
      queue.push(value);
    };
    parser.onError = (err) => {
      error = err;
    };
    try {
      while (true) {
        if (error) throw error;
        while (queue.length > 0) {
          yield queue.shift();
        }
        const chunk = await readChunk();
        if (chunk === null) break;
        parser.write(chunk);
      }
    } catch (e) {
      throw e;
    } finally {
      if (!parser.isEnded)
        parser.end();
    }
    if (error) throw error;
    while (queue.length > 0) {
      yield queue.shift();
    }
  }
  async function* iterateLogItems() {
    if (false) {
      const file = await chooseFileWeb(".json");
      if (!file) throw new Error("No file selected");
      const stream = file.stream();
      const reader = stream.getReader();
      const decoder = new TextDecoder();
      yield* parseJsonStream(async () => {
        const { done, value } = await reader.read();
        if (done) return null;
        return decoder.decode(value, { stream: true });
      });
    } else {
      const settings2 = await Native.getSettings();
      const fileId = await Native.startNativeLogImport(settings2.logsDir);
      try {
        yield* parseJsonStream(async () => {
          return await Native.readNativeLogChunk(fileId);
        });
      } finally {
        await Native.closeNativeLogImport(fileId);
      }
    }
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/parseQuery.ts
  var validIdSearchTypes = ["server", "guild", "channel", "in", "user", "from", "message", "has", "before", "after", "around", "near", "during"];
  var parseQuery = memoize((query = "") => {
    let trimmedQuery = query.trim();
    if (!trimmedQuery) {
      return query;
    }
    let negate = false;
    if (trimmedQuery.startsWith("!")) {
      negate = true;
      trimmedQuery = trimmedQuery.substring(trimmedQuery.length, 1);
    }
    const [filter] = trimmedQuery.split(" ", 2);
    if (!filter) {
      return query;
    }
    const [type, id] = filter.split(":");
    if (!type || !id || !validIdSearchTypes.includes(type)) {
      return query;
    }
    return {
      key: type,
      value: id,
      negate
    };
  });
  var tokenizeQuery = (query) => {
    const parts = query.split(" ").map(parseQuery);
    const queries = parts.filter((p) => typeof p !== "string");
    const rest2 = parts.filter((p) => typeof p === "string");
    return { queries, rest: rest2 };
  };
  var linkRegex = /[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)/;
  var doesMatch = (type, value, message) => {
    switch (type) {
      case "in":
      case "channel":
        const channel = ChannelStore.getChannel(message.channel_id);
        if (!channel)
          return message.channel_id === value;
        const { name, id } = channel;
        return id === value || name.toLowerCase().includes(value.toLowerCase());
      case "message":
        return message.id === value;
      case "from":
      case "user":
        return message.author.id === value || message.author?.username?.toLowerCase().includes(value.toLowerCase()) || message.author?.globalName?.toLowerCase()?.includes(value.toLowerCase());
      case "guild":
      case "server": {
        const guildId = message.guildId ?? getGuildIdByChannel(message.channel_id);
        if (!guildId) return false;
        const guild = GuildStore.getGuild(guildId);
        if (!guild)
          return guildId === value;
        return guild.id === value || guild.name.toLowerCase().includes(value.toLowerCase());
      }
      case "before":
        return new Date(message.timestamp) < new Date(value);
      case "after":
        return new Date(message.timestamp) > new Date(value);
      case "around":
      case "near":
      case "during":
        return Math.abs(new Date(message.timestamp)?.getTime() - new Date(value)?.getTime()) < 1e3 * 60 * 60 * 24;
      case "has": {
        switch (value) {
          case "attachment":
            return message.attachments.length > 0;
          case "image":
            return message.attachments.some((a) => a?.content_type?.startsWith("image")) || message.embeds.some((e) => e.image || e.thumbnail);
          case "video":
            return message.attachments.some((a) => a?.content_type?.startsWith("video")) || message.embeds.some((e) => e.video);
          case "embed":
            return message.embeds.length > 0;
          case "link":
            return message.content.match(linkRegex);
          default:
            return false;
        }
      }
      default:
        return false;
    }
  };

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/components/hooks.ts
  function useDebouncedValue(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState2(value);
    useEffect2(() => {
      const handler2 = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);
      return () => {
        clearTimeout(handler2);
      };
    }, [value, delay]);
    return debouncedValue;
  }
  function useMessages(query, currentTab, sortNewest, numDisplayedMessages) {
    const [pending, setPending] = useState2(true);
    const [messages, setMessages] = useState2([]);
    const [statusTotal, setStatusTotal] = useState2(0);
    const [total, setTotal] = useState2(0);
    const [resetCounter, setResetCounter] = useState2(0);
    const debouncedQuery = useDebouncedValue(query, 300);
    useEffect2(() => {
      countMessagesIDB().then((x) => setTotal(x));
    }, [pending]);
    useEffect2(() => {
      setPending(true);
      let isMounted = true;
      const loadMessages = async () => {
        const status = getStatus(currentTab);
        if (debouncedQuery === "") {
          const [messages2, statusTotal2] = await Promise.all([
            getDateStortedMessagesByStatusIDB(sortNewest, numDisplayedMessages, status),
            countMessagesByStatusIDB(status)
          ]);
          if (isMounted) {
            setMessages(messages2);
            setStatusTotal(statusTotal2);
            setPending(false);
          }
        } else {
          const allMessages = await getDateStortedMessagesByStatusIDB(sortNewest, Number.MAX_SAFE_INTEGER, status);
          const { queries, rest: rest2 } = tokenizeQuery(debouncedQuery);
          const filteredMessages = allMessages.filter((record) => {
            for (const query2 of queries) {
              const matching = doesMatch(query2.key, query2.value, record.message);
              if (query2.negate ? matching : !matching) {
                return false;
              }
            }
            return rest2.every(
              (r) => record.message.content.toLowerCase().includes(r.toLowerCase())
            );
          });
          if (isMounted) {
            setMessages(filteredMessages);
            setStatusTotal(Number.MAX_SAFE_INTEGER);
            setPending(false);
          }
        }
      };
      loadMessages();
      return () => {
        isMounted = false;
      };
    }, [debouncedQuery, sortNewest, numDisplayedMessages, currentTab, resetCounter]);
    return { messages, statusTotal, total, pending, reset: () => setResetCounter((c) => c + 1) };
  }
  function getStatus(currentTab) {
    switch (currentTab) {
      case "Deleted" /* DELETED */:
        return "DELETED" /* DELETED */;
      case "Edited" /* EDITED */:
        return "EDITED" /* EDITED */;
      default:
        return "GHOST_PINGED" /* GHOST_PINGED */;
    }
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsModal.tsx
  var PrivateChannelRecord = findByCodeLazy(".is_message_request_timestamp,");
  var MessagePreview = LazyComponent(() => find((m) => m?.type?.toString().includes("previewLinkTarget:") && !m?.type?.toString().includes("HAS_THREAD")));
  function LogsModal({ modalProps, initalQuery }) {
    const [currentTab, setCurrentTab] = useState2("Deleted" /* DELETED */);
    const [queryEh, setQuery] = useState2(initalQuery ?? "");
    const [sortNewest, setSortNewest] = useState2(settings.store.sortNewest);
    const [numDisplayedMessages, setNumDisplayedMessages] = useState2(settings.store.messagesToDisplayAtOnceInLogs);
    const contentRef = useRef2(null);
    const { messages, total, statusTotal, pending, reset } = useMessages(queryEh, currentTab, sortNewest, numDisplayedMessages);
    return /* @__PURE__ */ __h(
      Modal,
      {
        ...modalProps,
        size: "lg",
        title: /* @__PURE__ */ __h("div", { className: cl("modal") }, /* @__PURE__ */ __h(
          TabBar,
          {
            type: "top",
            look: "brand",
            className: cl("modal-tab-bar"),
            selectedItem: currentTab,
            onItemSelect: (e) => {
              setCurrentTab(e);
              setNumDisplayedMessages(settings.store.messagesToDisplayAtOnceInLogs);
              contentRef.current?.firstElementChild?.scrollTo(0, 0);
            }
          },
          /* @__PURE__ */ __h(
            TabBar.Item,
            {
              className: cl("modal-tab-bar-item"),
              id: "Deleted" /* DELETED */
            },
            "Deleted"
          ),
          /* @__PURE__ */ __h(
            TabBar.Item,
            {
              className: cl("modal-tab-bar-item"),
              id: "Edited" /* EDITED */
            },
            "Edited"
          ),
          /* @__PURE__ */ __h(
            TabBar.Item,
            {
              className: cl("modal-tab-bar-item"),
              id: "Ghost Pinged" /* GHOST_PING */
            },
            "Ghost Pinged"
          )
        ), /* @__PURE__ */ __h("div", { className: cl("modal-filter") }, /* @__PURE__ */ __h(TextInput, { value: queryEh, onChange: (e) => setQuery(e), placeholder: "Filter Messages" }))),
        actions: [
          {
            text: `Sort ${sortNewest ? "Oldest First" : "Newest First"}`,
            variant: "secondary",
            onClick: () => {
              setSortNewest((e) => {
                const val = !e;
                settings.store.sortNewest = val;
                return val;
              });
              contentRef.current?.firstElementChild?.scrollTo(0, 0);
            }
          },
          {
            text: "Clear Visible Logs",
            variant: "critical-secondary",
            disabled: messages?.length === 0,
            onClick: () => Alerts.show({
              title: "Clear Logs",
              body: `Are you sure you want to clear ${messages.length} logs`,
              confirmText: "Clear",
              confirmVariant: "critical-primary",
              cancelText: "Cancel",
              onConfirm: async () => {
                await deleteMessagesBulkIDB(messages.map((e) => e.message_id));
                reset();
              }
            })
          },
          {
            text: "Clear All Logs",
            variant: "critical-primary",
            onClick: () => Alerts.show({
              title: "Clear Logs",
              body: "Are you sure you want to clear all the logs",
              confirmText: "Clear",
              confirmVariant: "critical-primary",
              cancelText: "Cancel",
              onConfirm: async () => {
                await clearLogs();
                reset();
              }
            })
          }
        ]
      },
      /* @__PURE__ */ __h("div", { style: { opacity: modalProps.transitionState === 1 ? "1" : "0" }, className: `${cl("modal-content-container")} ${cl("modal-root")}`, ref: contentRef }, modalProps.transitionState === 1 && /* @__PURE__ */ __h("div", null, pending && /* @__PURE__ */ __h(LoadingLogs, { tab: currentTab }), !pending && messages != null && total === 0 && /* @__PURE__ */ __h(
        EmptyLogs,
        {
          hasQuery: queryEh.length !== 0,
          reset
        }
      ), !pending && messages != null && /* @__PURE__ */ __h(
        LogsContentMemo,
        {
          visibleMessages: messages,
          canLoadMore: messages.length < statusTotal && messages.length >= settings.store.messagesToDisplayAtOnceInLogs,
          tab: currentTab,
          sortNewest,
          reset,
          handleLoadMore: () => setNumDisplayedMessages((e) => e + settings.store.messagesToDisplayAtOnceInLogs)
        }
      )))
    );
  }
  function LogsContent({ visibleMessages, canLoadMore, sortNewest, tab, reset, handleLoadMore }) {
    if (visibleMessages.length === 0)
      return /* @__PURE__ */ __h(NoResults, { tab });
    return /* @__PURE__ */ __h("div", { className: cl("modal-content-inner") }, visibleMessages.map(({ message }, i) => /* @__PURE__ */ __h(
      LMessage,
      {
        key: message.id,
        log: { message },
        reset,
        isGroupStart: isGroupStart(message, visibleMessages[i - 1]?.message, sortNewest)
      }
    )), canLoadMore && /* @__PURE__ */ __h(
      Button,
      {
        style: { marginTop: "1rem", width: "100%" },
        size: "small",
        onClick: () => handleLoadMore()
      },
      "Load More"
    ));
  }
  var LogsContentMemo = LazyComponent(() => LogsContent);
  function NoResults({ tab }) {
    const generateSuggestedTabs = (tab2) => {
      switch (tab2) {
        case "Deleted" /* DELETED */:
          return { nextTab: "Edited" /* EDITED */, lastTab: "Ghost Pinged" /* GHOST_PING */ };
        case "Edited" /* EDITED */:
          return { nextTab: "Ghost Pinged" /* GHOST_PING */, lastTab: "Deleted" /* DELETED */ };
        case "Ghost Pinged" /* GHOST_PING */:
          return { nextTab: "Deleted" /* DELETED */, lastTab: "Edited" /* EDITED */ };
        default:
          return { nextTab: "", lastTab: "" };
      }
    };
    const { nextTab, lastTab } = generateSuggestedTabs(tab);
    return /* @__PURE__ */ __h("div", { className: cl("modal-empty-logs", "modal-content-inner"), style: { textAlign: "center" } }, /* @__PURE__ */ __h(Text, { size: "lg" }, "No results in ", /* @__PURE__ */ __h("b", null, tab), "."), /* @__PURE__ */ __h(Text, { size: "lg", style: { marginTop: "0.2rem" } }, "Maybe try ", /* @__PURE__ */ __h("b", null, nextTab), " or ", /* @__PURE__ */ __h("b", null, lastTab)));
  }
  function EmptyLogs({ hasQuery, reset: forceUpdate }) {
    return /* @__PURE__ */ __h("div", { className: cl("modal-empty-logs", "modal-content-inner"), style: { textAlign: "center" } }, /* @__PURE__ */ __h(Flex, { flexDirection: "column", style: { position: "relative" } }, /* @__PURE__ */ __h(Text, { size: "lg" }, "Empty eh"), !hasQuery && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Tooltip, { text: "ML Enhanced now stores logs in indexeddb. You need to import your old logs from the logs directory. Importing wont overwrite existing logs" }, ({ onMouseEnter, onMouseLeave }) => /* @__PURE__ */ __h(
      "div",
      {
        className: cl("modal-info-icon"),
        onMouseEnter,
        onMouseLeave
      },
      /* @__PURE__ */ __h(InfoIcon, null)
    )), /* @__PURE__ */ __h(Button, { onClick: () => importLogs().then(() => forceUpdate()) }, "Import Logs"))));
  }
  function LoadingLogs({ tab }) {
    return /* @__PURE__ */ __h("div", { className: cl("modal-empty-logs", "modal-content-inner"), style: { textAlign: "center" } }, /* @__PURE__ */ __h(Flex, { flexDirection: "column", style: { position: "relative" } }, /* @__PURE__ */ __h(Text, { size: "lg" }, "Loading ", tab, " Logs...")));
  }
  function LMessage({ log, isGroupStart: isGroupStart2, reset }) {
    const message = useMemo2(() => messageJsonToMessageClass(log), [log]);
    if (!message) return null;
    const channel = ChannelStore.getChannel(message?.channel_id);
    const guild = GuildStore.getGuild(channel?.guild_id);
    return /* @__PURE__ */ __h(
      "div",
      {
        onContextMenu: (e) => {
          ContextMenuApi.openContextMenu(
            e,
            () => /* @__PURE__ */ __h(
              Menu.Menu,
              {
                navId: "message-logger",
                onClose: () => FluxDispatcher.dispatch({ type: "CONTEXT_MENU_CLOSE" }),
                "aria-label": "Message Logger"
              },
              /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "jump-to-message",
                  id: "jump-to-message",
                  label: "Jump To Message",
                  action: () => {
                    NavigationRouter.transitionTo(`/channels/${ChannelStore.getChannel(message.channel_id)?.guild_id ?? "@me"}/${message.channel_id}${message.id ? "/" + message.id : ""}`);
                    closeAllModals();
                  }
                }
              ),
              /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "open-user-profile",
                  id: "open-user-profile",
                  label: "Open user profile",
                  action: () => {
                    closeAllModals();
                    openUserProfile(message.author.id);
                  }
                }
              ),
              /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "copy-content",
                  id: "copy-content",
                  label: "Copy Content",
                  action: () => copyWithToast(message.content)
                }
              ),
              /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "copy-user-id",
                  id: "copy-user-id",
                  label: "Copy User ID",
                  action: () => copyWithToast(message.author.id)
                }
              ),
              /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "copy-message-id",
                  id: "copy-message-id",
                  label: "Copy Message ID",
                  action: () => copyWithToast(message.id)
                }
              ),
              /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "copy-channel-id",
                  id: "copy-channel-id",
                  label: "Copy Channel ID",
                  action: () => copyWithToast(message.channel_id)
                }
              ),
              log.message.guildId != null && /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "copy-server-id",
                  id: "copy-server-id",
                  label: "Copy Server ID",
                  action: () => copyWithToast(log.message.guildId)
                }
              ),
              /* @__PURE__ */ __h(
                Menu.MenuItem,
                {
                  key: "delete-log",
                  id: "delete-log",
                  label: "Delete Log",
                  color: "danger",
                  action: () => deleteMessageIDB(log.message.id).then(() => reset())
                }
              )
            )
          );
        }
      },
      /* @__PURE__ */ __h(
        MessagePreview,
        {
          className: `${cl("modal-msg-preview")} ${message.deleted ? "messagelogger-deleted" : ""}`,
          author: message.author,
          message,
          channel: ChannelStore.getChannel(message.channel_id) || new PrivateChannelRecord({ id: "" }),
          compact: false,
          isGroupStart: isGroupStart2,
          hideSimpleEmbedContent: false
        }
      ),
      settings.store.ShowWhereMessageIsFrom && channel?.isDM() && message?.author && /* @__PURE__ */ __h("span", { className: `${cl("modal-from")} ${message.deleted ? cl("modal-from-deleted") : cl("modal-from-edited")}` }, "From ", message.author.username, "'s DMs"),
      settings.store.ShowWhereMessageIsFrom && channel?.isGroupDM() && channel?.name && /* @__PURE__ */ __h("span", { className: `${cl("modal-from")} ${message.deleted ? cl("modal-from-deleted") : cl("modal-from-edited")}` }, "From ", channel.name, " Group DM"),
      settings.store.ShowWhereMessageIsFrom && !channel?.isDM() && !channel?.isGroupDM() && channel?.name && guild?.name && /* @__PURE__ */ __h("span", { className: `${cl("modal-from")} ${message.deleted ? cl("modal-from-deleted") : cl("modal-from-edited")}` }, "From ", channel.name, " in ", guild.name)
    );
  }
  var openLogModal = (initalQuery) => openModal((modalProps) => /* @__PURE__ */ __h(LogsModal, { modalProps, initalQuery }));
  function isGroupStart(currentMessage, previousMessage, sortNewest) {
    if (!currentMessage || !previousMessage) return true;
    if (currentMessage.id === previousMessage.id) return true;
    const [newestMessage, oldestMessage] = sortNewest ? [previousMessage, currentMessage] : [currentMessage, previousMessage];
    if (newestMessage.author.id !== oldestMessage.author.id) return true;
    const timeDifferenceInMinutes = Math.abs(
      (new Date(newestMessage.timestamp)?.getTime() - new Date(oldestMessage.timestamp)?.getTime()) / (1e3 * 60)
    );
    return timeDifferenceInMinutes >= 5;
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/components/LogsButton.tsx
  function OpenLogsButton() {
    return /* @__PURE__ */ __h(
      HeaderBarButton,
      {
        className: cl("toolbox-btn"),
        onClick: () => openLogModal(),
        tooltip: "Open Logs",
        icon: LogsIcon2
      }
    );
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/LoggedMessageManager.ts
  var LoggedMessageManager_exports = {};
  __export(LoggedMessageManager_exports, {
    addMessage: () => addMessage
  });
  var lastCleanupTime = 0;
  var CLEANUP_COOLDOWN = 60 * 1e3;
  var addMessage = async (message, status, currentChannelId) => {
    if (settings.store.saveImages && status === "DELETED" /* DELETED */)
      await cacheMessageImages(message);
    const finalMessage = cleanupMessage(message);
    await addMessageIDB(finalMessage, status);
    if (settings.store.timeBasedCleanupMinutes > 0) {
      const now = Date.now();
      if (now - lastCleanupTime > CLEANUP_COOLDOWN) {
        lastCleanupTime = now;
        const cutoffTime = new Date(now - settings.store.timeBasedCleanupMinutes * 60 * 1e3).toISOString();
        const oldGuildMessages = await getOlderThanTimestampForGuildsIDB(cutoffTime, currentChannelId, settings.store.preserveCurrentChannel);
        if (oldGuildMessages.length > 0) {
          Flogger.info(`Deleting ${oldGuildMessages.length} old server messages older than ${settings.store.timeBasedCleanupMinutes} minutes`);
          await deleteMessagesBulkIDB(oldGuildMessages.map((m) => m.message_id));
        }
      }
    }
    if (settings.store.messageLimit > 0) {
      const currentMessageCount = await db.count("messages");
      if (currentMessageCount > settings.store.messageLimit) {
        const messagesToDelete = currentMessageCount - settings.store.messageLimit;
        if (messagesToDelete <= 0 || messagesToDelete >= settings.store.messageLimit) return;
        const oldestMessages = await getOldestMessagesIDB(messagesToDelete);
        Flogger.info(`Deleting ${messagesToDelete} oldest messages`);
        await deleteMessagesBulkIDB(oldestMessages.map((m) => m.message_id));
      }
    }
  };

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/messageLoggerEnhanced/settings.tsx
  var settings_default = stub("@components/Button");
  var Button2 = stub("@components/Button.Button");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/messageLoggerEnhanced/settings.tsx
  var settings_default2 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/messageLoggerEnhanced/components/ClearLogsButton.tsx
  var ClearLogsButton_default = stub("@components/Button");
  var Button3 = stub("@components/Button.Button");

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/components/ClearLogsButton.tsx
  function ClearLogsButton({ label = "Clear Logs", onCleared }) {
    const [loading, setLoading] = useState2(false);
    return /* @__PURE__ */ __h(
      Button3,
      {
        disabled: loading,
        variant: "dangerPrimary",
        onClick: () => Alerts.show({
          title: "Clear Logs",
          body: "Are you sure you want to clear all logs?",
          // @ts-ignore
          confirmVariant: "critical-primary",
          confirmText: "Clear",
          cancelText: "Cancel",
          onConfirm: async () => {
            setLoading(true);
            try {
              await clearMessagesIDB();
              onCleared?.();
              showToast({ text: "Cleared Logs", variant: "success" });
            } catch (err) {
              Flogger.error("Failed to clear logs", err);
              showToast({ text: "Failed to clear logs", variant: "critical" });
            } finally {
              setLoading(false);
            }
          }
        })
      },
      loading ? "Clearing Logs..." : label
    );
  }

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/messageLoggerEnhanced/components/FolderSelectInput.tsx
  var FolderSelectInput_default = stub("@components/Button");
  var Button4 = stub("@components/Button.Button");

  // bridge-stub:@components/Heading::Equicord/src/equicordplugins/messageLoggerEnhanced/components/FolderSelectInput.tsx
  var FolderSelectInput_default2 = stub("@components/Heading");
  var Heading = stub("@components/Heading.Heading");

  // bridge-shim:@utils/discord::Equicord/src/equicordplugins/messageLoggerEnhanced/components/FolderSelectInput.tsx
  var copyWithToast2 = stub("@utils/discord.copyWithToast");

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/components/FolderSelectInput.tsx
  var inputClasses = findCssClassesLazy("input", "inputWrapper", "editable");
  function createDirSelector(settingKey, successMessage) {
    return function DirSelector({ option }) {
      if (false) return null;
      return /* @__PURE__ */ __h("section", null, /* @__PURE__ */ __h(Heading, { tag: "h5" }, option.description), /* @__PURE__ */ __h(
        SelectFolderInput,
        {
          settingsKey: settingKey,
          successMessage
        }
      ));
    };
  }
  var ImageCacheDir = createDirSelector("imageCacheDir", "Successfully updated Image Cache Dir");
  var LogsDir = createDirSelector("logsDir", "Successfully updated Logs Dir");
  function SelectFolderInput({ settingsKey, successMessage }) {
    const path = settings.store[settingsKey];
    function getDirName(path2) {
      const parts = path2.split("\\").length > 1 ? path2.split("\\") : path2.split("/");
      return parts.slice(parts.length - 2, parts.length).join("\\");
    }
    async function onFolderSelect() {
      try {
        const res = await Native.chooseDir(settingsKey);
        settings.store[settingsKey] = res;
        return showToast({ text: successMessage, variant: "success" });
      } catch (err) {
        showToast({ text: "Failed to update directory", variant: "critical" });
      }
    }
    return /* @__PURE__ */ __h("div", { className: classes(cl("folder-upload-container"), inputClasses.input) }, /* @__PURE__ */ __h("div", { onClick: () => copyWithToast2(path), className: cl("folder-upload-input") }, path == null || path === DEFAULT_IMAGE_CACHE_DIR ? "Choose Folder" : getDirName(path)), /* @__PURE__ */ __h(
      Button4,
      {
        className: cl("folder-upload-button"),
        size: "small",
        onClick: onFolderSelect
      },
      "Browse"
    ));
  }

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/list.ts
  var blockedExts = [
    "com",
    "exe",
    "dll",
    "ocx",
    "ps1",
    "ps1xml",
    "ps2",
    "ps2xml",
    "psc1",
    "psc2",
    "msh",
    "msh1",
    "msh2",
    "mshxml",
    "msh1xml",
    "msh2xml",
    "js",
    "jse",
    "vbs",
    "vb",
    "vbe",
    "cmd",
    "bat",
    "hta",
    "inf",
    "reg",
    "pif",
    "scr",
    "cpl",
    "scf",
    "msc",
    "pol",
    "hlp",
    "chm",
    "ws",
    "wsf",
    "wsc",
    "wsh",
    "jar",
    "z",
    "bz2",
    "cab",
    "tar",
    "ace",
    "msi",
    "msp",
    "mst",
    "msu",
    "ppkg",
    "bak",
    "tmp",
    "ost",
    "pst",
    "pkg",
    "iso",
    "img",
    "vhd",
    "vhdx",
    "application",
    "lock",
    "lck",
    "sln",
    "cs",
    "csproj",
    "resx",
    "config",
    "resources",
    "pdb",
    "manifest",
    "doc",
    "dot",
    "wbk",
    "xls",
    "xlt",
    "xlm",
    "xla",
    "ppt",
    "pot",
    "pps",
    "ade",
    "adp",
    "mdb",
    "cdb",
    "mda",
    "mdn",
    "mdt",
    "mdf",
    "mde",
    "ldb",
    "wps",
    "xlsb",
    "xlam",
    "xll",
    "xlw",
    "ppam"
  ];

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/settings.tsx
  function ImportLogsButton() {
    const [loading, setLoading] = useState2(false);
    return /* @__PURE__ */ __h(
      Button2,
      {
        disabled: loading,
        onClick: async () => {
          setLoading(true);
          try {
            await importLogs();
          } finally {
            setLoading(false);
          }
        }
      },
      loading ? "Importing..." : "Import Logs"
    );
  }
  function ExportLogsButton() {
    const [loading, setLoading] = useState2(false);
    return /* @__PURE__ */ __h(
      Button2,
      {
        disabled: loading,
        onClick: async () => {
          setLoading(true);
          try {
            await exportLogs();
          } finally {
            setLoading(false);
          }
        }
      },
      loading ? "Exporting..." : "Export Logs"
    );
  }
  var settings = definePluginSettings({
    saveMessages: {
      default: true,
      type: OptionType.BOOLEAN,
      description: "Whether to save the deleted and edited messages."
    },
    saveImages: {
      type: OptionType.BOOLEAN,
      description: "Save deleted attachments.",
      default: false
    },
    sortNewest: {
      default: true,
      type: OptionType.BOOLEAN,
      description: "Sort logs by newest."
    },
    cacheMessagesFromServers: {
      default: false,
      type: OptionType.BOOLEAN,
      description: "Usually message logger only logs from whitelisted ids and dms, enabling this would mean it would log messages from all servers as well. Note that this may cause the cache to exceed its limit, resulting in some messages being missed. If you are in a lot of servers, this may significantly increase the chances of messages being logged, which can result in a large message record and the inclusion of irrelevant messages."
    },
    ignoreBots: {
      type: OptionType.BOOLEAN,
      description: "Whether to ignore messages by bots",
      default: false,
      onChange() {
        Settings.plugins.MessageLogger.ignoreBots = false;
      }
    },
    ignoreWebhooks: {
      type: OptionType.BOOLEAN,
      description: "Whether to ignore messages by webhooks",
      default: false
    },
    ignoreSelf: {
      type: OptionType.BOOLEAN,
      description: "Whether to ignore messages by yourself",
      default: false,
      onChange() {
        Settings.plugins.MessageLogger.ignoreSelf = false;
      }
    },
    ignoreMutedGuilds: {
      default: false,
      type: OptionType.BOOLEAN,
      description: "Messages in muted guilds will not be logged. Whitelisted users/channels in muted guilds will still be logged."
    },
    ignoreMutedCategories: {
      default: false,
      type: OptionType.BOOLEAN,
      description: "Messages in channels belonging to muted categories will not be logged. Whitelisted users/channels in muted guilds will still be logged."
    },
    ignoreMutedChannels: {
      default: false,
      type: OptionType.BOOLEAN,
      description: "Messages in muted channels will not be logged. Whitelisted users/channels in muted guilds will still be logged."
    },
    alwaysLogDirectMessages: {
      default: true,
      type: OptionType.BOOLEAN,
      description: "Always log DMs"
    },
    alwaysLogCurrentChannel: {
      default: true,
      type: OptionType.BOOLEAN,
      description: "Always log current selected channel. Blacklisted channels/users will still be ignored."
    },
    permanentlyRemoveLogByDefault: {
      default: false,
      type: OptionType.BOOLEAN,
      description: "Vencord's base MessageLogger remove log button wiil delete logs permanently"
    },
    hideMessageFromMessageLoggers: {
      default: false,
      type: OptionType.BOOLEAN,
      description: "When enabled, a context menu button will be added to messages to allow you to delete messages without them being logged by other loggers. Might not be safe, use at your own risk."
    },
    ShowLogsButton: {
      default: true,
      type: OptionType.BOOLEAN,
      description: "Toggle to whenever show the toolbox or not",
      restartNeeded: true
    },
    ShowWhereMessageIsFrom: {
      default: false,
      type: OptionType.BOOLEAN,
      description: "Show message channel/author name and server name"
    },
    messagesToDisplayAtOnceInLogs: {
      default: 100,
      type: OptionType.NUMBER,
      description: "Number of messages to display at once in logs & number of messages to load when loading more messages in logs."
    },
    hideMessageFromMessageLoggersDeletedMessage: {
      default: "redacted eh",
      type: OptionType.STRING,
      description: "The message content to replace the message with when using the hide message from message loggers feature."
    },
    messageLimit: {
      default: 200,
      type: OptionType.NUMBER,
      description: "Maximum number of messages to save. Older messages are deleted when the limit is reached. 0 means there is no limit"
    },
    attachmentSizeLimitInMegabytes: {
      default: 12,
      type: OptionType.NUMBER,
      description: "Maximum size of an attachment in megabytes to save. Attachments larger than this size will not be saved."
    },
    attachmentFileExtensions: {
      default: "png,jpg,jpeg,gif,webp,mp4,webm,mp3,ogg,wav",
      type: OptionType.STRING,
      description: "Comma separated list of file extensions to save. Attachments with file extensions not in this list will not be saved.",
      onChange: (value) => {
        let processedValue = "";
        if (value) {
          const exts = value.split(",").map((ext) => ext.trim().toLowerCase());
          const invalid = exts.filter((ext) => blockedExts.includes(ext));
          if (invalid.length > 0) {
            console.warn("Rejected invalid file extensions:", invalid);
            processedValue = exts.filter((ext) => !blockedExts.includes(ext)).join(",");
          } else {
            processedValue = exts.join(",");
          }
        }
        Native.updateAllowedExtensions(processedValue).catch((err) => {
          console.error("Failed to sync attachment extensions natively:", err);
        });
        return processedValue;
      }
    },
    cacheLimit: {
      default: 1e3,
      type: OptionType.NUMBER,
      description: "Maximum number of messages to store in the cache. Older messages are deleted when the limit is reached. This helps reduce memory usage and improve performance. 0 means there is no limit"
    },
    timeBasedCleanupMinutes: {
      default: 0,
      type: OptionType.NUMBER,
      description: "Automatically remove messages from servers that are older than this many minutes. Set to 0 to disable time-based cleanup."
    },
    preserveCurrentChannel: {
      default: true,
      type: OptionType.BOOLEAN,
      description: "When enabled, messages in your currently selected channel are not affected by time-based cleanup."
    },
    whitelistedIds: {
      default: "",
      type: OptionType.STRING,
      description: "Server, channel, or user IDs to always show in message log."
    },
    blacklistedIds: {
      default: "",
      type: OptionType.STRING,
      description: "Server, channel, or user IDs to never show in message log."
    },
    imageCacheDir: {
      type: OptionType.COMPONENT,
      description: "Select saved images directory",
      component: settings_default2.wrap(ImageCacheDir)
    },
    logsDir: {
      type: OptionType.COMPONENT,
      description: "Select logs directory",
      component: settings_default2.wrap(LogsDir)
    },
    importLogs: {
      type: OptionType.COMPONENT,
      description: "Import Logs From File",
      component: ImportLogsButton
    },
    exportLogs: {
      type: OptionType.COMPONENT,
      description: "Export Logs From IndexedDB",
      component: ExportLogsButton
    },
    clearLogsOnRestart: {
      type: OptionType.BOOLEAN,
      description: "Clear logs when Discord restarts.",
      default: false,
      restartNeeded: true
    },
    openLogs: {
      type: OptionType.COMPONENT,
      description: "Open Logs",
      component: () => /* @__PURE__ */ __h(Button2, { onClick: () => openLogModal() }, "Open Logs")
    },
    openImageCacheFolder: {
      type: OptionType.COMPONENT,
      description: "Opens the image cache directory",
      component: () => /* @__PURE__ */ __h(
        Button2,
        {
          disabled: settings.store.imageCacheDir == null || settings.store.imageCacheDir === DEFAULT_IMAGE_CACHE_DIR,
          onClick: () => Native.showItemInFolder()
        },
        "Open Image Cache Folder"
      )
    },
    clearLogs: {
      type: OptionType.COMPONENT,
      description: "Clear Logs",
      component: () => /* @__PURE__ */ __h(ClearLogsButton, null)
    }
  });

  // shims/api-contextmenu.js
  var addContextMenuPatch = (navId, patch) => {
    for (const id of [].concat(navId)) bridgeContextMenu(id, patch);
  };
  var removeContextMenuPatch = () => {
  };

  // bridge-stub:@api/MessageUpdater::Equicord/src/equicordplugins/messageLoggerEnhanced/utils/contextMenu.tsx
  var contextMenu_default = stub("@api/MessageUpdater");
  var updateMessage = stub("@api/MessageUpdater.updateMessage");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/messageLoggerEnhanced/utils/contextMenu.tsx
  var SortedGuildStore = stub("@webpack/common.SortedGuildStore");

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/contextMenu.tsx
  var idFunctions = {
    Folder: (props) => props?.folderId && SortedGuildStore.getGuildFolders().find((f) => f?.folderId === props.folderId)?.guildIds,
    Server: (props) => props?.guild?.id,
    User: (props) => props?.message?.author?.id || props?.user?.id,
    Channel: (props) => props.message?.channel_id || props.channel?.id
  };
  function renderListOption(listType, IdType, props) {
    const rawId = idFunctions[IdType](props);
    if (!rawId) return null;
    const ids = Array.isArray(rawId) ? rawId : [rawId];
    const isBlocked = ids.every((id) => settings.store[listType].includes(id));
    const oppositeListType = listType === "blacklistedIds" ? "whitelistedIds" : "blacklistedIds";
    const isOppositeBlocked = ids.some((id) => settings.store[oppositeListType].includes(id));
    const list2 = listType === "blacklistedIds" ? "Blacklist" : "Whitelist";
    const addToList = () => ids.forEach((id) => addToXAndRemoveFromOpposite(listType, id));
    const removeFromList = () => ids.forEach((id) => removeFromX(listType, id));
    return /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: `${listType}-${IdType}-${ids[0]}`,
        label: isOppositeBlocked ? `Move ${IdType} to ${list2}` : isBlocked ? `Remove ${IdType} From ${list2}` : `${list2} ${IdType}`,
        action: isBlocked ? removeFromList : addToList
      }
    );
  }
  function renderOpenLogs(idType, props) {
    const id = idFunctions[idType](props);
    if (!id || Array.isArray(id)) return null;
    return /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: `open-logs-for-${idType.toLowerCase()}`,
        label: `Open Logs For ${idType}`,
        action: () => openLogModal(`${idType.toLowerCase()}:${id}`)
      }
    );
  }
  var removeMessageAction = async (props) => {
    try {
      await deleteMessageIDB(props.message.id);
      if (props.message.deleted) {
        FluxDispatcher.dispatch({
          type: "MESSAGE_DELETE",
          channelId: props.message.channel_id,
          id: props.message.id,
          mlDeleted: true
        });
      } else {
        updateMessage(props.message.channel_id, props.message.id, { editHistory: [] });
      }
    } catch (e) {
      console.error("Failed to remove message", e);
      showToast({ text: "Failed to remove message. Check console for details.", variant: "critical" });
    }
  };
  var contextMenuPath = (children, props) => {
    if (!props) return;
    if (!children.some((child) => child?.props?.id === "message-logger")) {
      if (settings.store.permanentlyRemoveLogByDefault) {
        const mlRemoveHistory = children.find((c) => c?.props?.id === "ml-remove-history");
        if (mlRemoveHistory) {
          mlRemoveHistory.props.action = () => removeMessageAction(props);
        }
      }
      children.push(
        /* @__PURE__ */ __h(Menu.MenuSeparator, null),
        /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            id: "message-logger",
            label: "Message Logger"
          },
          /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "open-logs",
              label: "Open Logs",
              action: () => openLogModal()
            }
          ),
          Object.keys(idFunctions).map((IdType) => renderOpenLogs(IdType, props)),
          /* @__PURE__ */ __h(Menu.MenuSeparator, null),
          Object.keys(idFunctions).map((IdType) => /* @__PURE__ */ __h(React.Fragment, { key: IdType }, renderListOption("blacklistedIds", IdType, props), renderListOption("whitelistedIds", IdType, props))),
          props.navId === "message" && (props.message?.deleted || props.message?.editHistory?.length > 0) && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Menu.MenuSeparator, null), /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "remove-message",
              label: props.message?.deleted ? "Remove Message (Permanent)" : "Remove Message History (Permanent)",
              color: "danger",
              action: () => removeMessageAction(props)
            }
          )),
          settings.store.hideMessageFromMessageLoggers && props.navId === "message" && props.message?.author?.id === UserStore.getCurrentUser().id && props.message?.deleted === false && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Menu.MenuSeparator, null), /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "hide-from-message-loggers",
              label: "Delete Message (Hide From Message Loggers)",
              color: "danger",
              action: async () => {
                await MessageActions.deleteMessage(props.message.channel_id, props.message.id);
                MessageActions._sendMessage(props.message.channel_id, {
                  "content": settings.store.hideMessageFromMessageLoggersDeletedMessage,
                  "tts": false,
                  "invalidEmojis": [],
                  "validNonShortcutEmojis": []
                }, { nonce: props.message.id });
              }
            }
          ))
        )
      );
    }
  };
  var setupContextMenuPatches = () => {
    addContextMenuPatch("message", contextMenuPath);
    addContextMenuPatch("channel-context", contextMenuPath);
    addContextMenuPatch("user-context", contextMenuPath);
    addContextMenuPatch("guild-context", contextMenuPath);
    addContextMenuPatch("gdm-context", contextMenuPath);
  };
  var removeContextMenuBindings = () => {
    removeContextMenuPatch("message", contextMenuPath);
    removeContextMenuPatch("channel-context", contextMenuPath);
    removeContextMenuPatch("user-context", contextMenuPath);
    removeContextMenuPatch("guild-context", contextMenuPath);
    removeContextMenuPatch("gdm-context", contextMenuPath);
  };

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/utils/LimitedMap.ts
  var LimitedMap = class {
    constructor() {
      __publicField(this, "map", /* @__PURE__ */ new Map());
    }
    set(key, value) {
      if (settings.store.cacheLimit > 0 && this.map.size >= settings.store.cacheLimit) {
        this.map.delete(this.map.keys().next().value);
      }
      this.map.set(key, value);
    }
    get(key) {
      return this.map.get(key);
    }
    clear() {
      this.map.clear();
    }
  };

  // vendor/Equicord/src/equicordplugins/messageLoggerEnhanced/index.tsx
  var Native = getNative();
  var Flogger = new Logger("MessageLoggerEnhanced", "#f26c6c");
  var cacheSentMessages = new LimitedMap();
  var cl = classNameFactory("vc-msg-logger-enhanced-");
  var didClearLogsOnStartup = false;
  var cacheThing = findByPropsLazy("commit", "getOrCreate");
  async function clearLogs(toast = true) {
    await clearMessagesIDB(toast);
    cacheSentMessages.clear();
  }
  var oldGetMessage;
  var handledMessageIds = /* @__PURE__ */ new Set();
  async function messageDeleteHandler(payload) {
    if (payload.mlDeleted) return;
    if (handledMessageIds.has(payload.id)) {
      return;
    }
    try {
      handledMessageIds.add(payload.id);
      let message = oldGetMessage?.(payload.channelId, payload.id);
      if (message == null) {
        const cachedMessage = cacheSentMessages.get(`${payload.channelId},${payload.id}`);
        if (!cachedMessage) return;
        message = { ...cacheSentMessages.get(`${payload.channelId},${payload.id}`), deleted: true };
      }
      const ghostPinged = isGhostPinged(message);
      if (shouldIgnore({
        channelId: message?.channel_id ?? payload.channelId,
        guildId: payload.guildId ?? message.guildId ?? message.guild_id,
        authorId: message?.author?.id,
        bot: message?.bot || message?.author?.bot,
        flags: message?.flags,
        ghostPinged,
        isCachedByUs: message.ourCache,
        webhookId: message?.webhookId
      })) {
        return FluxDispatcher.dispatch({
          type: "MESSAGE_DELETE",
          channelId: payload.channelId,
          id: payload.id,
          mlDeleted: true
        });
      }
      if (message == null || message.channel_id == null || !message.deleted) return;
      if (payload.isBulk)
        return message;
      const currentChannelId = SelectedChannelStore.getChannelId();
      await addMessage(message, ghostPinged ? "GHOST_PINGED" /* GHOST_PINGED */ : "DELETED" /* DELETED */, currentChannelId);
    } finally {
      handledMessageIds.delete(payload.id);
    }
  }
  async function messageDeleteBulkHandler({ channelId, guildId, ids }) {
    const messages = [];
    for (const id of ids) {
      const msg = await messageDeleteHandler({ type: "MESSAGE_DELETE", channelId, guildId, id, isBulk: true });
      if (msg) messages.push(msg);
    }
    await addMessagesBulkIDB(messages);
    if (messages.length > 0 && settings.store.timeBasedCleanupMinutes > 0) {
      const currentChannelId = SelectedChannelStore.getChannelId();
      const cutoffTime = new Date(Date.now() - settings.store.timeBasedCleanupMinutes * 60 * 1e3).toISOString();
      const oldGuildMessages = await getOlderThanTimestampForGuildsIDB(cutoffTime, currentChannelId, settings.store.preserveCurrentChannel);
      if (oldGuildMessages.length > 0) {
        Flogger.info(`Deleting ${oldGuildMessages.length} old server messages older than ${settings.store.timeBasedCleanupMinutes} minutes (bulk cleanup)`);
        await deleteMessagesBulkIDB(oldGuildMessages.map((m) => m.message_id));
      }
    }
  }
  async function messageUpdateHandler(payload) {
    const cachedMessage = cacheSentMessages.get(`${payload.message.channel_id},${payload.message.id}`);
    if (shouldIgnore({
      channelId: payload.message?.channel_id,
      guildId: payload.guildId ?? payload.guild_id,
      authorId: payload.message?.author?.id,
      bot: payload.message?.author?.bot,
      flags: payload.message?.flags,
      ghostPinged: isGhostPinged(payload.message),
      isCachedByUs: cachedMessage?.ourCache ?? false
    })) {
      const cache = cacheThing.getOrCreate(payload.message.channel_id);
      const message2 = cache.get(payload.message.id);
      if (message2) {
        message2.editHistory = [];
        cacheThing.commit(cache);
      }
      return;
    }
    let message = oldGetMessage?.(payload.message.channel_id, payload.message.id);
    if (message == null) {
      if (cachedMessage != null && payload.message.content != null && cachedMessage.content !== payload.message.content) {
        message = {
          ...cachedMessage,
          content: payload.message.content,
          editHistory: [
            ...cachedMessage.editHistory ?? [],
            {
              content: cachedMessage.content,
              timestamp: (/* @__PURE__ */ new Date()).toISOString()
            }
          ]
        };
        cacheSentMessages.set(`${payload.message.channel_id},${payload.message.id}`, message);
      }
    }
    if (message == null || message.channel_id == null || message.editHistory == null || message.editHistory.length === 0) return;
    const currentChannelId = SelectedChannelStore.getChannelId();
    await addMessage(message, "EDITED" /* EDITED */, currentChannelId);
  }
  function messageCreateHandler(payload) {
    if (!settings.store.cacheMessagesFromServers && payload.guildId != null) {
      const ids = [payload.channelId, payload.message?.author?.id, payload.guildId];
      const isWhitelisted = settings.store.whitelistedIds.split(",").some((e) => ids.includes(e));
      if (!isWhitelisted) {
        return;
      }
    }
    cacheSentMessages.set(`${payload.message.channel_id},${payload.message.id}`, cleanUpCachedMessage(payload.message));
  }
  async function processMessageFetch(response) {
    try {
      if (!response.ok) {
        Flogger.error("Failed to fetch messages", response);
        return;
      }
      if (!Array.isArray(response.body)) {
        Flogger.error("Failed to fetch messages: response body is not an array", response);
        return;
      }
      if (response.body.length === 0) return;
      const firstMessage = response.body[response.body.length - 1];
      const messages = await getMessagesByChannelAndAfterTimestampIDB(firstMessage.channel_id, firstMessage.timestamp);
      if (!messages.length) return;
      const deletedMessages = messages.filter(
        (m) => m.status === "DELETED" /* DELETED */ || m.status === "GHOST_PINGED" /* GHOST_PINGED */
      );
      for (const recivedMessage of response.body) {
        const record = messages.find((m) => m.message_id === recivedMessage.id);
        if (record == null) continue;
        if (record.message.editHistory && record.message.editHistory.length > 0) {
          recivedMessage.editHistory = record.message.editHistory;
        }
      }
      const fetchUser = (id) => UserStore.getUser(id) || response.body.find((e) => e.author.id === id);
      for (let i = 0, len = messages.length; i < len; i++) {
        const record = messages[i];
        if (!record) continue;
        const { message } = record;
        for (let j = 0, len2 = message.mentions.length; j < len2; j++) {
          const user = message.mentions[j];
          const cachedUser = fetchUser(user.id || user);
          if (cachedUser) message.mentions[j] = cleanupUserObject(cachedUser);
        }
        const author = fetchUser(message.author.id);
        if (!author) continue;
        message.author = cleanupUserObject(author);
      }
      response.body.extra = deletedMessages.map((m) => m.message);
    } catch (e) {
      Flogger.error("Failed to fetch messages", e);
    }
  }
  var messageLoggerEnhanced_default2 = utils_types_default({
    name: "MessageLoggerEnhanced",
    authors: [Devs.Aria, EquicordDevs.keircn],
    description: "Improves MessageLogger with edited message history, ghost ping detection and more",
    tags: ["Chat", "Servers"],
    dependencies: ["MessageLogger", "HeaderBarAPI"],
    patches: [
      {
        find: "_tryFetchMessagesCached",
        replacement: [
          {
            match: /(?<=\.get\({url.+?then\()(\i)=>\(/,
            replace: "async $1=>(await $self.processMessageFetch($1),"
          },
          {
            match: /(?<=type:"LOAD_MESSAGES_SUCCESS",.{1,100})messages:(\i)/,
            replace: "get messages() {return $self.coolReAddDeletedMessages($1, this);}"
          }
        ]
      },
      {
        find: ".PREMIUM_REFERRAL&&(",
        replacement: {
          match: /deleted:\i\.deleted, editHistory:\i\.editHistory,/,
          replace: "deleted:$self.getDeleted(...arguments), editHistory:$self.getEdited(...arguments),"
        }
      },
      // fix vidoes failing because there are no thumbnails
      {
        find: ".handleImageLoad)",
        replacement: {
          match: /(componentDidMount\(\){)(.{1,150}===(.+?)\.LOADING)/,
          replace: "$1if(this.props?.src?.startsWith('blob:') && this.props?.item?.type === 'VIDEO')return this.setState({readyState: $3.READY});$2"
        }
      },
      // dont fetch messages for channels in modal
      {
        find: "Using PollReferenceMessageContext without",
        replacement: {
          match: /(?:\i\.)?\i\.(?:default\.)?focusMessage\(/,
          replace: "!(arguments[0]?.message?.deleted || arguments[0]?.message?.editHistory?.length > 0) && $&"
        }
      },
      // only check for expired attachments if the message is not deleted
      {
        find: ".ATTACHMENTS_REFRESH_URLS,",
        replacement: {
          match: /\i\.attachments\.some\(\i\)\|\|\i\.embeds\.some/,
          replace: "!arguments[0].deleted && $&"
        }
      }
    ],
    settings,
    toolboxActions: {
      "Message Logger"() {
        openLogModal();
      }
    },
    headerBarButton: {
      icon: LogsIcon,
      render() {
        if (!settings.store.ShowLogsButton) return null;
        return OpenLogsButton();
      }
    },
    processMessageFetch,
    openLogModal,
    doesMatch,
    reAddDeletedMessages,
    LoggedMessageManager: LoggedMessageManager_exports,
    ImageManager: ImageManager_exports,
    imageUtils: saveImage_exports,
    idb: db_exports,
    coolReAddDeletedMessages: (messages, payload) => {
      try {
        if (messages.extra)
          reAddDeletedMessages(messages, messages.extra, !payload.hasMoreAfter && !payload.isBefore, !payload.hasMoreBefore && !payload.isAfter);
      } catch (e) {
        Flogger.error("Failed to re-add deleted messages", e);
      } finally {
        return messages;
      }
    },
    isDeletedMessage: (id) => cacheSentMessages.get(id)?.deleted ?? false,
    getDeleted(m1, m2) {
      const deleted = m2?.deleted;
      if (deleted == null && m1?.deleted != null) return m1.deleted;
      return deleted;
    },
    getEdited(m1, m2) {
      return m2?.editHistory ?? m1?.editHistory?.map(mapTimestamp) ?? [];
    },
    flux: {
      "MESSAGE_DELETE": messageDeleteHandler,
      "MESSAGE_DELETE_BULK": messageDeleteBulkHandler,
      "MESSAGE_UPDATE": messageUpdateHandler,
      "MESSAGE_CREATE": messageCreateHandler
    },
    async start() {
      this.oldGetMessage = oldGetMessage = MessageStore.getMessage;
      MessageStore.getMessage = (channelId, messageId) => {
        const MLMessage = cachedMessages.get(messageId);
        if (!MLMessage)
          return this.oldGetMessage(channelId, messageId);
        if (MLMessage.deleted)
          return messageJsonToMessageClass({ message: MLMessage });
        const latestMessage = this.oldGetMessage(channelId, messageId);
        return messageJsonToMessageClass({
          message: {
            ...MLMessage,
            ...latestMessage ?? {}
          }
        });
      };
      Native.init();
      if (settings.store.clearLogsOnRestart && !didClearLogsOnStartup) {
        try {
          await clearLogs(false);
          didClearLogsOnStartup = true;
        } catch (e) {
          Flogger.error("Failed to clear logs on restart", e);
        }
      }
      const { imageCacheDir, logsDir, attachmentFileExtensions } = await Native.getSettings();
      settings.store.imageCacheDir = imageCacheDir;
      settings.store.logsDir = logsDir;
      settings.store.attachmentFileExtensions = attachmentFileExtensions ?? "none";
      setupContextMenuPatches();
    },
    stop() {
      removeContextMenuBindings();
      MessageStore.getMessage = this.oldGetMessage;
    }
  });

  // bridge-entry:entry
  startPlugin(messageLoggerEnhanced_default2, "messages".split(" "));
})();
