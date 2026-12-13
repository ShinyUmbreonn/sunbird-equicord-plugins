// @description Improve backreading with earlier message loading and less rubberbanding. (Equicord BetterBackreading, some features missing)
// @version 1.0.0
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
  var group = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  var callable = (C) => new Proxy(C, { apply: (t, _, a) => new t(...a) });
  var IntlPoly = {
    DateTimeFormat: class {
      constructor(l, o) {
        this.o = o ?? {};
      }
      format(d) {
        return new Date(d ?? Date.now()).toLocaleString();
      }
      formatToParts(d) {
        return [{ type: "literal", value: this.format(d) }];
      }
      resolvedOptions() {
        return { locale: "en-US", timeZone: "UTC", ...this.o };
      }
    },
    NumberFormat: class {
      constructor(l, o) {
        this.o = o ?? {};
      }
      format(n) {
        const d = this.o.maximumFractionDigits ?? (Number.isInteger(n) ? 0 : 3);
        const s2 = Number(n).toFixed(d).replace(/\.?0+$/, "");
        const [i, f] = s2.split(".");
        return group(i) + (f ? `.${f}` : "");
      }
      formatToParts(n) {
        return [{ type: "integer", value: this.format(n) }];
      }
      resolvedOptions() {
        return { locale: "en-US" };
      }
    },
    RelativeTimeFormat: class {
      format(v, unit) {
        const u = String(unit).replace(/s$/, "");
        const a = Math.abs(v);
        const t = `${a} ${u}${a === 1 ? "" : "s"}`;
        return v < 0 ? `${t} ago` : `in ${t}`;
      }
    },
    PluralRules: class {
      select(n) {
        return n === 1 ? "one" : "other";
      }
    },
    ListFormat: class {
      format(l) {
        const a = [...l];
        return a.length < 3 ? a.join(" and ") : `${a.slice(0, -1).join(", ")}, and ${a.at(-1)}`;
      }
    },
    Collator: class {
      compare(a, b) {
        return String(a).localeCompare(String(b));
      }
    },
    Segmenter: class {
      segment(s2) {
        return Array.from(String(s2), (c, i) => ({ segment: c, index: i }));
      }
    },
    DisplayNames: class {
      of(x) {
        return x;
      }
    },
    getCanonicalLocales: (l) => [].concat(l ?? []),
    supportedValuesOf: () => []
  };
  for (const k2 of Object.keys(IntlPoly)) if (/^[A-Z]/.test(k2)) IntlPoly[k2] = callable(IntlPoly[k2]);
  var Intl = globalThis.Intl ?? IntlPoly;

  // bridge-stub:@api/ChatButtons::Equicord/src/equicordplugins/betterBackreading/index.tsx
  var betterBackreading_default = stub("@api/ChatButtons");
  var ChatBarButton = stub("@api/ChatButtons.ChatBarButton");
  var ChatBarButtonFactory = stub("@api/ChatButtons.ChatBarButtonFactory");

  // bridge-stub:@api/PluginManager::Equicord/src/equicordplugins/betterBackreading/index.tsx
  var betterBackreading_default2 = stub("@api/PluginManager");
  var plugins = stub("@api/PluginManager.plugins");

  // runtime/core.js
  var P2 = phoenix;
  var OptionType = { STRING: 0, NUMBER: 1, BIGINT: 2, BOOLEAN: 3, SELECT: 4, SLIDER: 5, COMPONENT: 6, CUSTOM: 7 };
  var state = {
    me: null,
    channelId: null,
    users: /* @__PURE__ */ new Map(),
    channels: /* @__PURE__ */ new Map(),
    guilds: /* @__PURE__ */ new Map(),
    members: /* @__PURE__ */ new Map(),
    // `${guildId}:${userId}`
    messages: /* @__PURE__ */ new Map(),
    // channelId -> Message[] (oldest first)
    voice: /* @__PURE__ */ new Map(),
    // userId -> voice state
    relationships: /* @__PURE__ */ new Map(),
    // userId -> { type, nickname }
    settings: null,
    // the running plugin's settings object
    pluginName: ""
  };
  var report = { name: "", patches: 0, commands: [], flux: [], interceptors: 0, sendListeners: 0, editListeners: 0, menus: [], rendered: [], settings: [], skipped: [], errors: [], started: false };
  var skip = (what) => {
    if (!report.skipped.includes(what)) report.skipped.push(what);
  };
  var warn = (msg) => {
    try {
      P2.log.warn(`[bridge] ${msg}`);
    } catch {
    }
  };
  var cleanups = [];
  var onCleanup = (fn) => cleanups.push(fn);
  P2.onUnload(() => {
    for (const fn of cleanups.splice(0).reverse()) {
      try {
        fn();
      } catch {
      }
    }
  });
  function vcUser(u) {
    if (!u) return u;
    return { ...u, globalName: u.global_name ?? null, publicFlags: u.public_flags ?? 0, avatarDecorationData: u.avatar_decoration_data ?? null, bot: !!u.bot, system: !!u.system, tag: u.discriminator && u.discriminator !== "0" ? `${u.username}#${u.discriminator}` : u.username, toString() {
      return u.username;
    } };
  }
  function vcMessage(m) {
    if (!m) return m;
    return { ...m, channelId: m.channel_id, guildId: m.guild_id, messageReference: m.message_reference, referencedMessage: m.referenced_message, editedTimestamp: m.edited_timestamp, mentionEveryone: m.mention_everyone, mentionRoles: m.mention_roles, stickerItems: m.sticker_items, author: vcUser(m.author), isEdited: () => !!m.edited_timestamp };
  }
  function channelObj(id) {
    const c = state.channels.get(id) ?? {};
    const guild_id = c.guild_id ?? null;
    const type = c.type ?? (guild_id ? 0 : 1);
    return { id, guild_id, guildId: guild_id, type, name: c.name, isDM: () => type === 1, isGroupDM: () => type === 3, isThread: () => type >= 10 && type <= 12, isVoice: () => type === 2 || type === 13, isPrivate: () => type === 1 || type === 3, isCategory: () => type === 4, toString: () => `<#${id}>` };
  }
  var noteChannel = (id) => {
    if (id) state.channelId = id;
  };
  function setMe(u) {
    if (u?.id) {
      state.me = vcUser(u);
      state.users.set(u.id, state.me);
    }
  }
  function cacheMessage(m) {
    if (!m?.channel_id) return;
    if (m.author) state.users.set(m.author.id, vcUser(m.author));
    for (const u of m.mentions ?? []) if (u?.id) state.users.set(u.id, vcUser(u));
    const prev = state.channels.get(m.channel_id) ?? {};
    state.channels.set(m.channel_id, { ...prev, id: m.channel_id, guild_id: m.guild_id ?? prev.guild_id, type: m.channel_type ?? prev.type });
    if (m.guild_id && m.member && m.author) state.members.set(`${m.guild_id}:${m.author.id}`, { ...m.member, userId: m.author.id, guildId: m.guild_id });
    const list = state.messages.get(m.channel_id) ?? [];
    const i = list.findIndex((x) => x.id === m.id);
    if (i >= 0) list[i] = { ...list[i], ...m };
    else {
      list.push(m);
      if (list.length > 200) list.shift();
    }
    state.messages.set(m.channel_id, list);
  }
  function observe() {
    P2.discord?.me?.().then(setMe).catch(() => {
    });
    P2.discord?.get?.("/users/@me/relationships").then((r) => {
      if (r.ok) for (const x of r.json()) state.relationships.set(x.id, { type: x.type, nickname: x.nickname ?? null });
    }).catch(() => {
    });
    const g2 = P2.gateway;
    if (!g2) return;
    const on = (n, fn) => {
      if (g2[n]) P2.on(g2[n], (p) => {
        try {
          fn(p);
        } catch {
        }
      });
    };
    on("ready", (r) => setMe(r?.user));
    on("userUpdate", setMe);
    on("messageCreate", cacheMessage);
    on("messageUpdate", cacheMessage);
    on("messageDelete", (d) => {
      const l = state.messages.get(d.channel_id);
      if (l) state.messages.set(d.channel_id, l.filter((m) => m.id !== d.id));
    });
    on("guildCreate", (gd) => {
      state.guilds.set(gd.id, gd);
      for (const c of gd.channels ?? []) state.channels.set(c.id, { ...c, guild_id: gd.id });
    });
    on("voiceStateUpdate", (v) => {
      if (!v?.user_id) return;
      v.channel_id ? state.voice.set(v.user_id, v) : state.voice.delete(v.user_id);
    });
  }
  function definePluginSettings(def, _checks) {
    const schema = {};
    const meta = {};
    const memory = {};
    const saved = P2.storage.get("bridge.settings") ?? {};
    const persist = () => P2.storage.set("bridge.settings", { ...saved });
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
          schema[key] = { ...common, type: "text", default: opt.default ?? "", onChange: changed };
          m = { fromSunbird: (v) => v };
          break;
        case OptionType.NUMBER:
        case OptionType.SLIDER:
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
      else memory[key] = opt.default;
      report.settings.push(key);
    }
    let live2 = {};
    try {
      live2 = P2.settings.define(schema);
    } catch (e) {
      warn(`settings: ${e.message}`);
    }
    const read = (key) => {
      if (key in saved) return saved[key];
      if (key in meta) return meta[key].fromSunbird(live2[key]);
      return memory[key];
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
      else memory[key] = value;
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
  function buildOpts(defOptions = [], args, sctx) {
    const values = {};
    const given = sctx?.options && Object.keys(sctx.options).length ? sctx.options : null;
    if (given) Object.assign(values, given);
    else if (defOptions.length) {
      let rest2 = (args ?? "").trim();
      defOptions.forEach((o, i) => {
        if (!rest2) return;
        if (i === defOptions.length - 1) {
          values[o.name] = rest2;
          return;
        }
        const m = /^(\S+)\s*([\s\S]*)$/.exec(rest2);
        values[o.name] = m[1];
        rest2 = m[2];
      });
    }
    return defOptions.filter((o) => o.name in values).map((o) => {
      let value = values[o.name];
      if (o.type === 4 || o.type === 10) value = Number(value);
      else if (o.type === 5 && typeof value === "string") value = /^(true|yes|on|1)$/i.test(value);
      return { name: o.name, type: o.type, value, focused: false };
    });
  }
  var safeName = (n) => String(n).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "command";
  function bridgeCommand(cmd) {
    const options = (cmd.options ?? []).filter((o) => o.type !== 1 && o.type !== 2).map((o) => ({
      name: safeName(o.name),
      description: String(o.description ?? o.name).slice(0, 100),
      type: TYPE_NAME[o.type] ?? "text",
      required: !!o.required,
      choices: o.choices?.map((c) => ({ name: String(c.name ?? c.label ?? c.value), value: c.value }))
    }));
    const subs2 = (cmd.options ?? []).filter((o) => o.type === 1);
    if (subs2.length) skip(`subcommands of /${cmd.name}`);
    const remove = P2.commands.register({
      name: safeName(cmd.name),
      description: String(cmd.description ?? cmd.name).slice(0, 100),
      options,
      async execute(args, sctx) {
        noteChannel(sctx?.channelId);
        const opts = buildOpts(cmd.options?.filter((o) => o.type !== 1 && o.type !== 2), args, sctx);
        const ctx = { channel: channelObj(sctx?.channelId), guild: state.channels.get(sctx?.channelId)?.guild_id ? state.guilds.get(state.channels.get(sctx.channelId).guild_id) ?? { id: state.channels.get(sctx.channelId).guild_id } : void 0, _sunbird: sctx };
        const res = await cmd.execute(opts, ctx);
        if (res == null) return;
        if (typeof res === "string") return res;
        if (res.cancel) return;
        if (typeof res.content === "string" && res.content) return res.content;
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
    if (sendHooked || !P2.messages) return;
    sendHooked = true;
    P2.messages.onSend((text, ctx) => {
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
    if (editHooked || !P2.discord?.onRequest) return;
    editHooked = true;
    P2.discord.onRequest({ method: "PATCH", pathIncludes: "/messages/" }, (req) => {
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
  var fluxInfo = (type) => FLUX[type] ?? { sig: camelType(type), wrap: (p) => ({ type, ...camelShallow(p) }) };
  function camelShallow(p) {
    if (!p || typeof p !== "object") return {};
    const o = {};
    for (const [k2, v] of Object.entries(p)) o[k2.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
    return o;
  }
  var subs = /* @__PURE__ */ new Map();
  function fluxSubscribe(type, cb) {
    const info = fluxInfo(type);
    const sig = P2.gateway?.[info.sig];
    const entry = { cb, alive: true };
    if (!sig) {
      skip(`flux ${type}`);
      return;
    }
    const list = subs.get(type) ?? [];
    list.push(entry);
    subs.set(type, list);
    P2.on(sig, (p) => {
      if (!entry.alive) return;
      try {
        cb(info.wrap(p));
      } catch (e) {
        warn(`flux ${type}: ${e.message}`);
      }
    });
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
    const keep = { channelId: state.channelId, ch: state.channels.get("1"), g: state.guilds.get("1"), u: state.users.get("2"), m: state.me };
    state.channelId = "1";
    state.channels.set("1", { id: "1", guild_id: "1", type: 0, name: "channel" });
    state.guilds.set("1", { id: "1", name: "guild", owner_id: "2", roles: [{ id: "1", name: "@everyone", position: 0, permissions: "0", color: 0 }, { id: "3", name: "role", position: 1, permissions: "0", color: 255 }] });
    state.users.set("2", vcUser({ id: "2", username: "user" }));
    state.me ?? (state.me = vcUser({ id: "9", username: "me" }));
    const hadRel = state.relationships.get("2"), hadVoice = state.voice.get("2");
    if (!hadRel) state.relationships.set("2", { type: 1, nickname: null });
    if (!hadVoice) state.voice.set("2", { user_id: "2", channel_id: "1", guild_id: "1" });
    try {
      return fn();
    } finally {
      hadRel ? state.relationships.set("2", hadRel) : state.relationships.delete("2");
      hadVoice ? state.voice.set("2", hadVoice) : state.voice.delete("2");
      state.channelId = keep.channelId;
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
        return { message: vcMessage(m), msg: vcMessage(m), channel: channelObj(ctx.channelId), guildId: m.guild_id ?? state.channels.get(ctx.channelId)?.guild_id, itemSrc: media, itemHref: link, attachment: att, mediaItem: media ? { type: "IMAGE", url: media } : void 0 };
      }
      if (target === "user") {
        const id = ctx.userId ?? ctx.id;
        return { user: state.users.get(id) ?? vcUser({ id, username: id }), channel: channelObj(state.channelId), guildId: void 0, channelId: state.channelId };
      }
      if (target === "guild") return { guild: state.guilds.get(ctx.guildId ?? ctx.id) ?? { id: ctx.guildId ?? ctx.id }, guildId: ctx.guildId ?? ctx.id };
      return { channel: { ...channelObj(ctx.channelId ?? ctx.id), ...state.channels.get(ctx.channelId ?? ctx.id) ?? {} }, guildId: ctx.guildId };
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
      if (target === "message") P2.ui.addMessageAction(opts);
      else if (P2.ui.addMenuAction) P2.ui.addMenuAction({ target, ...opts });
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
  function startPlugin(def) {
    report.name = def.name;
    report.description = typeof def.description === "string" ? def.description : "";
    state.pluginName = def.name;
    GUARD("observe", observe);
    GUARD("send hook", ensureSendHook);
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
      const dry = withDryState(() => probe({ ...DRY_MESSAGE }) ?? probe({ ...DRY_MESSAGE, author: { id: state.me?.id ?? "9", username: "me", bot: false } }));
      P2.ui.addMessageAction({
        label: dry?.label ?? def.name,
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
      report.menus.push(`popover: ${dry?.label ?? def.name}`);
    });
    if (def.chatBarButton?.render && P2.ui?.addComposerButton) GUARD("chatBarButton", () => {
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
      P2.ui.addComposerButton({
        icon: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 5v4h4v2h-4v4h-2v-4H7v-2h4V7z"/></svg>',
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
    if (def.renderMessageAccessory && P2.ui?.addMessageAccessory) GUARD("renderMessageAccessory", () => {
      report.rendered.push("renderMessageAccessory");
      P2.ui.addMessageAccessory({ placement: "content", render: (ctx) => ctx.message ? text(def.renderMessageAccessory(ctxMsg(ctx))) || null : null });
    });
    if (def.renderMessageDecoration && P2.ui?.addMessageAccessory) GUARD("renderMessageDecoration", () => {
      report.rendered.push("renderMessageDecoration");
      P2.ui.addMessageAccessory({ placement: "header", render: (ctx) => ctx.message ? text(def.renderMessageDecoration(ctxMsg(ctx))) || null : null });
    });
    if (def.renderMemberListDecorator && P2.ui?.addMemberDecoration) GUARD("renderMemberListDecorator", () => {
      report.rendered.push("renderMemberListDecorator");
      P2.ui.addMemberDecoration({ render: ({ userId }) => text(def.renderMemberListDecorator({ user: state.users.get(userId) ?? vcUser({ id: userId }), activities: [], isMobile: false })) || null });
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
  var ReactDOM = stub("ReactDOM");
  var createRoot = stub("createRoot");
  var useStateFromStores = (_stores, fn) => fn();
  var noop = () => {
  };
  var store2 = (name, impl) => new Proxy({ addChangeListener: noop, removeChangeListener: noop, addReactChangeListener: noop, removeReactChangeListener: noop, ...impl }, {
    get: (t, k2) => k2 in t ? t[k2] : typeof k2 === "symbol" || k2 === "then" ? void 0 : stub(`${name}.${String(k2)}`)
  });
  var UserStore = store2("UserStore", {
    getCurrentUser: () => state.me,
    getUser: (id) => state.users.get(id),
    getUsers: () => Object.fromEntries(state.users),
    getUserCount: () => state.users.size,
    findByTag: (name) => [...state.users.values()].find((u) => u.username === name),
    filter: (fn) => [...state.users.values()].filter(fn),
    forEach: (fn) => state.users.forEach(fn)
  });
  var ChannelStore = store2("ChannelStore", {
    getChannel: (id) => id ? channelObj(id) : void 0,
    getBasicChannel: (id) => id ? channelObj(id) : void 0,
    hasChannel: (id) => state.channels.has(id),
    getDMFromUserId: () => void 0,
    getMutableGuildChannelsForGuild: (g2) => Object.fromEntries([...state.channels].filter(([, c]) => c.guild_id === g2)),
    getChannelIds: (g2) => [...state.channels].filter(([, c]) => c.guild_id === g2).map(([id]) => id),
    getSortedPrivateChannels: () => []
  });
  var SelectedChannelStore = store2("SelectedChannelStore", {
    getChannelId: () => state.channelId,
    getCurrentlySelectedChannelId: () => state.channelId,
    getMostRecentSelectedTextChannelId: () => state.channelId,
    getVoiceChannelId: () => state.voice.get(state.me?.id)?.channel_id ?? null,
    getLastSelectedChannelId: () => state.channelId
  });
  var SelectedGuildStore = store2("SelectedGuildStore", {
    getGuildId: () => state.channels.get(state.channelId)?.guild_id ?? null,
    getLastSelectedGuildId: () => state.channels.get(state.channelId)?.guild_id ?? null
  });
  var GuildStore = store2("GuildStore", {
    getGuild: (id) => state.guilds.has(id) ? { ...state.guilds.get(id), ownerId: state.guilds.get(id).owner_id, roles: Object.fromEntries((state.guilds.get(id).roles ?? []).map((r) => [r.id, r])) } : void 0,
    getGuilds: () => Object.fromEntries([...state.guilds].map(([id, g2]) => [id, { ...g2, ownerId: g2.owner_id }])),
    getGuildIds: () => [...state.guilds.keys()],
    getGuildCount: () => state.guilds.size,
    getRoles: (id) => Object.fromEntries((state.guilds.get(id)?.roles ?? []).map((r) => [r.id, r])),
    getRole: (g2, r) => (state.guilds.get(g2)?.roles ?? []).find((x) => x.id === r)
  });
  var GuildRoleStore = store2("GuildRoleStore", {
    getRole: (g2, r) => (state.guilds.get(g2)?.roles ?? []).find((x) => x.id === r),
    getSortedRoles: (g2) => [...state.guilds.get(g2)?.roles ?? []].sort((a, b) => b.position - a.position),
    getRolesSnapshot: (g2) => Object.fromEntries((state.guilds.get(g2)?.roles ?? []).map((r) => [r.id, r])),
    getEveryoneRole: (g2) => (state.guilds.get(g2)?.roles ?? []).find((r) => r.id === g2)
  });
  var GuildMemberStore = store2("GuildMemberStore", {
    getMember: (g2, u) => {
      const m = state.members.get(`${g2}:${u}`);
      return m && { ...m, userId: u, guildId: g2 };
    },
    getNick: (g2, u) => state.members.get(`${g2}:${u}`)?.nick ?? null,
    isMember: (g2, u) => state.members.has(`${g2}:${u}`),
    getMemberIds: (g2) => [...state.members.values()].filter((m) => m.guildId === g2).map((m) => m.userId),
    getTrueMember: (g2, u) => state.members.get(`${g2}:${u}`)
  });
  var msgList = (id) => {
    const arr = [...state.messages.get(id) ?? []];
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
  var MessageStore = store2("MessageStore", {
    getMessage: (c, id) => (state.messages.get(c) ?? []).find((m) => m.id === id),
    getMessages: msgList,
    getLastMessage: (c) => (state.messages.get(c) ?? []).at(-1),
    getRawMessages: (c) => Object.fromEntries((state.messages.get(c) ?? []).map((m) => [m.id, m])),
    jumpedMessageId: () => void 0
  });
  var REL = { friend: 1, blocked: 2, incoming: 3, outgoing: 4, implicit: 5 };
  var RelationshipStore = store2("RelationshipStore", {
    getRelationshipType: (id) => state.relationships.get(id)?.type ?? 0,
    isFriend: (id) => state.relationships.get(id)?.type === REL.friend,
    isBlocked: (id) => state.relationships.get(id)?.type === REL.blocked,
    isBlockedOrIgnored: (id) => state.relationships.get(id)?.type === REL.blocked,
    isIgnored: () => false,
    isIgnoredForMessage: () => false,
    getNickname: (id) => state.relationships.get(id)?.nickname ?? null,
    getFriendIDs: () => [...state.relationships].filter(([, r]) => r.type === REL.friend).map(([id]) => id),
    getBlockedIDs: () => [...state.relationships].filter(([, r]) => r.type === REL.blocked).map(([id]) => id),
    getPendingCount: () => [...state.relationships.values()].filter((r) => r.type === REL.incoming).length,
    getRelationships: () => Object.fromEntries([...state.relationships].map(([id, r]) => [id, r.type])),
    getMutualFriends: () => []
  });
  var VoiceStateStore = store2("VoiceStateStore", {
    getVoiceStateForUser: (id) => {
      const v = state.voice.get(id);
      return v && voiceState(v);
    },
    getVoiceStatesForChannel: (c) => Object.fromEntries([...state.voice.values()].filter((v) => v.channel_id === c).map((v) => [v.user_id, voiceState(v)])),
    getAllVoiceStates: () => ({}),
    getVoiceChannelId: (id) => state.voice.get(id)?.channel_id,
    isInChannel: (c, id) => state.voice.get(id ?? state.me?.id)?.channel_id === c
  });
  var voiceState = (v) => ({ userId: v.user_id, channelId: v.channel_id, guildId: v.guild_id, sessionId: v.session_id, mute: !!v.mute, deaf: !!v.deaf, selfMute: !!v.self_mute, selfDeaf: !!v.self_deaf, selfVideo: !!v.self_video, selfStream: !!v.self_stream });
  var PermissionStore = store2("PermissionStore", { can: () => true, canWithPartialContext: () => true, getChannelPermissions: () => 0n, getGuildPermissions: () => 0n });
  var UserProfileStore = store2("UserProfileStore", { getUserProfile: () => void 0, isFetchingProfile: () => false });
  var PresenceStore = store2("PresenceStore", { getStatus: () => "offline", getActivities: () => [], getState: () => ({}) });
  var MediaEngineStore = store2("MediaEngineStore", {});
  var ThemeStore = store2("ThemeStore", { theme: "dark", isDarkTheme: () => true });
  var EmojiStore = store2("EmojiStore", { getCustomEmojiById: () => void 0, getGuildEmoji: (g2) => state.guilds.get(g2)?.emojis ?? [], getUsableCustomEmojis: () => [], getDisambiguatedEmojiContext: () => ({}) });
  var WindowStore = store2("WindowStore", { isFocused: () => true });
  var StreamerModeStore = store2("StreamerModeStore", { enabled: false });
  var AuthenticationStore = store2("AuthenticationStore", { getId: () => state.me?.id, isAuthenticated: () => !!state.me });
  var ApplicationStreamingStore = store2("ApplicationStreamingStore", { getAllActiveStreams: () => [], getCurrentUserActiveStream: () => null });
  var DraftStore = store2("DraftStore", { getDraft: () => "" });
  var ReadStateStore = store2("ReadStateStore", { getUnreadCount: () => 0, hasUnread: () => false, getMentionCount: () => 0 });
  var Flux = stub("Flux");
  var withQuery = (url, query) => {
    if (!query) return url;
    const q = typeof query === "string" ? query : new URLSearchParams(query).toString();
    return q ? `${url}${url.includes("?") ? "&" : "?"}${q}` : url;
  };
  var rest = (method) => async (req) => {
    const path = withQuery(typeof req === "string" ? req : req.url, req?.query);
    const body = typeof req === "string" ? void 0 : req.body;
    const res = await P2.discord.request(path, { method, body, headers: req?.headers });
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
  var ModalRoot = stub("ModalRoot");
  var ModalHeader = stub("ModalHeader");
  var ModalContent = stub("ModalContent");
  var ModalFooter = stub("ModalFooter");
  var ModalCloseButton = stub("ModalCloseButton");
  var ContextMenuApi = { openContextMenu: noop, closeContextMenu: noop, openContextMenuLazy: noop };
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;
  var TextInput = stub("TextInput");
  var TextArea = stub("TextArea");
  var Select = stub("Select");
  var SearchableSelect = stub("SearchableSelect");
  var Switch = stub("Switch");
  var Slider = stub("Slider");
  var Button = stub("Button");
  var Clickable = stub("Clickable");
  var Text = stub("Text");
  var Forms = stub("Forms");
  var Avatar = stub("Avatar");
  var Popout = stub("Popout");
  var Timestamp = stub("Timestamp");
  var lodash = stub("lodash");
  var moment = stub("moment");
  var zustand = stub("zustand");
  var i18n = stub("i18n");
  var SettingsRouter = stub("SettingsRouter");
  var SettingsRouterAction = stub("SettingsRouterAction");
  var ExpressionPickerStore = stub("ExpressionPickerStore");
  var ComponentDispatch = stub("ComponentDispatch");
  var InviteActions = stub("InviteActions");
  var FluxHooks = stub("FluxHooks");
  var FocusLock = stub("FocusLock");
  var TextAreaRef = stub("TextAreaRef");
  var ChannelActionCreators = stub("ChannelActionCreators");
  var GuildActions = stub("GuildActions");

  // shims/api-datastore.js
  var k = (key) => `ds:${typeof key === "string" ? key : JSON.stringify(key)}`;
  var get = async (key) => P2.storage.get(k(key));
  var set = async (key, value) => {
    P2.storage.set(k(key), value);
  };
  var del = async (key) => {
    P2.storage.delete(k(key));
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
      P2.log.info(this.fmt(a));
    }
    info(...a) {
      P2.log.info(this.fmt(a));
    }
    debug(...a) {
      P2.log.debug(this.fmt(a));
    }
    warn(...a) {
      P2.log.warn(this.fmt(a));
    }
    error(...a) {
      P2.log.error(this.fmt(a));
    }
    errorCustomFmt(_c, ...a) {
      P2.log.error(this.fmt(a));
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
  var Button2 = stub("@components/Button.Button");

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
      /* @__PURE__ */ __h(Button2, { variant: "secondary", style: { width: "100%" }, disabled: busy, "aria-busy": busy, "aria-live": "polite", onClick: clear }, result?.label ?? "Clear")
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
  startPlugin(betterBackreading_default5);
})();
