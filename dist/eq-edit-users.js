// @description Customize how users appear in your Discord client. (Equicord EditUsers, some features missing)
// @version 1.1.0
// @author Equicord (bridged)
// @permissions gateway discord messages http

(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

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

  // bridge-stub:@components/index::Equicord/src/plugins/editUsers/index.tsx
  var editUsers_default = stub("@components/index");
  var ErrorBoundary = stub("@components/index.ErrorBoundary");
  var PencilIcon = stub("@components/index.PencilIcon");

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
    const store4 = new Proxy({}, {
      get: (_, k2) => typeof k2 === "string" ? read(k2) : void 0,
      set: (_, k2, v) => {
        if (typeof k2 === "string") write(k2, v);
        return true;
      },
      has: (_, k2) => k2 in def,
      ownKeys: () => Object.keys(def),
      getOwnPropertyDescriptor: (_, k2) => k2 in def ? { enumerable: true, configurable: true, value: read(k2) } : void 0
    });
    const settings2 = { def, store: store4, plain: store4, use: () => store4, pluginName: "", onChange() {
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
    for (const [type, handler] of Object.entries(def.flux ?? {})) GUARD(`flux ${type}`, () => fluxSubscribe(type, handler.bind(def)));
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
  var StartAt = { Init: "Init", DOMContentLoaded: "DOMContentLoaded", WebpackReady: "WebpackReady" };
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
  var SelectedGuildStore = /* @__PURE__ */ store("SelectedGuildStore", {
    getGuildId: () => state.guildId,
    getLastSelectedGuildId: () => state.guildId
  });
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
  var CDN = "https://cdn.discordapp.com";
  var defaultAvatar = (id) => `${CDN}/embed/avatars/${Number((BigInt(id || 0) >> 22n) % 6n)}.png`;
  var IconUtils = {
    getUserAvatarURL: (u, animated = false, size = 128) => u?.avatar ? `${CDN}/avatars/${u.id}/${u.avatar}.${animated && u.avatar.startsWith("a_") ? "gif" : "png"}?size=${size}` : defaultAvatar(u?.id),
    getDefaultAvatarURL: (id) => defaultAvatar(id),
    getGuildIconURL: (g2) => g2?.icon ? `${CDN}/icons/${g2.id}/${g2.icon}.png` : void 0,
    getUserBannerURL: ({ id, banner, canAnimate = false, size = 512 }) => banner ? `${CDN}/banners/${id}/${banner}.${canAnimate && banner.startsWith("a_") ? "gif" : "png"}?size=${size}` : void 0,
    getEmojiURL: ({ id, animated, size = 48 }) => `${CDN}/emojis/${id}.${animated ? "gif" : "png"}?size=${size}`,
    getGuildBannerURL: (g2) => g2?.banner ? `${CDN}/banners/${g2.id}/${g2.banner}.png` : void 0,
    getChannelIconURL: () => void 0
  };
  var showToast = (m) => P3.ui.toast(typeof m === "string" ? m : String(m?.text ?? m?.message ?? ""));
  var visit = (path) => {
    if (!go(path)) warn(`can't open ${path}`);
  };
  var NavigationRouter = { transitionTo: visit, transitionToGuild: (g2, c, m) => visit(`/channels/${g2 ?? "@me"}${c ? `/${c}` : ""}${m ? `/${m}` : ""}`), back: noop, forward: noop, getHistory: () => ({ location: { pathname: state.channelId ? `/channels/${state.guildId ?? "@me"}/${state.channelId}` : "/" } }) };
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
  var openModalLazy = async (load) => openModal(await load());
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;
  var TextInput = /* @__PURE__ */ stub("TextInput");
  var Select = /* @__PURE__ */ stub("Select");

  // bridge-stub:@api/PluginManager::Equicord/src/plugins/editUsers/data.ts
  var data_default = stub("@api/PluginManager");
  var isPluginEnabled = stub("@api/PluginManager.isPluginEnabled");

  // shims/api-settings.js
  var store2 = new Proxy({}, { get: (_, k2) => state.settings?.store?.[k2], set: (_, k2, v) => {
    if (state.settings) state.settings.store[k2] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k2) => k2 === "plugins" ? new Proxy({}, { get: () => store2 }) : k2 === "store" ? store2 : store2[k2]
  });
  var SettingsStore = stub("SettingsStore");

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

  // vendor/Equicord/src/plugins/editUsers/data.ts
  var logger = new Logger("EditUsers");
  var emptyOverride = Object.freeze({
    username: "",
    usernameColor: "",
    avatarUrl: "",
    bannerUrl: "",
    bannerColor: "",
    pronouns: "",
    decoration: "",
    profileEffect: "",
    nameplate: "",
    profileFrame: "",
    tag: "",
    flags: 0 /* None */
  });
  var settings = definePluginSettings({}).withPrivateSettings();
  function getUserOverride(userId) {
    return userId ? settings.plain.users?.[userId] ?? emptyOverride : emptyOverride;
  }
  function useUserOverride(userId) {
    try {
      settings.use(["users"]);
      return getUserOverride(userId);
    } catch (error) {
      logger.error("Could not read user override", error);
      return emptyOverride;
    }
  }
  function saveUserOverride(userId, override) {
    var _a;
    const users = (_a = settings.store).users ?? (_a.users = {});
    if (Object.values(override).some(Boolean)) {
      users[userId] = override;
    } else {
      delete users[userId];
    }
  }
  var hasFlag = (field, flag) => Boolean((field ?? 0) & flag);
  function getNameColor(userId, roleColor) {
    if (!isPluginEnabled("EditUsers")) {
      return;
    }
    const { usernameColor, flags } = getUserOverride(userId);
    if (usernameColor && (!roleColor || hasFlag(flags, 64 /* OverrideRoleColor */))) {
      return `#${usernameColor}`;
    }
  }
  function getName(userId, nickname) {
    const { username, flags } = getUserOverride(userId);
    if (hasFlag(flags, 2 /* DisableNicks */)) {
      return username || void 0;
    }
    if (hasFlag(flags, 1 /* PreferServerNicks */) && nickname) {
      return nickname;
    }
    return username || nickname || void 0;
  }
  function getDecorationUrl(decoration, size, canAnimate) {
    if (!decoration) {
      return;
    }
    try {
      if (typeof decoration === "string") {
        const asset = encodeURIComponent(decoration);
        return `https://${window.GLOBAL_ENV.CDN_HOST}/avatar-decoration-presets/${asset}.png?size=${size}&passthrough=${canAnimate}`;
      }
      return IconUtils.getAvatarDecorationURL({
        avatarDecoration: { asset: decoration.asset ?? "", skuId: decoration.skuId, expires_at: null },
        size,
        canAnimate
      });
    } catch (error) {
      logger.error("Could not get decoration URL", error);
      return;
    }
  }

  // shims/api-datastore.js
  var k = (key) => `ds:${typeof key === "string" ? key : JSON.stringify(key)}`;
  var get = async (key) => P3.storage.get(k(key));
  var keys = async () => P3.storage.keys().filter((x) => x.startsWith("ds:")).map((x) => x.slice(3));
  var entries = async () => keys().then((ks) => ks.map((x) => [x, P3.storage.get(k(x))]));
  var createStore = () => ({});
  var promisifyRequest = async (x) => x;

  // vendor/Equicord/src/plugins/editUsers/images.ts
  var imageTypes = "image/png,image/jpeg,image/gif,image/webp,image/avif";
  var maxImageSize = 10 * 1024 * 1024;
  var dataUrlPattern = /^data:image\/(?:png|jpeg|gif|webp|avif);base64,[A-Za-z0-9+/]+={0,2}$/;
  var imageKinds = ["avatar", "banner"];
  var store3;
  var loadingImages;
  var savedImages = /* @__PURE__ */ new Map();
  var imageListeners = /* @__PURE__ */ new Map();
  function getStore() {
    return store3 ?? (store3 = createStore(
      false ? "VencordEditUsersReporter" : "VencordEditUsers",
      "images"
    ));
  }
  function loadImages() {
    return loadingImages ?? (loadingImages = entries(getStore()).then((entries2) => {
      for (const [userId, images] of entries2) {
        updateImages(userId, images);
      }
    }).catch((error) => logger.error("Could not load user images", error)));
  }
  function getImages(userId) {
    return get(userId, getStore());
  }
  function updateImages(userId, changes) {
    const images = savedImages.get(userId) ?? {};
    for (const kind of imageKinds) {
      const blob = changes[kind];
      if (blob === void 0) {
        continue;
      }
      const previous = images[kind]?.url;
      if (previous) {
        URL.revokeObjectURL(previous);
      }
      if (blob) {
        images[kind] = { blob };
      } else {
        delete images[kind];
      }
    }
    if (images.avatar || images.banner) {
      savedImages.set(userId, images);
    } else {
      savedImages.delete(userId);
    }
    imageListeners.get(userId)?.forEach((listener) => listener());
  }
  function getLocalImage(userId, kind) {
    const image = userId && savedImages.get(userId)?.[kind];
    if (image) {
      return image.url ?? (image.url = URL.createObjectURL(image.blob));
    }
  }
  function useLocalImage(userId, kind) {
    const subscribe = useCallback2((listener) => {
      if (!userId) {
        return () => {
        };
      }
      const listeners = imageListeners.get(userId) ?? /* @__PURE__ */ new Set();
      imageListeners.set(userId, listeners);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) {
          imageListeners.delete(userId);
        }
      };
    }, [userId]);
    return React.useSyncExternalStore(subscribe, () => getLocalImage(userId, kind));
  }
  function useUserAvatarURL(user, guildId, size, canAnimate) {
    settings.use(["users"]);
    useLocalImage(user?.id, "avatar");
    return user?.getAvatarURL(guildId, size, canAnimate);
  }
  async function saveImageChanges(changes) {
    await loadImages();
    await getStore()("readwrite", (objectStore) => {
      for (const [userId, change] of changes) {
        const request = objectStore.get(userId);
        request.onsuccess = () => {
          const images = request.result ?? {};
          for (const kind of imageKinds) {
            const blob = change[kind];
            if (blob === null) {
              delete images[kind];
            } else if (blob) {
              images[kind] = blob;
            }
          }
          if (images.avatar || images.banner) {
            objectStore.put(images, userId);
          } else {
            objectStore.delete(userId);
          }
        };
      }
      return promisifyRequest(objectStore.transaction);
    });
    for (const [userId, change] of changes) {
      updateImages(userId, change);
    }
  }
  async function validateImage(blob) {
    if (!imageTypes.split(",").includes(blob.type) || !blob.size) {
      throw new Error("Choose a PNG, JPEG, GIF, WebP, or AVIF image.");
    }
    if (blob.size > maxImageSize) {
      throw new Error("Images must be 10 MB or smaller.");
    }
    const src = URL.createObjectURL(blob);
    try {
      const image = new Image();
      image.src = src;
      await image.decode();
    } catch {
      throw new Error("The selected file could not be decoded as an image.");
    } finally {
      URL.revokeObjectURL(src);
    }
  }
  async function exportImages() {
    const keys2 = await keys(getStore());
    const backup = {};
    for (const userId of keys2) {
      const images = await getImages(userId);
      const entry = {};
      for (const kind of imageKinds) {
        const image = images?.[kind];
        if (!image) {
          continue;
        }
        entry[kind] = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(reader.error);
          reader.readAsDataURL(image);
        });
      }
      if (entry.avatar || entry.banner) {
        backup[userId] = entry;
      }
    }
    return new File([JSON.stringify(backup)], "edit-users-images.json", { type: "application/json" });
  }
  function isRecord(value) {
    return value != null && typeof value === "object" && !Array.isArray(value);
  }
  async function readBackupImage(data) {
    if (typeof data !== "string" || !dataUrlPattern.test(data)) {
      throw new Error("The backup contains an invalid image URL.");
    }
    const encodedImageSize = data.length - data.indexOf(",") - 1;
    if (encodedImageSize > Math.ceil(maxImageSize / 3) * 4) {
      throw new Error("Images must be 10 MB or smaller.");
    }
    const response = await fetch(data);
    const image = await response.blob();
    await validateImage(image);
    return image;
  }
  async function importImages(file) {
    const backup = JSON.parse(await file.text());
    if (!isRecord(backup)) {
      throw new Error("The backup must be a JSON object mapping user IDs to images.");
    }
    const legacyKind = file.name.toLowerCase().startsWith("edit-users-banners") ? "banner" : "avatar";
    const changes = /* @__PURE__ */ new Map();
    for (const [userId, data] of Object.entries(backup)) {
      if (!/^\d{17,20}$/.test(userId)) {
        throw new Error("The backup contains an invalid user ID.");
      }
      const entry = typeof data === "string" ? { [legacyKind]: data } : data;
      if (!isRecord(entry) || !Object.hasOwn(entry, "avatar") && !Object.hasOwn(entry, "banner")) {
        throw new Error("Each backup entry must contain an avatar or banner.");
      }
      const images = {};
      for (const kind of imageKinds) {
        if (Object.hasOwn(entry, kind)) {
          images[kind] = await readBackupImage(entry[kind]);
        }
      }
      changes.set(userId, images);
    }
    await saveImageChanges(changes);
    return changes.size;
  }

  // bridge-stub:@components/Heading::Equicord/src/plugins/editUsers/modal.tsx
  var modal_default = stub("@components/Heading");
  var Heading = stub("@components/Heading.Heading");

  // bridge-stub:@components/index::Equicord/src/plugins/editUsers/modal.tsx
  var modal_default2 = stub("@components/index");
  var Button = stub("@components/index.Button");
  var Divider = stub("@components/index.Divider");
  var ErrorBoundary2 = stub("@components/index.ErrorBoundary");
  var Flex = stub("@components/index.Flex");
  var FormSwitch = stub("@components/index.FormSwitch");
  var Paragraph = stub("@components/index.Paragraph");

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

  // vendor/Equicord/src/utils/web.ts
  function saveFile(file) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    setImmediate(() => {
      URL.revokeObjectURL(a.href);
      document.body.removeChild(a);
    });
  }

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
  var Webpack = stub("Webpack");

  // bridge-shim:@webpack/common::Equicord/src/plugins/editUsers/modal.tsx
  var ColorPicker = stub("@webpack/common.ColorPicker");
  var DisplayProfileUtils = stub("@webpack/common.DisplayProfileUtils");
  var Modal = stub("@webpack/common.Modal");
  var TabBar = stub("@webpack/common.TabBar");

  // bridge-stub:@components/Heading::Equicord/src/plugins/editUsers/cosmetics.tsx
  var cosmetics_default = stub("@components/Heading");
  var Heading2 = stub("@components/Heading.Heading");

  // bridge-stub:@components/index::Equicord/src/plugins/editUsers/cosmetics.tsx
  var cosmetics_default2 = stub("@components/index");
  var Button2 = stub("@components/index.Button");
  var Card = stub("@components/index.Card");
  var Paragraph2 = stub("@components/index.Paragraph");
  var Span = stub("@components/index.Span");

  // vendor/Equicord/src/plugins/editUsers/shop.ts
  var ShopStore = findStoreLazy("CollectiblesCategoryStore");
  var fetchProduct = findByCodeLazy('"COLLECTIBLES_PRODUCT_FETCH_SUCCESS"', "include_bundles");
  var pendingProducts = /* @__PURE__ */ new Map();
  async function getShopProduct(skuId) {
    const product = ShopStore.getProduct(skuId);
    if (product) {
      return product;
    }
    let pending = pendingProducts.get(skuId);
    if (!pending) {
      pending = fetchProduct(skuId).then(() => ShopStore.getProduct(skuId)).finally(() => pendingProducts.delete(skuId));
      pendingProducts.set(skuId, pending);
    }
    return pending;
  }

  // vendor/Equicord/src/plugins/editUsers/cosmetics.tsx
  var cl = classNameFactory("vc-editUsers-");
  var cosmeticTypes = [
    { key: "decoration", label: "Avatar Decoration", type: 0 /* AvatarDecoration */ },
    { key: "profileEffect", label: "Profile Effect", type: 1 /* ProfileEffect */ },
    { key: "nameplate", label: "Nameplate", type: 2 /* Nameplate */ },
    { key: "profileFrame", label: "Profile Frame", type: 3 /* ProfileFrame */ }
  ];
  var fetchProfile = findByCodeLazy('"USER_PROFILE_FETCH_SUCCESS"', '"USER_PROFILE_FETCH_START"', "join_request_id");
  var snowflake = /^\d{17,20}$/;
  function getShopSku(input) {
    if (snowflake.test(input)) {
      return input;
    }
    try {
      const url = new URL(input);
      const isDiscordShop = url.protocol === "https:" && /^(?:(?:canary|ptb|www)\.)?discord\.com$/.test(url.hostname) && url.pathname === "/shop";
      if (isDiscordShop) {
        return /^#itemSkuId=(\d{17,20})$/.exec(url.hash)?.[1];
      }
    } catch {
      return;
    }
  }
  function isEquipped(item) {
    return item != null && (!item.expires_at || Date.parse(item.expires_at) > Date.now());
  }
  function readProfileCosmetics(profile, user) {
    const overrides = {};
    for (const { key, type } of cosmeticTypes) {
      const item = profile?.collectibles?.find((item2) => item2.type === type && isEquipped(item2));
      const equipped = key === "decoration" ? user?.avatar_decoration_data : key === "nameplate" ? user?.collectibles?.nameplate : void 0;
      const metadata = isEquipped(equipped) ? equipped : void 0;
      const legacyEffect = key === "profileEffect" && isEquipped(profile?.profile_effect) ? profile.profile_effect : void 0;
      const skuId = item?.sku_id ?? metadata?.sku_id ?? legacyEffect?.sku_id ?? legacyEffect?.id;
      if (skuId) {
        const details = metadata?.sku_id === skuId ? metadata : item;
        overrides[key] = {
          skuId,
          asset: details?.asset,
          label: details?.label,
          palette: details?.palette
        };
      } else if (key === "decoration" && metadata?.asset) {
        overrides.decoration = metadata.asset;
      }
    }
    return overrides;
  }
  async function getProfileCosmetics(userId) {
    const guildId = SelectedGuildStore.getGuildId();
    let cosmetics = {};
    const receive = (response) => {
      cosmetics = {
        ...readProfileCosmetics(response.user_profile, response.user),
        ...readProfileCosmetics(response.guild_member_profile, response.guild_member)
      };
    };
    try {
      await fetchProfile(userId, { guildId: guildId ?? void 0 }, receive);
    } catch (error) {
      const { status } = error;
      if (!guildId || status !== 403 && status !== 404) {
        throw error;
      }
      await fetchProfile(userId, {}, receive);
    }
    const { nameplate } = cosmetics;
    if (typeof nameplate === "object" && !nameplate.asset) {
      delete cosmetics.nameplate;
      try {
        const product = await getShopProduct(nameplate.skuId);
        const item = product?.items.find(
          (item2) => item2.type === 2 /* Nameplate */ && item2.skuId === nameplate.skuId
        );
        if (item?.asset) {
          cosmetics.nameplate = {
            skuId: item.skuId,
            name: product?.name,
            asset: item.asset,
            label: item.label,
            palette: item.palette
          };
        }
      } catch (error) {
        logger.error("Could not load nameplate from the shop", error);
      }
    }
    return cosmetics;
  }
  function OverrideRow({ title, value, src, onReset, busy }) {
    const sku = typeof value === "object" ? value.skuId : value;
    const name = typeof value === "object" ? value.name : void 0;
    return /* @__PURE__ */ __h("div", { className: cl("cosmeticRow") }, src && /* @__PURE__ */ __h("img", { src, className: cl("decorationPreview"), alt: "" }), /* @__PURE__ */ __h("div", { className: cl("cosmeticLabel") }, /* @__PURE__ */ __h(Span, { size: "sm", weight: "medium" }, title), /* @__PURE__ */ __h(Paragraph2, { size: "sm", className: cl("description") }, name || sku || "Discord default"), name && /* @__PURE__ */ __h(Paragraph2, { size: "xs", className: cl("description") }, "SKU ", sku)), value && /* @__PURE__ */ __h(Button2, { variant: "secondary", disabled: busy, onClick: onReset }, "Reset"));
  }
  function CosmeticsEditor({ cosmetics, onSelect, onError, onOpenShop, busy, onBusy }) {
    const [link, setLink] = useState2("");
    const [userId, setUserId] = useState2("");
    const src = getDecorationUrl(cosmetics.decoration, 64, true);
    async function addShopItem() {
      onError("");
      const sku = getShopSku(link.trim());
      if (!sku) {
        onError("Paste a Discord Shop share link or enter a SKU ID.");
        return;
      }
      onBusy(true);
      try {
        const product = await getShopProduct(sku);
        if (!product) {
          onError("Could not load that shop item.");
          return;
        }
        const items = product.items.filter((item) => item.skuId === sku);
        const source = items.length ? items : product.items;
        let applied = false;
        for (const { key, type } of cosmeticTypes) {
          const item = source.find((item2) => item2.type === type);
          if (!item) {
            continue;
          }
          onSelect(key, {
            skuId: item.skuId,
            name: product.name,
            asset: item.asset,
            label: item.label,
            palette: item.palette
          });
          applied = true;
        }
        if (!applied) {
          onError("That shop item has no supported cosmetics.");
          return;
        }
        setLink("");
      } catch (error) {
        logger.error("Could not load shop item", error);
        onError("Could not load that shop item.");
      } finally {
        onBusy(false);
      }
    }
    async function copyProfile() {
      onError("");
      const id = userId.trim();
      if (!snowflake.test(id)) {
        onError("Enter a Discord user ID.");
        return;
      }
      onBusy(true);
      try {
        const cosmetics2 = await getProfileCosmetics(id);
        if (!Object.keys(cosmetics2).length) {
          onError("That user has no equipped cosmetics to copy.");
          return;
        }
        for (const { key } of cosmeticTypes) {
          const value = cosmetics2[key];
          if (value) {
            onSelect(key, value);
          }
        }
        setUserId("");
      } catch (error) {
        logger.error("Could not copy profile cosmetics", error);
        onError("Could not load that user's profile.");
      } finally {
        onBusy(false);
      }
    }
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h("section", { className: cl("section") }, /* @__PURE__ */ __h(Heading2, null, "Cosmetic Overrides"), /* @__PURE__ */ __h(Card, { className: cl("cosmeticList"), defaultPadding: false }, cosmeticTypes.map(({ key, label }) => /* @__PURE__ */ __h(
      OverrideRow,
      {
        key,
        title: label,
        value: cosmetics[key],
        src: key === "decoration" ? src : void 0,
        busy,
        onReset: () => onSelect(key, "")
      }
    )))), /* @__PURE__ */ __h("section", { className: cl("section") }, /* @__PURE__ */ __h(Heading2, null, "Add From the Shop"), /* @__PURE__ */ __h(Paragraph2, { size: "sm", className: cl("description") }, "Use Share on a shop item to copy its link, or enter its SKU ID."), /* @__PURE__ */ __h("div", { className: cl("inputRow") }, /* @__PURE__ */ __h(
      TextInput,
      {
        "aria-label": "Shop link or SKU ID",
        placeholder: "Shop link or SKU ID",
        value: link,
        onChange: setLink,
        disabled: busy
      }
    ), /* @__PURE__ */ __h(Button2, { variant: "secondary", disabled: busy || !link.trim(), onClick: addShopItem }, "Apply Item")), /* @__PURE__ */ __h(
      Button2,
      {
        className: cl("shopButton"),
        variant: "secondary",
        disabled: busy,
        onClick: onOpenShop
      },
      "Save and Open Shop"
    )), /* @__PURE__ */ __h("section", { className: cl("section") }, /* @__PURE__ */ __h(Heading2, null, "Copy From a User"), /* @__PURE__ */ __h(Paragraph2, { size: "sm", className: cl("description") }, "Copy someone's cosmetics. Will prefer decorations from the currently selected server's profile if available."), /* @__PURE__ */ __h("div", { className: cl("inputRow") }, /* @__PURE__ */ __h(
      TextInput,
      {
        "aria-label": "User ID",
        placeholder: "User ID",
        value: userId,
        onChange: setUserId,
        disabled: busy
      }
    ), /* @__PURE__ */ __h(Button2, { variant: "secondary", disabled: busy || !userId.trim(), onClick: copyProfile }, "Copy Cosmetics"))));
  }

  // vendor/Equicord/src/plugins/editUsers/modal.tsx
  var cl2 = classNameFactory("vc-editUsers-");
  var requireColorPicker = extractAndLoadChunksLazy(['type:"USER_SETTINGS_MODAL_OPEN"']);
  var tabs = [
    { id: "name", label: "Display Name" },
    { id: "avatar", label: "Avatar" },
    { id: "banner", label: "Banner" },
    { id: "profile", label: "Profile" }
  ];
  var guildOptions = {
    name: [2 /* DisableNicks */, 1 /* PreferServerNicks */, "nicknames"],
    avatar: [8 /* DisableServerAvatars */, 4 /* KeepServerAvatar */, "avatars"],
    banner: [32 /* DisableServerBanners */, 16 /* KeepServerBanner */, "banners"]
  };
  var tagOptions = [
    { label: "Default", value: "" },
    { label: "App", value: "BOT" },
    { label: "Official", value: "OFFICIAL" },
    { label: "Server", value: "SERVER" },
    { label: "Original Poster", value: "ORIGINAL_POSTER" },
    { label: "Hide tag", value: "NONE" }
  ];
  function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
  }
  function FileButton({ label, accept, disabled, onSelect }) {
    const input = useRef2(null);
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Button, { variant: "secondary", disabled, onClick: () => input.current?.click() }, label), /* @__PURE__ */ __h(
      "input",
      {
        ref: input,
        type: "file",
        accept,
        hidden: true,
        onChange: ({ currentTarget }) => {
          const file = currentTarget.files?.[0];
          currentTarget.value = "";
          if (file) {
            onSelect(file);
          }
        }
      }
    ));
  }
  function ColorField({ label, value, disabled, onChange }) {
    const parsed = value ? Number.parseInt(value, 16) : null;
    const color = parsed != null && !Number.isNaN(parsed) ? parsed : null;
    return /* @__PURE__ */ __h("section", { className: cl2("section") }, /* @__PURE__ */ __h(Heading, null, label), /* @__PURE__ */ __h("div", { className: cl2("colourRow") }, /* @__PURE__ */ __h("div", { className: cl2("colourPicker", disabled && "disabled") }, /* @__PURE__ */ __h(ErrorBoundary2, { noop: false }, /* @__PURE__ */ __h(
      ColorPicker,
      {
        color,
        showEyeDropper: true,
        onChange: (next2) => {
          if (!disabled && next2 != null) {
            onChange(next2.toString(16).padStart(6, "0"));
          }
        }
      }
    ))), /* @__PURE__ */ __h(Paragraph, { size: "sm", className: cl2("colourValue", !value && "description") }, value ? `#${value.toUpperCase()}` : "Default"), /* @__PURE__ */ __h(Button, { variant: "secondary", disabled: disabled || !value, onClick: () => onChange("") }, "Reset Colour")));
  }
  function ImageEditor({ kind, image, url, placeholder, fallbackColor, onFile, onUrl, onReset, disabled }) {
    const [preview, setPreview] = useState2();
    useLayoutEffect2(() => {
      if (!image) {
        setPreview(void 0);
        return;
      }
      const src2 = URL.createObjectURL(image);
      setPreview({ blob: image, src: src2 });
      return () => URL.revokeObjectURL(src2);
    }, [image]);
    const src = image ? preview?.blob === image ? preview.src : void 0 : url.trim() || placeholder;
    const buttons = /* @__PURE__ */ __h(Flex, { gap: "8px" }, /* @__PURE__ */ __h(FileButton, { label: "Choose Image", accept: imageTypes, disabled, onSelect: onFile }), /* @__PURE__ */ __h(Button, { variant: "secondary", disabled: disabled || !image && !url, onClick: onReset }, "Reset Image"));
    return /* @__PURE__ */ __h("section", { className: cl2("section") }, /* @__PURE__ */ __h(Heading, null, kind === "avatar" ? "Avatar Image" : "Banner Image"), kind === "avatar" ? /* @__PURE__ */ __h("div", { className: cl2("avatarRow") }, src && /* @__PURE__ */ __h("img", { key: src, src, className: cl2("preview", "avatar"), alt: "avatar preview" }), buttons) : /* @__PURE__ */ __h(__Frag, null, src ? /* @__PURE__ */ __h("img", { key: src, src, className: cl2("preview", "banner"), alt: "banner preview" }) : fallbackColor ? /* @__PURE__ */ __h("div", { className: cl2("preview", "banner"), style: { backgroundColor: `#${fallbackColor}` } }) : null, buttons), /* @__PURE__ */ __h(
      TextInput,
      {
        "aria-label": `${kind} image URL`,
        placeholder: `Optional ${kind} URL`,
        value: url,
        disabled: disabled || Boolean(image),
        onChange: onUrl
      }
    ));
  }
  function EditModal({ user, modalProps }) {
    const original = useRef2(getUserOverride(user.id));
    const [override, setOverride] = useState2(() => ({ ...emptyOverride, ...original.current }));
    const [tab, setTab] = useState2("name");
    const [images, setImages] = useState2({});
    const [changes, setChanges] = useState2({});
    const [busy, setBusy] = useState2(true);
    const [error, setError] = useState2();
    useEffect2(() => {
      let closed = false;
      getImages(user.id).then((saved) => {
        if (!closed) {
          setImages(saved ?? {});
        }
      }).catch((error2) => {
        logger.error("Could not load user images", error2);
        if (!closed) {
          setError({ message: errorMessage(error2) });
        }
      }).finally(() => {
        if (!closed) {
          setBusy(false);
        }
      });
      return () => {
        closed = true;
      };
    }, [user.id]);
    const setField = (key, value) => setOverride((override2) => ({ ...override2, [key]: value }));
    function toggleFlag(flag, enabled) {
      setOverride((override2) => ({
        ...override2,
        flags: enabled ? override2.flags | flag : override2.flags & ~flag
      }));
    }
    async function selectImage(kind, file) {
      setBusy(true);
      setError(void 0);
      try {
        await validateImage(file);
        setChanges((changes2) => ({ ...changes2, [kind]: file }));
        setField(kind === "avatar" ? "avatarUrl" : "bannerUrl", "");
      } catch (error2) {
        setError({ tab: kind, message: errorMessage(error2) });
      } finally {
        setBusy(false);
      }
    }
    async function save() {
      const next2 = { ...override };
      for (const key of ["username", "pronouns", "avatarUrl", "bannerUrl"]) {
        next2[key] = next2[key].trim();
      }
      for (const kind of ["avatar", "banner"]) {
        const key = kind === "avatar" ? "avatarUrl" : "bannerUrl";
        const url = next2[key];
        if (url && url !== original.current[key] && !/^https?:\/\//i.test(url)) {
          setError({ tab: kind, message: "Image URLs must start with http:// or https://." });
          setTab(kind);
          return false;
        }
      }
      setBusy(true);
      setError(void 0);
      try {
        if (Object.keys(changes).length) {
          await saveImageChanges(/* @__PURE__ */ new Map([[user.id, changes]]));
        }
        saveUserOverride(user.id, next2);
        modalProps.onClose();
        showToast({ text: "User edits saved.", variant: "success" });
        return true;
      } catch (error2) {
        logger.error("Could not save user edits", error2);
        setError({ message: errorMessage(error2) });
        return false;
      } finally {
        setBusy(false);
      }
    }
    function renderTab() {
      switch (tab) {
        case "name":
          return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h("section", { className: cl2("section") }, /* @__PURE__ */ __h(Heading, null, "Display Name"), /* @__PURE__ */ __h(
            TextInput,
            {
              "aria-label": "Display name",
              placeholder: user.globalName || user.username,
              value: override.username,
              onChange: (value) => setField("username", value)
            }
          )), /* @__PURE__ */ __h(
            ColorField,
            {
              label: "Username Colour",
              value: override.usernameColor,
              disabled: busy,
              onChange: (value) => setField("usernameColor", value)
            }
          ), /* @__PURE__ */ __h(
            FormSwitch,
            {
              title: "Override server role colours",
              description: "Use the custom username colour even when the user has a coloured role.",
              disabled: !override.usernameColor,
              value: hasFlag(override.flags, 64 /* OverrideRoleColor */),
              onChange: (value) => toggleFlag(64 /* OverrideRoleColor */, value),
              hideBorder: true
            }
          ));
        case "avatar":
        case "banner": {
          const urlKey = tab === "avatar" ? "avatarUrl" : "bannerUrl";
          const useDefault = tab === "avatar" && hasFlag(override.flags, 128 /* UseDefaultAvatar */);
          const image = changes[tab] === null ? void 0 : changes[tab] ?? images[tab];
          let placeholder;
          if (!original.current[urlKey]) {
            placeholder = tab === "avatar" ? user.getAvatarURL() : DisplayProfileUtils.getDisplayProfile(user.id)?.getBannerURL({ canAnimate: true, size: 480 });
          }
          return /* @__PURE__ */ __h(__Frag, null, useDefault ? /* @__PURE__ */ __h("section", { className: cl2("section") }, /* @__PURE__ */ __h(Heading, null, "Avatar Image"), /* @__PURE__ */ __h("div", { className: cl2("avatarRow") }, /* @__PURE__ */ __h(
            "img",
            {
              className: cl2("preview", "avatar"),
              src: IconUtils.getDefaultAvatarURL(user.id, user.discriminator),
              alt: "Default avatar preview"
            }
          ), /* @__PURE__ */ __h(Paragraph, { size: "sm", className: cl2("description") }, "Using Discord's default avatar."))) : /* @__PURE__ */ __h(
            ImageEditor,
            {
              key: tab,
              kind: tab,
              image,
              url: override[urlKey],
              placeholder: placeholder ?? void 0,
              fallbackColor: tab === "banner" ? override.bannerColor : void 0,
              disabled: busy,
              onFile: (file) => selectImage(tab, file),
              onUrl: (value) => setField(urlKey, value),
              onReset: () => {
                setChanges((changes2) => ({ ...changes2, [tab]: null }));
                setField(urlKey, "");
                setError(void 0);
              }
            }
          ), tab === "avatar" ? /* @__PURE__ */ __h(
            FormSwitch,
            {
              title: "Use Discord\u2019s default avatar",
              description: "Show the default Discord avatar for this user in every server and DM.",
              disabled: busy,
              value: useDefault,
              onChange: (value) => {
                toggleFlag(128 /* UseDefaultAvatar */, value);
                setError(void 0);
              },
              hideBorder: true
            }
          ) : /* @__PURE__ */ __h(
            ColorField,
            {
              label: "Banner Colour",
              value: override.bannerColor,
              disabled: busy,
              onChange: (value) => setField("bannerColor", value)
            }
          ));
        }
        case "profile":
          return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h("section", { className: cl2("section") }, /* @__PURE__ */ __h(Heading, null, "Pronouns"), /* @__PURE__ */ __h(
            TextInput,
            {
              "aria-label": "Pronouns",
              placeholder: "Enter pronouns",
              value: override.pronouns,
              onChange: (value) => setField("pronouns", value)
            }
          )), /* @__PURE__ */ __h(Divider, null), /* @__PURE__ */ __h(ErrorBoundary2, { noop: false }, /* @__PURE__ */ __h(
            CosmeticsEditor,
            {
              cosmetics: override,
              onSelect: setField,
              onError: (message) => setError(message ? { tab: "profile", message } : void 0),
              onOpenShop: async () => {
                if (await save()) {
                  NavigationRouter.transitionTo("/shop");
                }
              },
              busy,
              onBusy: setBusy
            }
          )), /* @__PURE__ */ __h(Divider, null), /* @__PURE__ */ __h("section", { className: cl2("section") }, /* @__PURE__ */ __h(Heading, null, "Message Tag"), /* @__PURE__ */ __h(
            Select,
            {
              options: tagOptions,
              serialize: String,
              select: (tag) => setField("tag", tag),
              isSelected: (tag) => tag === override.tag,
              placeholder: "Message tag",
              closeOnSelect: true
            }
          )));
      }
    }
    const guildOption = tab === "profile" ? void 0 : guildOptions[tab];
    const disableGuildOptions = tab === "avatar" && hasFlag(override.flags, 128 /* UseDefaultAvatar */);
    const notice = error && (!error.tab || error.tab === tab) ? { message: error.message, type: "critical", role: "alert" } : void 0;
    return /* @__PURE__ */ __h(
      Modal,
      {
        ...modalProps,
        title: `Edit User ${user.username}`,
        size: "lg",
        notice,
        input: /* @__PURE__ */ __h(
          TabBar,
          {
            type: "top",
            look: "brand",
            className: cl2("tabBar"),
            selectedItem: tab,
            onItemSelect: setTab
          },
          tabs.map(({ id, label }) => /* @__PURE__ */ __h(TabBar.Item, { id, key: id, className: cl2("tab") }, label))
        ),
        actions: [
          {
            text: "Reset All",
            variant: "critical-primary",
            disabled: busy,
            onClick: () => {
              setOverride({ ...emptyOverride });
              setChanges({ avatar: null, banner: null });
              setError(void 0);
            }
          },
          {
            text: "Save",
            variant: "primary",
            disabled: busy,
            onClick: save
          }
        ]
      },
      /* @__PURE__ */ __h("div", { className: cl2("modal") }, renderTab(), guildOption && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Divider, null), /* @__PURE__ */ __h("div", { className: cl2("switches") }, /* @__PURE__ */ __h(
        FormSwitch,
        {
          title: `Hide server ${guildOption[2]}`,
          disabled: disableGuildOptions,
          value: hasFlag(override.flags, guildOption[0]),
          onChange: (value) => toggleFlag(guildOption[0], value)
        }
      ), /* @__PURE__ */ __h(
        FormSwitch,
        {
          title: `Prefer server ${guildOption[2]} over the override`,
          disabled: disableGuildOptions || hasFlag(override.flags, guildOption[0]),
          value: hasFlag(override.flags, guildOption[1]),
          onChange: (value) => toggleFlag(guildOption[1], value),
          hideBorder: true
        }
      ))))
    );
  }
  var SafeEditModal = ErrorBoundary2.wrap(EditModal, { noop: false });
  function openUserEditModal(user) {
    try {
      openModalLazy(async () => {
        await requireColorPicker().catch((error) => logger.error("Could not load colour picker", error));
        return (modalProps) => /* @__PURE__ */ __h(SafeEditModal, { user, modalProps });
      });
    } catch (error) {
      logger.error("Could not open edit modal", error);
    }
  }
  function ImageBackup() {
    const [busy, setBusy] = useState2(false);
    async function run(action) {
      setBusy(true);
      try {
        await action();
      } catch (error) {
        logger.error("Image backup failed", error);
        showToast({ text: errorMessage(error), variant: "critical" });
      } finally {
        setBusy(false);
      }
    }
    return /* @__PURE__ */ __h("div", { className: cl2("backup") }, /* @__PURE__ */ __h(Paragraph, null, "Back up local avatars and banners. Import replaces matching images by user ID."), /* @__PURE__ */ __h(Flex, null, /* @__PURE__ */ __h(
      FileButton,
      {
        label: "Import Images",
        accept: ".json,application/json",
        disabled: busy,
        onSelect: (file) => run(async () => {
          const count = await importImages(file);
          showToast({ text: `Imported images for ${count} ${count === 1 ? "user" : "users"}.`, variant: "success" });
        })
      }
    ), /* @__PURE__ */ __h(
      Button,
      {
        variant: "secondary",
        disabled: busy,
        onClick: () => run(async () => saveFile(await exportImages()))
      },
      "Export Images"
    )));
  }

  // vendor/Equicord/src/plugins/editUsers/index.tsx
  var addEditUser = (children, { user }) => {
    if (!user) {
      return;
    }
    children.push(
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "vc-edit-user",
          label: "Edit User",
          action: () => openUserEditModal(user),
          icon: PencilIcon,
          leadingAccessory: { type: "icon", icon: PencilIcon }
        }
      )
    );
  };
  var customColorOverride = Symbol("EditUsers.customColor");
  function useNameColor(userId, guildId, original) {
    settings.use(["users"]);
    const roleColor = guildId && (original.colorString || original.colorStrings?.primaryColor);
    return getNameColor(userId, roleColor);
  }
  function getCosmeticOverride(value) {
    if (!value) {
      return;
    }
    return typeof value === "string" ? { skuId: value } : value;
  }
  function useDecorationUrl(userId, size, canAnimate = false) {
    try {
      const { decoration } = useUserOverride(userId);
      return useMemo2(() => getDecorationUrl(decoration, size, canAnimate), [decoration, size, canAnimate]);
    } catch (error) {
      logger.error("Could not get decoration URL", error);
      return;
    }
  }
  var profileCache = /* @__PURE__ */ new WeakMap();
  var editUsers_default2 = utils_types_default({
    name: "EditUsers",
    description: "Customize how users appear in your Discord client.",
    authors: [Devs.Ven],
    tags: ["Appearance", "Customisation"],
    settings,
    settingsAboutComponent: ErrorBoundary.wrap(ImageBackup, { noop: false }),
    startAt: StartAt.Init,
    async start() {
      await loadImages();
    },
    contextMenus: {
      "user-context": addEditUser,
      "user-profile-overflow-menu": addEditUser
    },
    patches: [
      {
        find: "getUserTag:",
        replacement: [
          {
            match: /(?<=function \i\((\i)\)\{)(?=return \i\(\1\.global_name\))/,
            replace: "const vcName=$self.getUsername($1?.id);if(vcName)return vcName;"
          },
          {
            match: /(?<=function \i\((\i)\)\{)(?=if\(null!=\1\)if\(\i\(\1\.globalName\)\))/,
            replace: "const vcName=$self.getUsername($1?.id);if(vcName)return vcName;"
          },
          {
            match: /(?<=hidePersonalInformation\);)if\(null==(\i)\)return;let (\i)=(\i\(\1\))/,
            replace: "const vcName=$self.useUsername($1?.id);if(null==$1)return;let $2=vcName??$3"
          }
        ]
      },
      {
        find: '"GuildMemberStore"',
        replacement: {
          match: /(?<=getNick\(\i,(\i)\)\{.{0,150})return null!=\i\?(\i)\.nick:null/,
          replace: "return $self.getName($1,$2?.nick)??null"
        }
      },
      {
        find: '"Result cannot be null because the message is not null"',
        replacement: {
          match: /(?<=\bnick:)(\i\.nick)\b/,
          replace: "$self.getName(arguments[0]?.user?.id,$1)"
        }
      },
      {
        find: '"data-username-has-gradient"',
        replacement: {
          match: /(?<=function \i\((\i)\)\{)(?=let\{author:\i,message:\i,channel:\i,userOverride:)/,
          replace: "$1=$self.useMessageNameProps($1);"
        }
      },
      {
        find: ".MEMBER_LIST_ITEM_AVATAR_DECORATION_PADDING)",
        replacement: [
          {
            match: /name:(\i)\?\?(\i)(?=,(?:quest|colorStrings):)/g,
            replace: "name:$self.getName(arguments[0]?.user?.id,$1)??$2"
          },
          {
            match: /(?<=children:\[)(\i\?.{0,80}?userName:.{0,200}?\}\)):(.{0,50}?roleName:[^}]*?animateRoleGradient:\i\}\))/,
            replace: "$self.MemberName({member:arguments[0],styledName:$1:null,roleName:$2})"
          }
        ]
      },
      {
        find: "this.guildMemberAvatars[",
        replacement: {
          match: /this\.guildMemberAvatars\[\i\](?=.{0,150}?\.getGuildMemberAvatarURLSimple)/g,
          replace: "($self.shouldUseGuildAvatar(this.id)?$&:null)"
        }
      },
      {
        find: "#{intl::REPLY_QUOTE_MESSAGE_NOT_LOADED}",
        replacement: {
          match: /(?<=isReplyAuthorBlocked:\i,repliedAuthor:\i,.{0,150}?onPopoutRequestClose:\i\}=)\i/,
          replace: "$self.useReplyAvatarProps($&)"
        }
      },
      {
        find: "if(!this.props.showDefaultAvatarsForNullUsers)",
        replacement: {
          match: /"img",\{src:(\i)\.getAvatarURL\((\i),(\i)\)(?=,alt:\1\.username)/,
          replace: "$self.SummaryAvatar,{user:$1,guildId:$2,size:$3"
        }
      },
      {
        find: "getUserAvatarURL:",
        replacement: {
          match: /\i\((\i)(?:,\i)+\)(?=\?\?\i\(\1\.id,\1\.discriminator)/,
          replace: "$self.getAvatarUrl($1,$&)"
        }
      },
      {
        find: /avatarOverride:\i\}=.{0,50}?shouldAnimate:/,
        replacement: {
          match: /(?<=avatarSrc:)(?=.{0,80}?\((\i),(\i),(\i),\{).{1,200}?(?=,isAvatarAnimating:)/,
          replace: "$self.useAvatar($3,$2,$1,$&)"
        }
      },
      {
        find: 'type:"account_popout"',
        replacement: {
          // The account panel renders its avatar inside a popout callback.
          match: /(\i),\{(size:\i\.\i\.SIZE_32),src:(\i)\.getAvatarURL(?=\(.{0,40}?\),avatarDecoration:)/,
          replace: "$self.AccountAvatar,{Component:$1,$2,user:$3,getSrc:()=>$3.getAvatarURL"
        }
      },
      {
        find: "isAvatarDecorationAnimating:",
        replacement: {
          match: /(?<=avatarDecorationSrc:)(\i)(?=,isAvatarDecorationAnimating:(\i))/,
          replace: "$self.useDecorationUrl(arguments[0]?.user?.id,arguments[0]?.size,$2)??$1"
        }
      },
      {
        find: "this.isUsingGuildMemberBanner()",
        replacement: [
          {
            // Recompute the Flux selector when this user's profile overrides change.
            match: /(?<=\(\)=>.{0,50}?\(\i,\i,\[\i\.\i,\i\.\i\]\))(?=\))/,
            replace: ",[$self.useProfileOverride(arguments[0])]"
          },
          {
            match: /(?<=\.getGuildMemberProfile\(\i,\i\);return .{0,60}?null:)\i\(\i,\i\)/,
            replace: "$self.applyProfile($&)"
          }
        ]
      },
      {
        find: ".collectibles?.nameplate)??",
        replacement: {
          match: /(?<=return )\i\.useMemo\(.{0,160}?\.collectibles\?\.nameplate.{0,100}?\]\)/,
          replace: "$self.useNameplate(arguments[0]?.user?.id,$&)"
        }
      },
      {
        find: '"SHOULD_LOAD"',
        replacement: {
          match: /(\i)\?\.getPreviewBanner\((\i),\i,\i\)(?=,\[)/,
          replace: "$self.useBanner($1,$2,()=>$&)"
        }
      },
      {
        find: ".Types.ORIGINAL_POSTER",
        replacement: {
          match: /(?<=(\i\.\i\.Types)\.ORIGINAL_POSTER\),)\i/,
          replace: "$self.getTag(arguments[0]?.user?.id,$1,$&)"
        }
      }
    ],
    getName,
    useProfileOverride(userId) {
      try {
        const override = useUserOverride(userId);
        const skuId = getCosmeticOverride(override.profileFrame)?.skuId;
        useEffect2(() => {
          if (skuId) {
            void getShopProduct(skuId).catch((error) => logger.error("Could not load profile frame", error));
          }
        }, [skuId]);
        return override;
      } catch (error) {
        logger.error("Could not read profile override", error);
        return;
      }
    },
    applyProfile(original) {
      try {
        const override = getUserOverride(original.userId);
        const { pronouns, profileEffect, profileFrame, bannerColor, bannerUrl, flags } = override;
        const disableGuildBanner = hasFlag(flags, 32 /* DisableServerBanners */);
        if (!(pronouns || profileEffect || profileFrame || bannerColor || bannerUrl || disableGuildBanner)) {
          return original;
        }
        const cached = profileCache.get(original);
        if (cached?.override === override) {
          return cached.profile;
        }
        const profile = Object.assign(
          Object.create(Object.getPrototypeOf(original)),
          original
        );
        if (pronouns) {
          profile.pronouns = pronouns;
          profile.getPreviewPronouns = (pending) => {
            try {
              return pending === void 0 ? pronouns : original.getPreviewPronouns(pending);
            } catch (error) {
              logger.error("Could not get preview pronouns", error);
              return pending ?? void 0;
            }
          };
        }
        if (profileEffect) {
          profile.profileEffect = getCosmeticOverride(profileEffect);
        }
        if (profileFrame) {
          profile.profileFrame = getCosmeticOverride(profileFrame);
        }
        if (bannerColor) {
          Object.defineProperty(profile, "primaryColor", { value: Number.parseInt(bannerColor, 16) });
        }
        if (disableGuildBanner && original._guildMemberProfile) {
          profile._guildMemberProfile = { ...original._guildMemberProfile, banner: null };
          profile.banner = original._userProfile.banner;
        }
        const keepGuildBanner = profile._guildMemberProfile?.banner && hasFlag(flags, 16 /* KeepServerBanner */);
        if (bannerUrl && !keepGuildBanner) {
          profile.getBannerURL = () => bannerUrl;
        }
        profileCache.set(original, { override, profile });
        return profile;
      } catch (error) {
        logger.error("Could not apply profile override", error);
        return original;
      }
    },
    useNameplate(userId, fallback) {
      const { nameplate } = useUserOverride(userId);
      return typeof nameplate === "object" && nameplate?.asset ? nameplate : fallback;
    },
    getUsername: (userId) => getUserOverride(userId).username || void 0,
    useUsername: (userId) => useUserOverride(userId).username || void 0,
    getTag(userId, types, fallback) {
      const { tag } = getUserOverride(userId);
      if (tag === "NONE") {
        return;
      }
      return tag ? types?.[tag] ?? fallback : fallback;
    },
    shouldUseGuildAvatar(userId) {
      const { flags, avatarUrl } = getUserOverride(userId);
      return !hasFlag(flags, 8 /* DisableServerAvatars */) && !hasFlag(flags, 128 /* UseDefaultAvatar */) && (hasFlag(flags, 4 /* KeepServerAvatar */) || !(avatarUrl || getLocalImage(userId, "avatar")));
    },
    useReplyAvatarProps(props) {
      try {
        const userId = props.referencedMessage.message?.author.id;
        settings.use(["users"]);
        useLocalImage(userId, "avatar");
        if (userId && props.repliedAuthor?.guildMemberAvatar && !this.shouldUseGuildAvatar(userId)) {
          return {
            ...props,
            repliedAuthor: { ...props.repliedAuthor, guildMemberAvatar: null }
          };
        }
      } catch (error) {
        logger.error("Could not apply reply avatar", error);
      }
      return props;
    },
    getAvatarUrl(user, fallback) {
      const { avatarUrl, flags } = getUserOverride(user?.id);
      if (!hasFlag(flags, 128 /* UseDefaultAvatar */)) {
        return getLocalImage(user?.id, "avatar") ?? (avatarUrl || fallback);
      }
    },
    useMessageNameProps(context) {
      try {
        const { author, channel, message, userOverride } = context;
        const userId = userOverride?.id ?? message?.author?.id;
        const guildId = channel?.guild_id ?? author.guildId;
        const color = useNameColor(userId, guildId, author);
        if (color) {
          return {
            ...context,
            author: {
              ...author,
              colorString: color,
              colorStrings: null,
              [customColorOverride]: true,
              ...channel?.isPrivate() && { displayNameStyles: null }
            }
          };
        }
      } catch (error) {
        logger.error("Could not apply message author colour", error);
      }
      return context;
    },
    MemberName: ErrorBoundary.wrap(function MemberName({ member, styledName, roleName }) {
      const color = useNameColor(member.user?.id, member.guildId, member);
      if (color) {
        return React.cloneElement(roleName, { colorString: color, colorStrings: null });
      }
      return styledName ?? roleName;
    }, { fallback: ({ wrappedProps }) => wrappedProps.styledName ?? wrappedProps.roleName }),
    useAvatar(user, member, preview, fallback) {
      try {
        const userId = user?.id;
        const { flags } = useUserOverride(userId);
        const keepGuildAvatar = member?.avatar && !hasFlag(flags, 8 /* DisableServerAvatars */) && hasFlag(flags, 4 /* KeepServerAvatar */);
        const useLocal = preview === void 0 && !keepGuildAvatar && !hasFlag(flags, 128 /* UseDefaultAvatar */);
        return useLocalImage(useLocal ? userId : void 0, "avatar") ?? fallback;
      } catch (error) {
        logger.error("Could not get avatar", error);
        return fallback;
      }
    },
    SummaryAvatar: ErrorBoundary.wrap(function SummaryAvatar({ user, guildId, size, ...props }) {
      const src = useUserAvatarURL(user, guildId, size);
      return /* @__PURE__ */ __h("img", { ...props, src });
    }, { noop: true }),
    AccountAvatar: ErrorBoundary.wrap(function AccountAvatar({ Component: Component2, user, getSrc, ...props }) {
      const { flags } = useUserOverride(user.id);
      const useDefault = hasFlag(flags, 128 /* UseDefaultAvatar */);
      const local = useLocalImage(useDefault ? void 0 : user.id, "avatar");
      const decoration = useDecorationUrl(user.id, 40);
      return /* @__PURE__ */ __h(
        Component2,
        {
          ...props,
          src: local ?? getSrc(),
          avatarDecoration: decoration ?? props.avatarDecoration
        }
      );
    }, { noop: true }),
    useBanner(profile, preview, getSrc) {
      try {
        const userId = profile?.userId;
        const { flags } = useUserOverride(userId);
        const keepGuildBanner = profile?._guildMemberProfile?.banner != null && !hasFlag(flags, 32 /* DisableServerBanners */) && hasFlag(flags, 16 /* KeepServerBanner */);
        const useLocal = preview === void 0 && !keepGuildBanner;
        return useLocalImage(useLocal ? userId : void 0, "banner") ?? getSrc();
      } catch (error) {
        logger.error("Could not get banner", error);
        return;
      }
    },
    useDecorationUrl
  });

  // bridge-entry:entry
  startPlugin(editUsers_default2, "".split(" "));
})();
