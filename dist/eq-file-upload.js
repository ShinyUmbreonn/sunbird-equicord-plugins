// @description Upload files to hosting services like Zipline, Nest, S3, and WebDAV (Equicord FileUpload, some features missing)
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
    useSyncExternalStore: (_s, get) => get(),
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
  var attr = (k) => k === "className" ? "class" : /^(viewBox|preserveAspectRatio|gradientUnits|gradientTransform|patternUnits|clipPathUnits|maskUnits)$/.test(k) ? k : k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
  var markup = (n) => {
    if (!isElement(n)) return typeof n === "string" ? n.replace(/[<>&]/g, "") : "";
    if (typeof n.type !== "string") return n.props.children.map(markup).join("");
    const props = Object.entries(n.props).filter(([k, v]) => k !== "children" && k !== "style" && ["string", "number"].includes(typeof v)).map(([k, v]) => ` ${attr(k)}="${String(v).replace(/"/g, "&quot;")}"`).join("");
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
  var setImmediate = (fn, ...a) => setTimeout(fn, 0, ...a);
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
        for (const [k, v] of init instanceof _URLSearchParams ? init._l : Array.isArray(init) ? init : Object.entries(init)) this._l.push([String(k), String(v)]);
      }
    }
    get(k) {
      return this._l.find((p) => p[0] === k)?.[1] ?? null;
    }
    getAll(k) {
      return this._l.filter((p) => p[0] === k).map((p) => p[1]);
    }
    has(k) {
      return this._l.some((p) => p[0] === k);
    }
    set(k, v) {
      const i = this._l.findIndex((p) => p[0] === k);
      if (i < 0) this._l.push([k, String(v)]);
      else {
        this._l[i][1] = String(v);
        this._l = this._l.filter((p, j) => p[0] !== k || j === i);
      }
    }
    append(k, v) {
      this._l.push([k, String(v)]);
    }
    delete(k) {
      this._l = this._l.filter((p) => p[0] !== k);
    }
    forEach(fn) {
      for (const [k, v] of this._l) fn(v, k, this);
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
      return this._l.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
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
  var AbortController = class {
    constructor() {
      this.signal = { aborted: false, addEventListener() {
      }, removeEventListener() {
      } };
    }
    abort() {
      this.signal.aborted = true;
    }
  };
  var navigator = { userAgent: "Mozilla/5.0 (Phoenix) Sunbird", language: "en-US", languages: ["en-US"], platform: String(P.platform), hardwareConcurrency: 4, onLine: true, clipboard: { writeText: async (t) => P.ui.copy(String(t)) } };
  var location = { href: "https://discord.com/app", host: "discord.com", hostname: "discord.com", origin: "https://discord.com", pathname: "/app", search: "", hash: "", reload() {
  }, assign() {
  } };
  var document = stub("document");
  var localStorage = { getItem: (k) => P.storage.get(`ls:${k}`) ?? null, setItem: (k, v) => P.storage.set(`ls:${k}`, String(v)), removeItem: (k) => P.storage.delete(`ls:${k}`) };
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
    get(_, k) {
      if (k === "native") return { openExternal: (u) => {
        try {
          P.ui.openUrl?.(u);
        } catch (e) {
          P.log.warn("openExternal:", e.message);
        }
      }, getVersions: () => ({}) };
      if (k === "pluginHelpers") return new Proxy({}, { get: () => new Proxy({}, { get: (_2, fn) => async () => {
        throw new Error(`native helper ${String(fn)} isn't available on Phoenix`);
      } }) });
      return stub(`VencordNative.${String(k)}`);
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
  var window = new Proxy(win, { get: (t, k) => k in t ? t[k] : g[k], set: (t, k, v) => {
    t[k] = v;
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
  var pick = (...keys) => keys.map((k) => `json_extract(${J}, '$.${k}') AS ${k}`).join(", ");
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
      const set = (g2) => {
        if (g2?.id) state.guilds.set(g2.id, vcGuild({ ...g2.properties ?? {}, ...g2 }));
      };
      on("guildCreate", set);
      on("guildUpdate", (g2) => set({ ...g2, roles: g2.roles ?? state.guilds.get(g2.id)?.roleList }));
      on("guildDelete", (g2) => {
        if (!g2.unavailable) state.guilds.delete(g2.id);
      });
      const rows = await sql(`SELECT k AS id, json_extract(${J}, '$.properties') AS properties, json_extract(${J}, '$.roles') AS roles, json_extract(${J}, '$.member_count') AS member_count, json_extract(${J}, '$.joined_at_ms') AS joined_at_ms FROM guilds`);
      for (const g2 of rows ?? []) if (!state.guilds.has(g2.id)) set({ ...g2, properties: void 0, ...parse(g2.properties) ?? {}, id: g2.id, roles: g2.roles });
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
    for (const k of needs) want(k);
    quiet(() => P2.onAccountSwitch?.(() => {
      state.me = null;
      lastChannel = null;
      for (const m of [state.relationships, state.members]) m.clear();
      refresh();
      if (wanted.delete("relationships")) want("relationships");
    }));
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
      get: (t, k) => typeof k === "symbol" ? t[k] : watch(t[k], touched),
      set: (t, k, x) => {
        t[k] = x;
        touched();
        return true;
      },
      deleteProperty: (t, k) => {
        delete t[k];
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
      get: (_, k) => typeof k === "string" ? read(k) : void 0,
      set: (_, k, v) => {
        if (typeof k === "string") write(k, v);
        return true;
      },
      has: (_, k) => k in def,
      ownKeys: () => Object.keys(def),
      getOwnPropertyDescriptor: (_, k) => k in def ? { enumerable: true, configurable: true, value: read(k) } : void 0
    });
    const settings2 = { def, store: store3, plain: store3, use: () => store3, pluginName: "", onChange() {
    }, withPrivateSettings: () => settings2, get: (k) => read(k), set: (k, v) => write(k, v) };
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
    for (const [k, v] of Object.entries(p)) o[k.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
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
    const track = (o, prefix) => o && typeof o === "object" ? new Proxy(o, { get(t, k, r) {
      const v = Reflect.get(t, k, r);
      if (v === void 0 && typeof k === "string" && !(k in t)) missing.add(prefix + k);
      return v;
    } }) : o;
    const rows = [];
    withDryState(() => {
      for (const v of variants) {
        const tracked = { ...v };
        for (const k of ["message", "msg", "user", "channel", "guild"]) if (tracked[k]) tracked[k] = track(tracked[k], `${k}.`);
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
    for (const k of ["toolboxActions", "userProfileBadge", "renderChatBarButton", "managedStyle"]) if (def[k]) skip(k);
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

  // shims/api-contextmenu.js
  function findGroupChildrenByChildId(id, children) {
    const walk = (list2) => {
      if (!Array.isArray(list2)) return null;
      for (const c of list2) {
        if (isElement(c) && c.props?.id === id) return list2;
        const inner = isElement(c) ? walk([].concat(c.props?.children ?? [])) : null;
        if (inner) return inner;
      }
      return null;
    };
    return walk(children) ?? children;
  }

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/fileUpload/index.tsx
  var fileUpload_default = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/fileUpload/index.tsx
  var fileUpload_default2 = stub("@components/Icons");
  var OpenExternalIcon = stub("@components/Icons.OpenExternalIcon");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k) => dev(String(k)) });
  var EquicordDevs = Devs;
  var utils_constants_default = stub("constants");

  // shims/utils-css.js
  var classNameFactory = (prefix = "") => (...args) => {
    const out = [];
    for (const a of args) {
      if (!a) continue;
      if (typeof a === "string") out.push(prefix + a);
      else if (typeof a === "object") {
        for (const [k, v] of Object.entries(a)) if (v) out.push(prefix + k);
      }
    }
    return out.join(" ");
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
    get: (t, k) => (NEEDS[name] && want(NEEDS[name]), k in t ? t[k] : typeof k === "symbol" || k === "then" ? void 0 : stub(`${name}.${String(k)}`))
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
  var GuildStore = /* @__PURE__ */ store("GuildStore", {
    getGuild: (id) => state.guilds.get(id),
    getGuilds: () => Object.fromEntries(state.guilds),
    getGuildsArray: () => [...state.guilds.values()],
    getGuildIds: () => [...state.guilds.keys()],
    getGuildCount: () => state.guilds.size,
    getRoles: (id) => state.guilds.get(id)?.roles ?? {},
    getRole: (g2, r) => state.guilds.get(g2)?.roles[r]
  });
  var PermissionStore = /* @__PURE__ */ store("PermissionStore", { can: () => true, canWithPartialContext: () => true, getChannelPermissions: () => 0n, getGuildPermissions: () => 0n });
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
  var Constants = { Endpoints: new Proxy(E, { get: (t, k) => t[k] ?? ((...a) => `/${String(k).toLowerCase()}/${a.join("/")}`) }), ChannelTypes: { GUILD_TEXT: 0, DM: 1, GUILD_VOICE: 2, GROUP_DM: 3, GUILD_CATEGORY: 4, GUILD_ANNOUNCEMENT: 5, ANNOUNCEMENT_THREAD: 10, PUBLIC_THREAD: 11, PRIVATE_THREAD: 12, GUILD_STAGE_VOICE: 13, GUILD_FORUM: 15 }, MessageFlags: { CROSSPOSTED: 1, IS_CROSSPOST: 2, SUPPRESS_EMBEDS: 4, EPHEMERAL: 64, LOADING: 128, URGENT: 16, SUPPRESS_NOTIFICATIONS: 4096, IS_VOICE_MESSAGE: 8192 }, RelationshipTypes: { NONE: 0, FRIEND: 1, BLOCKED: 2, INCOMING_REQUEST: 3, OUTGOING_REQUEST: 4, IMPLICIT: 5 } };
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
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;
  var TextInput = /* @__PURE__ */ stub("TextInput");
  var TextArea = /* @__PURE__ */ stub("TextArea");
  var Select = /* @__PURE__ */ stub("Select");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/fileUpload/index.tsx
  var DraftType = stub("@webpack/common.DraftType");
  var UploadAttachmentStore = stub("@webpack/common.UploadAttachmentStore");

  // shims/api-settings.js
  var store2 = new Proxy({}, { get: (_, k) => state.settings?.store?.[k], set: (_, k, v) => {
    if (state.settings) state.settings.store[k] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k) => k === "plugins" ? new Proxy({}, { get: () => store2 }) : k === "store" ? store2 : store2[k]
  });
  var SettingsStore = stub("SettingsStore");

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/fileUpload/settings.tsx
  var settings_default = stub("@components/Button");
  var Button = stub("@components/Button.Button");

  // bridge-stub:@components/settings/tabs/plugins/components/Common::Equicord/src/equicordplugins/fileUpload/settings.tsx
  var settings_default2 = stub("@components/settings/tabs/plugins/components/Common");
  var SettingsSection = stub("@components/settings/tabs/plugins/components/Common.SettingsSection");

  // bridge-stub:@components/Switch::Equicord/src/equicordplugins/fileUpload/settings.tsx
  var settings_default3 = stub("@components/Switch");
  var Switch = stub("@components/Switch.Switch");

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

  // vendor/Equicord/src/utils/react.tsx
  function useForceUpdater(withDep) {
    const r = useReducer2((x) => x + 1, 0);
    return withDep ? r : r[1];
  }

  // bridge-shim:@utils/types::Equicord/src/equicordplugins/fileUpload/settings.tsx
  var PluginNative = stub("@utils/types.PluginNative");

  // vendor/Equicord/src/equicordplugins/fileUpload/types.ts
  var ServiceType = /* @__PURE__ */ ((ServiceType3) => {
    ServiceType3["ZIPLINE"] = "zipline";
    ServiceType3["NEST"] = "nest";
    ServiceType3["EZHOST"] = "ezhost";
    ServiceType3["ENCRYPTINGHOST"] = "encryptinghost";
    ServiceType3["S3"] = "s3";
    ServiceType3["CATBOX"] = "catbox";
    ServiceType3["ZEROX0"] = "0x0";
    ServiceType3["LITTERBOX"] = "litterbox";
    ServiceType3["SHAREX"] = "sharex";
    ServiceType3["GOFILE"] = "gofile";
    ServiceType3["TMPFILES"] = "tmpfiles";
    ServiceType3["BUZZHEAVIER"] = "buzzheavier";
    ServiceType3["TEMPSH"] = "tempsh";
    ServiceType3["FILEBIN"] = "filebin";
    ServiceType3["PIXELVAULT"] = "pixelvault";
    ServiceType3["PIXELDRAIN"] = "pixeldrain";
    ServiceType3["WEBDAV"] = "webdav";
    return ServiceType3;
  })(ServiceType || {});
  var serviceLabels = {
    ["zipline" /* ZIPLINE */]: "Zipline",
    ["nest" /* NEST */]: "Nest",
    ["ezhost" /* EZHOST */]: "E-Z Host",
    ["encryptinghost" /* ENCRYPTINGHOST */]: "Encrypting.host",
    ["s3" /* S3 */]: "S3-Compatible",
    ["catbox" /* CATBOX */]: "Catbox",
    ["0x0" /* ZEROX0 */]: "0x0.st",
    ["litterbox" /* LITTERBOX */]: "Litterbox",
    ["sharex" /* SHAREX */]: "ShareX Custom Uploader",
    ["gofile" /* GOFILE */]: "GoFile",
    ["tmpfiles" /* TMPFILES */]: "tmpfiles.org",
    ["buzzheavier" /* BUZZHEAVIER */]: "buzzheavier.com",
    ["tempsh" /* TEMPSH */]: "temp.sh",
    ["filebin" /* FILEBIN */]: "filebin.net",
    ["pixelvault" /* PIXELVAULT */]: "PixelVault",
    ["pixeldrain" /* PIXELDRAIN */]: "PixelDrain",
    ["webdav" /* WEBDAV */]: "WebDAV"
  };
  var fallbackServiceOrder = [
    "zipline" /* ZIPLINE */,
    "ezhost" /* EZHOST */,
    "nest" /* NEST */,
    "encryptinghost" /* ENCRYPTINGHOST */,
    "s3" /* S3 */,
    "catbox" /* CATBOX */,
    "0x0" /* ZEROX0 */,
    "litterbox" /* LITTERBOX */,
    "gofile" /* GOFILE */,
    "tmpfiles" /* TMPFILES */,
    "buzzheavier" /* BUZZHEAVIER */,
    "tempsh" /* TEMPSH */,
    "filebin" /* FILEBIN */,
    "pixelvault" /* PIXELVAULT */,
    "pixeldrain" /* PIXELDRAIN */,
    "webdav" /* WEBDAV */,
    "sharex" /* SHAREX */
  ];

  // vendor/Equicord/src/equicordplugins/fileUpload/utils/sharex.ts
  var JSON_TEMPLATE_REGEX = /\$json:([^$]+)\$|\{json:([^}]+)\}/g;
  var RESPONSE_TEMPLATE_REGEX = /\$response\$|\{response\}/g;
  function parseDestinationTypes(destinationType) {
    if (!destinationType) return [];
    return destinationType.split(",").map((type) => type.trim()).filter(Boolean);
  }
  function getNestedValue(data, path) {
    const normalizedPath = path.replace(/\[(\d+)\]/g, ".$1");
    const segments = normalizedPath.split(".").filter(Boolean);
    let current = data;
    for (const segment of segments) {
      if (!current || typeof current !== "object" || !(segment in current)) {
        return void 0;
      }
      current = current[segment];
    }
    return current;
  }
  function parseShareXConfig(configText) {
    let parsed;
    const normalizedConfigText = configText.replace(/^\uFEFF/, "").trim();
    try {
      parsed = JSON.parse(normalizedConfigText);
    } catch {
      throw new Error("Invalid ShareX JSON");
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("ShareX config must be a JSON object");
    }
    const config = parsed;
    if (!config.RequestURL || typeof config.RequestURL !== "string") {
      throw new Error("ShareX RequestURL is required");
    }
    if (!isSupportedShareXDestination(config)) {
      throw new Error("ShareX DestinationType must include FileUploader or ImageUploader");
    }
    return config;
  }
  function isSupportedShareXDestination(config) {
    const destinationTypes = parseDestinationTypes(config.DestinationType);
    if (destinationTypes.length === 0) {
      return true;
    }
    return destinationTypes.includes("FileUploader") || destinationTypes.includes("ImageUploader");
  }
  function resolveShareXTemplate(template, responseText, responseJson) {
    if (!template) return void 0;
    let output = template.trim();
    if (!output) return void 0;
    output = output.replace(RESPONSE_TEMPLATE_REGEX, responseText);
    output = output.replace(JSON_TEMPLATE_REGEX, (_, pathA, pathB) => {
      const path = pathA || pathB;
      const value = getNestedValue(responseJson, path);
      return value == null ? "" : String(value);
    });
    return output;
  }

  // vendor/Equicord/src/equicordplugins/fileUpload/settings.tsx
  var Native = false ? null : VencordNative.pluginHelpers.FileUpload;
  var defaultFallbackOrder = fallbackServiceOrder.join(",");
  var cl = classNameFactory("vc-file-upload-settings-");
  var serviceOptions = [
    { label: "Zipline", value: "zipline" /* ZIPLINE */, default: true },
    { label: "E-Z Host", value: "ezhost" /* EZHOST */ },
    { label: "Nest", value: "nest" /* NEST */ },
    { label: "Encrypting.host", value: "encryptinghost" /* ENCRYPTINGHOST */ },
    { label: "S3-Compatible", value: "s3" /* S3 */ },
    { label: "Catbox.moe", value: "catbox" /* CATBOX */ },
    ...false ? [] : [{ label: "0x0.st", value: "0x0" /* ZEROX0 */ }],
    { label: "Litterbox", value: "litterbox" /* LITTERBOX */ },
    { label: "GoFile", value: "gofile" /* GOFILE */ },
    { label: "tmpfiles.org", value: "tmpfiles" /* TMPFILES */ },
    { label: "buzzheavier.com", value: "buzzheavier" /* BUZZHEAVIER */ },
    { label: "temp.sh", value: "tempsh" /* TEMPSH */ },
    { label: "filebin.net", value: "filebin" /* FILEBIN */ },
    { label: "PixelVault", value: "pixelvault" /* PIXELVAULT */ },
    { label: "PixelDrain", value: "pixeldrain" /* PIXELDRAIN */ },
    { label: "ShareX Custom Uploader", value: "sharex" /* SHAREX */ },
    { label: "WebDAV (Nextcloud/Owncloud)", value: "webdav" /* WEBDAV */ }
  ];
  var litterboxOptions = [
    { label: "1 hour", value: "1h" },
    { label: "12 hours", value: "12h" },
    { label: "24 hours", value: "24h", default: true },
    { label: "72 hours", value: "72h" }
  ];
  var embedProxyOptions = [
    { label: "CORS Proxy", value: "cors" },
    { label: "discord.nfp.is", value: "nfp", default: true }
  ];
  var encryptingHostUrlStyleOptions = [
    { label: "Query", value: "query", default: true },
    { label: "Param", value: "param" },
    { label: "Fake Link", value: "fakelink" },
    { label: "Embed", value: "embed" }
  ];
  var webdavServerTypeOptions = [
    { label: "Nextcloud", value: "nextcloud", default: true },
    { label: "ownCloud", value: "owncloud" },
    { label: "Generic WebDAV", value: "generic" }
  ];
  var webdavShareTypeOptions = [
    { label: "Share Page", value: "share-page", default: true },
    { label: "Direct Download", value: "direct-download" },
    { label: "Markdown Link", value: "markdown" }
  ];
  var settings = definePluginSettings({
    serviceType: {
      type: OptionType.SELECT,
      description: "Selected uploader service",
      options: serviceOptions,
      hidden: true
    },
    serviceUrl: {
      type: OptionType.STRING,
      description: "Zipline service URL",
      default: "",
      hidden: true
    },
    ziplineToken: {
      type: OptionType.STRING,
      description: "Zipline auth token",
      default: "",
      hidden: true
    },
    ziplineStripExtension: {
      type: OptionType.BOOLEAN,
      description: "Strip file extension",
      default: false,
      hidden: true
    },
    ziplineOriginalName: {
      type: OptionType.BOOLEAN,
      description: "Keep original file name",
      default: false,
      hidden: true
    },
    folderId: {
      type: OptionType.STRING,
      description: "Optional Zipline folder ID",
      default: "",
      hidden: true
    },
    ezHostKey: {
      type: OptionType.STRING,
      description: "E-Z Host API key",
      default: "",
      hidden: true
    },
    nestToken: {
      type: OptionType.STRING,
      description: "Nest API token",
      default: "",
      hidden: true
    },
    encryptingHostKey: {
      type: OptionType.STRING,
      description: "Encrypting.host API key",
      default: "",
      hidden: true
    },
    encryptingHostUrlStyle: {
      type: OptionType.SELECT,
      description: "Encrypting.host URL style",
      options: encryptingHostUrlStyleOptions,
      default: "query",
      hidden: true
    },
    encryptingHostDomains: {
      type: OptionType.STRING,
      description: "Encrypting.host domains JSON list",
      default: '["offensive"]',
      hidden: true
    },
    encryptingHostTitle: {
      type: OptionType.STRING,
      description: "Optional Encrypting.host embed title",
      default: "",
      hidden: true
    },
    encryptingHostColor: {
      type: OptionType.STRING,
      description: "Optional Encrypting.host embed color",
      default: "",
      hidden: true
    },
    encryptingHostFakelink: {
      type: OptionType.STRING,
      description: "Optional Encrypting.host fake link",
      default: "",
      hidden: true
    },
    s3Endpoint: {
      type: OptionType.STRING,
      description: "S3-compatible endpoint URL",
      default: "",
      hidden: true
    },
    s3Bucket: {
      type: OptionType.STRING,
      description: "S3 bucket name",
      default: "",
      hidden: true
    },
    s3Region: {
      type: OptionType.STRING,
      description: "S3 region (use auto for R2)",
      default: "auto",
      hidden: true
    },
    s3AccessKeyId: {
      type: OptionType.STRING,
      description: "S3 access key ID",
      default: "",
      hidden: true
    },
    s3SecretAccessKey: {
      type: OptionType.STRING,
      description: "S3 secret access key",
      default: "",
      hidden: true
    },
    s3SessionToken: {
      type: OptionType.STRING,
      description: "Optional S3 session token",
      default: "",
      hidden: true
    },
    s3PublicUrl: {
      type: OptionType.STRING,
      description: "Optional public base URL",
      default: "",
      hidden: true
    },
    s3Prefix: {
      type: OptionType.STRING,
      description: "Optional S3 object key prefix",
      default: "",
      hidden: true
    },
    s3ForcePathStyle: {
      type: OptionType.BOOLEAN,
      description: "Use path-style S3 URLs",
      default: true,
      hidden: true
    },
    litterboxExpiry: {
      type: OptionType.SELECT,
      description: "Litterbox retention window",
      options: litterboxOptions,
      default: "24h",
      hidden: true
    },
    catboxUserhash: {
      type: OptionType.STRING,
      description: "Catbox userhash for account binding",
      default: "",
      hidden: true
    },
    sharexConfig: {
      type: OptionType.STRING,
      description: "ShareX custom uploader JSON",
      default: "",
      hidden: true
    },
    disableFallbacks: {
      type: OptionType.BOOLEAN,
      description: "Disable fallback upload services",
      default: false,
      hidden: true
    },
    autoSend: {
      type: OptionType.BOOLEAN,
      description: "Insert uploaded URL in chat input",
      default: false,
      hidden: true
    },
    autoFormat: {
      type: OptionType.BOOLEAN,
      description: "Wrap inserted URL in angle brackets",
      default: false,
      hidden: true
    },
    bypassDiscordUpload: {
      type: OptionType.BOOLEAN,
      description: "Bypass Discord uploads and use FileUpload instead.",
      default: true,
      hidden: true
    },
    bypassDiscordUploadOnlyOverLimit: {
      type: OptionType.BOOLEAN,
      description: "Only use FileUpload if the file(s) exceed the file size limit.",
      default: true,
      hidden: true
    },
    customDiscordFileSizeLimitMB: {
      type: OptionType.NUMBER,
      description: "Manual Discord file size limit in MB. 0 means automatic detection.",
      default: 0,
      hidden: true
    },
    gofileToken: {
      type: OptionType.STRING,
      description: "Optional GoFile API token",
      default: "",
      hidden: true
    },
    fallbackOrder: {
      type: OptionType.STRING,
      description: "Fallback uploader order",
      default: defaultFallbackOrder,
      hidden: true
    },
    pixelVaultKey: {
      type: OptionType.STRING,
      description: "PixelVault upload key",
      default: "",
      hidden: true
    },
    pixelDrainKey: {
      type: OptionType.STRING,
      description: "Optional PixelDrain API key",
      default: "",
      hidden: true
    },
    uploadTimeoutMs: {
      type: OptionType.NUMBER,
      description: "Upload timeout in milliseconds",
      default: 3e5,
      hidden: true
    },
    stripQueryParams: {
      type: OptionType.BOOLEAN,
      description: "Strip query params from uploaded URLs",
      default: false,
      hidden: true
    },
    embedProxyEnabled: {
      type: OptionType.BOOLEAN,
      description: "Proxy uploaded video links through an embed helper service.",
      default: false,
      hidden: true
    },
    embedProxyService: {
      type: OptionType.SELECT,
      description: "Embed helper service to wrap uploaded video links.",
      options: embedProxyOptions,
      default: "nfp",
      hidden: true
    },
    corsProxyUrl: {
      type: OptionType.STRING,
      description: "Optional CORS proxy URL used for browser uploads",
      default: "",
      hidden: true
    },
    apngToGif: {
      type: OptionType.BOOLEAN,
      description: "Convert APNG uploads to GIF",
      default: false,
      hidden: true
    },
    preserveOriginalFilename: {
      type: OptionType.BOOLEAN,
      description: "Preserve the original filename when uploading.",
      default: true,
      hidden: true
    },
    autoCopy: {
      type: OptionType.BOOLEAN,
      description: "Auto copy upload URL",
      default: true,
      hidden: true
    },
    autoUploadPastedFiles: {
      type: OptionType.BOOLEAN,
      description: "Automatically upload files from clipboard to image host when pasting in chat input.",
      default: false
    },
    webdavUrl: {
      type: OptionType.STRING,
      description: "WebDAV server URL",
      default: "",
      hidden: true
    },
    webdavUsername: {
      type: OptionType.STRING,
      description: "WebDAV username",
      default: "",
      hidden: true
    },
    webdavPassword: {
      type: OptionType.STRING,
      description: "WebDAV password or app token",
      default: "",
      hidden: true
    },
    webdavDirectory: {
      type: OptionType.STRING,
      description: "Optional subdirectory on the WebDAV server",
      default: "",
      hidden: true
    },
    webdavServerType: {
      type: OptionType.SELECT,
      description: "WebDAV server type",
      options: webdavServerTypeOptions,
      default: "nextcloud",
      hidden: true
    },
    webdavShareType: {
      type: OptionType.SELECT,
      description: "WebDAV share link format",
      options: webdavShareTypeOptions,
      default: "share-page",
      hidden: true
    },
    uploadAllowedFileTypes: {
      type: OptionType.STRING,
      description: "Comma-separated list of allowed file extensions (e.g. png,jpg,gif,mp4). Leave empty to allow all files.",
      default: "",
      hidden: true
    },
    settingsComponent: {
      type: OptionType.COMPONENT,
      description: "Settings",
      component: SettingsComponent
    }
  });
  function SettingTextInput(props) {
    const { description, name, onChange, placeholder, value } = props;
    return /* @__PURE__ */ __h(SettingsSection, { id: name, name, description: description ?? "" }, /* @__PURE__ */ __h(
      TextInput,
      {
        value,
        onChange,
        placeholder
      }
    ));
  }
  function SettingGroup(props) {
    const { children, description, name } = props;
    return /* @__PURE__ */ __h(SettingsSection, { id: name, name, description: description ?? "" }, /* @__PURE__ */ __h("div", { className: cl("group") }, children));
  }
  function SettingSwitch(props) {
    const { checked, description, name, onChange } = props;
    return /* @__PURE__ */ __h(SettingsSection, { id: name, tag: "label", name, description, inlineSetting: true }, /* @__PURE__ */ __h(Switch, { checked, onChange }));
  }
  function ServicePicker(props) {
    const { onChange, value } = props;
    return /* @__PURE__ */ __h("div", { className: cl("service-grid") }, serviceOptions.map((option) => /* @__PURE__ */ __h(
      "button",
      {
        key: option.value,
        type: "button",
        className: cl("service-option"),
        "data-selected": option.value === value,
        onClick: () => onChange(option.value)
      },
      /* @__PURE__ */ __h("span", { className: cl("service-option-label") }, option.label)
    )));
  }
  function FallbackOrderSettings() {
    const update = useForceUpdater();
    const [dragIndex, setDragIndex] = React.useState(null);
    const [order, setOrder] = React.useState(() => {
      const configured = (settings.store.fallbackOrder || defaultFallbackOrder).split(/[\n,]/).map((entry) => entry.trim()).filter((entry) => Object.values(ServiceType).includes(entry));
      return configured.length === fallbackServiceOrder.length && new Set(configured).size === fallbackServiceOrder.length ? configured : fallbackServiceOrder;
    });
    const commitOrder = (nextOrder) => {
      setOrder(nextOrder);
      settings.store.fallbackOrder = nextOrder.join(",");
      update();
    };
    return /* @__PURE__ */ __h(SettingsSection, { id: "fallback-order", name: "Fallback Order", description: "Drag hosts to reorder fallback attempts. The selected host is tried first, then this order is used." }, /* @__PURE__ */ __h("div", { className: cl("fallback-order-list") }, order.map((service, index) => /* @__PURE__ */ __h(
      "div",
      {
        key: service,
        className: cl("fallback-order-item"),
        draggable: true,
        onDragStart: (event) => {
          setDragIndex(index);
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", String(index));
        },
        onDragOver: (event) => event.preventDefault(),
        onDrop: (event) => {
          event.preventDefault();
          const sourceIndex = dragIndex ?? Number(event.dataTransfer.getData("text/plain"));
          if (!Number.isInteger(sourceIndex) || sourceIndex === index || sourceIndex < 0 || sourceIndex >= order.length) {
            setDragIndex(null);
            return;
          }
          const nextOrder = [...order];
          const [moved] = nextOrder.splice(sourceIndex, 1);
          nextOrder.splice(index, 0, moved);
          setDragIndex(null);
          commitOrder(nextOrder);
        },
        onDragEnd: () => setDragIndex(null),
        "data-dragging": dragIndex === index
      },
      /* @__PURE__ */ __h("span", { className: cl("fallback-order-label") }, serviceLabels[service]),
      /* @__PURE__ */ __h("span", { className: cl("fallback-order-handle") }, "Drag")
    ))), /* @__PURE__ */ __h("div", { className: cl("fallback-order-actions") }, /* @__PURE__ */ __h(Button, { size: "small", onClick: () => commitOrder(fallbackServiceOrder) }, "Reset to default")));
  }
  function SettingsComponent() {
    const update = useForceUpdater();
    const sharexFileInputRef = React.useRef(null);
    const { serviceType } = settings.store;
    const validateShareXConfig = () => {
      try {
        parseShareXConfig(settings.store.sharexConfig || "");
        showToast({ text: "ShareX config is valid", variant: "success" });
      } catch (error) {
        const message = error instanceof Error ? error.message : "Invalid ShareX config";
        showToast({ text: message, variant: "critical" });
      }
    };
    const triggerShareXFileUpload = () => {
      sharexFileInputRef.current?.click();
    };
    const handleShareXFileUpload = (event) => {
      const file = event.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = String(e.target?.result || "");
          const parsed = parseShareXConfig(content);
          settings.store.sharexConfig = JSON.stringify(parsed, null, 2);
          update();
          showToast({ text: "Imported ShareX config", variant: "success" });
        } catch (error) {
          const message = error instanceof Error ? error.message : "Failed to import ShareX config";
          showToast({ text: message, variant: "critical" });
        }
      };
      reader.readAsText(file);
      event.target.value = "";
    };
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(SettingsSection, { id: "upload-service", name: "Upload Service", description: "Choose where FileUpload sends new files." }, /* @__PURE__ */ __h(
      ServicePicker,
      {
        value: settings.store.serviceType,
        onChange: (service) => {
          settings.store.serviceType = service;
          update();
        }
      }
    )), serviceType === "zipline" /* ZIPLINE */ && /* @__PURE__ */ __h(SettingGroup, { name: "Zipline", description: "Connection details for your Zipline instance." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Service URL",
        description: "The URL of your Zipline instance",
        value: settings.store.serviceUrl,
        onChange: (v) => settings.store.serviceUrl = v,
        placeholder: "https://your-zipline-instance.com"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Zipline Token",
        description: "Your Zipline API authorization token",
        value: settings.store.ziplineToken,
        onChange: (v) => settings.store.ziplineToken = v,
        placeholder: "Your Zipline API token"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Folder ID",
        description: "Folder ID for uploads (leave empty for no folder)",
        value: settings.store.folderId,
        onChange: (v) => settings.store.folderId = v,
        placeholder: "Leave empty for no folder"
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Strip file extension",
        description: "Remove the file extension from the generated URL",
        checked: settings.store.ziplineStripExtension,
        onChange: (v) => settings.store.ziplineStripExtension = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Save original file name",
        description: "Whether the file name will be saved on Zipline and restored on download, regardless of the chosen URL format",
        checked: settings.store.ziplineOriginalName,
        onChange: (v) => settings.store.ziplineOriginalName = v
      }
    )), serviceType === "ezhost" /* EZHOST */ && /* @__PURE__ */ __h(SettingGroup, { name: "E-Z Host", description: "Connection details for E-Z Host uploads." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "E-Z Host API Key",
        description: "Your E-Z Host API key",
        value: settings.store.ezHostKey,
        onChange: (v) => settings.store.ezHostKey = v,
        placeholder: "Your E-Z Host API key"
      }
    )), serviceType === "nest" /* NEST */ && /* @__PURE__ */ __h(SettingGroup, { name: "Nest", description: "Connection details for Nest uploads." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Nest Token",
        description: "Your Nest API authorization token",
        value: settings.store.nestToken,
        onChange: (v) => settings.store.nestToken = v,
        placeholder: "Your Nest API token"
      }
    )), serviceType === "encryptinghost" /* ENCRYPTINGHOST */ && /* @__PURE__ */ __h(SettingGroup, { name: "Encrypting.host", description: "Connection details for Encrypting.host uploads." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Encrypting.host API Key",
        description: "Your Encrypting.host API key",
        value: settings.store.encryptingHostKey || "",
        onChange: (v) => settings.store.encryptingHostKey = v,
        placeholder: "Your Encrypting.host API key"
      }
    ), /* @__PURE__ */ __h(SettingsSection, { id: "url-style", name: "URL Style", description: "How Encrypting.host should format returned links." }, /* @__PURE__ */ __h(
      Select,
      {
        options: encryptingHostUrlStyleOptions,
        isSelected: (v) => v === settings.store.encryptingHostUrlStyle,
        select: (v) => {
          settings.store.encryptingHostUrlStyle = v;
          update();
        },
        serialize: (v) => v,
        placeholder: "Select URL style"
      }
    )), /* @__PURE__ */ __h(SettingsSection, { id: "domains-json", name: "Domains JSON", description: 'JSON array of domains to use, for example ["offensive"].' }, /* @__PURE__ */ __h(
      TextArea,
      {
        value: settings.store.encryptingHostDomains || "",
        rows: 3,
        placeholder: '["offensive"]',
        onChange: (v) => settings.store.encryptingHostDomains = v
      }
    )), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Embed Title",
        description: "Optional title for embed style responses.",
        value: settings.store.encryptingHostTitle || "",
        onChange: (v) => settings.store.encryptingHostTitle = v,
        placeholder: "Optional title"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Embed Color",
        description: "Optional color for embed style responses.",
        value: settings.store.encryptingHostColor || "",
        onChange: (v) => settings.store.encryptingHostColor = v,
        placeholder: "Optional color"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Fake Link",
        description: "Optional fake link value for fakelink style responses.",
        value: settings.store.encryptingHostFakelink || "",
        onChange: (v) => settings.store.encryptingHostFakelink = v,
        placeholder: "Optional fake link"
      }
    )), serviceType === "s3" /* S3 */ && /* @__PURE__ */ __h(SettingGroup, { name: "S3-Compatible Storage", description: "Connection details and object naming for your bucket." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "S3 Endpoint URL",
        description: "S3-compatible endpoint (e.g. https://<accountid>.r2.cloudflarestorage.com)",
        value: settings.store.s3Endpoint,
        onChange: (v) => settings.store.s3Endpoint = v,
        placeholder: "https://your-endpoint.example.com"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Bucket Name",
        description: "Bucket to upload into",
        value: settings.store.s3Bucket,
        onChange: (v) => settings.store.s3Bucket = v,
        placeholder: "my-bucket"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Region",
        description: "AWS region or auto for Cloudflare R2",
        value: settings.store.s3Region,
        onChange: (v) => settings.store.s3Region = v,
        placeholder: "auto"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Access Key ID",
        description: "S3-compatible access key",
        value: settings.store.s3AccessKeyId,
        onChange: (v) => settings.store.s3AccessKeyId = v,
        placeholder: "Your access key ID"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Secret Access Key",
        description: "S3-compatible secret key",
        value: settings.store.s3SecretAccessKey,
        onChange: (v) => settings.store.s3SecretAccessKey = v,
        placeholder: "Your secret access key"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Session Token",
        description: "Optional temporary credential token",
        value: settings.store.s3SessionToken,
        onChange: (v) => settings.store.s3SessionToken = v,
        placeholder: "Optional session token"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Public Base URL",
        description: "Optional public URL base to use for returned links",
        value: settings.store.s3PublicUrl,
        onChange: (v) => settings.store.s3PublicUrl = v,
        placeholder: "https://cdn.example.com"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Object Key Prefix",
        description: "Optional folder/prefix inside the bucket",
        value: settings.store.s3Prefix,
        onChange: (v) => settings.store.s3Prefix = v,
        placeholder: "uploads/discord"
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Use Path-Style Endpoint",
        description: "Use endpoint/bucket/key format, recommended for R2.",
        checked: settings.store.s3ForcePathStyle,
        onChange: (v) => settings.store.s3ForcePathStyle = v
      }
    )), serviceType === "catbox" /* CATBOX */ && /* @__PURE__ */ __h(SettingGroup, { name: "Catbox", description: "Optional account binding for Catbox uploads." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Catbox Userhash",
        description: "Your Catbox userhash for account binding, leave empty for anonymous uploads.",
        value: settings.store.catboxUserhash,
        onChange: (v) => settings.store.catboxUserhash = v,
        placeholder: "Your Catbox userhash"
      }
    )), serviceType === "litterbox" /* LITTERBOX */ && /* @__PURE__ */ __h(SettingsSection, { id: "litterbox-expiry", name: "Litterbox Expiry", description: "How long uploads are retained" }, /* @__PURE__ */ __h(
      Select,
      {
        options: litterboxOptions,
        isSelected: (v) => v === settings.store.litterboxExpiry,
        select: (v) => {
          settings.store.litterboxExpiry = v;
          update();
        },
        serialize: (v) => v,
        placeholder: "Select expiry"
      }
    )), serviceType === "gofile" /* GOFILE */ && /* @__PURE__ */ __h(SettingGroup, { name: "GoFile", description: "Optional account binding for GoFile uploads." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "GoFile Token",
        description: "Optional GoFile token to upload into your account.",
        value: settings.store.gofileToken,
        onChange: (v) => settings.store.gofileToken = v,
        placeholder: "Optional GoFile token"
      }
    )), serviceType === "pixelvault" /* PIXELVAULT */ && /* @__PURE__ */ __h(SettingGroup, { name: "PixelVault", description: "Connection details for PixelVault uploads." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "PixelVault Upload Key",
        description: "Your PixelVault authorization key.",
        value: settings.store.pixelVaultKey,
        onChange: (v) => settings.store.pixelVaultKey = v,
        placeholder: "Your PixelVault upload key"
      }
    )), serviceType === "pixeldrain" /* PIXELDRAIN */ && /* @__PURE__ */ __h(SettingGroup, { name: "PixelDrain", description: "Optional account binding for PixelDrain uploads." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "PixelDrain API Key",
        description: "Optional PixelDrain API key for authenticated uploads. Leave empty for anonymous uploads.",
        value: settings.store.pixelDrainKey,
        onChange: (v) => settings.store.pixelDrainKey = v,
        placeholder: "Your PixelDrain API key"
      }
    )), serviceType === "sharex" /* SHAREX */ && /* @__PURE__ */ __h(SettingGroup, { name: "ShareX Custom Uploader", description: "Paste, import, or validate a ShareX custom uploader config." }, /* @__PURE__ */ __h(
      SettingsSection,
      {
        id: "sharex-custom-uploader-config",
        name: "ShareX Custom Uploader Config",
        description: "Paste your ShareX custom uploader JSON (.sxcu/.json). DestinationType must include FileUploader or ImageUploader."
      },
      /* @__PURE__ */ __h(
        TextArea,
        {
          value: settings.store.sharexConfig,
          rows: 10,
          placeholder: '{"RequestMethod":"POST","RequestURL":"https://example.com/api/upload","Body":"MultipartFormData"}',
          onChange: (v) => settings.store.sharexConfig = v
        }
      )
    ), /* @__PURE__ */ __h(SettingsSection, { id: "sharex-config-actions", name: "ShareX Config Actions", description: "Import from file or validate pasted config" }, /* @__PURE__ */ __h("div", { className: cl("actions") }, /* @__PURE__ */ __h(Button, { size: "small", onClick: triggerShareXFileUpload }, "Import .sxcu/.json"), /* @__PURE__ */ __h(Button, { size: "small", onClick: validateShareXConfig }, "Validate")), /* @__PURE__ */ __h(
      "input",
      {
        ref: sharexFileInputRef,
        type: "file",
        accept: ".sxcu,.json,application/json,text/plain",
        style: { display: "none" },
        onChange: handleShareXFileUpload
      }
    ))), serviceType === "webdav" /* WEBDAV */ && /* @__PURE__ */ __h(SettingGroup, { name: "WebDAV", description: "Connection details for WebDAV servers (Nextcloud, Owncloud, etc.)." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Server URL",
        description: "Base WebDAV URL (e.g. https://nextcloud.example.com/remote.php/dav/files/username)",
        value: settings.store.webdavUrl,
        onChange: (v) => settings.store.webdavUrl = v,
        placeholder: "https://nextcloud.example.com/remote.php/dav/files/username"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Username",
        description: "WebDAV username",
        value: settings.store.webdavUsername,
        onChange: (v) => settings.store.webdavUsername = v,
        placeholder: "username"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Password or App Token",
        description: "WebDAV password or app token",
        value: settings.store.webdavPassword,
        onChange: (v) => settings.store.webdavPassword = v,
        placeholder: "password or app token"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Upload Directory",
        description: "Optional subdirectory on the server to upload into (e.g. uploads)",
        value: settings.store.webdavDirectory,
        onChange: (v) => settings.store.webdavDirectory = v,
        placeholder: "Leave empty for root directory"
      }
    ), /* @__PURE__ */ __h(SettingsSection, { id: "server-type", name: "Server Type", description: "Select your WebDAV server type. Nextcloud and ownCloud will create a public share link. Generic returns the raw file URL." }, /* @__PURE__ */ __h(
      Select,
      {
        options: webdavServerTypeOptions,
        isSelected: (v) => v === settings.store.webdavServerType,
        select: (v) => {
          settings.store.webdavServerType = v;
          update();
        },
        serialize: (v) => v,
        placeholder: "Select server type"
      }
    )), settings.store.webdavServerType !== "generic" && /* @__PURE__ */ __h(SettingsSection, { id: "share-link-format", name: "Share Link Format", description: "How to return the public share link. Share Page links to a web page; Direct Download links straight to the file; Markdown Link wraps the share page in a clickable filename." }, /* @__PURE__ */ __h(
      Select,
      {
        options: webdavShareTypeOptions,
        isSelected: (v) => v === settings.store.webdavShareType,
        select: (v) => {
          settings.store.webdavShareType = v;
          update();
        },
        serialize: (v) => v,
        placeholder: "Select share link format"
      }
    ))), /* @__PURE__ */ __h(SettingGroup, { name: "Upload Behavior", description: "Control what FileUpload does after a host returns a URL." }, /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Strip Query Parameters",
        description: "Strip query parameters from the uploaded file URL.",
        checked: settings.store.stripQueryParams,
        onChange: (v) => settings.store.stripQueryParams = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Use Embed Proxy",
        description: "Wrap uploaded video links with an embed proxy service for better Discord previews.",
        checked: settings.store.embedProxyEnabled,
        onChange: (v) => {
          settings.store.embedProxyEnabled = v;
          update();
        }
      }
    ), settings.store.embedProxyEnabled && /* @__PURE__ */ __h(SettingsSection, { id: "embed-proxy-service", name: "Embed Proxy Service", description: "Choose which embed proxy service to use for uploaded video links" }, /* @__PURE__ */ __h(
      Select,
      {
        options: embedProxyOptions,
        isSelected: (v) => v === settings.store.embedProxyService,
        select: (v) => {
          settings.store.embedProxyService = v;
          update();
        },
        serialize: (v) => v,
        placeholder: "Select an embed proxy service"
      }
    )), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Convert APNG to GIF",
        description: "Convert APNG files to GIF format.",
        checked: settings.store.apngToGif,
        onChange: (v) => settings.store.apngToGif = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Preserve Original Filename",
        description: "Use the original filename instead of naming uploads as upload.ext.",
        checked: Boolean(settings.store.preserveOriginalFilename),
        onChange: (v) => settings.store.preserveOriginalFilename = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Auto Copy URL",
        description: "Automatically copy the uploaded file URL to clipboard.",
        checked: settings.store.autoCopy,
        onChange: (v) => settings.store.autoCopy = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Disable Fallback Uploaders",
        description: "Only use the selected uploader without trying fallback hosts.",
        checked: settings.store.disableFallbacks,
        onChange: (v) => settings.store.disableFallbacks = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Insert URL into Chat Input",
        description: "After upload, insert the resulting URL into the current chat input.",
        checked: settings.store.autoSend,
        onChange: (v) => settings.store.autoSend = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Format Inserted URL",
        description: "Wrap inserted URLs in angle brackets to avoid Discord preview embedding.",
        checked: settings.store.autoFormat,
        onChange: (v) => settings.store.autoFormat = v
      }
    )), /* @__PURE__ */ __h(SettingGroup, { name: "Discord Integration", description: "Choose when FileUpload takes over Discord file handling." }, /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Bypass Discord Upload Button",
        description: "Use FileUpload when uploading through Discord's file picker.",
        checked: Boolean(settings.store.bypassDiscordUpload),
        onChange: (v) => settings.store.bypassDiscordUpload = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Auto Upload Pasted Files",
        description: "Automatically upload files from clipboard to image host when pasting in chat input.",
        checked: settings.store.autoUploadPastedFiles,
        onChange: (v) => settings.store.autoUploadPastedFiles = v
      }
    ), /* @__PURE__ */ __h(
      SettingSwitch,
      {
        name: "Respect Discord File Size Limit",
        description: "Use FileUpload only for files larger than your current Discord upload limit.",
        checked: settings.store.bypassDiscordUploadOnlyOverLimit,
        onChange: (v) => settings.store.bypassDiscordUploadOnlyOverLimit = v
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Discord Limit Override (MB)",
        description: "Manual Discord file size limit in MB, used when automatic detection is wrong. Leave empty for automatic.",
        value: settings.store.customDiscordFileSizeLimitMB > 0 ? String(settings.store.customDiscordFileSizeLimitMB) : "",
        onChange: (v) => settings.store.customDiscordFileSizeLimitMB = v.trim() === "" ? 0 : Number(v),
        placeholder: "Auto"
      }
    ), /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "Allowed File Types",
        description: "Comma-separated list of extensions (e.g. png,jpg,gif). Leave empty to allow all.",
        value: settings.store.uploadAllowedFileTypes,
        onChange: (v) => settings.store.uploadAllowedFileTypes = v,
        placeholder: "png,jpg,gif,mp4,webp"
      }
    )), /* @__PURE__ */ __h(SettingGroup, { name: "Network", description: "Configure browser upload proxying and timeouts." }, /* @__PURE__ */ __h(
      SettingTextInput,
      {
        name: "CORS Proxy URL",
        description: "Optional CORS proxy for uploads that can't go through the desktop app. The proxy sees every file and token sent through it, so only use one you trust. Leave empty to upload directly.",
        value: settings.store.corsProxyUrl || "",
        onChange: (v) => settings.store.corsProxyUrl = v,
        placeholder: "https://your-cors-proxy.example.com"
      }
    ), /* @__PURE__ */ __h(SettingsSection, { id: "upload-timeout", name: "Upload Timeout", description: "Maximum time to wait per upload attempt before switching to fallback" }, /* @__PURE__ */ __h(
      Select,
      {
        options: [
          { label: "30 seconds", value: 3e4 },
          { label: "1 minute", value: 6e4 },
          { label: "2 minutes", value: 12e4 },
          { label: "5 minutes", value: 3e5, default: true },
          { label: "10 minutes", value: 6e5 }
        ],
        isSelected: (v) => v === (settings.store.uploadTimeoutMs || 3e5),
        select: (v) => {
          settings.store.uploadTimeoutMs = v;
          update();
        },
        serialize: (v) => v,
        placeholder: "Select timeout"
      }
    )), Native && /* @__PURE__ */ __h(SettingsSection, { id: "approved-servers", name: "Approved Servers", description: "S3 and WebDAV servers you allowed FileUpload to upload to. Resetting will ask again on the next upload." }, /* @__PURE__ */ __h(
      Button,
      {
        size: "small",
        onClick: async () => {
          await Native.clearApprovedOrigins();
          showToast({ text: "Approved servers reset" });
        }
      },
      "Reset Approved Servers"
    ))), /* @__PURE__ */ __h(FallbackOrderSettings, null));
  }

  // vendor/Equicord/src/equicordplugins/fileUpload/utils/getMediaUrl.ts
  var imageExtensions = ["png", "jpg", "jpeg", "gif", "webp", "bmp", "ico", "tiff", "avif", "svg"];
  var videoExtensions = ["mp4", "webm", "ogg", "avi", "wmv", "flv", "mov", "mkv", "m4v"];
  var supportedExtensions = [...imageExtensions, ...videoExtensions];
  var mimeToExtension = {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/gif": "gif",
    "image/webp": "webp",
    "image/bmp": "bmp",
    "image/x-icon": "ico",
    "image/tiff": "tiff",
    "image/avif": "avif",
    "image/svg+xml": "svg",
    "video/mp4": "mp4",
    "video/webm": "webm",
    "video/ogg": "ogg",
    "video/x-msvideo": "avi",
    "video/x-ms-wmv": "wmv",
    "video/x-flv": "flv",
    "video/quicktime": "mov",
    "video/x-matroska": "mkv"
  };
  function getExtensionFromMime(mimeType) {
    const baseMime = mimeType.split(";")[0].trim().toLowerCase();
    return mimeToExtension[baseMime];
  }
  var extensionToMime = {
    "png": "image/png",
    "apng": "image/apng",
    "jpg": "image/jpeg",
    "jpeg": "image/jpeg",
    "gif": "image/gif",
    "webp": "image/webp",
    "bmp": "image/bmp",
    "ico": "image/x-icon",
    "tiff": "image/tiff",
    "avif": "image/avif",
    "svg": "image/svg+xml",
    "mp4": "video/mp4",
    "webm": "video/webm",
    "ogg": "video/ogg",
    "avi": "video/x-msvideo",
    "wmv": "video/x-ms-wmv",
    "flv": "video/x-flv",
    "mov": "video/quicktime",
    "mkv": "video/x-matroska"
  };
  function getMimeFromExtension(ext) {
    return extensionToMime[ext?.toLowerCase() ?? ""] || "application/octet-stream";
  }
  async function getExtensionFromBytes(blob) {
    const buffer = await blob.slice(0, 12).arrayBuffer();
    const bytes = new Uint8Array(buffer);
    if (bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56) {
      return "gif";
    }
    if (bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) {
      const fullBuffer = await blob.slice(0, 4096).arrayBuffer();
      const fullBytes = new Uint8Array(fullBuffer);
      for (let i = 0; i < fullBytes.length - 4; i++) {
        if (fullBytes[i] === 97 && fullBytes[i + 1] === 99 && fullBytes[i + 2] === 84 && fullBytes[i + 3] === 76) {
          return "apng";
        }
      }
      return "png";
    }
    if (bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) {
      return "webp";
    }
    if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) {
      return "jpg";
    }
    return void 0;
  }
  function getUrlExtension(url) {
    if (!url.startsWith("https:") && !url.startsWith("http:")) {
      url = "https:" + url;
    }
    try {
      let { pathname } = new URL(url);
      pathname = pathname.replace(/\/+$/, "");
      const lastSegment = pathname.split("/").pop() || "";
      if (!lastSegment.includes(".")) return void 0;
      const ext = lastSegment.split(".").pop()?.toLowerCase();
      if (!ext || ext.length === 0 || ext.length > 10) return void 0;
      return ext;
    } catch {
      return void 0;
    }
  }
  function isSupported(url) {
    const ext = getUrlExtension(url);
    return ext ? supportedExtensions.includes(ext) : false;
  }
  function getMediaUrl(props) {
    const url = props.src || props.href || props.itemSrc || props.itemHref;
    if (url && isSupported(url)) return url;
    if (props.target?.closest) {
      const img = props.target.closest("img") || props.target.querySelector?.("img");
      const video = props.target.closest("video") || props.target.querySelector?.("video");
      const src = img?.src || video?.src;
      if (src && isSupported(src)) return src;
    }
    return null;
  }

  // vendor/Equicord/src/equicordplugins/fileUpload/constants.ts
  function normalizeCorsProxyUrl(url) {
    return (url?.trim() ?? "").replace(/\/+$/, "");
  }
  function toProxiedUrl(url, corsProxyUrl) {
    const proxy = normalizeCorsProxyUrl(corsProxyUrl);
    if (!proxy || proxy === "none") {
      return url;
    }
    return `${proxy}?url=${encodeURIComponent(url)}`;
  }

  // shims/utils-clipboard.js
  var copyToClipboard = async (text) => {
    P3.ui.copy(String(text));
  };

  // shims/utils-discord.js
  var insertTextIntoChatInputBox = (text) => {
    P3.ui.copy(String(text));
    P3.ui.toast("Phoenix can't type into the message box, so the text was copied");
  };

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

  // vendor/Equicord/src/utils/web.ts
  function chooseFile(mimeTypes) {
    return new Promise((resolve) => {
      const input = document.createElement("input");
      input.type = "file";
      input.style.display = "none";
      input.accept = mimeTypes;
      input.onchange = async () => {
        resolve(input.files?.[0] ?? null);
      };
      document.body.appendChild(input);
      input.click();
      setImmediate(() => document.body.removeChild(input));
    });
  }

  // bridge-stub:@ffmpeg/ffmpeg::Equicord/src/equicordplugins/fileUpload/utils/apngToGif.ts
  var apngToGif_default = stub("@ffmpeg/ffmpeg");
  var FFmpeg = stub("@ffmpeg/ffmpeg.FFmpeg");

  // vendor/Equicord/src/equicordplugins/fileUpload/utils/apngToGif.ts
  var ffmpeg = null;
  var ffmpegLoaded = false;
  var ffmpegLoading = null;
  var conversionCounter = 0;
  async function loadFFmpeg() {
    if (ffmpegLoaded && ffmpeg) {
      return ffmpeg;
    }
    if (ffmpegLoading) {
      return ffmpegLoading;
    }
    ffmpegLoading = (async () => {
      ffmpeg = new FFmpeg();
      const baseURL = "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/esm";
      const classWorkerRaw = '/// <reference no-default-lib="true" />\n/// <reference lib="esnext" />\n/// <reference lib="webworker" />\nconst MIME_TYPE_JAVASCRIPT = "text/javascript";\nconst MIME_TYPE_WASM = "application/wasm";\nconst CORE_VERSION = "0.12.6";\nconst CORE_URL = `https://cdn.jsdelivr.net/npm/@ffmpeg/core@${CORE_VERSION}/dist/umd/ffmpeg-core.js`;\nvar FFMessageType;\n(function(FFMessageType) {\n  FFMessageType["LOAD"] = "LOAD";\n  FFMessageType["EXEC"] = "EXEC";\n  FFMessageType["WRITE_FILE"] = "WRITE_FILE";\n  FFMessageType["READ_FILE"] = "READ_FILE";\n  FFMessageType["DELETE_FILE"] = "DELETE_FILE";\n  FFMessageType["RENAME"] = "RENAME";\n  FFMessageType["CREATE_DIR"] = "CREATE_DIR";\n  FFMessageType["LIST_DIR"] = "LIST_DIR";\n  FFMessageType["DELETE_DIR"] = "DELETE_DIR";\n  FFMessageType["ERROR"] = "ERROR";\n  FFMessageType["DOWNLOAD"] = "DOWNLOAD";\n  FFMessageType["PROGRESS"] = "PROGRESS";\n  FFMessageType["LOG"] = "LOG";\n  FFMessageType["MOUNT"] = "MOUNT";\n  FFMessageType["UNMOUNT"] = "UNMOUNT";\n})(FFMessageType || (FFMessageType = {}));\n\n\nconst ERROR_UNKNOWN_MESSAGE_TYPE = new Error("unknown message type");\nconst ERROR_NOT_LOADED = new Error("ffmpeg is not loaded, call `await ffmpeg.load()` first");\nconst ERROR_TERMINATED = new Error("called FFmpeg.terminate()");\nconst ERROR_IMPORT_FAILURE = new Error("failed to import ffmpeg-core.js");\n\nlet ffmpeg;\nconst load = async ({ coreURL: _coreURL, wasmURL: _wasmURL, workerURL: _workerURL, }) => {\n  const first = !ffmpeg;\n  try {\n    if (!_coreURL)\n      _coreURL = CORE_URL;\n    // when web worker type is `classic`.\n    importScripts(_coreURL);\n  }\n  catch {\n    if (!_coreURL)\n      _coreURL = CORE_URL.replace(\'/umd/\', \'/esm/\');\n    // when web worker type is `module`.\n    self.createFFmpegCore = (await import(\n        /* webpackIgnore: true */ /* @vite-ignore */ _coreURL)).default;\n    if (!self.createFFmpegCore) {\n      throw ERROR_IMPORT_FAILURE;\n    }\n  }\n  const coreURL = _coreURL;\n  const wasmURL = _wasmURL ? _wasmURL : _coreURL.replace(/.js$/g, ".wasm");\n  const workerURL = _workerURL\n    ? _workerURL\n    : _coreURL.replace(/.js$/g, ".worker.js");\n  ffmpeg = await self.createFFmpegCore({\n    // Fix `Overload resolution failed.` when using multi-threaded ffmpeg-core.\n    // Encoded wasmURL and workerURL in the URL as a hack to fix locateFile issue.\n    mainScriptUrlOrBlob: `${coreURL}#${btoa(JSON.stringify({ wasmURL, workerURL }))}`,\n  });\n  ffmpeg.setLogger((data) => self.postMessage({ type: FFMessageType.LOG, data }));\n  ffmpeg.setProgress((data) => self.postMessage({\n    type: FFMessageType.PROGRESS,\n    data,\n  }));\n  return first;\n};\nconst exec = ({ args, timeout = -1 }) => {\n  ffmpeg.setTimeout(timeout);\n  ffmpeg.exec(...args);\n  const ret = ffmpeg.ret;\n  ffmpeg.reset();\n  return ret;\n};\nconst writeFile = ({ path, data }) => {\n  ffmpeg.FS.writeFile(path, data);\n  return true;\n};\nconst readFile = ({ path, encoding }) => ffmpeg.FS.readFile(path, { encoding });\n// TODO: check if deletion works.\nconst deleteFile = ({ path }) => {\n  ffmpeg.FS.unlink(path);\n  return true;\n};\nconst rename = ({ oldPath, newPath }) => {\n  ffmpeg.FS.rename(oldPath, newPath);\n  return true;\n};\n// TODO: check if creation works.\nconst createDir = ({ path }) => {\n  ffmpeg.FS.mkdir(path);\n  return true;\n};\nconst listDir = ({ path }) => {\n  const names = ffmpeg.FS.readdir(path);\n  const nodes = [];\n  for (const name of names) {\n    const stat = ffmpeg.FS.stat(`${path}/${name}`);\n    const isDir = ffmpeg.FS.isDir(stat.mode);\n    nodes.push({ name, isDir });\n  }\n  return nodes;\n};\n// TODO: check if deletion works.\nconst deleteDir = ({ path }) => {\n  ffmpeg.FS.rmdir(path);\n  return true;\n};\nconst mount = ({ fsType, options, mountPoint }) => {\n  const str = fsType;\n  const fs = ffmpeg.FS.filesystems[str];\n  if (!fs)\n    return false;\n  ffmpeg.FS.mount(fs, options, mountPoint);\n  return true;\n};\nconst unmount = ({ mountPoint }) => {\n  ffmpeg.FS.unmount(mountPoint);\n  return true;\n};\nself.onmessage = async ({ data: { id, type, data: _data }, }) => {\n  const trans = [];\n  let data;\n  try {\n    if (type !== FFMessageType.LOAD && !ffmpeg)\n      throw ERROR_NOT_LOADED; // eslint-disable-line\n    switch (type) {\n      case FFMessageType.LOAD:\n        data = await load(_data);\n        break;\n      case FFMessageType.EXEC:\n        data = exec(_data);\n        break;\n      case FFMessageType.WRITE_FILE:\n        data = writeFile(_data);\n        break;\n      case FFMessageType.READ_FILE:\n        data = readFile(_data);\n        break;\n      case FFMessageType.DELETE_FILE:\n        data = deleteFile(_data);\n        break;\n      case FFMessageType.RENAME:\n        data = rename(_data);\n        break;\n      case FFMessageType.CREATE_DIR:\n        data = createDir(_data);\n        break;\n      case FFMessageType.LIST_DIR:\n        data = listDir(_data);\n        break;\n      case FFMessageType.DELETE_DIR:\n        data = deleteDir(_data);\n        break;\n      case FFMessageType.MOUNT:\n        data = mount(_data);\n        break;\n      case FFMessageType.UNMOUNT:\n        data = unmount(_data);\n        break;\n      default:\n        throw ERROR_UNKNOWN_MESSAGE_TYPE;\n    }\n  }\n  catch (e) {\n    self.postMessage({\n      id,\n      type: FFMessageType.ERROR,\n      data: e.toString(),\n    });\n    return;\n  }\n  if (data instanceof Uint8Array) {\n    trans.push(data.buffer);\n  }\n  self.postMessage({ id, type, data }, trans);\n};\n\n';
      const classWorkerBlob = new Blob([new TextEncoder().encode(classWorkerRaw)], { type: "text/javascript" });
      const classWorkerUrl = URL.createObjectURL(classWorkerBlob);
      try {
        await ffmpeg.load({
          coreURL: `${baseURL}/ffmpeg-core.js`,
          wasmURL: `${baseURL}/ffmpeg-core.wasm`,
          workerURL: `${baseURL}/ffmpeg-core.worker.js`,
          classWorkerURL: classWorkerUrl
        });
      } finally {
        URL.revokeObjectURL(classWorkerUrl);
      }
      ffmpegLoaded = true;
      console.log("[FileUpload] FFmpeg loaded");
      return ffmpeg;
    })();
    return ffmpegLoading;
  }
  async function convertApngToGif(blob) {
    const id = conversionCounter++;
    const inputFilename = `input_${id}.png`;
    const outputFilename = `output_${id}.gif`;
    try {
      const ff = await loadFFmpeg();
      const arrayBuffer = await blob.arrayBuffer();
      await ff.writeFile(inputFilename, new Uint8Array(arrayBuffer));
      await ff.exec([
        "-i",
        inputFilename,
        "-filter_complex",
        "split[s0][s1];[s0]palettegen=stats_mode=single:transparency_color=000000[p];[s1][p]paletteuse=new=1:alpha_threshold=10",
        outputFilename
      ]);
      const data = await ff.readFile(outputFilename);
      if (typeof data === "string") {
        console.error("[FileUpload] FFmpeg returned string instead of Uint8Array");
        return null;
      }
      return new Blob([new Uint8Array(data)], { type: "image/gif" });
    } catch (e) {
      console.error("[FileUpload] APNG to GIF conversion error:", e);
      return null;
    } finally {
      try {
        const ff = ffmpeg;
        if (ff) {
          await ff.deleteFile(inputFilename);
          await ff.deleteFile(outputFilename);
        }
      } catch {
      }
    }
  }

  // vendor/Equicord/src/equicordplugins/fileUpload/utils/s3.ts
  var textEncoder = new TextEncoder();
  function toArrayBuffer(data) {
    if (typeof data === "string") {
      return textEncoder.encode(data).buffer;
    }
    if (data instanceof Uint8Array) {
      return new Uint8Array(data).buffer;
    }
    return data;
  }
  function toHex(buffer) {
    return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function encodeRfc3986(value) {
    return encodeURIComponent(value).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
  }
  function buildS3Path(...parts) {
    const normalized = parts.filter(Boolean).flatMap((part) => part.split("/")).filter(Boolean).map(encodeRfc3986).join("/");
    return normalized ? `/${normalized}` : "/";
  }
  function getTimestampParts(date) {
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(date.getUTCDate()).padStart(2, "0");
    const hour = String(date.getUTCHours()).padStart(2, "0");
    const minute = String(date.getUTCMinutes()).padStart(2, "0");
    const second = String(date.getUTCSeconds()).padStart(2, "0");
    return {
      amzDate: `${year}${month}${day}T${hour}${minute}${second}Z`,
      dateStamp: `${year}${month}${day}`
    };
  }
  async function sha256Hex(data) {
    return toHex(await crypto.subtle.digest("SHA-256", toArrayBuffer(data)));
  }
  async function hmacSha256(key, value) {
    const cryptoKey = await crypto.subtle.importKey("raw", toArrayBuffer(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
    return await crypto.subtle.sign("HMAC", cryptoKey, toArrayBuffer(value));
  }
  function makeRandomHex(length = 16) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  function isS3Configured() {
    const { s3Endpoint, s3Bucket, s3Region, s3AccessKeyId, s3SecretAccessKey } = settings.store;
    return Boolean(s3Endpoint && s3Bucket && s3Region && s3AccessKeyId && s3SecretAccessKey);
  }
  async function uploadToS3(fileBlob, filename, uploadRequest) {
    const {
      s3Endpoint,
      s3Bucket,
      s3Region = "auto",
      s3AccessKeyId,
      s3SecretAccessKey,
      s3SessionToken,
      s3PublicUrl,
      s3Prefix,
      s3ForcePathStyle = true
    } = settings.store;
    if (!s3Endpoint || !s3Bucket || !s3Region || !s3AccessKeyId || !s3SecretAccessKey) {
      throw new Error("S3 endpoint, bucket, region, access key ID, and secret key are required");
    }
    const endpoint = new URL(s3Endpoint);
    if (!/^https?:$/.test(endpoint.protocol)) {
      throw new Error("S3 endpoint must be a valid HTTP(S) URL");
    }
    const extension = filename.includes(".") ? filename.slice(filename.lastIndexOf(".")) : "";
    const prefixSegments = (s3Prefix || "").split("/").filter(Boolean);
    const objectName = `${Date.now()}-${makeRandomHex(8)}${extension}`;
    const objectKeyRaw = [...prefixSegments, objectName].join("/");
    const objectKeyPath = objectKeyRaw.split("/").filter(Boolean).map(encodeRfc3986).join("/");
    const host = s3ForcePathStyle ? endpoint.host : `${s3Bucket}.${endpoint.host}`;
    const canonicalUri = s3ForcePathStyle ? buildS3Path(endpoint.pathname, s3Bucket, objectKeyRaw) : buildS3Path(endpoint.pathname, objectKeyRaw);
    const uploadUrl = new URL(endpoint.toString());
    uploadUrl.host = host;
    uploadUrl.pathname = canonicalUri;
    uploadUrl.search = "";
    const now = /* @__PURE__ */ new Date();
    const { amzDate, dateStamp } = getTimestampParts(now);
    const payloadHash = await sha256Hex(await fileBlob.arrayBuffer());
    const canonicalHeadersMap = {
      "content-type": fileBlob.type || "application/octet-stream",
      "host": host,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate
    };
    if (s3SessionToken) {
      canonicalHeadersMap["x-amz-security-token"] = s3SessionToken;
    }
    const signedHeaderEntries = Object.entries(canonicalHeadersMap).sort(([a], [b]) => a.localeCompare(b));
    const signedHeaders = signedHeaderEntries.map(([key]) => key).join(";");
    const canonicalHeaders = signedHeaderEntries.map(([key, value]) => `${key}:${value.trim()}
`).join("");
    const canonicalRequest = [
      "PUT",
      canonicalUri,
      "",
      canonicalHeaders,
      signedHeaders,
      payloadHash
    ].join("\n");
    const scope = `${dateStamp}/${s3Region}/s3/aws4_request`;
    const stringToSign = [
      "AWS4-HMAC-SHA256",
      amzDate,
      scope,
      await sha256Hex(canonicalRequest)
    ].join("\n");
    const kDate = await hmacSha256(`AWS4${s3SecretAccessKey}`, dateStamp);
    const kRegion = await hmacSha256(kDate, s3Region);
    const kService = await hmacSha256(kRegion, "s3");
    const kSigning = await hmacSha256(kService, "aws4_request");
    const signature = toHex(await hmacSha256(kSigning, stringToSign));
    const requestHeaders = {
      "Authorization": `AWS4-HMAC-SHA256 Credential=${s3AccessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
      "Content-Type": canonicalHeadersMap["content-type"],
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate
    };
    if (s3SessionToken) {
      requestHeaders["x-amz-security-token"] = s3SessionToken;
    }
    const response = await uploadRequest(uploadUrl.toString(), {
      method: "PUT",
      headers: requestHeaders,
      body: fileBlob
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Upload failed: ${response.status} ${text}`);
    }
    if (s3PublicUrl) {
      const base = s3PublicUrl.replace(/\/+$/, "");
      return `${base}/${objectKeyPath}`;
    }
    const publicBase = s3ForcePathStyle ? `${endpoint.origin}${buildS3Path(endpoint.pathname, s3Bucket)}` : `${endpoint.protocol}//${host}${buildS3Path(endpoint.pathname)}`;
    return `${publicBase.replace(/\/+$/, "")}/${objectKeyPath}`;
  }

  // vendor/Equicord/src/equicordplugins/fileUpload/utils/upload.ts
  var Native2 = false ? null : VencordNative.pluginHelpers.FileUpload;
  var logger = new Logger("FileUpload", "#7cb7ff");
  function toProxyUrl(url) {
    const corsProxyUrl = normalizeCorsProxyUrl(settings.store.corsProxyUrl);
    if (!corsProxyUrl || url.startsWith(`${corsProxyUrl}?url=`)) {
      return url;
    }
    return toProxiedUrl(url, corsProxyUrl);
  }
  var isUploading = false;
  var defaultUploadState = {
    phase: "idle",
    fileName: "",
    currentService: null,
    currentServiceLabel: "",
    attempt: 0,
    totalAttempts: 0,
    percent: 0,
    transferredBytes: 0,
    totalBytes: 0,
    status: "",
    canCancel: false
  };
  var uploadState = { ...defaultUploadState };
  var uploadStateListeners = /* @__PURE__ */ new Set();
  var activeAbortController = null;
  var activeXhr = null;
  var cancelRequested = false;
  function isUploadCancelledError(error) {
    if (cancelRequested) return true;
    if (!(error instanceof Error)) return false;
    const message = error.message.toLowerCase();
    return message.includes("cancelled") || message.includes("canceled") || message.includes("aborted") || message.includes("aborterror");
  }
  function getFallbackServices() {
    const configuredOrder = settings.store.fallbackOrder || fallbackServiceOrder.join(",");
    const services = configuredOrder.split(/[\n,]/).map((service) => service.trim()).filter((service) => Object.values(ServiceType).includes(service));
    return services.length === fallbackServiceOrder.length && new Set(services).size === fallbackServiceOrder.length ? services : fallbackServiceOrder;
  }
  function emitUploadState() {
    for (const listener of uploadStateListeners) {
      listener();
    }
  }
  function setUploadState(patch) {
    uploadState = { ...uploadState, ...patch };
    emitUploadState();
  }
  function resetUploadState() {
    uploadState = { ...defaultUploadState };
    emitUploadState();
  }
  function subscribeUploadState(listener) {
    uploadStateListeners.add(listener);
    return () => uploadStateListeners.delete(listener);
  }
  function getUploadState() {
    return uploadState;
  }
  function cancelCurrentUpload() {
    if (!isUploading) {
      return;
    }
    cancelRequested = true;
    activeAbortController?.abort();
    activeXhr?.abort();
    setUploadState({
      phase: "cancelled",
      status: "Upload cancelled.",
      canCancel: false,
      percent: 0
    });
  }
  function getUploadTimeoutMs() {
    const value = settings.store.uploadTimeoutMs;
    if (!Number.isFinite(value) || !value) {
      return 3e5;
    }
    return Math.max(5e3, value);
  }
  async function fetchWithTimeout(url, options) {
    const controller = new AbortController();
    activeAbortController = controller;
    const timeout = setTimeout(() => controller.abort(), getUploadTimeoutMs());
    const requestUrl = toProxyUrl(url);
    try {
      return await fetch(requestUrl, {
        ...options,
        signal: controller.signal
      });
    } catch (error) {
      if (cancelRequested || controller.signal.aborted) {
        throw new Error(cancelRequested ? "Upload cancelled by user" : "Upload timed out");
      }
      throw error;
    } finally {
      clearTimeout(timeout);
      if (activeAbortController === controller) {
        activeAbortController = null;
      }
    }
  }
  function getHeaderEntries(headers) {
    if (!headers) return [];
    if (headers instanceof Headers) return Array.from(headers.entries());
    if (Array.isArray(headers)) return headers.map(([key, value]) => [key, value]);
    return Object.entries(headers);
  }
  var XhrResponse = class {
    constructor(data) {
      this.data = data;
      __publicField(this, "ok");
      __publicField(this, "status");
      __publicField(this, "statusText");
      __publicField(this, "url");
      __publicField(this, "headers");
      this.status = data.status;
      this.statusText = data.statusText;
      this.url = data.url;
      this.headers = data.headers;
      this.ok = data.status >= 200 && data.status < 300;
    }
    async text() {
      return this.data.text;
    }
    async json() {
      return JSON.parse(this.data.text);
    }
  };
  function setXhrUploadProgress(event) {
    if (!event.lengthComputable || event.total <= 0) {
      setUploadState({
        status: uploadState.currentServiceLabel ? `Uploading via ${uploadState.currentServiceLabel}...` : "Uploading..."
      });
      return;
    }
    const percent = Math.round(Math.max(0, Math.min(100, event.loaded / event.total * 100)));
    setUploadState({
      phase: "uploading",
      percent,
      transferredBytes: event.loaded,
      totalBytes: event.total,
      status: uploadState.currentServiceLabel ? `Uploading via ${uploadState.currentServiceLabel}...` : "Uploading..."
    });
  }
  async function xhrRequestWithTimeout(url, options) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      activeXhr = xhr;
      const timeout = setTimeout(() => xhr.abort(), getUploadTimeoutMs());
      xhr.open(options.method || "GET", url);
      for (const [key, value] of getHeaderEntries(options.headers)) {
        xhr.setRequestHeader(key, value);
      }
      xhr.upload.onprogress = setXhrUploadProgress;
      xhr.onload = () => {
        const headers = new Headers();
        for (const line of xhr.getAllResponseHeaders().trim().split(/[\r\n]+/)) {
          const separatorIndex = line.indexOf(":");
          if (separatorIndex > 0) {
            headers.append(line.slice(0, separatorIndex).trim(), line.slice(separatorIndex + 1).trim());
          }
        }
        resolve(new XhrResponse({
          status: xhr.status,
          statusText: xhr.statusText,
          url: xhr.responseURL,
          headers,
          text: xhr.responseText
        }));
      };
      xhr.onerror = () => reject(new Error("Upload failed"));
      xhr.onabort = () => reject(new Error(cancelRequested ? "Upload cancelled by user" : "Upload timed out"));
      xhr.onloadend = () => {
        clearTimeout(timeout);
        xhr.upload.onprogress = null;
        if (activeXhr === xhr) {
          activeXhr = null;
        }
      };
      const { body } = options;
      xhr.send(body instanceof ReadableStream ? null : body);
    });
  }
  async function nativeRequestWithTimeout(url, options) {
    if (!Native2) throw new Error("Native uploads are only supported on the desktop client");
    const headers = Object.fromEntries(getHeaderEntries(options.headers));
    let body;
    const rawBody = options.body;
    if (rawBody instanceof FormData) {
      const fields = [];
      let file;
      let fileIndex;
      for (const [key, value] of rawBody.entries()) {
        if (typeof value === "string") {
          fields.push([key, value]);
        } else {
          file = {
            field: key,
            filename: value.name,
            contentType: value.type || void 0,
            data: await value.arrayBuffer()
          };
          fileIndex = fields.length;
        }
      }
      if (!file) throw new Error("Upload failed");
      for (const key of Object.keys(headers)) {
        if (key.toLowerCase() === "content-type") delete headers[key];
      }
      body = { type: "multipart", fields, file, fileIndex };
    } else if (typeof rawBody === "string") {
      body = { type: "text", text: rawBody };
    } else if (rawBody instanceof Blob) {
      body = { type: "raw", data: await rawBody.arrayBuffer(), contentType: rawBody.type || void 0 };
      if (rawBody.type && !Object.keys(headers).some((key) => key.toLowerCase() === "content-type")) {
        headers["Content-Type"] = rawBody.type;
      }
    }
    const result = await Native2.request({
      url,
      method: options.method || "GET",
      headers,
      body,
      timeoutMs: getUploadTimeoutMs()
    });
    if (result.error) throw new Error(result.error);
    const responseHeaders = new Headers();
    for (const [key, value] of Object.entries(result.headers)) {
      responseHeaders.append(key, value);
    }
    return new XhrResponse({
      status: result.status,
      statusText: result.statusText,
      url,
      headers: responseHeaders,
      text: result.text
    });
  }
  async function uploadRequestWithTimeout(url, options) {
    if (Native2) return nativeRequestWithTimeout(url, options);
    return xhrRequestWithTimeout(toProxyUrl(url), options);
  }
  function resolveShareXRequestValue(value, filename) {
    return String(value).replace(/\$filename\$/g, filename).replace(/\{filename\}/g, filename);
  }
  function parseShareXConfigFromSettings() {
    const configText = settings.store.sharexConfig || "";
    if (!configText.trim()) {
      throw new Error("ShareX config is required");
    }
    return parseShareXConfig(configText);
  }
  async function uploadToShareX(fileBlob, filename) {
    const config = parseShareXConfigFromSettings();
    const method = (config.RequestMethod || "POST").toUpperCase();
    const requestUrl = config.RequestURL.trim();
    const bodyType = (config.Body || "MultipartFormData").toLowerCase();
    const headers = new Headers();
    for (const [key, value] of Object.entries(config.Headers || {})) {
      headers.set(key, resolveShareXRequestValue(value, filename));
    }
    const buildArguments = () => {
      const args = {};
      for (const [key, value] of Object.entries(config.Arguments || {})) {
        args[key] = resolveShareXRequestValue(value, filename);
      }
      return args;
    };
    let body;
    if (bodyType === "multipartformdata" || bodyType === "formdata") {
      headers.delete("content-type");
      const formData = new FormData();
      const fileField = config.FileFormName || "file";
      formData.append(fileField, fileBlob, filename);
      const args = buildArguments();
      for (const [key, value] of Object.entries(args)) {
        formData.append(key, value);
      }
      body = formData;
    } else if (bodyType === "binary") {
      body = fileBlob;
    } else if (bodyType === "json") {
      if (!headers.has("content-type")) {
        headers.set("content-type", "application/json");
      }
      const payload = buildArguments();
      body = JSON.stringify(payload);
    } else {
      throw new Error(`Unsupported ShareX Body type: ${config.Body || "unknown"}`);
    }
    const response = await uploadRequestWithTimeout(requestUrl, { method, headers, body });
    const responseText = await response.text();
    let responseJson = null;
    try {
      responseJson = responseText ? JSON.parse(responseText) : null;
    } catch {
      responseJson = null;
    }
    if (!response.ok) {
      const configuredError = resolveShareXTemplate(config.ErrorMessage, responseText, responseJson);
      throw new Error(configuredError || `Upload failed: ${response.status} ${response.statusText}`);
    }
    const configuredUrl = resolveShareXTemplate(config.URL, responseText, responseJson)?.trim();
    const fallbackUrl = typeof responseJson === "object" && responseJson && "url" in responseJson ? String(responseJson.url || "") : responseText.trim();
    const resultUrl = configuredUrl || fallbackUrl;
    if (!resultUrl) {
      throw new Error("No URL returned from ShareX uploader");
    }
    return resultUrl;
  }
  async function uploadToZipline(fileBlob, filename) {
    const { serviceUrl, ziplineToken, folderId } = settings.store;
    if (!serviceUrl || !ziplineToken) {
      throw new Error("Service URL and auth token are required");
    }
    const baseUrl = serviceUrl.replace(/\/+$/, "");
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const headers = {
      "Authorization": ziplineToken
    };
    if (folderId) {
      headers["x-zipline-folder"] = folderId;
    }
    if (settings.store.ziplineStripExtension) {
      headers["x-zipline-extensionless"] = "true";
    }
    if (settings.store.ziplineOriginalName) {
      headers["x-zipline-original-name"] = "true";
    }
    const response = await uploadRequestWithTimeout(`${baseUrl}/api/upload`, {
      method: "POST",
      headers,
      body: formData
    });
    const responseContentType = response.headers.get("content-type") || "";
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Upload failed: ${response.status} ${errorText}`);
    }
    if (!responseContentType.includes("application/json")) {
      throw new Error("Server returned invalid response (not JSON)");
    }
    const data = await response.json();
    if (data.files && data.files.length > 0 && data.files[0].url) {
      return data.files[0].url;
    }
    throw new Error("No URL returned from upload");
  }
  async function uploadToNest(fileBlob, filename) {
    const { nestToken } = settings.store;
    if (!nestToken) {
      throw new Error("Auth token is required");
    }
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const response = await uploadRequestWithTimeout("https://nest.rip/api/files/upload", {
      method: "POST",
      headers: {
        "Authorization": nestToken
      },
      body: formData
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Upload failed: ${response.status} ${errorText}`);
    }
    const data = await response.json();
    if (data.fileURL) {
      return data.fileURL;
    }
    throw new Error("No URL returned from upload");
  }
  function parseEncryptingHostDomains(raw) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error("Encrypting.host domains must be a JSON array of non-empty strings");
    }
    if (!Array.isArray(parsed) || parsed.some((domain) => typeof domain !== "string" || !domain.trim())) {
      throw new Error("Encrypting.host domains must be a JSON array of non-empty strings");
    }
    return parsed.map((domain) => domain.trim());
  }
  function getEncryptingHostConfig() {
    const {
      encryptingHostKey,
      encryptingHostUrlStyle,
      encryptingHostDomains,
      encryptingHostTitle,
      encryptingHostColor,
      encryptingHostFakelink
    } = settings.store;
    const key = encryptingHostKey?.trim() || "";
    if (!key) {
      throw new Error("Encrypting.host API key is required");
    }
    const style = encryptingHostUrlStyle || "query";
    if (style !== "query" && style !== "param" && style !== "fakelink" && style !== "embed") {
      throw new Error("Invalid Encrypting.host URL style");
    }
    const domainsRaw = encryptingHostDomains?.trim() || '["offensive"]';
    return {
      key,
      urlStyle: style,
      domains: parseEncryptingHostDomains(domainsRaw),
      title: encryptingHostTitle?.trim() || "",
      color: encryptingHostColor?.trim() || "",
      fakelink: encryptingHostFakelink?.trim() || ""
    };
  }
  async function uploadToEncryptingHost(fileBlob, filename) {
    const config = getEncryptingHostConfig();
    const formData = new FormData();
    formData.append("password", makeRandomHex2(16));
    formData.append("userKey", config.key);
    formData.append("urlStyle", config.urlStyle);
    formData.append("domains", JSON.stringify(config.domains));
    if (config.title) {
      formData.append("title", config.title);
    }
    if (config.color) {
      formData.append("color", config.color);
    }
    if (config.fakelink) {
      formData.append("fakelink", config.fakelink);
    }
    formData.append("file", fileBlob, filename);
    const response = await uploadRequestWithTimeout("https://encrypting.host/upload", {
      method: "POST",
      body: formData
    });
    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${text}`);
    }
    const parsedUrl = data?.url?.trim() || "";
    const fallbackUrl = text.trim().startsWith("http") ? text.trim() : "";
    const url = parsedUrl || fallbackUrl;
    if (!url) {
      throw new Error("No URL returned from upload");
    }
    return url;
  }
  function isConfigured() {
    const {
      serviceType,
      serviceUrl,
      ziplineToken,
      nestToken
    } = settings.store;
    switch (serviceType) {
      case "nest" /* NEST */:
        return Boolean(nestToken);
      case "ezhost" /* EZHOST */:
        return Boolean(settings.store.ezHostKey);
      case "encryptinghost" /* ENCRYPTINGHOST */:
        return Boolean(settings.store.encryptingHostKey);
      case "s3" /* S3 */:
        return isS3Configured();
      case "catbox" /* CATBOX */:
        return true;
      case "0x0" /* ZEROX0 */:
        return Boolean(Native2);
      case "litterbox" /* LITTERBOX */:
      case "gofile" /* GOFILE */:
      case "tmpfiles" /* TMPFILES */:
      case "buzzheavier" /* BUZZHEAVIER */:
      case "tempsh" /* TEMPSH */:
      case "filebin" /* FILEBIN */:
      case "pixeldrain" /* PIXELDRAIN */:
        return true;
      case "pixelvault" /* PIXELVAULT */:
        return Boolean(settings.store.pixelVaultKey);
      case "webdav" /* WEBDAV */:
        return Boolean(settings.store.webdavUrl);
      case "sharex" /* SHAREX */:
        try {
          parseShareXConfigFromSettings();
          return true;
        } catch {
          return false;
        }
      case "zipline" /* ZIPLINE */:
      default:
        return Boolean(serviceUrl && ziplineToken);
    }
  }
  async function uploadToEzHost(fileBlob, filename) {
    const { ezHostKey } = settings.store;
    if (!ezHostKey) throw new Error("E-Z Host API key is required");
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const headers = { key: ezHostKey };
    const response = await uploadRequestWithTimeout("https://api.e-z.host/files", {
      method: "POST",
      headers,
      body: formData
    });
    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Upload failed: ${response.status} ${text}`);
    }
    const data = await response.json();
    if (!data || !data.success) {
      throw new Error(data?.error || "Upload failed");
    }
    const url = data.imageUrl || data.rawUrl;
    if (!url) throw new Error("No URL returned from upload");
    return url;
  }
  async function uploadToCatbox(fileBlob, filename) {
    const { catboxUserhash } = settings.store;
    const formData = new FormData();
    formData.append("reqtype", "fileupload");
    if (catboxUserhash) formData.append("userhash", catboxUserhash);
    formData.append("fileToUpload", fileBlob, filename);
    const response = await uploadRequestWithTimeout("https://catbox.moe/user/api.php", {
      method: "POST",
      body: formData
    });
    if (!response.ok) throw new Error(`Upload failed: ${response.status} ${await response.text()}`);
    const text = (await response.text()).trim();
    if (!text) throw new Error("No URL returned from upload");
    return text;
  }
  async function uploadTo0x0(fileBlob, filename) {
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const response = await uploadRequestWithTimeout("https://0x0.st", {
      method: "POST",
      body: formData
    });
    if (!response.ok) throw new Error(`Upload failed: ${response.status} ${await response.text()}`);
    const text = (await response.text()).trim();
    if (!text) throw new Error("No URL returned from upload");
    return text;
  }
  async function uploadToLitterbox(fileBlob, filename) {
    const expiry = settings.store.litterboxExpiry || "24h";
    const formData = new FormData();
    formData.append("reqtype", "fileupload");
    formData.append("time", expiry);
    formData.append("fileToUpload", fileBlob, filename);
    const response = await uploadRequestWithTimeout("https://litterbox.catbox.moe/resources/internals/api.php", {
      method: "POST",
      body: formData
    });
    if (!response.ok) throw new Error(`Upload failed: ${response.status} ${await response.text()}`);
    const text = (await response.text()).trim();
    if (!text) throw new Error("No URL returned from upload");
    return text;
  }
  async function uploadToGofile(fileBlob, filename) {
    const { gofileToken } = settings.store;
    const formData = new FormData();
    if (gofileToken?.trim()) {
      formData.append("token", gofileToken.trim());
    }
    formData.append("file", fileBlob, filename);
    const uploadUrl = "https://upload.gofile.io/uploadfile";
    const response = await uploadRequestWithTimeout(uploadUrl, {
      method: "POST",
      body: formData
    });
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${await response.text()}`);
    }
    const data = await response.json();
    if (data.status !== "ok") {
      throw new Error(data.error || "Upload failed");
    }
    const url = data.data?.downloadPage || (data.data?.code ? `https://gofile.io/d/${data.data.code}` : "");
    if (!url) throw new Error("No URL returned from upload");
    return url;
  }
  async function uploadToTmpfiles(fileBlob, filename) {
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const uploadUrl = "https://tmpfiles.org/api/v1/upload";
    const response = await uploadRequestWithTimeout(uploadUrl, {
      method: "POST",
      body: formData
    });
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${await response.text()}`);
    }
    const data = await response.json();
    const url = data.data?.url;
    if (!url || data.status !== "success") {
      throw new Error("No URL returned from upload");
    }
    return url.includes("tmpfiles.org/") && !url.includes("/dl/") ? url.replace(/tmpfiles\.org\/(\d+)/, "tmpfiles.org/dl/$1") : url;
  }
  async function uploadToBuzzheavier(fileBlob, filename) {
    const uploadUrl = `https://w.buzzheavier.com/${encodeURIComponent(filename)}`;
    const response = await uploadRequestWithTimeout(uploadUrl, {
      method: "PUT",
      body: fileBlob
    });
    const text = await response.text();
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${text}`);
    }
    try {
      const data = JSON.parse(text);
      const id = data.data?.id;
      if (data.code === 201 && id) {
        return `https://buzzheavier.com/${id}`;
      }
    } catch {
    }
    const fallback = text.trim();
    if (!fallback) throw new Error("No URL returned from upload");
    return fallback;
  }
  async function uploadToTempSh(fileBlob, filename) {
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const uploadUrl = "https://temp.sh/upload";
    const response = await uploadRequestWithTimeout(uploadUrl, {
      method: "POST",
      body: formData
    });
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${await response.text()}`);
    }
    const text = (await response.text()).trim();
    if (!text) throw new Error("No URL returned from upload");
    return text;
  }
  function makeRandomHex2(length = 12) {
    const bytes = new Uint8Array(length);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  async function uploadToFilebin(fileBlob, filename) {
    const binId = makeRandomHex2(6);
    const uploadUrl = `https://filebin.net/${binId}/${encodeURIComponent(filename)}`;
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const response = await uploadRequestWithTimeout(uploadUrl, {
      method: "POST",
      body: formData
    });
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${await response.text()}`);
    }
    return `https://filebin.net/${binId}/${encodeURIComponent(filename)}`;
  }
  async function uploadToPixelVault(fileBlob, filename) {
    const { pixelVaultKey } = settings.store;
    if (!pixelVaultKey?.trim()) {
      throw new Error("PixelVault upload key is required");
    }
    const formData = new FormData();
    formData.append("file", fileBlob, filename);
    const response = await uploadRequestWithTimeout("https://pixelvault.co/", {
      method: "POST",
      headers: {
        Authorization: pixelVaultKey.trim()
      },
      body: formData
    });
    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status} ${text}`);
    }
    const url = data?.resource || data?.url || text.trim();
    if (!url) {
      throw new Error("No URL returned from upload");
    }
    return url;
  }
  async function uploadToPixelDrain(fileBlob, filename) {
    const { pixelDrainKey } = settings.store;
    const headers = {};
    if (pixelDrainKey?.trim()) {
      headers.Authorization = `Basic ${btoa(`:${pixelDrainKey.trim()}`)}`;
    }
    const response = await uploadRequestWithTimeout(`https://pixeldrain.com/api/file/${encodeURIComponent(filename)}`, {
      method: "PUT",
      headers,
      body: fileBlob
    });
    const text = await response.text();
    let data = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
    if (!response.ok) {
      throw new Error(data?.message || `Upload failed: ${response.status} ${text}`);
    }
    if (!data?.id) {
      throw new Error(data?.message || "No URL returned from upload");
    }
    return `https://pixeldrain.com/u/${data.id}`;
  }
  function buildWebdavAuthHeader() {
    const { webdavUsername, webdavPassword } = settings.store;
    if (webdavUsername?.trim() && webdavPassword?.trim()) {
      return `Basic ${btoa(`${webdavUsername.trim()}:${webdavPassword.trim()}`)}`;
    }
    return null;
  }
  async function createWebdavShare(relativePath, serverOrigin, filename) {
    const { webdavServerType, webdavShareType } = settings.store;
    const ocsVersion = webdavServerType === "owncloud" ? "v1" : "v2";
    const ocsUrl = `${serverOrigin}/ocs/${ocsVersion}.php/apps/files_sharing/api/v1/shares?format=json`;
    const authHeader = buildWebdavAuthHeader();
    const ocsHeaders = {
      "OCS-APIRequest": "true",
      "Content-Type": "application/x-www-form-urlencoded"
    };
    if (authHeader) {
      ocsHeaders.Authorization = authHeader;
    }
    const body = new URLSearchParams({
      path: `/${relativePath}`,
      shareType: "3",
      permissions: "1"
    }).toString();
    const response = await uploadRequestWithTimeout(ocsUrl, {
      method: "POST",
      headers: ocsHeaders,
      body
    });
    const responseText = await response.text();
    if (!response.ok) {
      throw new Error(`Failed to create public share: ${response.status} ${responseText}`);
    }
    let shareData;
    try {
      shareData = JSON.parse(responseText);
    } catch {
      throw new Error(`Failed to parse share response: ${responseText.slice(0, 200)}`);
    }
    const shareToken = shareData?.ocs?.data?.token ?? "";
    if (!shareToken) {
      const meta = shareData?.ocs?.meta;
      const description = meta ? `${meta.status || "unknown"} (${meta.statuscode || "?"})` : "no token in response";
      throw new Error(`Failed to create public share: ${description}`);
    }
    const shareType = webdavShareType || "share-page";
    const sharePageUrl = shareData.ocs?.data?.url || `${serverOrigin}/s/${shareToken}`;
    const directDownloadUrl = webdavServerType === "owncloud" ? `${serverOrigin}/remote.php/dav/public-files/${shareToken}` : `${serverOrigin}/public.php/dav/files/${shareToken}`;
    if (shareType === "direct-download") {
      return directDownloadUrl;
    }
    if (shareType === "markdown") {
      return `[${filename}](${directDownloadUrl})`;
    }
    return sharePageUrl;
  }
  async function uploadToWebdav(fileBlob, filename) {
    const { webdavUrl, webdavServerType, webdavDirectory } = settings.store;
    if (!webdavUrl) {
      throw new Error("WebDAV server URL is required");
    }
    const authHeader = buildWebdavAuthHeader();
    const baseUrl = webdavUrl.replace(/\/+$/, "");
    const dir = (webdavDirectory || "").replace(/^\/+|\/+$/g, "");
    const relativePath = dir ? `${dir}/${filename}` : filename;
    const encodedDir = dir ? dir.split("/").map(encodeURIComponent).join("/") + "/" : "";
    const uploadUrl = `${baseUrl}/${encodedDir}${encodeURIComponent(filename)}`;
    const serverType = webdavServerType || "nextcloud";
    const requestHeaders = {
      "Content-Type": fileBlob.type || "application/octet-stream"
    };
    if (authHeader) {
      requestHeaders.Authorization = authHeader;
    }
    const response = await uploadRequestWithTimeout(uploadUrl, {
      method: "PUT",
      headers: requestHeaders,
      body: fileBlob
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Upload failed: ${response.status} ${errorText}`);
    }
    if (serverType === "generic") {
      return uploadUrl;
    }
    let serverOrigin;
    try {
      serverOrigin = new URL(webdavUrl).origin;
    } catch {
      throw new Error("Invalid WebDAV server URL");
    }
    return await createWebdavShare(relativePath, serverOrigin, filename);
  }
  async function uploadToService(serviceType, fileBlob, filename) {
    switch (serviceType) {
      case "zipline" /* ZIPLINE */:
        return uploadToZipline(fileBlob, filename);
      case "nest" /* NEST */:
        return uploadToNest(fileBlob, filename);
      case "ezhost" /* EZHOST */:
        return uploadToEzHost(fileBlob, filename);
      case "encryptinghost" /* ENCRYPTINGHOST */:
        return uploadToEncryptingHost(fileBlob, filename);
      case "s3" /* S3 */:
        return uploadToS3(fileBlob, filename, uploadRequestWithTimeout);
      case "catbox" /* CATBOX */:
        return uploadToCatbox(fileBlob, filename);
      case "0x0" /* ZEROX0 */:
        return uploadTo0x0(fileBlob, filename);
      case "litterbox" /* LITTERBOX */:
        return uploadToLitterbox(fileBlob, filename);
      case "sharex" /* SHAREX */:
        return uploadToShareX(fileBlob, filename);
      case "gofile" /* GOFILE */:
        return uploadToGofile(fileBlob, filename);
      case "tmpfiles" /* TMPFILES */:
        return uploadToTmpfiles(fileBlob, filename);
      case "buzzheavier" /* BUZZHEAVIER */:
        return uploadToBuzzheavier(fileBlob, filename);
      case "tempsh" /* TEMPSH */:
        return uploadToTempSh(fileBlob, filename);
      case "filebin" /* FILEBIN */:
        return uploadToFilebin(fileBlob, filename);
      case "pixelvault" /* PIXELVAULT */:
        return uploadToPixelVault(fileBlob, filename);
      case "pixeldrain" /* PIXELDRAIN */:
        return uploadToPixelDrain(fileBlob, filename);
      case "webdav" /* WEBDAV */:
        return uploadToWebdav(fileBlob, filename);
      default:
        throw new Error("Unknown service type");
    }
  }
  var EXE_BLOCKED_SERVICES = /* @__PURE__ */ new Set([
    "catbox" /* CATBOX */,
    "litterbox" /* LITTERBOX */,
    "0x0" /* ZEROX0 */
  ]);
  function getEmbedProxyService() {
    const service = settings.store.embedProxyService;
    return service === "nfp" ? service : "cors";
  }
  function shouldProxyEmbedUrl(url) {
    const ext = getUrlExtension(url)?.toLowerCase();
    if (!ext) {
      return false;
    }
    return getMimeFromExtension(ext).startsWith("video/");
  }
  function applyEmbedProxy(url) {
    if (!settings.store.embedProxyEnabled) {
      return url;
    }
    const service = getEmbedProxyService();
    if (!shouldProxyEmbedUrl(url)) {
      return url;
    }
    switch (service) {
      case "cors":
        return toProxyUrl(url);
      case "nfp":
        return `https://discord.nfp.is/?v=${encodeURIComponent(url)}`;
      default:
        return toProxyUrl(url);
    }
  }
  function isExeFileName(fileName) {
    return fileName.toLowerCase().endsWith(".exe");
  }
  function canServiceHandleFile(service, fileName) {
    if (service === "0x0" /* ZEROX0 */ && !Native2) {
      return false;
    }
    if (isExeFileName(fileName) && EXE_BLOCKED_SERVICES.has(service)) {
      return false;
    }
    return true;
  }
  function normalizePrimaryService(primary, fileName) {
    if (canServiceHandleFile(primary, fileName)) {
      return primary;
    }
    if (isExeFileName(fileName)) {
      return "gofile" /* GOFILE */;
    }
    if (!Native2 && primary === "0x0" /* ZEROX0 */) {
      return "catbox" /* CATBOX */;
    }
    return primary;
  }
  function buildUploadOrder(primary, fileName) {
    const { disableFallbacks } = settings.store;
    const effectivePrimary = normalizePrimaryService(primary, fileName);
    const order = [effectivePrimary];
    if (disableFallbacks) {
      return order;
    }
    for (const fallback of getFallbackServices()) {
      if (fallback !== effectivePrimary && canServiceHandleFile(fallback, fileName)) {
        order.push(fallback);
      }
    }
    return order;
  }
  function finalizeUploadedUrl(url) {
    if (!settings.store.stripQueryParams) {
      return url;
    }
    try {
      const parsed = new URL(url);
      parsed.search = "";
      return parsed.href;
    } catch {
      return url;
    }
  }
  function getAllowedExtensions() {
    const raw = settings.store.uploadAllowedFileTypes?.trim();
    if (!raw) return null;
    const exts = raw.split(/[\s,;]+/).map((e) => e.trim().toLowerCase()).filter(Boolean);
    return exts.length > 0 ? new Set(exts) : null;
  }
  function isFileTypeAllowed(file) {
    const allowed = getAllowedExtensions();
    if (!allowed) return true;
    const ext = getFilenameExtension(file.name);
    return ext !== void 0 && allowed.has(ext);
  }
  function getFilenameExtension(filename) {
    const dotIndex = filename.lastIndexOf(".");
    if (dotIndex < 1 || dotIndex === filename.length - 1) return void 0;
    const ext = filename.slice(dotIndex + 1).toLowerCase();
    return ext.length <= 10 ? ext : void 0;
  }
  async function notifyUploadSuccess(finalUrl, forceSend) {
    if (settings.store.autoCopy) {
      if (!finalUrl || !finalUrl.trim()) {
        showToast({ text: "Upload successful, but no URL was available to copy" });
        return;
      }
      try {
        await copyToClipboard(finalUrl);
        showToast({ text: "Upload successful, URL copied to clipboard", variant: "success" });
      } catch (error) {
        logger.warn("Upload succeeded but clipboard copy failed", error);
        showToast({ text: "Upload successful, but failed to copy URL" });
      }
    } else {
      showToast({ text: "Upload successful", variant: "success" });
    }
    const autoSend = forceSend || settings.store.autoSend;
    const { autoFormat } = settings.store;
    if (autoSend) {
      insertTextIntoChatInputBox(autoFormat ? `<${finalUrl}>` : finalUrl);
    }
  }
  async function uploadWithFallbacks(fileBlob, filename, primary) {
    const uploadOrder = buildUploadOrder(primary, filename);
    const attempted = [];
    let lastError = "Unknown error";
    setUploadState({
      phase: "uploading",
      fileName: filename,
      totalAttempts: uploadOrder.length,
      attempt: 1,
      percent: 5,
      transferredBytes: 0,
      totalBytes: fileBlob.size,
      status: `Starting upload via ${serviceLabels[uploadOrder[0]]}...`,
      currentService: uploadOrder[0],
      currentServiceLabel: serviceLabels[uploadOrder[0]],
      canCancel: true
    });
    for (const service of uploadOrder) {
      if (cancelRequested) throw new Error("Upload cancelled by user");
      const attempt = attempted.length + 1;
      setUploadState({
        phase: attempt === 1 ? "uploading" : "retrying",
        attempt,
        currentService: service,
        currentServiceLabel: serviceLabels[service],
        transferredBytes: 0,
        totalBytes: fileBlob.size,
        percent: 0,
        status: attempt === 1 ? `Uploading via ${serviceLabels[service]}...` : `Retrying with ${serviceLabels[service]} (${attempt}/${uploadOrder.length})...`
      });
      try {
        const uploadedUrl = await uploadToService(service, fileBlob, filename);
        if (attempted.length) {
          showToast({ text: `Upload succeeded with ${serviceLabels[service]} after fallback`, variant: "success" });
        }
        setUploadState({
          phase: "success",
          percent: 100,
          attempt,
          currentService: service,
          currentServiceLabel: serviceLabels[service],
          status: `Uploaded successfully via ${serviceLabels[service]}.`,
          canCancel: false
        });
        return uploadedUrl;
      } catch (error) {
        if (isUploadCancelledError(error)) {
          throw error;
        }
        const message = error instanceof Error ? error.message : "Unknown error";
        attempted.push(serviceLabels[service]);
        lastError = message;
        logger.warn(`Upload failed for ${serviceLabels[service]}: ${message}`);
        setUploadState({
          phase: "retrying",
          attempt,
          currentService: service,
          currentServiceLabel: serviceLabels[service],
          status: `${serviceLabels[service]} failed: ${message}`,
          percent: Math.min(95, 10 + Math.round(attempt / uploadOrder.length * 80))
        });
      }
    }
    setUploadState({
      phase: "failed",
      status: `All upload services failed. Last error: ${lastError}`,
      canCancel: false,
      percent: 0
    });
    throw new Error(`All upload services failed. Last error: ${lastError}. Tried: ${attempted.join(", ")}`);
  }
  async function normalizeUploadBlob(blob, sourceUrl) {
    let sourceFileName = "";
    if (blob instanceof File && blob.name) {
      sourceFileName = blob.name;
    } else if (sourceUrl && URL.canParse(sourceUrl)) {
      const segment = new URL(sourceUrl).pathname.split("/").pop();
      if (segment) sourceFileName = decodeURIComponent(segment);
    }
    const extGuessFromSource = sourceUrl ? getUrlExtension(sourceUrl) : void 0;
    let ext = await getExtensionFromBytes(blob) || getExtensionFromMime(blob.type) || getFilenameExtension(sourceFileName) || extGuessFromSource || "bin";
    if (ext === "apng" && settings.store.apngToGif) {
      const gifBlob = await convertApngToGif(blob);
      if (gifBlob) {
        blob = gifBlob;
        ext = "gif";
      } else {
        showToast({ text: "APNG to GIF conversion failed, uploading as APNG", variant: "critical" });
      }
    }
    const mimeType = getMimeFromExtension(ext);
    const { preserveOriginalFilename } = settings.store;
    let filename = `upload.${ext}`;
    if (preserveOriginalFilename && sourceFileName) {
      const dotIndex = sourceFileName.lastIndexOf(".");
      filename = `${sourceFileName.slice(0, dotIndex < 0 ? void 0 : dotIndex)}.${ext}`;
    }
    return {
      blob: new Blob([blob], { type: mimeType }),
      filename
    };
  }
  async function uploadPreparedBlob(blob, sourceUrl, forceSend) {
    const primary = settings.store.serviceType;
    const { blob: normalizedBlob, filename } = await normalizeUploadBlob(blob, sourceUrl);
    setUploadState({ fileName: filename, status: "File ready, starting upload...", percent: 4 });
    const uploadedUrl = await uploadWithFallbacks(normalizedBlob, filename, primary);
    const finalUrl = applyEmbedProxy(finalizeUploadedUrl(uploadedUrl));
    await notifyUploadSuccess(finalUrl, forceSend);
    return finalUrl;
  }
  function reportUploadFailure(error, logLabel) {
    const message = error instanceof Error ? error.message : "Unknown error";
    if (isUploadCancelledError(error)) {
      showToast({ text: "Upload cancelled" });
      setUploadState({ phase: "cancelled", status: "Upload cancelled.", canCancel: false, percent: 0 });
    } else {
      showToast({ text: `Upload failed: ${message}`, variant: "critical" });
      logger.error(logLabel, error);
      setUploadState({ phase: "failed", status: `Upload failed: ${message}`, canCancel: false, percent: 0 });
    }
  }
  function finishUpload() {
    isUploading = false;
    activeAbortController = null;
    activeXhr = null;
    setTimeout(() => resetUploadState(), 1800);
  }
  async function uploadFile(url) {
    if (isUploading) {
      showToast({ text: "Upload already in progress" });
      return;
    }
    if (!isConfigured()) {
      showToast({ text: "Please configure FileUpload settings first", variant: "critical" });
      return;
    }
    isUploading = true;
    cancelRequested = false;
    setUploadState({
      phase: "preparing",
      fileName: "",
      currentService: null,
      currentServiceLabel: "",
      attempt: 0,
      totalAttempts: 0,
      percent: 1,
      status: "Preparing upload...",
      canCancel: true
    });
    try {
      let fetchUrl = url;
      if (url.includes("/stickers/") && url.includes("passthrough=false")) {
        fetchUrl = url.replace("passthrough=false", "passthrough=true");
      }
      let blob;
      let contentType = "";
      if (Native2) {
        const res = await Native2.fetchFile(fetchUrl);
        if (res.success && res.data) {
          contentType = res.contentType || "";
          blob = new Blob([res.data], { type: contentType });
        } else {
          const response = await fetch(fetchUrl);
          if (!response.ok) {
            throw new Error(`Failed to fetch file: ${response.status}`);
          }
          contentType = response.headers.get("content-type") || "";
          blob = await response.blob();
        }
      } else {
        const response = await fetchWithTimeout(fetchUrl, {
          method: "GET"
        });
        if (!response.ok) {
          throw new Error(`Failed to fetch file: ${response.status}`);
        }
        contentType = response.headers.get("content-type") || "";
        blob = await response.blob();
      }
      if (contentType && !blob.type) {
        blob = new Blob([blob], { type: contentType });
      }
      await uploadPreparedBlob(blob, url);
    } catch (error) {
      reportUploadFailure(error, "Upload error");
    } finally {
      finishUpload();
    }
  }
  async function uploadPickedFile() {
    const file = await chooseFile("*/*");
    if (!file) return;
    if (!isFileTypeAllowed(file)) {
      showToast({ text: "File type not allowed by current filter", variant: "critical" });
      return;
    }
    await uploadProvidedFiles([file]);
  }
  async function uploadProvidedFiles(files, forceSend) {
    if (isUploading) {
      showToast({ text: "Upload already in progress" });
      return;
    }
    if (!isConfigured()) {
      showToast({ text: "Please configure FileUpload settings first", variant: "critical" });
      return;
    }
    if (!files.length) return;
    const uploadFiles = files.filter((file) => Boolean(file) && isFileTypeAllowed(file));
    if (!uploadFiles.length) return;
    isUploading = true;
    cancelRequested = false;
    try {
      for (let i = 0; i < uploadFiles.length; i++) {
        const file = uploadFiles[i];
        const current = i + 1;
        const suffix = uploadFiles.length > 1 ? ` (${current}/${uploadFiles.length})` : "";
        setUploadState({
          phase: "preparing",
          fileName: file.name,
          currentService: null,
          currentServiceLabel: "",
          attempt: 0,
          totalAttempts: 0,
          percent: 2,
          status: `Preparing ${file.name}${suffix}...`,
          canCancel: true
        });
        await uploadPreparedBlob(file, void 0, forceSend);
      }
    } catch (error) {
      reportUploadFailure(error, "Manual upload error");
    } finally {
      finishUpload();
    }
  }

  // vendor/Equicord/src/equicordplugins/fileUpload/index.tsx
  var cl2 = classNameFactory("vc-file-upload-");
  var DiscordFileLimits = findByPropsLazy("getUserMaxFileSize");
  var uploadAddFilesInterceptor = null;
  var pasteEventListener = null;
  function toFiniteLimit(value) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() !== "") {
      const parsed = Number(value);
      if (Number.isFinite(parsed)) return parsed;
    }
    return void 0;
  }
  function getPayloadChannelId(payload) {
    if (typeof payload.channelId === "string" && payload.channelId !== "") return payload.channelId;
    const { channel } = payload;
    if (channel && typeof channel === "object" && "id" in channel && typeof channel.id === "string") return channel.id;
    return void 0;
  }
  function getGuildIdForPayload(payload, channelId) {
    if (typeof payload.guildId === "string" && payload.guildId !== "") return payload.guildId;
    const { guild } = payload;
    if (guild && typeof guild === "object" && "id" in guild && typeof guild.id === "string") return guild.id;
    const { channel } = payload;
    if (channel && typeof channel === "object") {
      if ("guild_id" in channel && typeof channel.guild_id === "string") return channel.guild_id;
      if ("guildId" in channel && typeof channel.guildId === "string") return channel.guildId;
    }
    if (channelId) {
      const guildId = ChannelStore.getChannel(channelId)?.guild_id;
      if (typeof guildId === "string") return guildId;
    }
    return void 0;
  }
  function getDiscordChannelLimit(channelId) {
    if (!channelId) return void 0;
    const channel = ChannelStore.getChannel(channelId);
    if (!channel) return void 0;
    const channelGetter = DiscordFileLimits.getChannelMaxFileSize;
    if (typeof channelGetter !== "function") return void 0;
    return toFiniteLimit(channelGetter(channel));
  }
  function getDiscordGuildLimit(guildId) {
    if (!guildId) return void 0;
    const guild = GuildStore.getGuild(guildId);
    if (!guild) return void 0;
    const guildGetter = DiscordFileLimits.getGuildMaxFileSize;
    if (typeof guildGetter === "function") {
      const limit = toFiniteLimit(guildGetter(guild));
      if (limit !== void 0) return limit;
    }
    const { features } = guild;
    const featureNames = features instanceof Set ? Array.from(features) : Array.isArray(features) ? [...features] : [];
    if (featureNames.includes("MAX_FILE_SIZE_100_MB")) return 100 * 1024 * 1024;
    if (featureNames.includes("MAX_FILE_SIZE_50_MB")) return 50 * 1024 * 1024;
    return void 0;
  }
  function getManualLimitBytes() {
    const manualMB = settings.store.customDiscordFileSizeLimitMB;
    if (typeof manualMB !== "number" || !Number.isFinite(manualMB) || manualMB <= 0) return void 0;
    return manualMB * 1024 * 1024;
  }
  function shouldInterceptUploadFiles(files, payload) {
    if (!settings.store.bypassDiscordUploadOnlyOverLimit) return true;
    const directLimit = [
      payload.maxFileSize,
      payload.fileSizeLimit,
      payload.maxFileBytes,
      payload.fileSizeBytes,
      payload.limits?.fileSize,
      payload.limits?.maxFileSize
    ].map(toFiniteLimit).find((limit) => limit !== void 0);
    if (directLimit !== void 0) return files.some((file) => file.size > directLimit);
    const manualLimit = getManualLimitBytes();
    if (manualLimit !== void 0) return files.some((file) => file.size > manualLimit);
    const channelId = getPayloadChannelId(payload);
    const guildId = getGuildIdForPayload(payload, channelId);
    const candidates = [
      getDiscordChannelLimit(channelId),
      getDiscordGuildLimit(guildId),
      toFiniteLimit(DiscordFileLimits.getUserMaxFileSize(UserStore.getCurrentUser()))
    ].filter((limit) => limit !== void 0);
    if (!candidates.length) return false;
    return files.some((file) => file.size > Math.max(...candidates));
  }
  function extractFilesFromValue(value) {
    if (value instanceof File) return [value];
    if (!Array.isArray(value)) return [];
    return value.flatMap((entry) => {
      if (entry instanceof File) return [entry];
      if (!entry || typeof entry !== "object") return [];
      const uploadFile2 = "file" in entry ? entry.file : null;
      if (uploadFile2 instanceof File) return [uploadFile2];
      const item = "item" in entry && entry.item && typeof entry.item === "object" ? entry.item : null;
      if (!item || !("file" in item)) return [];
      return item.file instanceof File ? [item.file] : [];
    });
  }
  function interceptUploadAddFiles(event) {
    if (!event || typeof event !== "object" || !("type" in event)) return;
    const payload = event;
    if (payload.type !== "UPLOAD_ATTACHMENT_ADD_FILES") return;
    if (payload.draftType !== DraftType.ChannelMessage) return;
    if (!settings.store.bypassDiscordUpload || !isConfigured()) return;
    const files = [
      ...extractFilesFromValue(payload.files),
      ...extractFilesFromValue(payload.uploads),
      ...extractFilesFromValue(payload.items)
    ];
    const uniqueFiles = Array.from(new Set(files)).filter((f) => isFileTypeAllowed(f));
    if (!uniqueFiles.length) return;
    if (!shouldInterceptUploadFiles(uniqueFiles, payload)) return;
    payload.files = [];
    payload.uploads = [];
    payload.items = [];
    void uploadProvidedFiles(uniqueFiles);
  }
  function handlePaste(event) {
    const files = Array.from(event.clipboardData?.files || []);
    if (files.length === 0) return;
    if (!settings.store.autoUploadPastedFiles || !isConfigured()) return;
    const allowed = files.filter((f) => isFileTypeAllowed(f));
    if (allowed.length === 0) return;
    event.preventDefault();
    event.stopPropagation();
    void uploadProvidedFiles(allowed);
  }
  function formatBytes(bytes) {
    if (!bytes) return "";
    const units = ["B", "KB", "MB", "GB"];
    let value = bytes;
    let unitIndex = 0;
    while (value >= 1024 && unitIndex < units.length - 1) {
      value /= 1024;
      unitIndex++;
    }
    return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
  }
  var ProgressBarInner = () => {
    const [state2, setState] = useState2(getUploadState);
    useEffect2(() => subscribeUploadState(() => setState(getUploadState())), []);
    if (state2.phase === "idle") return null;
    const percentage = Math.max(0, Math.min(100, state2.percent));
    const progressLabel = state2.totalBytes > 0 ? `${Math.round(percentage)}% - ${formatBytes(state2.transferredBytes)} of ${formatBytes(state2.totalBytes)}` : `${Math.round(percentage)}%`;
    return /* @__PURE__ */ __h(
      "div",
      {
        className: cl2("progress-wrap"),
        "data-phase": state2.phase
      },
      /* @__PURE__ */ __h("div", { className: cl2("progress-head") }, /* @__PURE__ */ __h("div", { className: cl2("progress-label") }, state2.status || "Uploading..."), /* @__PURE__ */ __h("div", { className: cl2("progress-meta") }, /* @__PURE__ */ __h("span", { className: cl2("progress-percent") }, progressLabel), /* @__PURE__ */ __h("span", { className: cl2("progress-attempt") }, state2.attempt > 0 && state2.totalAttempts > 0 ? `${state2.attempt}/${state2.totalAttempts}` : ""), state2.canCancel && /* @__PURE__ */ __h(
        "button",
        {
          className: cl2("progress-cancel"),
          type: "button",
          onClick: cancelCurrentUpload
        },
        "Cancel"
      ))),
      /* @__PURE__ */ __h("div", { className: cl2("progress-track") }, /* @__PURE__ */ __h(
        "div",
        {
          className: cl2("progress-fill"),
          style: { width: `${percentage}%` }
        }
      )),
      /* @__PURE__ */ __h("div", { className: cl2("progress-file") }, state2.fileName || "", state2.currentServiceLabel ? ` \u2022 ${state2.currentServiceLabel}` : "")
    );
  };
  var ProgressBar = fileUpload_default.wrap(ProgressBarInner, { noop: true });
  var messageContextMenuPatch = (children, props) => {
    if (!props) return;
    const { itemSrc, itemHref, target } = props;
    const url = getMediaUrl({ src: itemSrc, href: itemHref, target });
    if (!url) return;
    const group = findGroupChildrenByChildId("open-native-link", children) ?? findGroupChildrenByChildId("copy-link", children);
    if (group && !group.some((child) => child?.props?.id === "file-upload")) {
      const serviceType = settings.store.serviceType;
      const serviceName = serviceLabels[serviceType];
      group.push(
        /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            label: `Upload to ${serviceName}`,
            key: "file-upload",
            id: "file-upload",
            action: () => uploadFile(url)
          }
        )
      );
    }
  };
  var imageContextMenuPatch = (children, props) => {
    if (!props) return;
    if ("href" in props && !props.src) return;
    const url = getMediaUrl(props);
    if (!url) return;
    if (children.some((child) => child?.props?.id === "file-upload-group")) return;
    const serviceType = settings.store.serviceType;
    const serviceName = serviceLabels[serviceType];
    children.push(
      /* @__PURE__ */ __h(Menu.MenuGroup, { id: "file-upload-group" }, /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          label: `Upload to ${serviceName}`,
          key: "file-upload",
          id: "file-upload",
          action: () => uploadFile(url)
        }
      ))
    );
  };
  async function handleUploadFileFromDraft(upload) {
    const file = upload.item?.file;
    if (!file) return;
    if (!isFileTypeAllowed(file)) {
      showToast({ text: "File type not allowed by current filter", variant: "critical" });
      return;
    }
    if (!isConfigured()) {
      showToast({ text: "Please configure FileUpload settings first", variant: "critical" });
      return;
    }
    try {
      await uploadProvidedFiles([file], true);
      upload.removeFromMsgDraft();
    } catch (e) {
      logger.warn("Draft upload encountered an unexpected error", e);
    }
  }
  var ExternalIcon = () => /* @__PURE__ */ __h(OpenExternalIcon, { height: 24, width: 24 });
  var channelAttachMenuPatch = (children, props) => {
    const channel = props?.channel;
    if (!channel) return;
    if (channel.guild_id && !PermissionStore.can(PermissionsBits.SEND_MESSAGES, channel)) return;
    if (children.some((child) => child?.props?.id === "file-upload-manual" || child?.props?.id === "file-upload-uploads")) return;
    const uploads = UploadAttachmentStore.getUploads(channel.id, DraftType.ChannelMessage);
    const draftUploads = Array.isArray(uploads) ? uploads.filter((u) => u.item?.file && isFileTypeAllowed(u.item.file)) : [];
    if (draftUploads.length > 0) {
      children.splice(
        1,
        0,
        /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            id: "file-upload-uploads",
            key: "file-upload-uploads",
            label: "Upload to Host",
            iconLeft: ExternalIcon,
            leadingAccessory: {
              type: "icon",
              icon: ExternalIcon
            }
          },
          draftUploads.map((upload) => /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: `file-upload-draft-${upload.id}`,
              key: upload.id,
              label: upload.filename,
              action: () => handleUploadFileFromDraft(upload)
            }
          )),
          /* @__PURE__ */ __h(Menu.MenuSeparator, null),
          /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "file-upload-manual",
              key: "file-upload-manual",
              label: "Choose File...",
              action: () => uploadPickedFile()
            }
          )
        )
      );
    } else {
      children.splice(
        1,
        0,
        /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            id: "file-upload-manual",
            key: "file-upload-manual",
            label: "Upload to Host",
            iconLeft: ExternalIcon,
            leadingAccessory: {
              type: "icon",
              icon: ExternalIcon
            },
            action: () => uploadPickedFile()
          }
        )
      );
    }
  };
  var fileUpload_default3 = utils_types_default({
    name: "FileUpload",
    description: "Upload files to hosting services like Zipline, Nest, S3, and WebDAV",
    tags: ["Media"],
    authors: [Devs.creations, EquicordDevs.keircn, Devs.ScattrdBlade],
    settings,
    patches: [
      {
        find: ".CREATE_FORUM_POST||",
        replacement: {
          match: /(textValue:.{0,50}channelId:\i\.id\}\))(?:,\i(,))?/,
          replace: "$1,$self.renderUploadProgress()$2"
        }
      },
      // forces an early return on the file size limit nitro upsell modal
      {
        find: "#{intl::UPLOAD_AREA_TOO_LARGE_HELP_PREMIUM_TIER_1}",
        replacement: {
          match: /(?<=#{intl::UPLOAD_AREA_TOO_LARGE_HELP}.{0,250})Array\.from\(\i\)\.some/,
          replace: "$self.shouldBypassDiscordUploadSizeCheck()?false:$&"
        }
      }
    ],
    contextMenus: {
      "message": messageContextMenuPatch,
      "image-context": imageContextMenuPatch,
      "channel-attach": channelAttachMenuPatch
    },
    start() {
      if (uploadAddFilesInterceptor) {
        return;
      }
      uploadAddFilesInterceptor = (event) => interceptUploadAddFiles(event);
      FluxDispatcher.addInterceptor(uploadAddFilesInterceptor);
      pasteEventListener = (event) => handlePaste(event);
      document.addEventListener("paste", pasteEventListener, true);
    },
    stop() {
      if (!uploadAddFilesInterceptor) {
        return;
      }
      const index = FluxDispatcher._interceptors.indexOf(uploadAddFilesInterceptor);
      if (index > -1) {
        FluxDispatcher._interceptors.splice(index, 1);
      }
      uploadAddFilesInterceptor = null;
      if (pasteEventListener) {
        document.removeEventListener("paste", pasteEventListener, true);
        pasteEventListener = null;
      }
    },
    shouldBypassDiscordUploadSizeCheck() {
      return Boolean(settings.store.bypassDiscordUpload) && isConfigured();
    },
    renderUploadProgress() {
      return /* @__PURE__ */ __h(ProgressBar, null);
    }
  });

  // bridge-entry:entry
  startPlugin(fileUpload_default3, "".split(" "));
})();
