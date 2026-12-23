// @description Improve backreading with earlier message loading and less rubberbanding. (Equicord BetterBackreading, some features missing)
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

  // bridge-stub:@api/ChatButtons::Equicord/src/equicordplugins/betterBackreading/index.tsx
  var betterBackreading_default = stub("@api/ChatButtons");
  var ChatBarButton = stub("@api/ChatButtons.ChatBarButton");
  var ChatBarButtonFactory = stub("@api/ChatButtons.ChatBarButtonFactory");

  // bridge-stub:@api/PluginManager::Equicord/src/equicordplugins/betterBackreading/index.tsx
  var betterBackreading_default2 = stub("@api/PluginManager");
  var plugins = stub("@api/PluginManager.plugins");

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

  // shims/api-settings.js
  var store = new Proxy({}, { get: (_, k2) => state.settings?.store?.[k2], set: (_, k2, v) => {
    if (state.settings) state.settings.store[k2] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k2) => k2 === "plugins" ? new Proxy({}, { get: () => store }) : k2 === "store" ? store : store[k2]
  });
  var SettingsStore = stub("SettingsStore");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/betterBackreading/index.tsx
  var betterBackreading_default3 = stub("@components/Icons");
  var HistoryIcon = stub("@components/Icons.HistoryIcon");

  // bridge-stub:@components/settings::Equicord/src/equicordplugins/betterBackreading/index.tsx
  var betterBackreading_default4 = stub("@components/settings");
  var openPluginModal = stub("@components/settings.openPluginModal");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k2) => dev(String(k2)) });
  var EquicordDevs = Devs;
  var utils_constants_default = stub("constants");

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
  var { useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports;
  var useStateFromStores = (_stores, fn) => fn();
  var noop = () => {
  };
  var NEEDS = { UserStore: "users", ChannelStore: "channels", GuildStore: "guilds", GuildRoleStore: "guilds", GuildMemberStore: "members", MessageStore: "messages", RelationshipStore: "relationships", VoiceStateStore: "voice", PresenceStore: "presences" };
  var store2 = (name, impl) => new Proxy({ addChangeListener: noop, removeChangeListener: noop, addReactChangeListener: noop, removeReactChangeListener: noop, ...impl }, {
    get: (t, k2) => (NEEDS[name] && want(NEEDS[name]), k2 in t ? t[k2] : typeof k2 === "symbol" || k2 === "then" ? void 0 : stub(`${name}.${String(k2)}`))
  });
  var UserStore = /* @__PURE__ */ store2("UserStore", {
    getCurrentUser: () => state.me,
    getUser: userOf,
    getUsers: () => Object.fromEntries(state.users),
    getUserCount: () => state.users.size,
    findByTag: (name) => [...state.users.values()].find((u) => u.username === name),
    filter: (fn) => [...state.users.values()].filter(fn),
    forEach: (fn) => state.users.forEach(fn)
  });
  var ChannelStore = /* @__PURE__ */ store2("ChannelStore", {
    getChannel: (id) => id ? channelObj(id) : void 0,
    getBasicChannel: (id) => id ? channelObj(id) : void 0,
    hasChannel: (id) => state.channels.has(id),
    getDMFromUserId: (u) => [...state.channels.values()].find((c) => c.type === 1 && c.recipient_ids?.includes(u))?.id,
    getMutableGuildChannelsForGuild: (g2) => Object.fromEntries([...state.channels].filter(([, c]) => c.guild_id === g2)),
    getChannelIds: (g2) => [...state.channels].filter(([, c]) => c.guild_id === g2).map(([id]) => id),
    getSortedPrivateChannels: () => [...state.channels.values()].filter((c) => c.type === 1 || c.type === 3).sort((a, b) => BigInt(b.last_message_id ?? 0) > BigInt(a.last_message_id ?? 0) ? 1 : -1).map((c) => channelObj(c.id))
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
  var MessageStore = /* @__PURE__ */ store2("MessageStore", {
    getMessage: (c, id) => vcMessage((state.messages.get(c) ?? []).find((m) => m.id === id)),
    getMessages: msgList,
    getLastMessage: (c) => vcMessage((state.messages.get(c) ?? []).at(-1)),
    getRawMessages: (c) => Object.fromEntries((state.messages.get(c) ?? []).map((m) => [m.id, m])),
    jumpedMessageId: () => void 0
  });
  var ReadStateStore = /* @__PURE__ */ store2("ReadStateStore", { getUnreadCount: () => 0, hasUnread: () => false, getMentionCount: () => 0 });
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
  var SnowflakeUtils = {
    extractTimestamp: (id) => Number((BigInt(id) >> 22n) + 1420070400000n),
    fromTimestamp: (ts) => String(BigInt(ts) - 1420070400000n << 22n),
    age: (id) => Date.now() - Number((BigInt(id) >> 22n) + 1420070400000n),
    compare: (a, b) => BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0
  };
  var ContextMenuApi = { openContextMenu: noop, closeContextMenu: noop, openContextMenuLazy: noop };
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;

  // shims/api-datastore.js
  var k = (key) => `ds:${typeof key === "string" ? key : JSON.stringify(key)}`;
  var get = async (key) => P3.storage.get(k(key));
  var set = async (key, value) => {
    P3.storage.set(k(key), value);
  };
  var del = async (key) => {
    P3.storage.delete(k(key));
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

  // vendor/Equicord/src/equicordplugins/betterBackreading/history.ts
  var logger = new Logger("BetterBackreading");
  var KEY_PREFIX = "BetterBackreading:positions:v1:";
  var MAX_AGE = 90 * 24 * 60 * 60 * 1e3;
  var MAX_CHANNELS = 1e3;
  var DEBOUNCE_DELAY = 1e3;
  var MAX_SAVE_DELAY = 5e3;
  function isValidSnowflake(value) {
    return typeof value === "string" && /^[1-9]\d{0,19}$/.test(value) && BigInt(value) <= 18446744073709551615n;
  }
  function isObject(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function copyHistory(history) {
    const copy = { updatedAt: history.updatedAt };
    if (history.view !== void 0) {
      copy.view = history.view === null ? null : { ...history.view };
    }
    if (history.readThroughMessageId !== void 0) {
      copy.readThroughMessageId = history.readThroughMessageId;
    }
    return copy;
  }
  function validateHistory(value, now) {
    if (!isObject(value) || typeof value.updatedAt !== "number" || !Number.isFinite(value.updatedAt) || value.updatedAt < now - MAX_AGE) {
      return;
    }
    const history = { updatedAt: Math.min(now, value.updatedAt) };
    if (value.view === null) {
      history.view = null;
    } else if (value.view !== void 0) {
      if (!isObject(value.view) || !isValidSnowflake(value.view.messageId) || typeof value.view.offset !== "number" || !Number.isFinite(value.view.offset)) {
        return;
      }
      history.view = { messageId: value.view.messageId, offset: value.view.offset };
    }
    if (value.readThroughMessageId !== void 0) {
      if (!isValidSnowflake(value.readThroughMessageId)) {
        return;
      }
      history.readThroughMessageId = value.readThroughMessageId;
    }
    return history.view !== void 0 || history.readThroughMessageId !== void 0 ? history : void 0;
  }
  function pruneChannels(channels, now) {
    const entries = Object.entries(channels).filter(([, history]) => history.updatedAt >= now - MAX_AGE).sort(([, left], [, right]) => right.updatedAt - left.updatedAt).slice(0, MAX_CHANNELS);
    return Object.fromEntries(entries);
  }
  var HistoryStorage = class {
    constructor() {
      __publicField(this, "accounts", /* @__PURE__ */ new Map());
      __publicField(this, "current");
      __publicField(this, "requestedUserId", null);
      __publicField(this, "ready", false);
      __publicField(this, "generation", 0);
      __publicField(this, "loading");
      __publicField(this, "writeQueue", Promise.resolve());
      __publicField(this, "saveTimer");
      __publicField(this, "firstMutationAt");
    }
    /** Load channel history for an account, or unload it when the account is absent or invalid. */
    load(userId) {
      if (userId !== null && !isValidSnowflake(userId)) {
        userId = null;
      }
      if (userId === this.requestedUserId && (this.ready || this.loading)) {
        return this.loading ?? Promise.resolve();
      }
      const generation = ++this.generation;
      this.requestedUserId = userId;
      this.ready = false;
      this.cancelSave();
      this.loading = this.loadAccount(userId, generation);
      return this.loading;
    }
    /** Check whether the requested account's channel history is ready to use. */
    isReady(userId) {
      return this.ready && this.requestedUserId === userId && this.current?.userId === userId;
    }
    /** Copy a channel's history from the loaded account. */
    get(channelId) {
      if (!isValidSnowflake(channelId)) {
        return;
      }
      const history = this.ready ? this.current?.channels[channelId] : void 0;
      return history && copyHistory(history);
    }
    /** Save valid channel history in the loaded account and schedule persistence. */
    set(channelId, record) {
      if (!this.ready || !this.current || !isValidSnowflake(channelId)) {
        return;
      }
      const history = validateHistory(record, Date.now());
      if (!history) {
        return;
      }
      this.current.channels[channelId] = history;
      this.current.revision++;
      this.scheduleSave();
    }
    /** Remove a channel's history from the loaded account and schedule persistence. */
    delete(channelId) {
      if (!this.ready || !this.current || !Object.hasOwn(this.current.channels, channelId)) {
        return;
      }
      delete this.current.channels[channelId];
      this.current.revision++;
      this.scheduleSave();
    }
    /** Clear channel history for the loaded account and persist pending changes. */
    async clear() {
      if (!this.ready || !this.current) {
        return;
      }
      this.current.channels = {};
      this.current.revision++;
      await this.flush();
    }
    /** Prune tracked channel histories and queue snapshots of accounts with unsaved changes. */
    flush() {
      this.cancelSave();
      const snapshots = [];
      for (const account of this.accounts.values()) {
        const channels = pruneChannels(account.channels, Date.now());
        if (Object.keys(channels).length !== Object.keys(account.channels).length) {
          account.channels = channels;
          account.revision++;
        }
        if (account.revision === account.persistedRevision) {
          continue;
        }
        const snapshotChannels = Object.fromEntries(Object.entries(account.channels).map(([id, history]) => [id, copyHistory(history)]));
        snapshots.push({ account, revision: account.revision, value: { version: 1, channels: snapshotChannels } });
      }
      const save = this.writeQueue.then(async () => {
        let failed = false;
        let failure;
        for (const { account, revision, value } of snapshots) {
          try {
            const key = KEY_PREFIX + account.userId;
            if (Object.keys(value.channels).length) {
              await set(key, value);
            } else {
              await del(key);
            }
            account.persistedRevision = revision;
            if (account !== this.current && account.revision === revision) {
              this.accounts.delete(account.userId);
            }
          } catch (error) {
            logger.error("Failed to save local channel history.", error);
            failed = true;
            failure = error;
          }
        }
        if (failed) {
          throw failure;
        }
      });
      this.writeQueue = save.catch(() => void 0);
      return save;
    }
    async loadAccount(userId, generation) {
      try {
        await this.flush().catch(() => void 0);
        if (generation !== this.generation) {
          return;
        }
        const previous = this.current;
        this.current = void 0;
        if (previous && previous.revision === previous.persistedRevision) {
          this.accounts.delete(previous.userId);
        }
        if (userId === null) {
          return;
        }
        const pending = this.accounts.get(userId);
        if (pending) {
          this.current = pending;
          this.ready = true;
          return;
        }
        const value = await get(KEY_PREFIX + userId);
        if (generation !== this.generation) {
          return;
        }
        if (value !== void 0 && (!isObject(value) || value.version !== 1 || !isObject(value.channels))) {
          logger.warn("Local channel history has an unsupported format.");
          return;
        }
        const now = Date.now();
        const channels = {};
        let changed = false;
        if (isObject(value) && isObject(value.channels)) {
          for (const [channelId, record] of Object.entries(value.channels)) {
            if (!isValidSnowflake(channelId)) {
              continue;
            }
            const history = validateHistory(record, now);
            if (history) {
              channels[channelId] = history;
              if (isObject(record) && history.updatedAt !== record.updatedAt) {
                changed = true;
              }
            }
          }
        }
        const pruned = pruneChannels(channels, now);
        if (isObject(value) && isObject(value.channels)) {
          const count = Object.keys(pruned).length;
          changed || (changed = count === 0 || count !== Object.keys(value.channels).length);
        }
        this.current = { userId, channels: pruned, revision: changed ? 1 : 0, persistedRevision: 0 };
        this.accounts.set(userId, this.current);
        this.ready = true;
        if (changed) {
          this.scheduleSave();
        }
      } catch (error) {
        logger.error("Failed to load local channel history.", error);
      } finally {
        if (generation === this.generation) {
          this.loading = void 0;
        }
      }
    }
    cancelSave() {
      clearTimeout(this.saveTimer);
      this.saveTimer = void 0;
      this.firstMutationAt = void 0;
    }
    scheduleSave() {
      const now = Date.now();
      this.firstMutationAt ?? (this.firstMutationAt = now);
      clearTimeout(this.saveTimer);
      const delay = Math.min(DEBOUNCE_DELAY, Math.max(0, this.firstMutationAt + MAX_SAVE_DELAY - now));
      this.saveTimer = setTimeout(() => void this.flush().catch(() => void 0), delay);
    }
  };
  var historyStorage = new HistoryStorage();

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/betterBackreading/HistoryControls.tsx
  var HistoryControls_default = stub("@components/Button");
  var Button = stub("@components/Button.Button");

  // bridge-stub:@components/settings/tabs/plugins/components/Common::Equicord/src/equicordplugins/betterBackreading/HistoryControls.tsx
  var HistoryControls_default2 = stub("@components/settings/tabs/plugins/components/Common");
  var SettingsSection = stub("@components/settings/tabs/plugins/components/Common.SettingsSection");

  // vendor/Equicord/src/equicordplugins/betterBackreading/HistoryControls.tsx
  function HistoryControls(props) {
    const { onClear } = props;
    const [busy, setBusy] = useState2(false);
    const [result, setResult] = useState2(null);
    useEffect2(() => {
      if (!result) {
        return;
      }
      const timeout = setTimeout(() => setResult(null), 5e3);
      return () => clearTimeout(timeout);
    }, [result]);
    async function clear() {
      setBusy(true);
      setResult(null);
      try {
        await onClear();
        setResult({ label: "Success" });
      } catch {
        setResult({ label: "Failure" });
      } finally {
        setBusy(false);
      }
    }
    return /* @__PURE__ */ __h(
      SettingsSection,
      {
        id: "clearSavedHistory",
        name: "Clear Saved History",
        description: "Clears local backreading progress which is tracked to restore scroll position after reloads."
      },
      /* @__PURE__ */ __h(Button, { variant: "secondary", style: { width: "100%" }, disabled: busy, "aria-busy": busy, "aria-live": "polite", onClick: clear }, result?.label ?? "Clear")
    );
  }

  // vendor/Equicord/src/equicordplugins/betterBackreading/index.tsx
  var scrollManagers = /* @__PURE__ */ new Set();
  var DimensionStore = findStoreLazy("DimensionStore");
  var openingPositions = /* @__PURE__ */ new Map();
  var pausedChannels = /* @__PURE__ */ new Set();
  var progressChannels = /* @__PURE__ */ new Set();
  var deferredOpens = /* @__PURE__ */ new Map();
  var replayedOpens = /* @__PURE__ */ new WeakSet();
  var accountId = null;
  var accountGeneration = 0;
  var historyLoad = Promise.resolve();
  function currentAccount() {
    return UserStore?.getCurrentUser()?.id ?? null;
  }
  function newerMessage(first, second) {
    if (!first) {
      return second ?? void 0;
    }
    if (!second) {
      return first;
    }
    return SnowflakeUtils.compare(first, second) >= 0 ? first : second;
  }
  async function clearSavedHistory() {
    if (!accountId || accountId !== currentAccount() || !historyStorage.isReady(accountId)) {
      throw new Error("Saved history is not available yet.");
    }
    openingPositions.clear();
    deferredOpens.clear();
    progressChannels.clear();
    for (const manager of scrollManagers) {
      pausedChannels.add(manager.props.messages.channelId);
    }
    await historyStorage.clear();
  }
  var settings = definePluginSettings({
    imageScrollMargin: {
      type: OptionType.STRING,
      displayName: "Image Preload Distance",
      description: "How far ahead to load images, in pixels (300-3000).",
      default: "1500",
      isValid: (value) => validateInteger(value, 300, 3e3),
      restartNeeded: true
    },
    messageLoadBuffer: {
      type: OptionType.STRING,
      displayName: "Message Load Buffer",
      description: "How far ahead to fetch more messages, in pixels (500-3000).",
      default: "1500",
      isValid: (value) => validateInteger(value, 500, 3e3),
      restartNeeded: true
    },
    useDiscordMessageCount: {
      type: OptionType.BOOLEAN,
      displayName: "Use Discord's Dynamic Message Count",
      description: "Let Discord choose how many messages to fetch based on your window and chat settings.",
      default: true
    },
    messageCount: {
      type: OptionType.STRING,
      displayName: "Custom Message Count",
      description: "How many messages to fetch per history request when the dynamic count is disabled (30-100).",
      default: "50",
      isValid: (value) => validateInteger(value, 30, 100)
    },
    channelOpenScrollMode: {
      type: OptionType.SELECT,
      displayName: "Channel Opening Position",
      description: 'Where in the chat history to open channels. If you leave within 5 messages of the latest, "Saved Position" is considered unset and the next fallback is used. If your last-read message is older than the maximum age below, the channel is considered abandoned and "Oldest Unread" is considered unset.',
      options: [
        { label: "Saved Position > Latest Message", value: "savedLatest" },
        { label: "Saved Position > Oldest Unread > Latest Message", value: "saved", default: true },
        { label: "Oldest Unread > Latest Message", value: "unread" },
        { label: "Latest Message", value: "bottom" },
        { label: "Discord Default", value: "default" }
      ]
    },
    maximumLastReadAge: {
      type: OptionType.STRING,
      displayName: "Maximum Last-Read Age",
      description: 'Maximum age of your last-read message, in minutes, to use the "Oldest Unread" fallback. Set to 0 for unlimited.',
      default: "10080",
      isValid: (value) => validateInteger(value, 0, 5256e3)
    },
    showJumpToPresentSooner: {
      type: OptionType.BOOLEAN,
      displayName: "Show Jump To Present Button Sooner",
      description: "Shows the Jump To Present button when scrolled 5 or more messages above the latest.",
      default: true
    },
    addChatbarButton: {
      type: OptionType.BOOLEAN,
      displayName: "Add Chatbar Button",
      description: "Adds a chatbar button to quickly switch channel opening position.",
      default: false
    },
    clearSavedHistory: {
      type: OptionType.COMPONENT,
      component: () => /* @__PURE__ */ __h(HistoryControls, { onClear: clearSavedHistory })
    }
  }, {
    messageCount: {
      disabled() {
        return this.store.useDiscordMessageCount;
      }
    },
    maximumLastReadAge: {
      disabled() {
        return this.store.channelOpenScrollMode !== "saved" && this.store.channelOpenScrollMode !== "unread";
      }
    }
  });
  function ChannelOpeningMenu() {
    const { channelOpenScrollMode } = settings.use(["channelOpenScrollMode"]);
    return /* @__PURE__ */ __h(Menu.Menu, { navId: "betterbackreading-opening-position", "aria-label": "Channel Opening Position", onClose: ContextMenuApi.closeContextMenu }, settings.def.channelOpenScrollMode.options.map((option) => /* @__PURE__ */ __h(
      Menu.MenuRadioItem,
      {
        key: option.value,
        id: `betterbackreading-opening-${option.value}`,
        group: "betterbackreading-opening-position",
        label: option.label,
        checked: channelOpenScrollMode === option.value,
        action: () => settings.store.channelOpenScrollMode = option.value
      }
    )));
  }
  var OpeningPositionButton = ({ isAnyChat }) => {
    const { addChatbarButton, channelOpenScrollMode } = settings.use(["addChatbarButton", "channelOpenScrollMode"]);
    if (!isAnyChat || !addChatbarButton) {
      return null;
    }
    const selected = settings.def.channelOpenScrollMode.options.find((option) => option.value === channelOpenScrollMode);
    return /* @__PURE__ */ __h(
      ChatBarButton,
      {
        tooltip: selected?.label ?? "Discord Default",
        tooltipClassName: "vc-betterbackreading-tooltip",
        buttonProps: { "aria-haspopup": "menu" },
        onClick: (event) => ContextMenuApi.openContextMenu(event, () => /* @__PURE__ */ __h(ChannelOpeningMenu, null)),
        onAuxClick: (event) => {
          if (event.button !== 1) {
            return;
          }
          event.preventDefault();
          event.stopPropagation();
          openPluginModal(plugins.BetterBackreading);
        }
      },
      /* @__PURE__ */ __h(HistoryIcon, { width: 20, height: 20 })
    );
  };
  function validateInteger(value, min, max) {
    const parsedValue = Number(value);
    return Number.isInteger(parsedValue) && parsedValue >= min && parsedValue <= max || `Enter a whole number from ${min} to ${max}.`;
  }
  function boundedInteger(value, min, max, fallback) {
    const parsedValue = Number(value);
    return Math.min(max, Math.max(min, Math.round(Number.isFinite(parsedValue) ? parsedValue : fallback)));
  }
  function getCustomMessageCount() {
    return boundedInteger(settings.store.messageCount, 30, 100, 50);
  }
  function ensureHistory() {
    const userId = currentAccount();
    if (userId !== accountId) {
      accountGeneration++;
      accountId = userId;
      openingPositions.clear();
      deferredOpens.clear();
      pausedChannels.clear();
      progressChannels.clear();
      scrollManagers.clear();
      historyLoad = historyStorage.load(userId);
    }
    return historyLoad;
  }
  function flushHistory() {
    for (const manager of scrollManagers) {
      savePosition(manager);
    }
    void historyStorage.flush().catch(() => {
    });
  }
  function pauseHistory() {
    flushHistory();
    progressChannels.clear();
  }
  function deleteChannelHistory(channelId) {
    ensureHistory();
    const generation = accountGeneration;
    openingPositions.delete(channelId);
    deferredOpens.delete(channelId);
    progressChannels.delete(channelId);
    pausedChannels.add(channelId);
    const remove = () => {
      if (generation === accountGeneration) {
        historyStorage.delete(channelId);
      }
    };
    if (accountId && historyStorage.isReady(accountId)) {
      remove();
    } else {
      void historyLoad.then(remove);
    }
  }
  function syncAcknowledgement(channelId, messageId, manual = false) {
    ensureHistory();
    const userId = accountId;
    const generation = accountGeneration;
    const apply = () => {
      if (generation !== accountGeneration || !userId || userId !== accountId || !historyStorage.isReady(userId)) {
        return;
      }
      const record = historyStorage.get(channelId);
      if (manual) {
        openingPositions.delete(channelId);
        deferredOpens.delete(channelId);
        progressChannels.delete(channelId);
        pausedChannels.add(channelId);
        historyStorage.set(channelId, { readThroughMessageId: messageId, updatedAt: Date.now() });
      } else if (record?.readThroughMessageId && messageId && newerMessage(messageId, record.readThroughMessageId) === messageId) {
        delete record.readThroughMessageId;
        if (record.view) {
          historyStorage.set(channelId, record);
        } else {
          historyStorage.delete(channelId);
        }
      }
    };
    if (userId && historyStorage.isReady(userId)) {
      apply();
    } else {
      void historyLoad.then(apply);
    }
  }
  function savePosition(manager) {
    const { messages } = manager.props;
    if (!accountId || accountId !== currentAccount() || !historyStorage.isReady(accountId) || pausedChannels.has(messages.channelId)) {
      return;
    }
    if (!isActive(manager) || !manager.isInitialized() || manager.isJumping() || manager.isLoading() || !messages.ready || messages.error) {
      return;
    }
    if (openingPositions.has(messages.channelId)) {
      return;
    }
    const { scrollTop, offsetHeight } = manager.getScrollerState();
    if (!manager.ref.current?.getScrollerNode()?.getClientRects().length || offsetHeight <= 0) {
      return;
    }
    let view = null;
    let readThrough;
    let lastVisibleIndex = -1;
    for (let index = 0; index < messages._array.length; index++) {
      const message = messages._array[index];
      const anchor = manager.getAnchorData(message.id, scrollTop);
      if (anchor && anchor.offsetFromTop + anchor.offsetHeight > 0 && anchor.offsetFromTop < offsetHeight) {
        view ?? (view = { messageId: message.id, offset: anchor.offsetFromTop });
        lastVisibleIndex = index;
        if (anchor.offsetFromTop + anchor.offsetHeight <= offsetHeight) {
          readThrough = message.id;
        }
      }
    }
    if (lastVisibleIndex < 0) {
      return;
    }
    const atLatest = manager.isScrolledToBottom();
    if (atLatest || !messages.hasMoreAfter && messages.length - lastVisibleIndex - 1 <= 5) {
      view = null;
    }
    const previous = historyStorage.get(messages.channelId);
    let progress = previous?.readThroughMessageId;
    if (progressChannels.has(messages.channelId)) {
      progress = newerMessage(progress, atLatest ? messages._array.at(-1)?.id : readThrough);
    }
    const acknowledged = ReadStateStore.getTrackedAckMessageId(messages.channelId);
    if (acknowledged && progress && newerMessage(acknowledged, progress) === acknowledged) {
      progress = void 0;
    }
    if (!view && !progress) {
      historyStorage.delete(messages.channelId);
    } else {
      historyStorage.set(messages.channelId, { view, readThroughMessageId: progress, updatedAt: Date.now() });
    }
  }
  function isActive(manager) {
    if (manager) {
      return scrollManagers.has(manager) && manager.props.messages.betterBackreadingTrimGuard === true;
    }
    return Array.from(scrollManagers).some((manager2) => isActive(manager2));
  }
  var betterBackreading_default5 = utils_types_default({
    name: "BetterBackreading",
    description: "Improve backreading with earlier message loading and less rubberbanding.",
    authors: [EquicordDevs.Etorix],
    tags: ["Chat", "Utility"],
    dependencies: ["ChatInputButtonAPI"],
    settings,
    scrollManagers,
    chatBarButton: {
      icon: HistoryIcon,
      render: OpeningPositionButton
    },
    start() {
      this.ensureHistory();
      window.addEventListener("blur", this.pauseHistory);
      window.addEventListener("pagehide", this.pauseHistory);
    },
    stop() {
      this.flushHistory();
      window.removeEventListener("blur", this.pauseHistory);
      window.removeEventListener("pagehide", this.pauseHistory);
    },
    ensureHistory,
    flushHistory,
    pauseHistory,
    deleteChannelHistory,
    deferChannelOpen(options, fetch2) {
      this.ensureHistory();
      if (replayedOpens.delete(options) || !accountId || !options.channelId || options.isPreload || historyStorage.isReady(accountId)) {
        return false;
      }
      const userId = accountId;
      const generation = accountGeneration;
      const { channelId } = options;
      deferredOpens.set(channelId, options);
      void historyLoad.then(() => {
        if (generation !== accountGeneration || currentAccount() !== userId || accountId !== userId || deferredOpens.get(channelId) !== options) {
          return;
        }
        deferredOpens.delete(channelId);
        replayedOpens.add(options);
        fetch2(options);
      });
      return true;
    },
    resumeTracking(manager) {
      const { channelId } = manager.props.messages;
      pausedChannels.delete(channelId);
      progressChannels.add(channelId);
    },
    registerManager(manager, messages) {
      const changedChannel = manager.props.messages.channelId !== messages.channelId;
      if (changedChannel) {
        this.savePosition(manager);
      }
      if (changedChannel || !scrollManagers.has(manager)) {
        pausedChannels.delete(messages.channelId);
      }
      scrollManagers.add(manager);
    },
    syncAcknowledgement,
    flux: {
      CONNECTION_OPEN() {
        ensureHistory();
      },
      CURRENT_USER_UPDATE() {
        ensureHistory();
      },
      LOGOUT() {
        void historyStorage.load(null);
        accountGeneration++;
        accountId = null;
        openingPositions.clear();
        deferredOpens.clear();
        pausedChannels.clear();
        progressChannels.clear();
        scrollManagers.clear();
      },
      CHANNEL_SELECT() {
        flushHistory();
      },
      MESSAGE_ACK({ channelId, messageId, manual }) {
        syncAcknowledgement(channelId, messageId, manual);
      },
      CHANNEL_ACK({ channelId, messageId }) {
        syncAcknowledgement(channelId, messageId ?? ReadStateStore.getTrackedAckMessageId(channelId) ?? void 0);
      },
      LOAD_MESSAGES_FAILURE({ channelId }) {
        openingPositions.delete(channelId);
      },
      CHANNEL_DELETE({ channel }) {
        deleteChannelHistory(channel.id);
      },
      THREAD_DELETE({ channel }) {
        deleteChannelHistory(channel.id);
      }
    },
    getOpeningMode(channelId) {
      if (!channelId || ChannelStore.getChannel(channelId)?.isGuildVocal()) {
        return "default";
      }
      const messages = MessageStore?.getMessages(channelId);
      return messages?.betterBackreadingTrimGuard === true ? settings.store.channelOpenScrollMode : "default";
    },
    getUnreadPosition(channelId) {
      const local = accountId && historyStorage.isReady(accountId) ? historyStorage.get(channelId)?.readThroughMessageId : void 0;
      const messageId = newerMessage(ReadStateStore.getTrackedAckMessageId(channelId), local);
      if (!messageId) {
        return;
      }
      const latest = ReadStateStore.lastMessageId(channelId);
      if (latest && newerMessage(messageId, latest) === messageId) {
        return;
      }
      if (!local && !ReadStateStore.hasTrackedUnread(channelId)) {
        return;
      }
      const timestamp = SnowflakeUtils.extractTimestamp(messageId);
      const minutes = boundedInteger(settings.store.maximumLastReadAge, 0, 5256e3, Number(settings.def.maximumLastReadAge.default));
      if (!Number.isFinite(timestamp) || minutes > 0 && Date.now() - timestamp > minutes * 6e4) {
        return;
      }
      return { messageId };
    },
    prepareChannelOpen(options) {
      const { channelId, messageId, isPreload } = options;
      if (!channelId || isPreload) {
        return options;
      }
      if (messageId != null) {
        openingPositions.delete(channelId);
        pausedChannels.delete(channelId);
        progressChannels.add(channelId);
        return options;
      }
      const mode = this.getOpeningMode(channelId);
      const restoreSaved = mode === "saved" || mode === "savedLatest";
      if (!restoreSaved && mode !== "unread") {
        openingPositions.delete(channelId);
        return options;
      }
      if (mode === "unread" && openingPositions.get(channelId)?.saved) {
        openingPositions.delete(channelId);
      }
      if (mode === "savedLatest" && !openingPositions.get(channelId)?.saved) {
        openingPositions.delete(channelId);
      }
      const pending = openingPositions.get(channelId);
      if (pending) {
        if (MessageStore.getMessages(channelId).loadingMore) {
          return null;
        }
        openingPositions.set(channelId, { messageId: pending.messageId, saved: pending.saved });
        return { ...options, messageId: pending.messageId };
      }
      if (Array.from(scrollManagers).some((manager) => manager.props.messages.channelId === channelId && manager.isInitialized() && manager.ref.current?.getScrollerNode()?.getClientRects().length)) {
        return options;
      }
      progressChannels.delete(channelId);
      const saved = restoreSaved && accountId && historyStorage.isReady(accountId) ? historyStorage.get(channelId)?.view : void 0;
      let position;
      if (saved) {
        position = { messageId: saved.messageId, saved };
      } else if (mode !== "savedLatest") {
        position = this.getUnreadPosition(channelId);
      }
      if (!position) {
        return options;
      }
      openingPositions.set(channelId, position);
      return { ...options, messageId: position.messageId };
    },
    getOpeningJumpOptions(channelId, messageId) {
      const position = openingPositions.get(channelId);
      if (!position || position.messageId !== messageId) {
        return { flash: true };
      }
      position.onJumpComplete ?? (position.onJumpComplete = () => this.finishOpeningJump(channelId, position));
      return {
        flash: false,
        offset: position.saved ? 0 : 1,
        onJumpComplete: position.onJumpComplete
      };
    },
    getOpeningJumpCallback(channelId, onJumpComplete) {
      return openingPositions.get(channelId)?.onJumpComplete === onJumpComplete ? onJumpComplete : void 0;
    },
    cancelOpeningJump(channelId, onJumpComplete) {
      const position = openingPositions.get(channelId);
      if (position && (!onJumpComplete || position.onJumpComplete !== onJumpComplete)) {
        openingPositions.delete(channelId);
      }
      if (!onJumpComplete || position?.onJumpComplete !== onJumpComplete) {
        pausedChannels.delete(channelId);
        progressChannels.add(channelId);
      }
    },
    finishOpeningJump(channelId, position) {
      if (openingPositions.get(channelId) !== position) {
        return;
      }
      openingPositions.delete(channelId);
      const managers = Array.from(scrollManagers).filter((manager) => this.isActive(manager) && manager.props.messages.channelId === channelId && manager.props.messages.jumpTargetId === position.messageId);
      const mode = this.getOpeningMode(channelId);
      if (!managers.length || mode !== "saved" && mode !== "savedLatest" && mode !== "unread") {
        return;
      }
      for (const manager of managers) {
        pausedChannels.delete(channelId);
        this.savePosition(manager);
      }
    },
    getOpeningScrollTop(manager, fallback) {
      const position = openingPositions.get(manager.props.messages.channelId);
      const mode = this.getOpeningMode(manager.props.messages.channelId);
      if (!position?.saved || mode !== "saved" && mode !== "savedLatest" || manager.props.messages.jumpTargetId !== position.messageId || !this.isActive(manager)) {
        return fallback;
      }
      const { scrollTop } = manager.getScrollerState();
      const anchor = manager.getAnchorData(position.messageId, scrollTop);
      return anchor ? scrollTop + anchor.offsetFromTop - position.saved.offset : fallback;
    },
    savePosition,
    releaseManager(manager) {
      this.savePosition(manager);
      scrollManagers.delete(manager);
      if (!Array.from(scrollManagers).some((other) => other.props.messages.channelId === manager.props.messages.channelId)) {
        progressChannels.delete(manager.props.messages.channelId);
      }
      this.flushHistory();
    },
    isActive,
    getChannelOpenScrollMode(manager) {
      return this.isActive(manager) ? settings.store.channelOpenScrollMode : "default";
    },
    getImageScrollMargin() {
      const imageScrollMargin = boundedInteger(settings.store.imageScrollMargin, 300, 3e3, 1500);
      const messageLoadBuffer = boundedInteger(settings.store.messageLoadBuffer, 500, 3e3, 1500);
      return `${Math.min(imageScrollMargin, messageLoadBuffer)}px`;
    },
    getLoadMoreBuffer(manager) {
      return this.isActive(manager) ? boundedInteger(settings.store.messageLoadBuffer, 500, 3e3, 1500) : 500;
    },
    getMessageCount(nativeCount, channelId) {
      if (settings.store.useDiscordMessageCount) {
        return nativeCount;
      }
      const messages = MessageStore?.getMessages(channelId);
      return messages?.betterBackreadingTrimGuard === true ? getCustomMessageCount() : nativeCount;
    },
    getWindowThreshold(nativeThreshold) {
      if (!this.isActive() || settings.store.useDiscordMessageCount) {
        return nativeThreshold;
      }
      return Math.max(nativeThreshold, 4 * getCustomMessageCount());
    },
    shouldShowJumpToPresent(manager) {
      if (!settings.store.showJumpToPresentSooner || !this.isActive(manager)) {
        return false;
      }
      const { messages } = manager.props;
      if (messages.hasMoreAfter || !messages.ready) {
        return false;
      }
      const { scrollTop, offsetHeight } = manager.getScrollerState();
      if (offsetHeight <= 0 || !manager.ref.current?.getScrollerNode()?.getClientRects().length) {
        return false;
      }
      for (let index = messages.length - 1; index >= 0; index--) {
        const anchor = manager.getAnchorData(messages._array[index].id, scrollTop);
        if (anchor && anchor.offsetFromTop < offsetHeight && anchor.offsetFromTop + anchor.offsetHeight > 0) {
          return messages.length - index - 1 >= 5;
        }
      }
      return false;
    },
    useJumpToPresent(manager) {
      const { showJumpToPresentSooner } = settings.use(["showJumpToPresentSooner"]);
      const show = useStateFromStores([DimensionStore], () => this.shouldShowJumpToPresent(manager), [manager, showJumpToPresentSooner]);
      return {
        show,
        jump: () => {
          this.cancelOpeningJump(manager.props.messages.channelId);
          manager.setScrollToBottom(true);
        }
      };
    },
    getAutomaticAnchorScrollTop(manager, anchor, fallback) {
      const { scrollTop, scrollHeight, offsetHeight } = manager.getScrollerState();
      const current = manager.getAnchorData(anchor.id, scrollTop);
      if (!current) {
        return fallback;
      }
      const maximum = Math.max(0, scrollHeight - offsetHeight);
      const savedScrollTop = Math.min(maximum, Math.max(0, anchor.offsetTop - anchor.offsetFromTop));
      const target = current.offsetTop - anchor.offsetFromTop + scrollTop - savedScrollTop;
      anchor.offsetTop = current.offsetTop;
      anchor.offsetFromTop = current.offsetTop - target;
      return target;
    },
    getWindowTarget(nativeTarget, messages, edge) {
      if (!this.isActive() || messages.betterBackreadingTrimGuard !== true) {
        return nativeTarget;
      }
      const minimum = settings.store.useDiscordMessageCount ? nativeTarget : Math.max(nativeTarget, 2 * getCustomMessageCount());
      const target = Math.max(minimum, Math.ceil(messages.length / 2));
      if (target >= messages.length) {
        return target;
      }
      const truncateTop = edge === "Top";
      const cut = truncateTop ? messages.length - target : target - 1;
      const margin = this.getLoadMoreBuffer() + 100;
      for (const manager of scrollManagers) {
        if (manager.props.messages.channelId !== messages.channelId) {
          continue;
        }
        const node = manager.ref.current?.getScrollerNode();
        const { scrollTop, offsetHeight } = manager.getScrollerState();
        if (!node?.getClientRects().length || offsetHeight <= 0) {
          continue;
        }
        const boundary = manager.getAnchorData(messages._array[cut].id, scrollTop);
        if (!boundary || (truncateTop ? boundary.offsetFromTop > -margin : boundary.offsetFromTop + boundary.offsetHeight < offsetHeight + margin)) {
          return messages.length;
        }
        for (const anchor of [manager.messageFetchAnchor, manager.automaticAnchor]) {
          if (!anchor) {
            continue;
          }
          const index = messages._array.findIndex((message) => message.id === anchor.id);
          if (index >= 0 && (truncateTop ? index < cut : index > cut)) {
            return messages.length;
          }
        }
      }
      return target;
    },
    patches: [
      {
        find: '"renderStream.jumpToPresent"',
        group: true,
        replacement: [
          {
            // Reevaluate the button when the viewport dimensions change during scrolling.
            match: /function \i\(\)\{return (\i)\.isInitialized\(\)\|\|\i\.ready\}/,
            replace: "$&let betterBackreadingJumpToPresent=$self.useJumpToPresent($1);"
          },
          {
            match: /\i\.hasMoreAfter(?=&&\i\(\)\)\{let\{jumpReturnTargetId:)/,
            replace: "($&||betterBackreadingJumpToPresent.show)"
          },
          {
            // Scroll to already loaded latest messages without replacing the message list.
            match: /\i\.\i\.jumpToPresent\(\i\.id,\(0,\i\.\i\)\("renderStream\.jumpToPresent"\)\)/,
            replace: "(betterBackreadingJumpToPresent.show?betterBackreadingJumpToPresent.jump():$&)"
          }
        ]
      },
      {
        find: "updateAutomaticAnchor(",
        group: true,
        replacement: [
          {
            // Keep the saved anchor offset current while the user scrolls, preventing height correction rubberbanding.
            match: /(this\.updateAutomaticAnchor\(\i\.scrollTop),!0(?=\):this\.setAutomaticAnchor)/,
            replace: "$1,!$self.isActive(this)"
          },
          {
            // Remember where the saved message was before an embed changed height.
            match: /(\i)\.offsetFromTop=this\.automaticAnchor\.offsetFromTop(?=\))/,
            replace: "$&,$self.isActive(this)&&($1.offsetTop=this.automaticAnchor.offsetTop)"
          },
          {
            // Keep ongoing scrolling when correcting for embed height changes.
            match: /(?<=fixedScrollTop:)\i\(\i,\i\)-\((\i)\.offsetFromTop\+\i\)/,
            replace: "$self.isActive(this)&&$1===this.automaticAnchor?$self.getAutomaticAnchorScrollTop(this,$1,$&):$&"
          }
        ]
      },
      {
        // Reduce image pop-in as embeds approach the visible message area.
        find: "_lazyLoadTargets",
        replacement: {
          match: /(?<=rootMargin:"300px")/,
          replace: ",scrollMargin:$self.getImageScrollMargin()"
        }
      },
      {
        find: "getOffsetToTriggerLoading(",
        group: true,
        replacement: [
          {
            // Request messages earlier as scrolling approaches a loading boundary.
            match: /500(?=;return \i\.hasMoreAfter)|(?<=\i\.hasMoreAfter\?\i-\i-\i-)500/g,
            replace: "$self.getLoadMoreBuffer(this)"
          },
          {
            // Include unread history without changing where Discord restores the unread view.
            match: /(\i<=this\.getOffsetToTriggerLoading\("top",\i\))(?=&&\i>\i\?1:)/,
            replace: "$1+(this.props.hasUnreads&&$self.isActive(this)?$self.getLoadMoreBuffer(this):0)"
          }
        ]
      },
      {
        // Apply the selected opening position while preserving explicit message jumps.
        find: "restoreScroll(){",
        group: true,
        replacement: [
          {
            match: /(let\{initialScrollTop:(\i)\}=this;)/,
            replace: '$1if($self.getChannelOpenScrollMode(this)!=="default")$2=null;'
          },
          {
            match: /this\.props\.hasUnreads(?=&&!\(this\.restoreSavedScroll&&)/,
            replace: '$self.getChannelOpenScrollMode(this)==="default"&&$&'
          },
          {
            // Restore the saved message's viewport offset during the native jump.
            match: /this\.getOffsetOrientationFromNode\(\i,"middle",(?:this\.props\.hasUnreads|\i)\?this\.newMessageBarBuffer\(\):16\)/g,
            replace: "$self.getOpeningScrollTop(this,$&)"
          },
          {
            // Pass the callback that clears the pending jump after scrolling to the thread starter.
            // Otherwise, Jump To Present can restore the starter again.
            match: /(\i)===this\.props\.channel\.id\)return void this\.scrollTo\(0(?=\))/,
            replace: "$&,!1,$self.getOpeningJumpCallback($1,arguments[0].onJumpComplete)"
          },
          {
            match: /updateStoreDimensions\(\i\)\{/,
            replace: "$&$self.savePosition(this);"
          },
          {
            match: /handleUserScrollGesture=\(\)=>\{/,
            replace: "$&$self.resumeTracking(this);"
          },
          {
            match: /handleMouseDown=\i=>\{/,
            replace: "$&$self.resumeTracking(this);"
          }
        ]
      },
      {
        // Prevent scroll jumps at either placeholder boundary while messages load.
        find: "handleScrollSpeed(",
        replacement: {
          match: /([12]===\i&&)(?=\i\+\i[<>]=)/g,
          replace: "$1(!$self.isActive(this)||!this.isLoading())&&"
        }
      },
      {
        // Prevent held Escape from repeatedly requesting the latest messages.
        find: '"esc","shift+pagedown"',
        replacement: {
          match: /action\((\i)\)\{/,
          replace: '$&if($1?.repeat&&$1.key==="Escape"&&$self.isActive())return!1;'
        }
      },
      {
        find: "mergePropsAndUpdate_(",
        group: true,
        replacement: [
          {
            // Notice when loading a new batch also discards messages from the other end.
            match: /(mergePropsAndUpdate_\((\i)\)\{let (\i)=this\.props\.messages)/,
            replace: "$1,betterBackreadingSmoothScrollWindowShifted=$self.isActive(this)&&$3.length>0&&$2.messages.length>0&&$3.first()?.id!==$2.messages.first()?.id&&$3.last()?.id!==$2.messages.last()?.id"
          },
          {
            // Allow fast middle-click scrolling through messages without getting stuck in a placeholder boundary.
            match: /(this\.loadMorePausedUntilUserScroll\|\|\i<100)/,
            replace: "$1&&!betterBackreadingSmoothScrollWindowShifted"
          },
          {
            // Restore the reading position even when added and discarded messages have equal height.
            match: /(?<=this\.isHeightChange\(\i,\i\))(?=;if\(this\.offsetHeightCache=)/,
            replace: "||betterBackreadingSmoothScrollWindowShifted"
          }
        ]
      },
      {
        // Choose how many messages are fetched with each history request.
        find: '"scrollManager.loadMore"',
        replacement: {
          match: /(?<=channelId:(\i)\.props\.channel\.id,before:\i,after:\i,limit:)Math\.min\((?:\i\.\i|30),2\*\(0,\i\.\i\)\("scrollManager\.loadMore"\)\)/,
          replace: "$self.getMessageCount($&,$1.props.channel.id)"
        }
      },
      {
        // Use the custom batch size for channel opening, thread opening, and stale history refreshes.
        find: '"MessageManager.initialFetch"',
        group: true,
        replacement: [
          {
            match: /(?<=channelId:(\i),limit:)(?:\(0,\i\.\i\)\("MessageManager\.(?:threadStart|threadUnread|staleFetch)"\)|\i)(?=,)/g,
            replace: "$self.getMessageCount($&,$1)"
          },
          {
            // Select an opening message before Discord chooses its cached or network fetch path.
            match: /function (\i)\((\i)\)\{(?=let\{guildId:\i,channelId:\i,messageId:\i,forceFetch:)/,
            replace: "$&if($self.deferChannelOpen($2,$1)||!($2=$self.prepareChannelOpen($2)))return;"
          },
          {
            match: /(?<=jumpToMessage\(\{channelId:(\i),messageId:(\i),)flash:!0/,
            replace: "...$self.getOpeningJumpOptions($1,$2)"
          },
          {
            // Custom opening modes use the selected target or the latest history.
            match: /(else if\()(\i)\?\.isThread\(\)&&/g,
            replace: '$1$self.getOpeningMode($2?.id)==="default"&&$2?.isThread()&&'
          }
        ]
      },
      {
        find: "MessageActionCreators",
        group: true,
        replacement: [
          {
            // Explicit message jumps cancel any unfinished opening restoration.
            match: /jumpToMessage\((\i)\)\{/,
            replace: "$&$self.cancelOpeningJump($1.channelId,$1.onJumpComplete);"
          },
          {
            // Use the custom batch size when jumping to a linked message.
            match: /(?<=channelId:(\i),limit:)(?:\i\.\i|30)(?=,jump:\{messageId:)/,
            replace: "$self.getMessageCount($&,$1)"
          },
          {
            // Use the custom batch size when jumping to the latest messages.
            match: /jumpToPresent\((\i),(\i)\)\{/,
            replace: "$&$self.cancelOpeningJump($1);$2=$self.getMessageCount($2,$1);"
          }
        ]
      },
      {
        // Request archived forum posts in the sort order selected instead of always by most recently active.
        find: 'sort_by:"last_message_time"',
        replacement: {
          match: /(sortOrder:(\i).{0,100}sort_by:)"last_message_time"/,
          replace: '$1$2===1?"creation_time":"last_message_time"'
        }
      },
      {
        // Keep visible messages and the preload area when Discord trims its message list.
        // Also, register a flag indicating this group applied successfully. Without this group,
        // the earlier message preloading in conjunction with post-request truncation can result
        // in visible messages being discarded and more being requested in a loop.
        find: "truncateBottom(",
        group: true,
        replacement: [
          {
            match: /(?<=this\.length<=)(?:\i\.\i|120)(?=\?)/,
            replace: "$self.getWindowThreshold($&)"
          },
          {
            match: /(?<=this\.length>)(?:\i\.\i|120)(?=\?)/,
            replace: "$self.getWindowThreshold($&)"
          },
          {
            match: /truncateTop\((\i)\)\{/,
            replace: 'get betterBackreadingTrimGuard(){return true;}$&$1=$self.getWindowTarget($1,this,"Top");'
          },
          {
            match: /truncateBottom\((\i)\)\{/,
            replace: '$&$1=$self.getWindowTarget($1,this,"Bottom");'
          }
        ]
      },
      {
        // Read each open chat's current viewport when deciding which messages can be discarded.
        // Keep tracking a chat view when Discord hides it and shows it again.
        find: "getOffsetToTriggerLoading(",
        group: true,
        replacement: [
          {
            match: /mergePropsAndUpdate\((\i)\)\{/,
            replace: "$&$self.registerManager(this,$1.messages);"
          },
          {
            match: /cleanup\(\)\{(?=this\.acking=)/,
            replace: "$&$self.releaseManager(this);"
          }
        ]
      }
    ]
  });

  // bridge-entry:entry
  startPlugin(betterBackreading_default5, "".split(" "));
})();
