// @description Enhance specific Quest features, disable annoyances, or completely remove Quests. (Equicord Questify, some features missing)
// @version 1.0.0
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
      const q2 = this.searchParams.toString();
      return q2 ? `?${q2}` : "";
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
  var structuredClone = (v) => JSON.parse(JSON.stringify(v));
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
  var Node = class {
  };
  var Element = class extends Node {
  };
  var HTMLElement = class extends Element {
  };
  var HTMLInputElement = class extends HTMLElement {
  };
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
  for (const k of Object.keys(IntlPoly)) if (/^[A-Z]/.test(k)) IntlPoly[k] = callable(IntlPoly[k]);
  var Intl = globalThis.Intl ?? IntlPoly;

  // bridge-stub:@api/AudioPlayer::Equicord/src/equicordplugins/questify/index.tsx
  var questify_default = stub("@api/AudioPlayer");
  var playAudio = stub("@api/AudioPlayer.playAudio");

  // bridge-stub:@api/ServerList::Equicord/src/equicordplugins/questify/index.tsx
  var questify_default2 = stub("@api/ServerList");
  var addServerListElement = stub("@api/ServerList.addServerListElement");
  var removeServerListElement = stub("@api/ServerList.removeServerListElement");
  var ServerListRenderPosition = stub("@api/ServerList.ServerListRenderPosition");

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
    for (const [k, v] of Object.entries(p)) o[k.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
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
  function fluxUnsubscribe(type, cb) {
    for (const e of subs.get(type) ?? []) if (e.cb === cb) e.alive = false;
  }
  var INTERCEPTED = ["MESSAGE_CREATE", "MESSAGE_UPDATE", "MESSAGE_DELETE"];
  function fluxAddInterceptor(fn) {
    report.interceptors++;
    for (const type of INTERCEPTED) {
      const info = FLUX[type];
      const sig = P2.gateway?.[info.sig];
      if (!sig) continue;
      try {
        P2.hook(sig, { before(p) {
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
    for (const k of ["toolboxActions", "userProfileBadge", "renderChatBarButton", "managedStyle"]) if (def[k]) skip(k);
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
  var store = new Proxy({}, { get: (_, k) => state.settings?.store?.[k], set: (_, k, v) => {
    if (state.settings) state.settings.store[k] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k) => k === "plugins" ? new Proxy({}, { get: () => store }) : k === "store" ? store : store[k]
  });
  var useSettings = () => Settings;
  var SettingsStore = stub("SettingsStore");

  // bridge-shim:@api/Settings::Equicord/src/equicordplugins/questify/index.tsx
  var PlainSettings = stub("@api/Settings.PlainSettings");

  // bridge-stub:@components/index::Equicord/src/equicordplugins/questify/index.tsx
  var questify_default3 = stub("@components/index");
  var ErrorBoundary = stub("@components/index.ErrorBoundary");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k) => dev(String(k)) });
  var EquicordDevs = Devs;
  var utils_constants_default = stub("constants");

  // shims/utils-types.js
  var StartAt = { Init: "Init", DOMContentLoaded: "DOMContentLoaded", WebpackReady: "WebpackReady" };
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
  var ReactDOM = stub("ReactDOM");
  var createRoot = stub("createRoot");
  var useStateFromStores = (_stores, fn) => fn();
  var noop = () => {
  };
  var store2 = (name, impl) => new Proxy({ addChangeListener: noop, removeChangeListener: noop, addReactChangeListener: noop, removeReactChangeListener: noop, ...impl }, {
    get: (t, k) => k in t ? t[k] : typeof k === "symbol" || k === "then" ? void 0 : stub(`${name}.${String(k)}`)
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
  var FluxDispatcher = {
    subscribe: fluxSubscribe,
    unsubscribe: fluxUnsubscribe,
    addInterceptor: fluxAddInterceptor,
    dispatch: (e) => {
      warn(`FluxDispatcher.dispatch(${e?.type}) can't reach Phoenix`);
      return Promise.resolve();
    },
    _interceptors: [],
    isDispatching: () => false,
    waitForDispatch: () => Promise.resolve(),
    wait: (f) => f()
  };
  var Flux = stub("Flux");
  var withQuery = (url, query) => {
    if (!query) return url;
    const q2 = typeof query === "string" ? query : new URLSearchParams(query).toString();
    return q2 ? `${url}${url.includes("?") ? "&" : "?"}${q2}` : url;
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
  var SnowflakeUtils = {
    extractTimestamp: (id) => Number((BigInt(id) >> 22n) + 1420070400000n),
    fromTimestamp: (ts) => String(BigInt(ts) - 1420070400000n << 22n),
    age: (id) => Date.now() - Number((BigInt(id) >> 22n) + 1420070400000n),
    compare: (a, b) => BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0
  };
  var showToast = (m) => P2.ui.toast(typeof m === "string" ? m : String(m?.text ?? m?.message ?? ""));
  var NavigationRouter = { transitionTo: (path) => warn(`navigation to ${path} isn't possible from a plugin`), back: noop, forward: noop, transitionToGuild: noop, getHistory: () => ({ location: { pathname: "/" } }) };
  var openModal = () => {
    warn("modals aren't available on Phoenix");
    return "modal";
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

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/index.tsx
  var QuestStore = stub("@webpack/common.QuestStore");

  // bridge-stub:@api/PluginManager::Equicord/src/equicordplugins/questify/components/questButton.tsx
  var questButton_default = stub("@api/PluginManager");
  var plugins = stub("@api/PluginManager.plugins");

  // bridge-stub:@api/ServerList::Equicord/src/equicordplugins/questify/components/questButton.tsx
  var questButton_default2 = stub("@api/ServerList");
  var ServerListItem = stub("@api/ServerList.ServerListItem");

  // vendor/Equicord/src/equicordplugins/questify/settings/access.ts
  var QUESTIFY_PLUGIN_NAME = "Questify";
  function getQuestifySettings() {
    return Settings.plugins[QUESTIFY_PLUGIN_NAME];
  }
  function useQuestifySettings(keys) {
    return useSettings(keys.map((key) => `plugins.${QUESTIFY_PLUGIN_NAME}.${key}`)).plugins[QUESTIFY_PLUGIN_NAME];
  }
  function getCurrentUserId(userId) {
    return userId ?? UserStore.getCurrentUser()?.id ?? null;
  }

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/settings/ignoredQuests.ts
  var QuestStore2 = stub("@webpack/common.QuestStore");

  // vendor/Equicord/src/equicordplugins/questify/state.ts
  var initialQuestDataFetched = false;
  var settingsModalOpen = false;
  var injectedDesktopVideoTasks = /* @__PURE__ */ new WeakSet();
  function setInitialQuestDataFetched(fetched) {
    initialQuestDataFetched = fetched;
  }
  function setSettingsModalOpen(open) {
    settingsModalOpen = open;
  }
  function getSettingsModalOpen() {
    return settingsModalOpen;
  }
  function markInjectedDesktopVideoTask(task) {
    injectedDesktopVideoTasks.add(task);
  }
  function isInjectedDesktopVideoTask(task) {
    return Boolean(task && injectedDesktopVideoTasks.has(task));
  }

  // bridge-shim:@api/Settings::Equicord/src/equicordplugins/questify/utils/completion.ts
  var PlainSettings2 = stub("@api/Settings.PlainSettings");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/utils/completion.ts
  var QuestStore3 = stub("@webpack/common.QuestStore");

  // vendor/Equicord/src/equicordplugins/questify/settings/def.ts
  var defaultQuestTileUnclaimedColor = 2842239;
  var defaultQuestTileClaimedColor = 6105983;
  var defaultQuestTileIgnoredColor = 8334124;
  var defaultQuestTileExpiredColor = 2368553;
  var defaultQuestTileGradient = "intense";
  var defaultQuestTilePreload = true;
  var defaultQuestTileUnclaimedColorSetting = { enabled: true, color: defaultQuestTileUnclaimedColor };
  var defaultQuestTileClaimedColorSetting = { enabled: true, color: defaultQuestTileClaimedColor };
  var defaultQuestTileIgnoredColorSetting = { enabled: true, color: defaultQuestTileIgnoredColor };
  var defaultQuestTileExpiredColorSetting = { enabled: true, color: defaultQuestTileExpiredColor };
  var defaultQuestOrder = ["UNCLAIMED", "CLAIMED", "IGNORED", "EXPIRED"];
  var defaultHiddenQuestStatuses = [];
  var defaultQuestButtonBadgeColor = defaultQuestTileUnclaimedColor;
  var defaultQuestButtonDisplay = "always";
  var defaultQuestButtonIndicator = "both";
  var defaultLeftClickAction = "open-quests";
  var defaultMiddleClickAction = "plugin-settings";
  var defaultRightClickAction = "context-menu";
  var defaultDisableQuestsEverything = false;
  var defaultDisableSponsoredBanner = false;
  var defaultDisableAccountPanelPromo = true;
  var defaultDisableAccountPanelQuestProgress = false;
  var defaultDisableOrbsAndQuestsBadges = false;
  var defaultDisableFriendsListPromo = true;
  var defaultDisableMembersListPromo = true;
  var defaultResumeInterruptedQuests = false;
  var defaultAllowChangingDangerousSettings = false;
  var defaultAcknowledgedNotices = {};
  var defaultMakeMobileVideoQuestsDesktopCompatible = false;
  var defaultCompleteVideoQuestsQuicker = false;
  var defaultPreventVideoQuestsPausing = false;
  var defaultAutoEnrollQuests = false;
  var defaultAutoCompleteQuests = false;
  var defaultStaggerSequentialAutoCompletes = true;
  var defaultAutoCompleteQuestsSimultaneously = false;
  var defaultHideNonAutoCompletableQuests = false;
  var defaultNotifyOnQuestComplete = true;
  var defaultNotifyOnNewQuests = true;
  var defaultNotifyOnNewExcludedQuests = false;
  var defaultQuestCompletedAlertSound = "bop_message1";
  var defaultQuestCompletedAlertVolume = 100;
  var questCapabilities = {
    ["WATCH_VIDEO" /* WATCH_VIDEO */]: { desktopOnly: false, autoComplete: true },
    ["WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */]: { desktopOnly: false, autoComplete: true },
    ["ACHIEVEMENT_IN_ACTIVITY" /* ACHIEVEMENT_IN_ACTIVITY */]: { desktopOnly: true, autoComplete: true, requiresNativeCompletion: true },
    ["ACHIEVEMENT_IN_GAME" /* ACHIEVEMENT_IN_GAME */]: { desktopOnly: true, autoComplete: false },
    ["PLAY_ACTIVITY" /* PLAY_ACTIVITY */]: { desktopOnly: true, autoComplete: true },
    ["PLAY_ON_DESKTOP" /* PLAY_ON_DESKTOP */]: { desktopOnly: true, autoComplete: true },
    // [QuestTaskType.PLAY_ON_DESKTOP_V2]: { desktopOnly: true, autoComplete: false },
    // [QuestTaskType.STREAM_ON_DESKTOP]: { desktopOnly: true, autoComplete: false },
    ["PLAY_ON_PLAYSTATION" /* PLAY_ON_PLAYSTATION */]: { desktopOnly: true, autoComplete: true },
    ["PLAY_ON_XBOX" /* PLAY_ON_XBOX */]: { desktopOnly: true, autoComplete: true }
  };
  var questTaskTypes = Object.keys(questCapabilities);
  var autoCompleteQuestTaskTypes = questTaskTypes.filter((type) => questCapabilities[type].autoComplete);
  function getQuestCapability(questType) {
    return Object.hasOwn(questCapabilities, questType) ? questCapabilities[questType] : void 0;
  }
  function isEnrollmentCompatible(questType) {
    const capability = getQuestCapability(questType);
    return capability != null && (!capability.desktopOnly || true);
  }
  function isAutoCompleteCompatible(questType) {
    const capability = getQuestCapability(questType);
    return isEnrollmentCompatible(questType) && capability?.autoComplete === true && (!capability.requiresNativeCompletion || typeof VencordNative?.pluginHelpers?.Questify?.complete === "function");
  }
  var allQuestRewardTypes = [
    4 /* VIRTUAL_CURRENCY */,
    2 /* IN_GAME */,
    3 /* COLLECTIBLE */,
    1 /* REWARD_CODE */,
    5 /* FRACTIONAL_PREMIUM */
  ];
  var allQuestTaskTypes = [
    "WATCH_VIDEO" /* WATCH_VIDEO */,
    "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */,
    "ACHIEVEMENT_IN_ACTIVITY" /* ACHIEVEMENT_IN_ACTIVITY */,
    "ACHIEVEMENT_IN_GAME" /* ACHIEVEMENT_IN_GAME */,
    "PLAY_ACTIVITY" /* PLAY_ACTIVITY */,
    "PLAY_ON_DESKTOP" /* PLAY_ON_DESKTOP */,
    "PLAY_ON_DESKTOP_V2" /* PLAY_ON_DESKTOP_V2 */,
    "STREAM_ON_DESKTOP" /* STREAM_ON_DESKTOP */,
    "PLAY_ON_PLAYSTATION" /* PLAY_ON_PLAYSTATION */,
    "PLAY_ON_XBOX" /* PLAY_ON_XBOX */
  ];
  var questRewardTypeLabels = {
    [4 /* VIRTUAL_CURRENCY */]: "Orbs",
    [5 /* FRACTIONAL_PREMIUM */]: "Nitro Codes",
    [1 /* REWARD_CODE */]: "Reward Codes",
    [2 /* IN_GAME */]: "In Game Items",
    [3 /* COLLECTIBLE */]: "Profile Collectibles"
  };
  var questTaskTypeLabels = {
    ["WATCH_VIDEO" /* WATCH_VIDEO */]: "Watch Video",
    ["WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */]: "Watch Video on Mobile",
    ["ACHIEVEMENT_IN_ACTIVITY" /* ACHIEVEMENT_IN_ACTIVITY */]: "Achievement in Activity",
    ["ACHIEVEMENT_IN_GAME" /* ACHIEVEMENT_IN_GAME */]: "Achievement in Game",
    ["PLAY_ACTIVITY" /* PLAY_ACTIVITY */]: "Play Activity",
    ["PLAY_ON_DESKTOP" /* PLAY_ON_DESKTOP */]: "Play on Desktop",
    ["PLAY_ON_DESKTOP_V2" /* PLAY_ON_DESKTOP_V2 */]: "Play on Desktop V2",
    ["STREAM_ON_DESKTOP" /* STREAM_ON_DESKTOP */]: "Stream on Desktop",
    ["PLAY_ON_PLAYSTATION" /* PLAY_ON_PLAYSTATION */]: "Play on PlayStation",
    ["PLAY_ON_XBOX" /* PLAY_ON_XBOX */]: "Play on Xbox"
  };
  function getQuestCombinationKey(rewardType, taskType) {
    return `${rewardType}:${taskType}`;
  }
  function getTaskFirstCombinationKey(taskType, rewardType) {
    return `${taskType}:${rewardType}`;
  }
  function parseQuestCombinationKey(key) {
    const separatorIndex = key.indexOf(":");
    if (separatorIndex === -1) {
      return null;
    }
    const first = key.slice(0, separatorIndex);
    const second = key.slice(separatorIndex + 1);
    const firstAsReward = Number(first);
    if (allQuestRewardTypes.includes(firstAsReward) && allQuestTaskTypes.includes(second)) {
      return { rewardType: firstAsReward, taskType: second };
    }
    const secondAsReward = Number(second);
    if (allQuestTaskTypes.includes(first) && allQuestRewardTypes.includes(secondAsReward)) {
      return { rewardType: secondAsReward, taskType: first };
    }
    return null;
  }
  var defaultAutoCompleteQuestCombinations = [];
  var defaultPreventNotificationCombinations = [];
  var defaultPreventNotificationTerms = "";
  var defaultHiddenQuestCombinations = [];
  var defaultHiddenQuestTerms = "";
  var defaultQuestButtonBadgeCount = 0;
  var defaultQuestFetchInterval = 2700;
  var defaultNewQuestAlertSound = "discodo";
  var defaultNewQuestAlertVolume = 100;
  var defaultNewExcludedQuestAlertSound = null;
  var defaultNewExcludedQuestAlertVolume = 100;
  var defaultUnclaimedSubsort = "Expiring ASC";
  var defaultClaimedSubsort = "Claimed DESC";
  var defaultIgnoredSubsort = "Recent DESC";
  var defaultExpiredSubsort = "Expiring DESC";
  var defaultIsOnQuestsPage = false;
  var defaultRememberQuestPageSort = true;
  var defaultRememberQuestPageFilters = true;
  var defaultLastQuestPageSort = "questify";
  var defaultLastQuestPageFilters = {};
  var ignoredQuestIDsKey = "questIDs";
  var defaultIgnoredQuestIDs = { [ignoredQuestIDsKey]: [] };
  var defaultResumeQuestIDs = {};

  // bridge-stub:@api/AudioPlayer::Equicord/src/equicordplugins/questify/utils/fetching.ts
  var fetching_default = stub("@api/AudioPlayer");
  var playAudio2 = stub("@api/AudioPlayer.playAudio");

  // shims/api-notifications.js
  var showNotification = (n) => P2.ui.notify({ title: String(n.title ?? ""), body: n.body ? String(n.body) : void 0, image: n.icon, onPress: n.onClick, durationMs: n.noPersist ? 5e3 : 8e3 });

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
  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/utils/fetching.ts
  var QuestStore4 = stub("@webpack/common.QuestStore");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/utils/filtering.ts
  var QuestStore5 = stub("@webpack/common.QuestStore");

  // vendor/Equicord/src/equicordplugins/questify/utils/filtering.ts
  var autoCompleteQuestTaskTypeSet = new Set(autoCompleteQuestTaskTypes);
  var questTermPrefixFields = {
    name: "questName",
    quest: "questName",
    game: "gameTitle",
    title: "gameTitle",
    pub: "gamePublisher",
    publisher: "gamePublisher"
  };
  function toCanonicalCombinationSet(combinations) {
    const canonical = /* @__PURE__ */ new Set();
    for (const key of combinations ?? []) {
      const parsed = parseQuestCombinationKey(key);
      if (parsed) {
        canonical.add(getQuestCombinationKey(parsed.rewardType, parsed.taskType));
      }
    }
    return canonical;
  }
  function getNewQuests(currentQuests, nextQuests) {
    const currentQuestIds = new Set(currentQuests.map((quest) => quest.id));
    return nextQuests.filter((quest) => !currentQuestIds.has(quest.id));
  }
  function getQuestRewardTypes(quest) {
    return quest.config.rewardsConfig?.rewards.map((reward) => reward.type) ?? [];
  }
  function getQuestOriginalTaskTypes(quest) {
    const tasks = quest.config.taskConfigV2?.tasks;
    if (!tasks) {
      return [];
    }
    return Object.values(tasks).filter((task) => !isInjectedDesktopVideoTask(task)).map((task) => task.type);
  }
  function parseExcludedQuestTerms(rawTerms) {
    const parsed = [];
    for (const entry of rawTerms.split(",")) {
      const trimmed = entry.trim().toLowerCase();
      if (!trimmed) {
        continue;
      }
      const colonIndex = trimmed.indexOf(":");
      if (colonIndex > 0) {
        const prefix = trimmed.slice(0, colonIndex);
        const field = Object.hasOwn(questTermPrefixFields, prefix) ? questTermPrefixFields[prefix] : null;
        if (field) {
          const value = trimmed.slice(colonIndex + 1).trim();
          if (value) {
            parsed.push({ field, value });
          }
          continue;
        }
      }
      parsed.push({ field: "all", value: trimmed });
    }
    return parsed;
  }
  function questMatchesCombinations(quest, combinations) {
    if (!combinations?.length) {
      return false;
    }
    const rewardTypes = getQuestRewardTypes(quest);
    const taskTypes = getQuestOriginalTaskTypes(quest);
    if (rewardTypes.length === 0 || taskTypes.length === 0) {
      return false;
    }
    const combinationSet = toCanonicalCombinationSet(combinations);
    const requiresAllTasks = quest.config.taskConfigV2?.joinOperator === "and" /* AND */;
    return rewardTypes.every((rewardType) => requiresAllTasks ? taskTypes.some((taskType) => combinationSet.has(getQuestCombinationKey(rewardType, taskType))) : taskTypes.every((taskType) => combinationSet.has(getQuestCombinationKey(rewardType, taskType))));
  }
  function questMatchesExcludedTerms(quest, rawTerms) {
    const terms = parseExcludedQuestTerms(rawTerms);
    if (terms.length === 0) {
      return false;
    }
    const fields = {
      questName: quest.config.messages?.questName?.toLowerCase() ?? "",
      gameTitle: quest.config.messages?.gameTitle?.toLowerCase() ?? "",
      gamePublisher: quest.config.messages?.gamePublisher?.toLowerCase() ?? ""
    };
    return terms.some(({ field, value }) => field === "all" ? fields.questName.includes(value) || fields.gameTitle.includes(value) || fields.gamePublisher.includes(value) : fields[field].includes(value));
  }
  function hasQuestOptimisticProgress(quest) {
    const taskTypes = new Set(Object.keys(quest.config.taskConfigV2?.tasks ?? {}));
    if (taskTypes.has("WATCH_VIDEO" /* WATCH_VIDEO */) || taskTypes.has("WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */)) {
      taskTypes.add("WATCH_VIDEO" /* WATCH_VIDEO */);
      taskTypes.add("WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */);
    }
    return Array.from(taskTypes).some((taskType) => (QuestStore5.getOptimisticProgress?.(quest.id, taskType) ?? 0) > 0);
  }
  function hasQuestUserProgress(quest) {
    const { userStatus } = quest;
    if (!userStatus) {
      return false;
    }
    if (userStatus.completedAt || userStatus.claimedAt || userStatus.streamProgressSeconds > 0) {
      return true;
    }
    if (Object.values(userStatus.progress ?? {}).some((progress) => typeof progress?.value === "number" && progress.value > 0 || Boolean(progress?.completedAt))) {
      return true;
    }
    return hasQuestOptimisticProgress(quest);
  }
  function isQuestExemptFromRelevancy(quest) {
    return hasQuestUserProgress(quest) || getQuestAutoCompleteEntry(quest) !== null;
  }
  function isQuestHiddenByRelevancy(quest, combinations, rawTerms) {
    if (isQuestExemptFromRelevancy(quest)) {
      return false;
    }
    return questMatchesCombinations(quest, combinations) || questMatchesExcludedTerms(quest, rawTerms);
  }
  function isQuestNotificationPrevented(quest, combinations, rawTerms) {
    if (isQuestExemptFromRelevancy(quest)) {
      return false;
    }
    return questMatchesCombinations(quest, combinations) || questMatchesExcludedTerms(quest, rawTerms);
  }
  function questTaskMatchesAutoCompleteCombinations(quest, taskType, combinations) {
    if (!combinations?.length) {
      return false;
    }
    const combinationSet = toCanonicalCombinationSet(combinations);
    return getQuestRewardTypes(quest).some(
      (rewardType) => combinationSet.has(getQuestCombinationKey(rewardType, taskType))
    );
  }
  function hasEnabledAutoCompleteCombinations(combinations) {
    return (combinations ?? []).some((key) => {
      const parsed = parseQuestCombinationKey(key);
      return parsed !== null && autoCompleteQuestTaskTypeSet.has(parsed.taskType);
    });
  }
  function hasEnabledAutoCompleteTaskType(combinations, taskType) {
    return (combinations ?? []).some((key) => {
      const parsed = parseQuestCombinationKey(key);
      return parsed !== null && parsed.taskType === taskType;
    });
  }
  function normalizeQuestName(quest) {
    const normalized = quest.config.messages.questName.trim().toUpperCase();
    return normalized.endsWith("QUEST") ? normalized.slice(0, -5).trim() : normalized;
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

  // vendor/Equicord/src/equicordplugins/questify/utils/ui.ts
  var QUEST_PAGE = "/quest-home";
  var q = classNameFactory("questify-");
  var leftClick = 0;
  var middleClick = 1;
  var rightClick = 2;
  function decimalToRGB(decimal) {
    return {
      r: decimal >> 16 & 255,
      g: decimal >> 8 & 255,
      b: decimal & 255
    };
  }
  function adjustRGB(rgb, shift) {
    return {
      r: Math.max(0, Math.min(255, rgb.r + shift)),
      g: Math.max(0, Math.min(255, rgb.g + shift)),
      b: Math.max(0, Math.min(255, rgb.b + shift))
    };
  }
  function isDarkish(rgb, threshold = 0.5) {
    const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    return luminance < threshold;
  }
  function canShowBadge(mode) {
    return mode === "badge" || mode === "both";
  }
  function canShowPill(mode) {
    return mode === "pill" || mode === "both";
  }
  function canShowButton(mode) {
    return mode === "always" || mode === "unclaimed";
  }
  var AlertsModule = findByPropsLazy("show", "close", "confirm");
  var Alerts = {
    show: (options) => AlertsModule.show(options),
    close: () => AlertsModule.close(),
    confirm: (options) => AlertsModule.confirm(options)
  };

  // vendor/Equicord/src/equicordplugins/questify/utils/logging.ts
  var LOG = new Logger("Questify");
  function getFormattedNow() {
    return (/* @__PURE__ */ new Date()).toLocaleString(void 0, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).replace(",", "");
  }
  function getQuestifyLogPrefix(source) {
    return `[${getFormattedNow()}] [${source}]
`;
  }
  function emitQuestifyLog(level, source, ...args) {
    const prefix = args.length ? getQuestifyLogPrefix(source) : getQuestifyLogPrefix(source).trim();
    switch (level) {
      case "debug":
        LOG.debug(prefix, ...args);
        return;
      case "error":
        LOG.error(prefix, ...args);
        return;
      case "info":
        LOG.info(prefix, ...args);
        return;
      case "warn":
        LOG.warn(prefix, ...args);
        return;
      default:
        LOG.log(prefix, ...args);
        return;
    }
  }
  var QL = {
    log(source, ...args) {
      emitQuestifyLog("log", source, ...args);
    },
    info(source, ...args) {
      emitQuestifyLog("info", source, ...args);
    },
    warn(source, ...args) {
      emitQuestifyLog("warn", source, ...args);
    },
    error(source, ...args) {
      emitQuestifyLog("error", source, ...args);
    },
    debug(source, ...args) {
      emitQuestifyLog("debug", source, ...args);
    }
  };
  function notifyQuestCompletion(quest) {
    if (!quest) return;
    showNotification({
      title: "Quest Completed!",
      body: `The ${normalizeQuestName(quest)} Quest has completed.`,
      dismissOnClick: true,
      onClick: () => NavigationRouter.transitionTo(`${QUEST_PAGE}#${quest.id}`)
    });
    QL.log("NOTIFY_QUEST_COMPLETION", { quest });
  }

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/utils/questState.ts
  var QuestStore6 = stub("@webpack/common.QuestStore");

  // vendor/Equicord/src/equicordplugins/questify/utils/questState.ts
  var showcaseSwitchLeewaySeconds = 3;
  var showcasedAutoCompleteQuestId = null;
  var questProgressTaskPriority = [
    "WATCH_VIDEO" /* WATCH_VIDEO */,
    "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */,
    "ACHIEVEMENT_IN_ACTIVITY" /* ACHIEVEMENT_IN_ACTIVITY */,
    "ACHIEVEMENT_IN_GAME" /* ACHIEVEMENT_IN_GAME */,
    "PLAY_ACTIVITY" /* PLAY_ACTIVITY */,
    "PLAY_ON_DESKTOP" /* PLAY_ON_DESKTOP */,
    "PLAY_ON_DESKTOP_V2" /* PLAY_ON_DESKTOP_V2 */,
    "STREAM_ON_DESKTOP" /* STREAM_ON_DESKTOP */,
    "PLAY_ON_PLAYSTATION" /* PLAY_ON_PLAYSTATION */,
    "PLAY_ON_XBOX" /* PLAY_ON_XBOX */
  ];
  function refreshQuest(quest) {
    return QuestStore6.getQuest(quest.id) ?? quest;
  }
  function isVideoQuestTask(taskType) {
    return taskType === "WATCH_VIDEO" /* WATCH_VIDEO */ || taskType === "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */;
  }
  function getQuestTaskByType(quest, taskType) {
    const task = quest.config.taskConfigV2?.tasks[taskType];
    return task ?? null;
  }
  function getVideoQuestTask(quest) {
    return getQuestTaskByType(quest, "WATCH_VIDEO" /* WATCH_VIDEO */) ?? getQuestTaskByType(quest, "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */);
  }
  function getProgressTimestamp(progress) {
    const timestamp = progress.heartbeat?.lastBeatAt ?? progress.updatedAt;
    const time = timestamp ? new Date(timestamp).getTime() : 0;
    return Number.isFinite(time) ? time : 0;
  }
  function getLatestProgressTask(quest) {
    const progressEntries = Object.entries(quest.userStatus?.progress ?? {});
    progressEntries.sort(([, a], [, b]) => getProgressTimestamp(b) - getProgressTimestamp(a));
    for (const [fallbackTaskType, progress] of progressEntries) {
      const task = getQuestTaskByType(quest, progress.eventName ?? fallbackTaskType);
      if (task) {
        return task;
      }
    }
    return null;
  }
  function getQuestProgressTask(quest) {
    if (!quest.config.taskConfigV2?.tasks) {
      return null;
    }
    const progressTask = getLatestProgressTask(quest) ?? getVideoQuestTask(quest);
    if (progressTask) {
      return progressTask;
    }
    for (const taskType of questProgressTaskPriority) {
      const task = getQuestTaskByType(quest, taskType);
      if (task) {
        return task;
      }
    }
    return null;
  }
  function getQuestStoredProgress(quest, task) {
    if (quest.userStatus?.completedAt) {
      return task.target;
    }
    const progressMap = quest.userStatus?.progress;
    if (!progressMap) {
      return null;
    }
    if (isVideoQuestTask(task.type)) {
      const watchProgress = progressMap.WATCH_VIDEO?.value;
      const mobileProgress = progressMap.WATCH_VIDEO_ON_MOBILE?.value;
      return watchProgress !== void 0 || mobileProgress !== void 0 ? Math.max(watchProgress ?? 0, mobileProgress ?? 0) : null;
    }
    return progressMap[task.type]?.value ?? null;
  }
  function getCurrentIgnoredQuestIds() {
    return Array.from(getQuestifySettings().ignoredQuestIDs[ignoredQuestIDsKey] ?? []);
  }
  function getAutoCompleteShowcaseQuest() {
    const entries = getActiveAutoCompletes();
    const runningEntries = entries.filter((entry) => entry.status === "running");
    if (runningEntries.length === 0) {
      for (const entry of entries) {
        const quest = QuestStore6.getQuest(entry.questId);
        if (quest) {
          showcasedAutoCompleteQuestId = quest.id;
          return quest;
        }
      }
      showcasedAutoCompleteQuestId = null;
      return null;
    }
    let bestQuest = null;
    let bestTimeRemaining = Infinity;
    let currentQuest = null;
    let currentTimeRemaining = Infinity;
    for (const entry of runningEntries) {
      const quest = QuestStore6.getQuest(entry.questId);
      if (!quest) {
        continue;
      }
      const progress = entry.progress ?? 0;
      const { adjusted: target } = getAutoCompleteQuestTarget(entry.task);
      const timeRemaining = Math.max(0, target - progress);
      if (entry.questId === showcasedAutoCompleteQuestId) {
        currentQuest = quest;
        currentTimeRemaining = timeRemaining;
      }
      if (timeRemaining < bestTimeRemaining) {
        bestQuest = quest;
        bestTimeRemaining = timeRemaining;
      }
    }
    if (!bestQuest) {
      showcasedAutoCompleteQuestId = null;
      return null;
    }
    if (currentQuest && bestQuest.id !== currentQuest.id && bestTimeRemaining >= currentTimeRemaining - showcaseSwitchLeewaySeconds) {
      return currentQuest;
    }
    showcasedAutoCompleteQuestId = bestQuest.id;
    return bestQuest;
  }
  function getMostRecentlyCompletedUnclaimedQuest() {
    return Array.from(QuestStore6.quests.values()).filter((quest) => Boolean(quest.userStatus?.completedAt) && getQuestStatus(quest, getCurrentIgnoredQuestIds()) === "UNCLAIMED" /* Unclaimed */).sort((a, b) => {
      const aTime = new Date(a.userStatus?.completedAt ?? 0).getTime();
      const bTime = new Date(b.userStatus?.completedAt ?? 0).getTime();
      return bTime - aTime;
    })[0] ?? null;
  }
  function getQuestPanelOverride(creative, questType) {
    const panelState = useQuestifySettings([
      "disableQuestsEverything",
      "disableAccountPanelPromo",
      "disableAccountPanelQuestProgress",
      "hiddenQuestCombinations",
      "hiddenQuestTerms"
    ]);
    if (panelState.disableQuestsEverything) {
      return null;
    }
    if (panelState.disableAccountPanelPromo && panelState.disableAccountPanelQuestProgress) {
      return null;
    }
    const creativeQuest = creative?.quest ? refreshQuest(creative.quest) : null;
    const hideCreativeQuest = creativeQuest != null && isQuestHiddenByRelevancy(creativeQuest, panelState.hiddenQuestCombinations, panelState.hiddenQuestTerms);
    if (panelState.disableAccountPanelQuestProgress) {
      return hideCreativeQuest ? null : creative;
    }
    const nextQuest = getAutoCompleteShowcaseQuest() ?? getMostRecentlyCompletedUnclaimedQuest();
    if (nextQuest) {
      return { ...creative, type: questType, quest: nextQuest };
    }
    return panelState.disableAccountPanelPromo || hideCreativeQuest ? null : creative;
  }
  function shouldForceQuestPanelVisible(quest) {
    const settings2 = getQuestifySettings();
    if (!quest || settings2.disableQuestsEverything || settings2.disableAccountPanelQuestProgress) {
      return false;
    }
    return getQuestAutoCompleteEntry(refreshQuest(quest)) !== null;
  }
  function getQuestPanelPercentComplete({
    quest,
    percentCompleteText
  }) {
    if (!quest) {
      return null;
    }
    const refreshedQuest = refreshQuest(quest);
    const activeAutoComplete = getQuestAutoCompleteEntry(refreshedQuest);
    const task = activeAutoComplete?.task ?? getQuestProgressTask(refreshedQuest);
    if (!task) {
      return null;
    }
    const questTarget = activeAutoComplete ? getAutoCompleteQuestTarget(task).adjusted : task.target;
    const questProgress = activeAutoComplete?.progress ?? getQuestStoredProgress(refreshedQuest, task);
    if (!questTarget || questProgress === null) {
      return null;
    }
    const percentComplete = Math.min(1, questProgress / questTarget);
    if (!percentCompleteText) {
      return { percentComplete };
    }
    return {
      percentComplete,
      percentCompleteText: `${Math.floor(percentComplete * 100)}%`
    };
  }
  function getQuestEmbedProgress(quest) {
    const progress = getQuestPanelPercentComplete({ quest, percentCompleteText: " " });
    return progress ? { completedRatio: progress.percentComplete, completedRatioDisplay: progress.percentCompleteText } : null;
  }
  function getQuestStatus(quest, ignoredQuestIds, checkIgnored = true) {
    const completedQuest = quest.userStatus?.completedAt;
    const claimedQuest = quest.userStatus?.claimedAt;
    const expiredQuest = new Date(quest.config.expiresAt) < /* @__PURE__ */ new Date();
    const questIgnored = ignoredQuestIds.includes(quest.id);
    if (claimedQuest) {
      return "CLAIMED" /* Claimed */;
    }
    if (checkIgnored && questIgnored && (!expiredQuest || completedQuest)) {
      return "IGNORED" /* Ignored */;
    }
    if (completedQuest || !expiredQuest) {
      return "UNCLAIMED" /* Unclaimed */;
    }
    if (expiredQuest) {
      return "EXPIRED" /* Expired */;
    }
    return "UNKNOWN" /* Unknown */;
  }
  function isQuestHidden(quest, ignoredQuestIds = getCurrentIgnoredQuestIds()) {
    const settings2 = getQuestifySettings();
    if (settings2.disableQuestsEverything) {
      return false;
    }
    if (isQuestHiddenByRelevancy(quest, settings2.hiddenQuestCombinations, settings2.hiddenQuestTerms)) {
      return true;
    }
    const questStatus = getQuestStatus(quest, ignoredQuestIds);
    const autoCompleteExempt = isQuestExemptFromRelevancy(quest) || questStatus === "CLAIMED" /* Claimed */ || questStatus === "EXPIRED" /* Expired */;
    return settings2.hiddenQuestStatuses.some((status) => status === questStatus) || settings2.hideNonAutoCompletableQuests && !autoCompleteExempt && !hasEnabledAutoCompleteQuestTask(quest);
  }
  function shouldRestoreExpiredQuest(quest) {
    const settings2 = getQuestifySettings();
    return !settings2.disableQuestsEverything && settings2.hiddenQuestStatuses.includes("EXPIRED") && getQuestStatus(quest, getCurrentIgnoredQuestIds()) === "EXPIRED" /* Expired */;
  }
  function countIncludedUnclaimedQuests(quests, ignoredQuestIds) {
    const settings2 = getQuestifySettings();
    let count = 0;
    for (const quest of quests) {
      const questStatus = getQuestStatus(quest, ignoredQuestIds);
      if (questStatus === "UNCLAIMED" /* Unclaimed */ && !isQuestHidden(quest, ignoredQuestIds) && !isQuestNotificationPrevented(quest, settings2.preventNotificationCombinations, settings2.preventNotificationTerms)) {
        count++;
      }
    }
    return count;
  }

  // vendor/Equicord/src/equicordplugins/questify/utils/fetching.ts
  var QuestifyNative = VencordNative?.pluginHelpers?.Questify;
  function snakeToCamel(obj) {
    if (Array.isArray(obj)) {
      return obj.map(snakeToCamel);
    }
    if (obj && typeof obj === "object") {
      return Object.fromEntries(
        Object.entries(obj).map(([key, value]) => [
          key.replace(/_([a-z])/g, (_, c) => c.toUpperCase()),
          snakeToCamel(value)
        ])
      );
    }
    return obj;
  }
  var fetchAndDispatchQuests = findByCodeLazy("QUESTS_FETCH_CURRENT_QUESTS_BEGIN");
  var parseQuestConfig = findByCodeLazy("config).with({config_version:");
  var formatQuestData = findByCodeLazy("config),userStatus:null==");
  async function fetchQuestById(questId) {
    try {
      const { body } = await RestAPI.get({ url: `/quests/${questId}`, retries: 3 });
      const valid = !!parseQuestConfig({ config: body });
      if (!valid) {
        QL.warn("FETCH_QUEST_BY_ID_INVALID_BODY", { questId, body });
        return null;
      }
      return formatQuestData(body);
    } catch (error) {
      QL.warn("FETCH_QUEST_BY_ID_FAILED", { questId, error });
      return null;
    }
  }
  async function fetchExcludedQuestConfigs(questIds) {
    const quests = [];
    for (const [index, questId] of questIds.entries()) {
      if (index > 0) {
        await sleep(1e3);
      }
      const quest = await fetchQuestById(questId);
      if (quest) {
        quests.push(quest);
      }
    }
    return quests;
  }
  function canOpenDevToolsWindow() {
    return typeof QuestifyNative?.canOpenDevTools === "function" && typeof QuestifyNative?.openDevTools === "function";
  }
  async function openDevToolsWindow() {
    if (!canOpenDevToolsWindow()) {
      return false;
    }
    const native = QuestifyNative;
    return await native.canOpenDevTools() ? native.openDevTools() : false;
  }
  function getQuestNotificationText(quests, excluded) {
    const firstQuest = quests[0];
    const firstQuestName = normalizeQuestName(firstQuest);
    if (quests.length === 1) {
      return {
        title: excluded ? "New Excluded Quest Detected!" : "New Quest Detected!",
        body: excluded ? `The excluded ${firstQuestName} Quest was detected. ID: ${firstQuest.id}` : `The ${firstQuestName} Quest is now available.`
      };
    }
    return {
      title: excluded ? "New Excluded Quests Detected!" : "New Quests Detected!",
      body: excluded ? `${quests.length} new excluded Quests were detected. Check the console for their Quest IDs.` : `${quests.length} new Quests are now available.`
    };
  }
  function notifyNewQuests(quests, excluded) {
    if (quests.length === 0) return;
    const firstQuest = quests[0];
    const { title, body } = getQuestNotificationText(quests, excluded);
    const onClick = excluded ? canOpenDevToolsWindow() ? openDevToolsWindow : void 0 : () => NavigationRouter.transitionTo(`${QUEST_PAGE}#${firstQuest.id}`);
    showNotification({
      title,
      body,
      dismissOnClick: true,
      onClick
    });
    QL.log("NOTIFY_NEW_QUESTS", { excluded, quests });
  }
  async function fetchAndAlertQuests(source) {
    const settings2 = getQuestifySettings();
    const alertSound = settings2.newQuestAlertSound;
    const alertVolume = settings2.newQuestAlertVolume;
    const excludedAlertSound = settings2.newExcludedQuestAlertSound;
    const excludedAlertVolume = settings2.newExcludedQuestAlertVolume;
    const shouldFetchExcludedQuests = settings2.notifyOnNewExcludedQuests || Boolean(excludedAlertSound);
    const currentQuests = Array.from(QuestStore4.quests.values());
    const currentExcludedQuestIds = new Set(Array.from(QuestStore4.excludedQuests.values()).map((quest) => quest.id));
    await fetchAndDispatchQuests();
    await sleep(1e3);
    const nextQuests = Array.from(QuestStore4.quests.values());
    if (!nextQuests || currentQuests.length === 0) {
      return nextQuests;
    }
    const newQuests = getNewQuests(currentQuests, nextQuests);
    const newExcludedQuestIds = shouldFetchExcludedQuests ? Array.from(QuestStore4.excludedQuests.values()).map((quest) => quest.id).filter((questId) => !currentExcludedQuestIds.has(questId)) : [];
    if (newQuests.length === 0 && newExcludedQuestIds.length === 0) {
      return nextQuests;
    }
    const newExcludedQuests = newExcludedQuestIds.length > 0 ? await fetchExcludedQuestConfigs(newExcludedQuestIds) : [];
    const ignoredQuestIds = getIgnoredQuestIDs();
    const includeQuest = (quest) => !ignoredQuestIds.includes(quest.id) && !isQuestHidden(quest, ignoredQuestIds) && !isQuestNotificationPrevented(quest, settings2.preventNotificationCombinations, settings2.preventNotificationTerms);
    const newIncludedQuests = newQuests.filter(includeQuest);
    const newIncludedExcludedQuests = newExcludedQuests.filter(includeQuest);
    const shouldAlert = Boolean(alertSound) && newIncludedQuests.length > 0;
    const shouldAlertExcluded = Boolean(excludedAlertSound) && newIncludedExcludedQuests.length > 0;
    const shouldNotify = settings2.notifyOnNewQuests && newIncludedQuests.length > 0;
    const shouldNotifyExcluded = settings2.notifyOnNewExcludedQuests && newIncludedExcludedQuests.length > 0;
    QL.info("FETCH_AND_ALERT_QUESTS_NEW_QUESTS", {
      source,
      newQuestCount: newQuests.length,
      newQuests: newIncludedQuests,
      matchedQuestCount: newIncludedQuests.length + newIncludedExcludedQuests.length,
      ...shouldFetchExcludedQuests ? {
        newExcludedQuestCount: newExcludedQuestIds.length,
        newExcludedQuests: newIncludedExcludedQuests,
        matchedExcludedQuestCount: newIncludedExcludedQuests.length
      } : {},
      shouldAlert,
      shouldAlertExcluded,
      shouldNotify,
      shouldNotifyExcluded
    });
    if (shouldAlert) {
      playAudio2(
        alertSound,
        { volume: Math.max(0, Math.min(100, alertVolume)) }
      );
    }
    if (shouldAlertExcluded) {
      playAudio2(
        excludedAlertSound,
        { volume: Math.max(0, Math.min(100, excludedAlertVolume)) }
      );
    }
    if (shouldNotify) {
      notifyNewQuests(newIncludedQuests, false);
    }
    if (shouldNotifyExcluded) {
      notifyNewQuests(newIncludedExcludedQuests, true);
    }
    return nextQuests;
  }

  // vendor/Equicord/src/equicordplugins/questify/settings/fetching.ts
  var autoFetchInterval = null;
  var minimumAutoFetchIntervalValue = 30 * 60;
  var maximumAutoFetchIntervalValue = 12 * 60 * 60;
  function autoFetchCompatible() {
    const settings2 = getQuestifySettings();
    const {
      newExcludedQuestAlertSound,
      newQuestAlertSound,
      questFetchInterval,
      notifyOnNewExcludedQuests,
      notifyOnNewQuests,
      questButtonDisplay: displayMode,
      questButtonIndicator: indicatorMode
    } = settings2;
    const fetching = !settings2.disableQuestsEverything && questFetchInterval > 0;
    const notificationsCompatible = notifyOnNewQuests || notifyOnNewExcludedQuests || Boolean(newQuestAlertSound) || Boolean(newExcludedQuestAlertSound);
    let buttonCompatible = false;
    if (displayMode === "always") {
      buttonCompatible = ["pill", "badge", "both"].includes(indicatorMode);
    } else if (displayMode === "unclaimed") {
      buttonCompatible = true;
    }
    const autoEnroll = settings2.autoEnrollQuests && settings2.autoEnrollQuestsUnpaused !== false;
    const autoComplete = settings2.autoCompleteQuests && settings2.autoCompleteQuestsUnpaused !== false;
    const automationCompatible = settings2.usedKonamiCode === true && settings2.allowChangingDangerousSettings && (autoEnroll || autoComplete);
    const compatible = fetching && (buttonCompatible || notificationsCompatible || automationCompatible);
    return compatible;
  }
  function startAutoFetchingQuests(force = false) {
    if (!autoFetchCompatible()) {
      stopAutoFetchingQuests();
      return;
    }
    if (autoFetchInterval) {
      if (!force) {
        return;
      }
      stopAutoFetchingQuests();
    }
    const { questFetchInterval } = getQuestifySettings();
    const interval = Math.min(Math.max(questFetchInterval, minimumAutoFetchIntervalValue), maximumAutoFetchIntervalValue);
    autoFetchInterval = setInterval(() => {
      void fetchAndAlertQuests("AUTO_FETCH");
    }, interval * 1e3);
    QL.info("START_AUTO_FETCHING_QUESTS", { autoFetchIntervalID: autoFetchInterval, questFetchInterval, questFetchIntervalClamped: interval });
  }
  function stopAutoFetchingQuests() {
    if (autoFetchInterval) {
      clearInterval(autoFetchInterval);
      autoFetchInterval = null;
      QL.info("STOP_AUTO_FETCHING_QUESTS");
    }
  }
  function resetQuestsToResume(quest, userId) {
    const { resumeQuestIDs } = getQuestifySettings();
    const key = getCurrentUserId(userId);
    if (!key) {
      QL.warn("RESET_QUESTS_TO_RESUME_NO_USER");
      return;
    }
    const resumeState = resumeQuestIDs[key];
    if (!resumeState) {
      return;
    }
    if (!quest) {
      delete resumeQuestIDs[key];
      return;
    }
    resumeQuestIDs[key] = {
      timestamp: resumeState.timestamp,
      questIDs: resumeState.questIDs.filter((id) => id !== quest.id),
      automaticQuestIDs: resumeState.automaticQuestIDs?.filter((id) => id !== quest.id)
    };
  }

  // vendor/Equicord/src/equicordplugins/questify/settings/rerender.ts
  var questRerenderVersion = 0;
  var listeners = /* @__PURE__ */ new Set();
  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }
  function getSnapshot() {
    return questRerenderVersion;
  }
  function rerenderQuests() {
    questRerenderVersion++;
    listeners.forEach((listener) => listener());
  }
  function useQuestRerender() {
    return React.useSyncExternalStore(subscribe, getSnapshot);
  }

  // vendor/Equicord/src/equicordplugins/questify/utils/completion.ts
  var reportVideoProgress = findByCodeLazy(".QUESTS_VIDEO_PROGRESS(");
  var sendHeartbeat = findByCodeLazy(".QUESTS_HEARTBEAT(");
  var getApplicationProxyTicket = findByCodeLazy(".expiresAt>", ".ticket;");
  var enrollInQuestNative = findByCodeLazy('type:"QUESTS_ENROLL_BEGIN",');
  var sortQuestsNative = findByCodeLazy("sortMethod:", "isRenewableEndDateSortEnabled");
  var getQuestOrbQuantity = findByCodeLazy("premiumOrbQuantity??", "orbQuantity");
  var QuestCTA = findLazy((m) => !!m?.START_QUEST && !!m?.ACCEPT_QUEST);
  var ActivityLauncher = findByPropsLazy("launch", "getDetectableGames");
  function resolveQuestCTA(quest) {
    const tasks = quest.config.taskConfigV2?.tasks;
    const taskType = tasks?.["WATCH_VIDEO" /* WATCH_VIDEO */]?.type ?? Object.values(tasks ?? {})[0]?.type;
    switch (taskType) {
      case "ACHIEVEMENT_IN_ACTIVITY" /* ACHIEVEMENT_IN_ACTIVITY */:
      case "PLAY_ACTIVITY" /* PLAY_ACTIVITY */:
      case "WATCH_VIDEO" /* WATCH_VIDEO */:
        return QuestCTA.START_QUEST;
      default:
        return QuestCTA.ACCEPT_QUEST;
    }
  }
  async function getActivityProxyTicket(appId) {
    try {
      return (await getApplicationProxyTicket(appId)).ticket;
    } catch {
      QL.error("AUTO_COMPLETE_ACHIEVEMENT_PROXY_TICKET_FAILED", { appId });
    }
  }
  async function getApplicationGrantId(appId) {
    const response = await RestAPI.get({ url: "/oauth2/tokens" });
    const grants = response.body;
    if (!Array.isArray(grants) || grants.some(
      (grant) => !grant || typeof grant.id !== "string" || !grant.id || typeof grant.application?.id !== "string"
    )) {
      throw new Error("Invalid application authorization response.");
    }
    return grants.find((grant) => grant.application.id === appId)?.id ?? null;
  }
  var activeAchievementApplications = /* @__PURE__ */ new Set();
  function makeEnrollmentData(quest, analytics = {}) {
    const questContent = analytics.analyticsCtxQuestContent ?? 11 /* QUEST_HOME_DESKTOP */;
    let questContentPosition = analytics.analyticsCtxQuestContentPosition;
    let questContentRowIndex = analytics.analyticsCtxQuestContentRowIndex;
    if (questContent === 11 /* QUEST_HOME_DESKTOP */ && (questContentPosition == null || questContentRowIndex == null)) {
      try {
        if (questContentPosition == null) {
          const quests = sortQuestsNative(Array.from(QuestStore3.quests.values()), { sortMethod: "suggested", filters: [] });
          const index = quests.findIndex((candidate) => candidate.id === quest.id);
          if (index !== -1) {
            questContentPosition = index;
          }
        }
        if (questContentPosition != null) {
          questContentRowIndex ?? (questContentRowIndex = Math.floor(questContentPosition / 3));
        }
      } catch (error) {
        QL.error("QUEST_ENROLLMENT_POSITION_FAILED", { questId: quest.id, error });
      }
    }
    return {
      questContent,
      questContentCTA: resolveQuestCTA(quest),
      sourceQuestContent: analytics.analyticsCtxSourceQuestContent ?? questContent,
      questContentPosition,
      questContentRowIndex
    };
  }
  var QuestifyNative2 = VencordNative?.pluginHelpers?.Questify;
  var videoQuestLeeway = 24;
  var resumeExpiryMs = 60 * 60 * 1e3;
  var minSequentialStaggerMs = 5 * 1e3;
  var maxSequentialStaggerMs = 3 * 60 * 1e3;
  var maxBatchNonRateLimitEnrollmentFailures = 3;
  var maxQuestProcessingBatches = 4;
  var minBatchEnrollmentDelayMs = 1e3;
  var simultaneousAutoCompleteOnStartup = Boolean(PlainSettings2.plugins.Questify?.autoCompleteQuestsSimultaneously ?? defaultAutoCompleteQuestsSimultaneously);
  var activeAutoCompletes = /* @__PURE__ */ new Map();
  var manuallyStoppedQuests = /* @__PURE__ */ new Set();
  var autoCompleteStartGeneration = 0;
  var questProcessingTail = Promise.resolve();
  var nextQuestProcessingBatchId = 0;
  var questProcessingControllers = /* @__PURE__ */ new Map();
  var failedBatchEnrollments = /* @__PURE__ */ new Set();
  var suppressQueueDrain = false;
  var sequentialStaggerTimeout = null;
  var sequentialStaggerRerenderInterval = null;
  var sequentialStaggerUntil = null;
  var videoProgressStackTracePatchSucceeded = false;
  var heartbeatStackTracePatchSucceeded = false;
  var didShowBrokenAutoCompleteToast = false;
  function sleep2(ms, signal) {
    if (signal?.aborted) {
      return Promise.reject(new Error("Auto-complete aborted."));
    }
    return new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        signal?.removeEventListener("abort", onAbort);
        resolve();
      }, ms);
      function onAbort() {
        clearTimeout(timeoutId);
        signal?.removeEventListener("abort", onAbort);
        reject(new Error("Auto-complete aborted."));
      }
      signal?.addEventListener("abort", onAbort, { once: true });
    });
  }
  function clampFloat(value, precision = 6) {
    return Number(value.toFixed(precision));
  }
  function randomBetween(min, max) {
    return clampFloat(min + Math.random() * (max - min));
  }
  function setVideoProgressStackTracePatchSucceeded() {
    videoProgressStackTracePatchSucceeded = true;
  }
  function setHeartbeatStackTracePatchSucceeded() {
    heartbeatStackTracePatchSucceeded = true;
  }
  function getStackTracePatchesSucceeded() {
    return {
      videoProgress: videoProgressStackTracePatchSucceeded,
      heartbeat: heartbeatStackTracePatchSucceeded
    };
  }
  function showBrokenAutoCompleteToast() {
    if (didShowBrokenAutoCompleteToast) {
      return;
    }
    didShowBrokenAutoCompleteToast = true;
    showToast({ text: "AutoComplete is broken. A fix will be implemented shortly.", variant: "critical" });
  }
  function isSimultaneousAutoCompleteEnabled() {
    return simultaneousAutoCompleteOnStartup;
  }
  function hasEnabledAutoCompleteQuestTypes() {
    return hasEnabledAutoCompleteCombinations(getQuestifySettings().autoCompleteQuestCombinations);
  }
  function isAutoCompleteRuntimeReady(notify = false) {
    const stackTracePatches = getStackTracePatchesSucceeded();
    if (stackTracePatches.videoProgress && stackTracePatches.heartbeat) {
      return true;
    }
    if (notify) {
      showBrokenAutoCompleteToast();
      QL.warn("AUTO_COMPLETE_STACK_TRACE_PATCH_MISSING", stackTracePatches);
    }
    return false;
  }
  function getQuestAutoCompleteProgress(quest) {
    return getQuestAutoCompleteEntry(quest)?.progress ?? null;
  }
  function getQuestAutoCompleteEntry(questOrId) {
    const questId = typeof questOrId === "string" ? questOrId : questOrId.id;
    const entry = activeAutoCompletes.get(questId);
    if (!entry) {
      return null;
    }
    if (entry.status === "queued") {
      const quest = typeof questOrId === "string" ? QuestStore3.getQuest(questId) : refreshQuest(questOrId);
      if (!isQueuedEntryEligible(entry, quest)) {
        return null;
      }
    }
    return entry;
  }
  function getAutoCompleteQuestTarget(task) {
    const raw = task.target;
    return {
      raw,
      adjusted: Math.max(0, raw - (isVideoQuestTask(task.type) && getQuestifySettings().completeVideoQuestsQuicker ? videoQuestLeeway : 0))
    };
  }
  function getAutoCompleteQuestTasks(quest) {
    const tasks = quest.config.taskConfigV2?.tasks;
    if (!tasks || quest.config.taskConfigV2.joinOperator === "and" /* AND */ && Object.keys(tasks).length > 1) {
      return [];
    }
    return autoCompleteQuestTaskTypes.flatMap((taskType) => {
      const task = tasks[taskType];
      return task ? [task] : [];
    });
  }
  function getQuestAutoCompleteKind(task) {
    switch (task.type) {
      case "WATCH_VIDEO" /* WATCH_VIDEO */:
      case "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */:
        return "watch";
      case "PLAY_ON_DESKTOP" /* PLAY_ON_DESKTOP */:
      case "PLAY_ON_XBOX" /* PLAY_ON_XBOX */:
      case "PLAY_ON_PLAYSTATION" /* PLAY_ON_PLAYSTATION */:
      case "PLAY_ACTIVITY" /* PLAY_ACTIVITY */:
        return "play";
      case "ACHIEVEMENT_IN_ACTIVITY" /* ACHIEVEMENT_IN_ACTIVITY */:
        return "achievement";
      default:
        return null;
    }
  }
  function getEffectiveAutoCompleteTaskType(task) {
    return task.type === "WATCH_VIDEO" /* WATCH_VIDEO */ && isInjectedDesktopVideoTask(task) ? "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */ : task.type;
  }
  function isAutoCompleteQuestTaskEnabled(quest, task) {
    const settings2 = getQuestifySettings();
    const taskType = getEffectiveAutoCompleteTaskType(task);
    const compatible = isAutoCompleteCompatible(taskType);
    const enabled = questTaskMatchesAutoCompleteCombinations(quest, taskType, settings2.autoCompleteQuestCombinations);
    return compatible && enabled && getQuestAutoCompleteKind(task) != null;
  }
  function resolveAutoCompleteQuest(quest) {
    if (!quest.userStatus?.enrolledAt && !isQuestEnrollmentCompatible(quest)) {
      return null;
    }
    for (const task of getAutoCompleteQuestTasks(quest)) {
      const kind = getQuestAutoCompleteKind(task);
      if (kind && isAutoCompleteQuestTaskEnabled(quest, task)) {
        return { task, kind };
      }
    }
    return null;
  }
  function getResumeQuestIds() {
    return Array.from(activeAutoCompletes.keys());
  }
  function getAutomaticResumeQuestIds() {
    return Array.from(activeAutoCompletes.values()).filter((entry) => entry.source === "auto").map((entry) => entry.questId);
  }
  function isResumeStateExpired(timestamp) {
    return Date.now() - timestamp > resumeExpiryMs;
  }
  function updateResumeState(questIDs = getResumeQuestIds(), userId = getCurrentUserId(), automaticQuestIDs = getAutomaticResumeQuestIds()) {
    if (!userId) {
      QL.warn("AUTO_COMPLETE_RESUME_NO_USER");
      return;
    }
    if (!getQuestifySettings().resumeInterruptedQuests || questIDs.length === 0) {
      delete getQuestifySettings().resumeQuestIDs[userId];
      return;
    }
    getQuestifySettings().resumeQuestIDs[userId] = {
      timestamp: Date.now(),
      questIDs,
      automaticQuestIDs
    };
  }
  function createAutoCompleteEntry(quest, task, kind, source) {
    return {
      questId: quest.id,
      questName: normalizeQuestName(quest),
      task,
      kind,
      source,
      status: "queued",
      progress: getQuestStoredProgress(quest, task),
      abortController: new AbortController(),
      progressInterval: null,
      rerenderInterval: null
    };
  }
  function clearEntryTimers(entry) {
    if (entry.progressInterval) {
      clearInterval(entry.progressInterval);
      entry.progressInterval = null;
    }
    if (entry.rerenderInterval) {
      clearInterval(entry.rerenderInterval);
      entry.rerenderInterval = null;
    }
  }
  function isEntryActive(entry) {
    return activeAutoCompletes.get(entry.questId) === entry && !entry.abortController.signal.aborted;
  }
  function formatQuestTime(seconds, prepositional = false) {
    const remaining = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(remaining / 60);
    const secondsPart = remaining % 60;
    if (prepositional) {
      return remaining >= 60 ? `${minutes}m ${secondsPart}s` : `${secondsPart}s`;
    }
    return `${String(minutes).padStart(2, "0")}:${String(secondsPart).padStart(2, "0")}`;
  }
  function isQuestQueuedForResume(questId) {
    if (!getQuestifySettings().resumeInterruptedQuests) {
      return false;
    }
    const userId = getCurrentUserId();
    const resumeState = userId ? getQuestifySettings().resumeQuestIDs[userId] : null;
    return Boolean(resumeState && !isResumeStateExpired(resumeState.timestamp) && resumeState.questIDs.includes(questId));
  }
  function isQueuedEntryEligible(entry, quest = QuestStore3.getQuest(entry.questId)) {
    return quest != null && canAutoCompleteQuest(quest) && isAutoCompleteQuestTaskEnabled(quest, entry.task);
  }
  function getQueuedAutoCompletePosition(questId) {
    const queuedQuestIds = Array.from(activeAutoCompletes.values()).filter((entry) => entry.status === "queued" && isQueuedEntryEligible(entry)).map((entry) => entry.questId);
    const queuedIndex = queuedQuestIds.indexOf(questId);
    return queuedIndex === -1 ? null : queuedIndex + 1;
  }
  function getQuestCompletionState(quest, options = {}) {
    quest = refreshQuest(quest);
    const activeEntry = getQuestAutoCompleteEntry(quest);
    const resolvedQuest = activeEntry ?? resolveAutoCompleteQuest(quest);
    if (!resolvedQuest) {
      return [null, "UNENROLLED" /* Unenrolled */];
    }
    const { task, kind } = resolvedQuest;
    const target = getAutoCompleteQuestTarget(task).adjusted;
    const enrolledAt = quest.userStatus?.enrolledAt ? new Date(quest.userStatus.enrolledAt) : null;
    const storedProgress = activeEntry?.progress ?? getQuestStoredProgress(quest, task) ?? 0;
    const elapsedProgress = !activeEntry && enrolledAt && isVideoQuestTask(task.type) && getQuestifySettings().completeVideoQuestsQuicker ? Math.max(0, (Date.now() - enrolledAt.getTime()) / 1e3) : 0;
    const progress = Math.min(target, Math.max(storedProgress, elapsedProgress));
    const timeRemaining = Math.max(0, target - progress);
    const formattedTime = formatQuestTime(timeRemaining, options.prepositional);
    const immediate = kind === "achievement" || timeRemaining <= 1;
    if (activeEntry?.status === "running") {
      const text = immediate ? "Completing..." : `Completing ${options.prepositional ? `in ${formattedTime}` : `(${formattedTime})`}`;
      return [text, "COMPLETING" /* Completing */];
    }
    if (activeEntry?.status === "queued") {
      const position = getQueuedAutoCompletePosition(quest.id);
      if (position === 1 && sequentialStaggerUntil !== null) {
        const waitRemaining = Math.max(0, (sequentialStaggerUntil - Date.now()) / 1e3);
        const formattedWait = formatQuestTime(waitRemaining, options.prepositional);
        const text = options.prepositional ? `Starting in ${formattedWait}` : `Waiting (${formattedWait})`;
        return [text, "QUEUED" /* Queued */];
      }
      return [`Queued (${position ?? "?"})`, "QUEUED" /* Queued */];
    }
    if (enrolledAt) {
      if (isQuestQueuedForResume(quest.id)) {
        return ["Resuming...", "QUEUED" /* Queued */];
      }
      const meaningfulProgress = progress >= 1;
      return [
        immediate ? "Complete Now" : `${meaningfulProgress ? "Resume" : "Complete"} (${formatQuestTime(timeRemaining)})`,
        "ACCEPTED" /* Accepted */
      ];
    }
    return [
      immediate ? "Complete Now" : `Complete (${formatQuestTime(target)})`,
      "UNENROLLED" /* Unenrolled */
    ];
  }
  function getQuestButtonProps(args) {
    if (!canAutoCompleteQuest(args.quest)) {
      return null;
    }
    const [label, completionState] = getQuestCompletionState(args.quest);
    if (!label) {
      return null;
    }
    return {
      icon: void 0,
      text: label,
      onClick: async () => {
        if (completionState === "UNENROLLED" /* Unenrolled */) {
          args.preClickCallback?.();
          if (await enrollAndStartQuestAutoComplete(args.quest, args)) {
            rerenderQuests();
          }
        } else if (completionState === "COMPLETING" /* Completing */) {
          stopQuestAutoComplete(args.quest, { manual: true, preserveResume: false, terminalHeartbeat: true });
          rerenderQuests();
        } else if (completionState === "QUEUED" /* Queued */) {
          stopQuestAutoComplete(args.quest, { manual: true, preserveResume: false, terminalHeartbeat: true });
          rerenderQuests();
        } else if (completionState === "ACCEPTED" /* Accepted */) {
          processQuestForAutoComplete(refreshQuest(args.quest), { force: true, source: "manual" });
          rerenderQuests();
        }
      }
    };
  }
  function getQuestPanelSubtitleText(quest) {
    quest = refreshQuest(quest);
    const questCompleted = Boolean(quest.userStatus?.completedAt) && getQuestStatus(quest, getIgnoredQuestIDs()) === "UNCLAIMED" /* Unclaimed */;
    const [completingText] = getQuestCompletionState(quest, { prepositional: true });
    const completedText = questCompleted ? "Completed" : null;
    const statusText = completedText ?? completingText;
    if (!statusText) {
      return null;
    }
    const rewardItem = quest.config.rewardsConfig.rewards[0] ?? null;
    const orbsReward = getQuestOrbQuantity(quest.config, UserStore.getCurrentUser()) ?? 0;
    if (orbsReward > 0) {
      return `${statusText} for ${orbsReward} Orbs.`;
    }
    if (rewardItem?.messages?.nameWithArticle) {
      return `${statusText} for ${rewardItem.messages.nameWithArticle}.`;
    }
    return `${statusText} for an unrecognized reward.`;
  }
  function isQuestEnrollmentCompatible(quest) {
    const tasks = Object.values(quest.config.taskConfigV2?.tasks ?? {});
    return tasks.length > 0 && (quest.config.taskConfigV2?.joinOperator === "and" /* AND */ ? tasks.every((task) => isEnrollmentCompatible(task.type)) : tasks.some((task) => isEnrollmentCompatible(task.type)));
  }
  function hasEnabledAutoCompleteQuestTask(quest) {
    return resolveAutoCompleteQuest(quest) != null;
  }
  function canAutoCompleteQuest(quest) {
    if (!isAutoCompleteRuntimeReady()) {
      return false;
    }
    if (quest.userStatus?.completedAt || getQuestStatus(quest, getIgnoredQuestIDs()) !== "UNCLAIMED" /* Unclaimed */) {
      return false;
    }
    return hasEnabledAutoCompleteQuestTask(quest);
  }
  function getEnrollmentRetryAfter(error) {
    if (typeof error !== "object" || error === null) {
      return null;
    }
    const response = error;
    const retryAfter = response.body?.retry_after ?? response.body?.retryAfter ?? response.retry_after ?? response.retryAfter;
    return typeof retryAfter === "number" && Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter : null;
  }
  function getEnrollmentErrorStatus(error) {
    if (typeof error !== "object" || error === null) {
      return null;
    }
    const { status } = error;
    return typeof status === "number" && Number.isInteger(status) && status >= 400 && status <= 599 ? status : null;
  }
  function getEnrollmentRateLimitRemainingSeconds() {
    const userId = getCurrentUserId();
    const blockedUntilByUser = getQuestifySettings().enrollmentRateLimitBlockedUntil;
    if (!userId || !blockedUntilByUser) {
      return null;
    }
    const blockedUntil = blockedUntilByUser[userId];
    if (blockedUntil === void 0) {
      return null;
    }
    if (typeof blockedUntil !== "number" || !Number.isFinite(blockedUntil) || blockedUntil <= Date.now()) {
      delete blockedUntilByUser[userId];
      return null;
    }
    return (blockedUntil - Date.now()) / 1e3;
  }
  function isQuestEnrollmentRateLimited() {
    return getEnrollmentRateLimitRemainingSeconds() !== null;
  }
  function blockQuestEnrollmentForRetryAfter(retryAfter) {
    const userId = getCurrentUserId();
    if (!userId || retryAfter === null) {
      return;
    }
    const blockedUntil = Date.now() + retryAfter * 1e3;
    if (!Number.isFinite(blockedUntil)) {
      return;
    }
    const settings2 = getQuestifySettings();
    settings2.enrollmentRateLimitBlockedUntil ?? (settings2.enrollmentRateLimitBlockedUntil = {});
    const blockedUntilByUser = settings2.enrollmentRateLimitBlockedUntil;
    const previous = blockedUntilByUser[userId];
    blockedUntilByUser[userId] = typeof previous === "number" && Number.isFinite(previous) ? Math.max(previous, blockedUntil) : blockedUntil;
  }
  function showQuestEnrollmentFailureToast(quest, result) {
    const rateLimitSuffix = result.type === "rate_limited" ? " due to rate limits" : "";
    showToast({ text: `Enrollment in ${normalizeQuestName(quest)} Quest failed${rateLimitSuffix}.`, variant: "critical" });
  }
  async function ensureQuestEnrolled(quest, analytics = {}) {
    quest = refreshQuest(quest);
    const userId = getCurrentUserId();
    if (!userId) {
      return { type: "cancelled" };
    }
    if (quest.userStatus?.enrolledAt) {
      return { type: "success" };
    }
    if (!isQuestEnrollmentCompatible(quest)) {
      QL.info("QUEST_ENROLLMENT_SKIPPED", { questId: quest.id, reason: "unavailable" });
      return { type: "unavailable" };
    }
    const blockedFor = getEnrollmentRateLimitRemainingSeconds();
    if (blockedFor !== null) {
      const failure2 = { type: "rate_limited", retryAfter: blockedFor };
      showQuestEnrollmentFailureToast(quest, failure2);
      return failure2;
    }
    let result;
    try {
      result = await enrollInQuestNative(quest.id, makeEnrollmentData(quest, analytics));
    } catch (error2) {
      QL.error("QUEST_ENROLLMENT_ERROR", { questId: quest.id, error: error2 });
      result = { type: "unknown_error", error: error2 };
    }
    await new Promise((resolve) => FluxDispatcher.wait(resolve));
    if (result.type === "cancelled" || getCurrentUserId() !== userId) {
      return { type: "cancelled" };
    }
    if ((result.type === "success" || result.type === "previous_in_flight_request") && refreshQuest(quest).userStatus?.enrolledAt) {
      return { type: "success" };
    }
    if (result.type === "previous_in_flight_request") {
      return result;
    }
    const error = result.type === "unknown_error" ? result.error : void 0;
    const status = getEnrollmentErrorStatus(error);
    const retryAfter = getEnrollmentRetryAfter(error);
    const failure = status === 429 || status === null && retryAfter !== null ? { type: "rate_limited", retryAfter } : { type: "unknown_error", status };
    if (failure.type === "rate_limited") {
      blockQuestEnrollmentForRetryAfter(failure.retryAfter);
    }
    showQuestEnrollmentFailureToast(quest, failure);
    return failure;
  }
  function getQuestActivityApplicationId(quest) {
    const task = Object.values(quest.config.taskConfigV2?.tasks ?? {}).find((task2) => task2.type === "ACHIEVEMENT_IN_ACTIVITY" /* ACHIEVEMENT_IN_ACTIVITY */ || task2.type === "PLAY_ACTIVITY" /* PLAY_ACTIVITY */);
    return task?.applications?.[0]?.id ?? null;
  }
  async function enrollAndLaunchQuestActivity(quest) {
    quest = refreshQuest(quest);
    const isCurrentSession = createQuestEnrollmentGuard();
    if (!isCurrentSession() || !getQuestActivityApplicationId(quest)) {
      return false;
    }
    if (!quest.userStatus?.enrolledAt && (quest.userStatus?.completedAt || getQuestStatus(quest, []) !== "UNCLAIMED" /* Unclaimed */)) {
      return false;
    }
    const enrollment = await ensureQuestEnrolled(quest);
    if (enrollment.type !== "success" || !isCurrentSession()) {
      return false;
    }
    quest = refreshQuest(quest);
    const appId = getQuestActivityApplicationId(quest);
    if (!appId || !quest.userStatus?.enrolledAt) {
      return false;
    }
    try {
      const launched = await ActivityLauncher.launch({ applicationId: appId });
      QL.info("QUEST_ACTIVITY_LAUNCH_RESULT", { questId: quest.id, appId, launched });
      return launched;
    } catch (error) {
      QL.error("QUEST_ACTIVITY_LAUNCH_FAILED", { questId: quest.id, appId, error });
      if (isCurrentSession()) {
        showToast({ text: `Could not launch the activity for ${normalizeQuestName(quest)}.`, variant: "critical" });
      }
      return false;
    }
  }
  async function enrollAndStartQuestAutoComplete(quest, analytics = {}) {
    quest = refreshQuest(quest);
    if (!canAutoCompleteQuest(quest)) {
      return false;
    }
    const generation = autoCompleteStartGeneration;
    const enrollment = await ensureQuestEnrolled(quest, analytics);
    if (enrollment.type !== "success" || generation !== autoCompleteStartGeneration) {
      return false;
    }
    return processQuestForAutoComplete(refreshQuest(quest), { force: true, source: "manual" });
  }
  function getQuestExpiryTime(quest) {
    const time = new Date(quest.config.expiresAt).getTime();
    return Number.isFinite(time) ? time : Infinity;
  }
  function getQueueableAutoCompleteQuests() {
    const ignoredQuestIds = getIgnoredQuestIDs();
    return Array.from(QuestStore3.quests.values()).filter((quest) => !getQuestAutoCompleteEntry(quest)).filter((quest) => !isQuestHidden(quest, ignoredQuestIds)).filter(canAutoCompleteQuest);
  }
  function setQuestAutoCompleteProgress(questOrId, progress) {
    const questId = typeof questOrId === "string" ? questOrId : questOrId.id;
    const entry = activeAutoCompletes.get(questId);
    if (!entry) {
      return false;
    }
    entry.progress = progress == null ? null : Math.max(0, progress);
    return true;
  }
  async function waitUntilEnrolled(quest, entry, timeout = 6e4, interval = 500) {
    const startedAt = Date.now();
    quest = refreshQuest(quest);
    if (quest.userStatus?.enrolledAt) {
      return quest;
    }
    if (quest.userStatus?.completedAt) {
      return null;
    }
    while (isEntryActive(entry) && !quest.userStatus?.enrolledAt && Date.now() - startedAt < timeout) {
      await sleep2(interval, entry.abortController.signal);
      quest = refreshQuest(quest);
    }
    if (quest.userStatus?.enrolledAt) {
      return quest;
    }
    QL.warn("AUTO_COMPLETE_ENROLL_TIMEOUT", { questId: quest.id, questName: entry.questName, timeout });
    return null;
  }
  async function reportVideoQuestProgress(quest, entry, progress, options = {}) {
    quest = refreshQuest(quest);
    const attempts = options.attempts ?? 1;
    const delay = options.delay ?? 2500;
    const displayProgress = options.displayProgress ?? progress;
    if (!quest.userStatus?.enrolledAt) {
      QL.warn("AUTO_COMPLETE_VIDEO_UNENROLLED", { questId: quest.id, questName: entry.questName });
      return false;
    }
    if (quest.userStatus?.completedAt) {
      return true;
    }
    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        await reportVideoProgress(quest.id, progress);
        setQuestAutoCompleteProgress(quest, displayProgress);
        QL.info("AUTO_COMPLETE_VIDEO_PROGRESS_REPORTED", { questId: quest.id, questName: entry.questName, progress, displayProgress, attempt, attempts });
        return true;
      } catch (error) {
        QL.error("AUTO_COMPLETE_VIDEO_PROGRESS_FAILED", { questId: quest.id, questName: entry.questName, progress, attempt, attempts, error });
        if (attempt < attempts) {
          await sleep2(delay, entry.abortController.signal);
        }
      }
    }
    return false;
  }
  function waitForHeartbeatDispatchResult(questId, timeoutMs) {
    let settled = false;
    let cleanup = () => {
    };
    const promise = new Promise((resolve) => {
      const successEvent = "QUESTS_SEND_HEARTBEAT_SUCCESS";
      const failureEvent = "QUESTS_SEND_HEARTBEAT_FAILURE";
      const timeoutId = setTimeout(() => {
        cleanup();
        resolve({ type: "timeout" });
      }, timeoutMs);
      cleanup = () => {
        if (settled) {
          return;
        }
        settled = true;
        clearTimeout(timeoutId);
        FluxDispatcher.unsubscribe(successEvent, onSuccess);
        FluxDispatcher.unsubscribe(failureEvent, onFailure);
      };
      function onSuccess(data) {
        if (data.questId !== questId) {
          return;
        }
        cleanup();
        resolve({ type: "success", userStatus: data.userStatus ?? null });
      }
      function onFailure(data) {
        if (data.questId !== questId) {
          return;
        }
        cleanup();
        resolve({ type: "failure", error: data.error });
      }
      FluxDispatcher.subscribe(successEvent, onSuccess);
      FluxDispatcher.subscribe(failureEvent, onFailure);
    });
    return { promise, cancel: cleanup };
  }
  function getPlayProgressValue(userStatus, task) {
    return userStatus?.progress?.[task.type]?.value ?? null;
  }
  async function reportPlayQuestProgress(quest, entry, terminal, options = {}) {
    quest = refreshQuest(quest);
    if (!quest.userStatus?.enrolledAt) {
      QL.warn("AUTO_COMPLETE_PLAY_UNENROLLED", { questId: quest.id, questName: entry.questName });
      return { progress: null, completed: false };
    }
    if (quest.userStatus?.completedAt && !terminal) {
      return { progress: getQuestStoredProgress(quest, entry.task), completed: true };
    }
    const attempts = options.attempts ?? 1;
    const delay = options.delay ?? 2500;
    const timeout = options.timeout ?? 1e4;
    const applicationId = options.applicationId ?? entry.task.applications?.[0]?.id;
    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        const dispatchWaiter = waitForHeartbeatDispatchResult(quest.id, timeout);
        try {
          await sendHeartbeat({
            questId: quest.id,
            streamKey: options.streamKey,
            applicationId,
            terminal
          });
        } catch (error) {
          dispatchWaiter.cancel();
          throw error;
        }
        const dispatchResult = await dispatchWaiter.promise;
        if (dispatchResult.type === "failure") {
          QL.error("AUTO_COMPLETE_PLAY_HEARTBEAT_FAILURE", { questId: quest.id, questName: entry.questName, attempt, attempts, error: dispatchResult.error });
        } else if (dispatchResult.type === "timeout") {
          QL.warn("AUTO_COMPLETE_PLAY_HEARTBEAT_TIMEOUT", { questId: quest.id, questName: entry.questName, attempt, attempts, timeout });
        } else {
          const updatedQuest = refreshQuest(quest);
          const progress = getPlayProgressValue(dispatchResult.userStatus, entry.task) ?? getQuestStoredProgress(updatedQuest, entry.task) ?? 0;
          const completed = !!dispatchResult.userStatus?.completedAt || !!updatedQuest.userStatus?.completedAt;
          setQuestAutoCompleteProgress(quest, terminal ? progress : Math.max(progress, entry.progress ?? 0));
          QL.info("AUTO_COMPLETE_PLAY_HEARTBEAT_SENT", { questId: quest.id, questName: entry.questName, progress, target: entry.task.target, terminal });
          return { progress, completed };
        }
      } catch (error) {
        QL.error("AUTO_COMPLETE_PLAY_HEARTBEAT_ERROR", { questId: quest.id, questName: entry.questName, attempt, attempts, error });
      }
      if (attempt < attempts) {
        await sleep2(delay, entry.abortController.signal);
      }
    }
    return { progress: null, completed: false };
  }
  function startRerenderInterval(entry) {
    clearEntryTimers(entry);
    entry.rerenderInterval = setInterval(() => {
      if (!isEntryActive(entry)) {
        clearEntryTimers(entry);
        return;
      }
      pruneIneligibleQueuedAutoCompletes();
      rerenderQuests();
    }, 1e3);
  }
  async function runVideoQuest(quest, entry, target) {
    quest = await waitUntilEnrolled(quest, entry, 6e4, 500) ?? quest;
    if (!isEntryActive(entry) || !quest.userStatus?.enrolledAt) {
      return false;
    }
    const reportTarget = target.raw;
    const completionTarget = target.adjusted;
    const enrolledAt = new Date(quest.userStatus.enrolledAt);
    const initialStoredProgress = getQuestStoredProgress(quest, entry.task) ?? 0;
    const initialProgress = getQuestifySettings().completeVideoQuestsQuicker ? clampFloat(Math.max(1, (Date.now() - enrolledAt.getTime()) / 1e3)) : Math.max(0, initialStoredProgress);
    let displayedProgress = clampFloat(Math.min(completionTarget, initialProgress));
    let reportedProgress = clampFloat(Math.min(reportTarget, initialProgress));
    let maximumPlaybackTimestamp = Math.floor(reportedProgress);
    let nextReportThreshold = 0;
    let hasReportedInitialProgress = reportedProgress <= 0;
    let lastTickAt = performance.now();
    setQuestAutoCompleteProgress(quest, displayedProgress);
    startRerenderInterval(entry);
    const timeRemaining = Math.max(0, completionTarget - displayedProgress);
    const progressToCover = Math.max(0, reportTarget - reportedProgress);
    const speedFactor = timeRemaining > 0 ? progressToCover / timeRemaining : 0;
    QL.info("AUTO_COMPLETE_VIDEO_STARTED", { questId: quest.id, questName: entry.questName, timeRemaining, target });
    if (timeRemaining <= 0) {
      return reportVideoQuestProgress(quest, entry, Math.min(reportTarget, maximumPlaybackTimestamp), { attempts: 3, displayProgress: completionTarget });
    }
    if (reportedProgress > 0) {
      const initialReport = clampFloat(Math.min(reportTarget, reportedProgress));
      const reported = await reportVideoQuestProgress(quest, entry, initialReport, { attempts: 3, displayProgress: displayedProgress });
      if (!reported || !isEntryActive(entry)) {
        return false;
      }
      hasReportedInitialProgress = true;
      nextReportThreshold = clampFloat(initialReport + randomBetween(6, 8));
    }
    while (isEntryActive(entry) && displayedProgress < completionTarget) {
      await sleep2(250, entry.abortController.signal);
      const now = performance.now();
      const elapsedSeconds = clampFloat((now - lastTickAt) / 1e3);
      lastTickAt = now;
      displayedProgress = clampFloat(Math.min(completionTarget, displayedProgress + elapsedSeconds));
      reportedProgress = clampFloat(Math.min(reportTarget, reportedProgress + elapsedSeconds * speedFactor));
      maximumPlaybackTimestamp = Math.max(maximumPlaybackTimestamp, Math.floor(reportedProgress));
      setQuestAutoCompleteProgress(quest, displayedProgress);
      if (hasReportedInitialProgress && reportedProgress >= nextReportThreshold && displayedProgress < completionTarget) {
        const progressToReport = clampFloat(Math.min(reportTarget, nextReportThreshold + randomBetween(0, Math.max(0, reportedProgress - nextReportThreshold))));
        const reported = await reportVideoQuestProgress(quest, entry, progressToReport, { displayProgress: displayedProgress });
        if (!reported) {
          return false;
        }
        nextReportThreshold = clampFloat(progressToReport + randomBetween(6, 8));
      }
    }
    return isEntryActive(entry) && reportVideoQuestProgress(quest, entry, Math.min(reportTarget, maximumPlaybackTimestamp), { attempts: 3, displayProgress: completionTarget });
  }
  async function runPlayQuest(quest, entry, target) {
    quest = await waitUntilEnrolled(quest, entry, 6e4, 500) ?? quest;
    if (!isEntryActive(entry) || !quest.userStatus?.enrolledAt) {
      return false;
    }
    const questTarget = target.adjusted;
    const initialProgress = getQuestStoredProgress(quest, entry.task) ?? 0;
    const maximumHeartbeatDurationMs = 60 * 1e3;
    const heartbeatBufferMs = 1e3;
    setQuestAutoCompleteProgress(quest, initialProgress);
    startRerenderInterval(entry);
    entry.progressInterval = setInterval(() => {
      if (!isEntryActive(entry) || entry.progress == null) {
        return;
      }
      setQuestAutoCompleteProgress(entry.questId, Math.min(questTarget, entry.progress + 1));
    }, 1e3);
    QL.info("AUTO_COMPLETE_PLAY_STARTED", { questId: quest.id, questName: entry.questName, remaining: Math.max(0, questTarget - initialProgress), target });
    let heartbeat = await reportPlayQuestProgress(quest, entry, false, { attempts: 3, delay: 2500 });
    if (heartbeat.progress === null) {
      return false;
    }
    while (isEntryActive(entry)) {
      if (heartbeat.completed || heartbeat.progress >= questTarget) {
        await reportPlayQuestProgress(refreshQuest(quest), entry, true, { attempts: 3, delay: 2500 });
        return true;
      }
      const remainingMs = Math.max(0, (questTarget - heartbeat.progress) * 1e3);
      await sleep2(remainingMs <= maximumHeartbeatDurationMs ? remainingMs + heartbeatBufferMs : maximumHeartbeatDurationMs, entry.abortController.signal);
      heartbeat = await reportPlayQuestProgress(quest, entry, false, { attempts: 3, delay: 2500 });
      if (heartbeat.progress === null) {
        return false;
      }
    }
    return false;
  }
  async function runAchievementQuest(quest, entry, target) {
    const userId = getCurrentUserId();
    const isCurrentSession = createQuestEnrollmentGuard();
    const appId = entry.task.applications?.[0]?.id;
    if (!userId || !appId || !SnowflakeUtils.isProbablyAValidSnowflake(appId)) {
      QL.warn("AUTO_COMPLETE_ACHIEVEMENT_INVALID_IDS", { questId: quest.id });
      return false;
    }
    quest = await waitUntilEnrolled(quest, entry, 6e4, 500) ?? quest;
    if (!isCurrentSession() || !isEntryActive(entry) || !quest.userStatus?.enrolledAt) {
      return false;
    }
    if (!QuestifyNative2?.complete) {
      QL.error("AUTO_COMPLETE_ACHIEVEMENT_NATIVE_MISSING", { questId: quest.id, questName: entry.questName });
      return false;
    }
    const applicationKey = `${userId}:${appId}`;
    while (activeAchievementApplications.has(applicationKey) && isCurrentSession() && isEntryActive(entry)) {
      await sleep2(250, entry.abortController.signal);
    }
    if (!isCurrentSession() || !isEntryActive(entry)) {
      return false;
    }
    quest = refreshQuest(quest);
    if (quest.userStatus?.completedAt) {
      return true;
    }
    activeAchievementApplications.add(applicationKey);
    setQuestAutoCompleteProgress(quest, 0);
    let hadAuthorization = true;
    let authorizationSucceeded = false;
    try {
      hadAuthorization = await getApplicationGrantId(appId) !== null;
      if (!isCurrentSession() || !isEntryActive(entry)) {
        return false;
      }
      const query = new URLSearchParams({ client_id: appId, response_type: "code", scope: "identify applications.entitlements", state: "" });
      const response = await RestAPI.post({ url: `/oauth2/authorize?${query}`, body: { authorize: true } });
      const location2 = response?.body?.location;
      const authCode = location2 ? new URL(location2).searchParams.get("code") : null;
      authorizationSucceeded = !!authCode;
      if (!isCurrentSession() || !isEntryActive(entry)) {
        return false;
      }
      if (!authCode) {
        QL.warn("AUTO_COMPLETE_ACHIEVEMENT_AUTH_CODE_MISSING", { questId: quest.id, questName: entry.questName });
        return false;
      }
      const proxyTicket = await getActivityProxyTicket(appId);
      if (!isCurrentSession() || !isEntryActive(entry)) {
        return false;
      }
      const result = await QuestifyNative2.complete(appId, authCode, target.adjusted, quest.id, proxyTicket);
      if (!isCurrentSession() || !isEntryActive(entry)) {
        return false;
      }
      const success = result.success === true;
      setQuestAutoCompleteProgress(quest, success ? target.adjusted : 0);
      if (!success) {
        QL.error("AUTO_COMPLETE_ACHIEVEMENT_FAILED", { questId: quest.id, questName: entry.questName, appId, submittedProgress: target.adjusted, error: result.error });
      }
      return success;
    } catch {
      QL.error("AUTO_COMPLETE_ACHIEVEMENT_FAILED", { questId: quest.id, questName: entry.questName });
      return false;
    } finally {
      try {
        if (authorizationSucceeded && !hadAuthorization && isCurrentSession()) {
          const grantId = await getApplicationGrantId(appId);
          if (grantId && isCurrentSession()) {
            await RestAPI.del({ url: `/oauth2/tokens/${encodeURIComponent(grantId)}` });
            QL.info("AUTO_COMPLETE_ACHIEVEMENT_DEAUTH_SUCCESS", { questId: quest.id, questName: entry.questName, appId });
          }
        }
      } catch {
        QL.error("AUTO_COMPLETE_ACHIEVEMENT_DEAUTH_FAILED", { questId: quest.id, questName: entry.questName, appId });
      } finally {
        activeAchievementApplications.delete(applicationKey);
      }
    }
  }
  async function runAutoCompleteQuest(quest, entry) {
    const target = getAutoCompleteQuestTarget(entry.task);
    QL.info("AUTO_COMPLETE_RUN_START", {
      questId: quest.id,
      questName: entry.questName,
      kind: entry.kind,
      taskType: entry.task.type,
      target
    });
    switch (entry.kind) {
      case "watch":
        return runVideoQuest(quest, entry, target);
      case "play":
        return runPlayQuest(quest, entry, target);
      case "achievement":
        return runAchievementQuest(quest, entry, target);
    }
  }
  function hasRunningQueuedAutoComplete() {
    return Array.from(activeAutoCompletes.values()).some((entry) => entry.status === "running");
  }
  function hasQueuedAutoComplete() {
    return Array.from(activeAutoCompletes.values()).some(
      (entry) => entry.status === "queued" && isQueuedEntryEligible(entry)
    );
  }
  function clearSequentialStagger() {
    if (sequentialStaggerTimeout !== null) {
      clearTimeout(sequentialStaggerTimeout);
      sequentialStaggerTimeout = null;
    }
    if (sequentialStaggerRerenderInterval !== null) {
      clearInterval(sequentialStaggerRerenderInterval);
      sequentialStaggerRerenderInterval = null;
    }
    sequentialStaggerUntil = null;
  }
  function getRandomSequentialStaggerMs() {
    return Math.floor(minSequentialStaggerMs + Math.random() * (maxSequentialStaggerMs - minSequentialStaggerMs + 1));
  }
  function flushPendingAutoCompleteStagger() {
    if (sequentialStaggerTimeout === null) {
      return;
    }
    clearSequentialStagger();
    runNextQueuedQuest();
    rerenderQuests();
  }
  async function runEntry(quest, entry) {
    entry.status = "running";
    updateResumeState();
    try {
      const completed = await runAutoCompleteQuest(quest, entry);
      if (!isEntryActive(entry)) {
        return;
      }
      if (completed) {
        QL.info("AUTO_COMPLETE_COMPLETED", { questId: entry.questId, questName: entry.questName });
      } else {
        QL.warn("AUTO_COMPLETE_FAILED", { questId: entry.questId, questName: entry.questName });
      }
    } catch (error) {
      if (entry.abortController.signal.aborted) {
        QL.warn("AUTO_COMPLETE_RUN_ABORTED", { questId: entry.questId, questName: entry.questName });
      } else {
        QL.error("AUTO_COMPLETE_RUN_ERROR", { questId: entry.questId, questName: entry.questName, error });
      }
    } finally {
      clearEntryTimers(entry);
      if (activeAutoCompletes.get(entry.questId) !== entry) {
        return;
      }
      activeAutoCompletes.delete(entry.questId);
      resetQuestsToResume(quest);
      updateResumeState();
      validateQuestBadgeCount();
      if (!isSimultaneousAutoCompleteEnabled() && !suppressQueueDrain) {
        runNextQueuedQuest({ stagger: true });
      }
      rerenderQuests();
    }
  }
  function pruneIneligibleQueuedAutoCompletes() {
    let pruned = false;
    for (const entry of Array.from(activeAutoCompletes.values())) {
      if (entry.status !== "queued") {
        continue;
      }
      const quest = QuestStore3.getQuest(entry.questId);
      if (!isQueuedEntryEligible(entry, quest)) {
        activeAutoCompletes.delete(entry.questId);
        if (quest) {
          resetQuestsToResume(quest);
        }
        pruned = true;
      }
    }
    if (pruned) {
      updateResumeState();
      validateQuestBadgeCount();
      if (sequentialStaggerTimeout !== null && !hasQueuedAutoComplete()) {
        clearSequentialStagger();
      }
    }
    return pruned;
  }
  function runNextQueuedQuest(options = {}) {
    if (suppressQueueDrain || isSimultaneousAutoCompleteEnabled() || hasRunningQueuedAutoComplete()) {
      return;
    }
    pruneIneligibleQueuedAutoCompletes();
    const nextEntry = Array.from(activeAutoCompletes.values()).find((entry) => entry.status === "queued");
    if (!nextEntry) {
      clearSequentialStagger();
      return;
    }
    if (sequentialStaggerTimeout !== null) {
      return;
    }
    const nextQuest = QuestStore3.getQuest(nextEntry.questId);
    if (!nextQuest) {
      return;
    }
    if (options.stagger && getQuestifySettings().staggerSequentialAutoCompletes) {
      const delayMs = getRandomSequentialStaggerMs();
      sequentialStaggerUntil = Date.now() + delayMs;
      sequentialStaggerRerenderInterval = setInterval(() => {
        pruneIneligibleQueuedAutoCompletes();
        if (sequentialStaggerTimeout === null || !hasQueuedAutoComplete()) {
          clearSequentialStagger();
          rerenderQuests();
          return;
        }
        rerenderQuests();
      }, 1e3);
      sequentialStaggerTimeout = setTimeout(() => {
        clearSequentialStagger();
        runNextQueuedQuest();
        rerenderQuests();
      }, delayMs);
      QL.info("AUTO_COMPLETE_STAGGER_STARTED", { questId: nextEntry.questId, questName: nextEntry.questName, delayMs });
      rerenderQuests();
      return;
    }
    void runEntry(nextQuest, nextEntry);
  }
  function processQuestForAutoComplete(quest, options = {}) {
    const { force = false, source = "manual", staggerIfIdle = false } = options;
    const questName = normalizeQuestName(quest);
    const existingEntry = activeAutoCompletes.get(quest.id);
    const settings2 = getQuestifySettings();
    if (source === "auto" && (settings2.usedKonamiCode !== true || !settings2.allowChangingDangerousSettings || settings2.autoCompleteQuestsUnpaused === false)) {
      return false;
    }
    if (!isAutoCompleteRuntimeReady(true)) {
      return false;
    }
    if (existingEntry) {
      return true;
    }
    const manualStopKey = `${getCurrentUserId()}:${quest.id}`;
    if (force) {
      manuallyStoppedQuests.delete(manualStopKey);
    } else if (manuallyStoppedQuests.has(manualStopKey)) {
      QL.warn("AUTO_COMPLETE_MANUALLY_STOPPED", { questId: quest.id, questName });
      return false;
    }
    if (source === "auto" && isQuestHidden(quest, getIgnoredQuestIDs())) {
      QL.warn("AUTO_COMPLETE_HIDDEN", { questId: quest.id, questName });
      return false;
    }
    if (quest.userStatus?.completedAt || getQuestStatus(quest, getIgnoredQuestIDs()) !== "UNCLAIMED" /* Unclaimed */) {
      QL.warn("AUTO_COMPLETE_INCOMPATIBLE_STATUS", { questId: quest.id, questName });
      return false;
    }
    const resolvedQuest = resolveAutoCompleteQuest(quest);
    if (!resolvedQuest) {
      QL.warn("AUTO_COMPLETE_INCOMPATIBLE_TASKS", { questId: quest.id, questName });
      return false;
    }
    const entry = createAutoCompleteEntry(quest, resolvedQuest.task, resolvedQuest.kind, source);
    activeAutoCompletes.set(quest.id, entry);
    validateQuestBadgeCount();
    if (isSimultaneousAutoCompleteEnabled()) {
      void runEntry(quest, entry);
    } else {
      updateResumeState();
      runNextQueuedQuest({ stagger: staggerIfIdle });
    }
    QL.info("AUTO_COMPLETE_STARTED", {
      questId: quest.id,
      questName,
      source,
      mode: isSimultaneousAutoCompleteEnabled() ? "simultaneous" : "queue",
      taskType: entry.task.type
    });
    return true;
  }
  function isProcessingQuests() {
    return questProcessingControllers.size > 0;
  }
  function getQuestProcessingBatches() {
    return Array.from(questProcessingControllers, ([controller, batch]) => ({ ...batch, cancelled: controller.signal.aborted }));
  }
  function stopQuestProcessing(source) {
    for (const [controller, batch] of questProcessingControllers) {
      if ((!source || batch.source === source) && !controller.signal.aborted) {
        QL.info("QUEST_PROCESSING_CANCEL_REQUESTED", { ...batch });
        controller.abort();
      }
    }
  }
  function getQuestProcessingAction(quest, { autoComplete, source = "manual" }) {
    const settings2 = getQuestifySettings();
    const ignoredQuestIds = getIgnoredQuestIDs();
    if (settings2.disableQuestsEverything || quest.userStatus?.completedAt || isQuestHidden(quest, ignoredQuestIds) || getQuestStatus(quest, ignoredQuestIds) !== "UNCLAIMED" /* Unclaimed */ || new Date(quest.config.startsAt).getTime() > Date.now() || !quest.userStatus?.enrolledAt && !isQuestEnrollmentCompatible(quest)) {
      return { enroll: false, complete: false };
    }
    if (source === "auto" && (settings2.usedKonamiCode !== true || !settings2.allowChangingDangerousSettings)) {
      return { enroll: false, complete: false };
    }
    const complete = autoComplete && (source === "manual" || settings2.autoCompleteQuests && settings2.autoCompleteQuestsUnpaused !== false) && !activeAutoCompletes.has(quest.id) && (source === "manual" || !manuallyStoppedQuests.has(`${getCurrentUserId()}:${quest.id}`)) && canAutoCompleteQuest(quest);
    const autoEnroll = settings2.autoEnrollQuests && settings2.autoEnrollQuestsUnpaused !== false;
    const enroll = !quest.userStatus?.enrolledAt && (complete || (source === "auto" ? autoEnroll : !autoComplete));
    return { enroll, complete };
  }
  function processQuests(quests, options) {
    const userId = getCurrentUserId();
    const { source = "manual", autoComplete } = options;
    const uniqueQuests = new Map(quests.map((quest) => [quest.id, quest]));
    const context = { batchId: ++nextQuestProcessingBatchId, source, autoComplete, questCount: uniqueQuests.size };
    if (!userId) {
      QL.info("QUEST_PROCESSING_SKIPPED", { ...context, reason: "no_user" });
      return Promise.resolve(0);
    }
    if (questProcessingControllers.size >= maxQuestProcessingBatches) {
      QL.warn("QUEST_PROCESSING_REJECTED", { ...context, reason: "batch_limit", batchCount: questProcessingControllers.size, maxBatches: maxQuestProcessingBatches });
      return Promise.reject(new Error(`Quest processing limit reached (${maxQuestProcessingBatches} batches).`));
    }
    const controller = new AbortController();
    const batch = {
      ...context,
      status: "waiting",
      remainingQuestCount: uniqueQuests.size
    };
    questProcessingControllers.set(controller, batch);
    QL.info("QUEST_PROCESSING_QUEUED", { ...batch, batchCount: questProcessingControllers.size });
    rerenderQuests();
    const processing = questProcessingTail.then(async () => {
      batch.status = "running";
      let processed = 0;
      let startedAutoComplete = hasRunningQueuedAutoComplete() || sequentialStaggerTimeout !== null;
      let enrollmentFailures = 0;
      let stopReason = "finished";
      let loggedCooldownUntil;
      const { signal } = controller;
      const cancelled = () => signal.aborted || getCurrentUserId() !== userId;
      if (!cancelled()) {
        QL.info("QUEST_PROCESSING_STARTED", { ...batch });
      }
      try {
        await new Promise((resolve) => FluxDispatcher.wait(resolve));
        const sortedQuests = Array.from(uniqueQuests.values()).map(refreshQuest).filter((quest) => {
          const action = getQuestProcessingAction(quest, options);
          return action.enroll || action.complete;
        }).sort((a, b) => getQuestExpiryTime(a) - getQuestExpiryTime(b));
        batch.remainingQuestCount = sortedQuests.length;
        quests: for (const queuedQuest of sortedQuests) {
          const questId = queuedQuest.id;
          while (!cancelled()) {
            await sleep2(minBatchEnrollmentDelayMs, signal);
            if (cancelled()) {
              break quests;
            }
            const quest = refreshQuest(queuedQuest);
            const action = getQuestProcessingAction(quest, options);
            if (!action.enroll && !action.complete) {
              break;
            }
            const wasEnrolled = Boolean(quest.userStatus?.enrolledAt);
            const failureKey = `${userId}:${questId}`;
            if (!wasEnrolled) {
              if (failedBatchEnrollments.has(failureKey)) {
                QL.info("QUEST_PROCESSING_QUEST_SKIPPED", { ...context, questId, reason: "previous_enrollment_failure" });
                break;
              }
              const cooldown = getEnrollmentRateLimitRemainingSeconds();
              const blockedUntil = getQuestifySettings().enrollmentRateLimitBlockedUntil?.[userId];
              if (cooldown !== null && blockedUntil !== loggedCooldownUntil) {
                QL.info("QUEST_PROCESSING_COOLDOWN", { ...context, questId, retryAfter: cooldown, blockedUntil, remainingQuestCount: batch.remainingQuestCount });
              }
              loggedCooldownUntil = blockedUntil;
              if (cooldown !== null) {
                await sleep2(Math.min(cooldown * 1e3, 6e4), signal);
                continue;
              }
            }
            const enrollment = await ensureQuestEnrolled(quest);
            if (cancelled()) {
              break quests;
            }
            if (enrollment.type === "rate_limited" && enrollment.retryAfter !== null) {
              continue;
            }
            if (enrollment.type === "previous_in_flight_request" || enrollment.type === "unavailable") {
              QL.info("QUEST_PROCESSING_QUEST_SKIPPED", { ...context, questId, reason: enrollment.type });
              break;
            }
            if (enrollment.type !== "success") {
              enrollmentFailures++;
              QL.warn("QUEST_PROCESSING_ENROLLMENT_FAILED", { ...context, questId, ...enrollment });
              failedBatchEnrollments.add(failureKey);
              if (enrollment.type === "rate_limited" || enrollment.type === "cancelled" || enrollment.status === null) {
                stopReason = enrollment.type === "rate_limited" ? "rate_limit_without_retry" : enrollment.type === "cancelled" ? "enrollment_cancelled" : "unknown_enrollment_error";
                stopQuestProcessing("auto");
                break quests;
              }
              if (enrollmentFailures >= maxBatchNonRateLimitEnrollmentFailures) {
                stopReason = "enrollment_failure_limit";
                stopQuestProcessing("auto");
                break quests;
              }
              break;
            }
            const refreshedQuest = refreshQuest(quest);
            let changed = !wasEnrolled;
            if (getQuestProcessingAction(refreshedQuest, options).complete) {
              const started = processQuestForAutoComplete(refreshedQuest, { force: source === "manual", source, staggerIfIdle: startedAutoComplete });
              if (started) {
                startedAutoComplete = true;
                changed = true;
              }
            }
            if (changed) {
              processed++;
            }
            break;
          }
          if (cancelled()) {
            break;
          }
          batch.remainingQuestCount--;
        }
        return processed;
      } catch (error) {
        if (cancelled()) {
          return processed;
        }
        stopReason = "error";
        QL.error("QUEST_PROCESSING_BATCH_FAILED", { ...context, error });
        stopQuestProcessing("auto");
        throw error;
      } finally {
        if (stopReason === "finished" && cancelled()) {
          stopReason = getCurrentUserId() !== userId ? "account_changed" : "cancelled";
        }
        QL.info("QUEST_PROCESSING_FINISHED", {
          ...context,
          processedQuestCount: processed,
          remainingQuestCount: batch.remainingQuestCount,
          enrollmentFailures,
          reason: stopReason
        });
      }
    }).finally(() => {
      questProcessingControllers.delete(controller);
      if (questProcessingControllers.size === 0) {
        failedBatchEnrollments.clear();
      }
      rerenderQuests();
    });
    questProcessingTail = processing.then(() => {
    }, () => {
    });
    return processing;
  }
  function stopQuestAutoComplete(questOrId, options = {}) {
    const { manual = true, preserveResume = false, terminalHeartbeat = false, userId = getCurrentUserId() } = options;
    const questId = typeof questOrId === "string" ? questOrId : questOrId.id;
    const entry = activeAutoCompletes.get(questId);
    const resumeQuestIds = preserveResume ? getResumeQuestIds() : void 0;
    const automaticQuestIds = preserveResume ? getAutomaticResumeQuestIds() : void 0;
    if (manual && userId) {
      manuallyStoppedQuests.add(`${userId}:${questId}`);
    }
    if (!entry) {
      if (userId) {
        updateResumeState(resumeQuestIds, userId, automaticQuestIds);
      }
      return false;
    }
    clearEntryTimers(entry);
    entry.abortController.abort();
    activeAutoCompletes.delete(questId);
    const quest = typeof questOrId === "string" ? QuestStore3.getQuest(questId) : questOrId;
    if (terminalHeartbeat && userId && userId === getCurrentUserId() && quest && entry.kind === "play" && entry.status === "running") {
      void reportPlayQuestProgress(refreshQuest(quest), entry, true, { attempts: 1 });
    }
    if (userId) {
      if (!preserveResume) {
        resetQuestsToResume(quest, userId);
      }
      updateResumeState(resumeQuestIds, userId, automaticQuestIds);
    }
    if (!suppressQueueDrain) {
      validateQuestBadgeCount();
      if (!isSimultaneousAutoCompleteEnabled()) {
        runNextQueuedQuest();
      }
    }
    QL.info("AUTO_COMPLETE_STOPPED", { questId, manual, preserveResume, terminalHeartbeat });
    return true;
  }
  function stopAllAutoCompletes(options = {}) {
    autoCompleteStartGeneration++;
    clearSequentialStagger();
    stopQuestProcessing();
    const resumeQuestIds = options.preserveResume ? getResumeQuestIds() : void 0;
    const automaticQuestIds = options.preserveResume ? getAutomaticResumeQuestIds() : void 0;
    const userId = options.userId === void 0 ? getCurrentUserId() : options.userId;
    suppressQueueDrain = true;
    try {
      for (const questId of Array.from(activeAutoCompletes.keys())) {
        stopQuestAutoComplete(questId, { ...options, userId });
      }
      if (userId && (!options.preserveResume || resumeQuestIds?.length || !getQuestifySettings().resumeInterruptedQuests)) {
        updateResumeState(resumeQuestIds, userId, automaticQuestIds);
      }
    } finally {
      suppressQueueDrain = false;
    }
    validateQuestBadgeCount();
  }
  function stopAutomaticAutoCompletes() {
    suppressQueueDrain = true;
    try {
      for (const entry of Array.from(activeAutoCompletes.values())) {
        if (entry.source === "auto") {
          stopQuestAutoComplete(entry.questId, { manual: false });
        }
      }
    } finally {
      suppressQueueDrain = false;
    }
    validateQuestBadgeCount();
    runNextQueuedQuest();
  }
  function stopAutoCompletesForRunningGames(gameIds) {
    let stoppedAny = false;
    for (const entry of Array.from(activeAutoCompletes.values())) {
      const quest = QuestStore3.getQuest(entry.questId);
      if (entry.kind === "play" && quest && entry.task.applications?.some(({ id }) => gameIds.includes(id))) {
        stopQuestAutoComplete(quest, { manual: false, preserveResume: false });
        stoppedAny = true;
      }
    }
    if (stoppedAny) {
      rerenderQuests();
    }
    return stoppedAny;
  }
  function resumeInterruptedAutoCompletes() {
    if (!getQuestifySettings().resumeInterruptedQuests) {
      return;
    }
    const userId = getCurrentUserId();
    const resumeState = userId ? getQuestifySettings().resumeQuestIDs[userId] : null;
    if (!userId || !resumeState?.questIDs.length) {
      return;
    }
    if (isResumeStateExpired(resumeState.timestamp)) {
      delete getQuestifySettings().resumeQuestIDs[userId];
      QL.info("AUTO_COMPLETE_RESUME_EXPIRED", { userId, timestamp: resumeState.timestamp, maxAge: resumeExpiryMs });
      return;
    }
    const resumeQuestIds = Array.from(new Set(resumeState.questIDs));
    const resumableQuests = resumeQuestIds.map((questId) => QuestStore3.getQuest(questId)).filter((quest) => quest != null);
    if (resumableQuests.length === 0) {
      updateResumeState();
      return;
    }
    QL.info("AUTO_COMPLETE_RESUME_INTERRUPTED", {
      userId,
      timestamp: resumeState.timestamp,
      questIDs: resumeQuestIds
    });
    const resumedQuestIds = /* @__PURE__ */ new Set();
    for (const quest of resumableQuests) {
      const source = resumeState.automaticQuestIDs?.includes(quest.id) ? "auto" : "resume";
      if (processQuestForAutoComplete(quest, { force: true, source })) {
        resumedQuestIds.add(quest.id);
      }
    }
    updateResumeState();
    const droppedQuestIds = resumeQuestIds.filter((questId) => !resumedQuestIds.has(questId));
    if (droppedQuestIds.length > 0) {
      QL.warn("AUTO_COMPLETE_RESUME_DROPPED_QUESTS", {
        userId,
        questIDs: droppedQuestIds
      });
    }
  }
  function getActiveAutoCompletes() {
    return Array.from(activeAutoCompletes.values()).filter(
      (entry) => entry.status === "running" || isQueuedEntryEligible(entry)
    );
  }

  // vendor/Equicord/src/equicordplugins/questify/settings/ignoredQuests.ts
  function validateQuestBadgeCount() {
    const settings2 = getQuestifySettings();
    const quests = Array.from(QuestStore2.quests.values());
    const ignoredQuestIds = getIgnoredQuestIDs();
    const count = countIncludedUnclaimedQuests(quests, ignoredQuestIds);
    settings2.questButtonBadgeCount = count;
  }
  function getIgnoredQuestIDs() {
    const { ignoredQuestIDs } = getQuestifySettings();
    const ignoredQuestIDsForKey = Array.from(ignoredQuestIDs[ignoredQuestIDsKey] ?? []);
    return ignoredQuestIDsForKey;
  }
  function setIgnoredQuestIDs(questIDs) {
    const { ignoredQuestIDs } = getQuestifySettings();
    const current = ignoredQuestIDs[ignoredQuestIDsKey] ?? [];
    if (current.length === questIDs.length && current.every((id, index) => id === questIDs[index])) {
      return;
    }
    ignoredQuestIDs[ignoredQuestIDsKey] = questIDs;
  }
  function validateIgnoredQuests(qs) {
    if (qs !== void 0 || initialQuestDataFetched) {
      const currentlyIgnoredQuests = getIgnoredQuestIDs();
      const quests = qs ?? Array.from(QuestStore2.quests.values());
      const excludedQuests = Array.from(QuestStore2.excludedQuests.values());
      const validIgnored = Array.from(new Set(currentlyIgnoredQuests.filter((id) => quests.some((quest) => quest.id === id) || excludedQuests.some((quest) => quest.id === id))));
      setIgnoredQuestIDs(validIgnored);
    }
    pruneIneligibleQueuedAutoCompletes();
    validateQuestBadgeCount();
    rerenderQuests();
  }
  function resetIgnoredQuests() {
    setIgnoredQuestIDs([]);
    validateIgnoredQuests();
  }
  function addIgnoredQuest(questId) {
    setIgnoredQuestIDs(Array.from(/* @__PURE__ */ new Set([...getIgnoredQuestIDs(), questId])));
    validateIgnoredQuests();
  }
  function removeIgnoredQuest(questId) {
    setIgnoredQuestIDs(getIgnoredQuestIDs().filter((id) => id !== questId));
    validateIgnoredQuests();
  }
  function questIsIgnored(questId) {
    return getIgnoredQuestIDs().includes(questId);
  }
  function hasIgnorableQuests() {
    const currentlyIgnored = getIgnoredQuestIDs();
    const currentlyIgnoredSet = new Set(currentlyIgnored);
    for (const quest of QuestStore2.quests.values()) {
      if (!currentlyIgnoredSet.has(quest.id) && !isQuestHidden(quest, currentlyIgnored) && getQuestStatus(quest, currentlyIgnored, false) === "UNCLAIMED" /* Unclaimed */) {
        return true;
      }
    }
    return false;
  }
  function ignoreAllQuests() {
    const currentlyIgnored = getIgnoredQuestIDs();
    const ignoredQuests = new Set(currentlyIgnored);
    for (const quest of QuestStore2.quests.values()) {
      if (!ignoredQuests.has(quest.id) && !isQuestHidden(quest, currentlyIgnored) && getQuestStatus(quest, currentlyIgnored, false) === "UNCLAIMED" /* Unclaimed */) {
        ignoredQuests.add(quest.id);
      }
    }
    setIgnoredQuestIDs(Array.from(ignoredQuests));
    validateIgnoredQuests();
  }

  // bridge-stub:@components/settings/tabs/plugins/PluginModal::Equicord/src/equicordplugins/questify/components/settingsModal.tsx
  var settingsModal_default = stub("@components/settings/tabs/plugins/PluginModal");

  // vendor/Equicord/src/equicordplugins/questify/settings/restartTracking.ts
  var restartDirty = false;
  var didAttachRestartListeners = false;
  var restartListenerCleanups = [];
  function getRestartSettingPaths(settings2) {
    return Object.entries(settings2.def).filter(([, definition]) => definition.restartNeeded).map(([key]) => `plugins.${settings2.pluginName}.${key}`);
  }
  function initializeRestartTracking(settings2) {
    if (didAttachRestartListeners) {
      return;
    }
    didAttachRestartListeners = true;
    for (const path of getRestartSettingPaths(settings2)) {
      const markRestartDirty = () => {
        restartDirty = true;
      };
      SettingsStore.addChangeListener(path, markRestartDirty);
      restartListenerCleanups.push(() => SettingsStore.removeChangeListener(path, markRestartDirty));
    }
  }
  function disposeRestartTracking() {
    for (const cleanup of restartListenerCleanups.splice(0)) {
      cleanup();
    }
    didAttachRestartListeners = false;
  }
  function setRestartDirty(dirty) {
    restartDirty = dirty;
  }
  function promptToRestartIfDirty({ onDecline } = {}) {
    if (!restartDirty) {
      return false;
    }
    let didConfirm = false;
    let didDecline = false;
    function declineRestart() {
      if (didConfirm || didDecline) {
        return;
      }
      didDecline = true;
      if (onDecline) {
        setTimeout(onDecline, 0);
      }
    }
    Alerts.show({
      title: "Restart Required",
      body: "A change you've made to Questify's settings requires a restart.",
      confirmText: "Restart",
      cancelText: "Later",
      onConfirm: () => {
        didConfirm = true;
        location.reload();
      },
      onCancel: declineRestart,
      onCloseCallback: declineRestart
    });
    return true;
  }

  // vendor/Equicord/src/equicordplugins/questify/components/settingsModal.tsx
  function openQuestifySettingsModal(plugin) {
    setSettingsModalOpen(true);
    openModal(
      (modalProps) => /* @__PURE__ */ __h(
        settingsModal_default,
        {
          ...modalProps,
          plugin,
          onRestartNeeded: () => {
          }
        }
      ),
      {
        onCloseCallback: () => {
          setSettingsModalOpen(false);
          promptToRestartIfDirty();
        }
      }
    );
  }

  // vendor/Equicord/src/equicordplugins/questify/components/questButton.tsx
  function QuestIcon(height, width, className) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        viewBox: "0 0 24 24",
        height,
        width,
        fill: "none",
        className
      },
      /* @__PURE__ */ __h("path", { fill: "currentColor", d: "M7.5 21.7a8.95 8.95 0 0 1 9 0 1 1 0 0 0 1-1.73c-.6-.35-1.24-.64-1.9-.87.54-.3 1.05-.65 1.52-1.07a3.98 3.98 0 0 0 5.49-1.8.77.77 0 0 0-.24-.95 3.98 3.98 0 0 0-2.02-.76A4 4 0 0 0 23 10.47a.76.76 0 0 0-.71-.71 4.06 4.06 0 0 0-1.6.22 3.99 3.99 0 0 0 .54-5.35.77.77 0 0 0-.95-.24c-.75.36-1.37.95-1.77 1.67V6a4 4 0 0 0-4.9-3.9.77.77 0 0 0-.6.72 4 4 0 0 0 3.7 4.17c.89 1.3 1.3 2.95 1.3 4.51 0 3.66-2.75 6.5-6 6.5s-6-2.84-6-6.5c0-1.56.41-3.21 1.3-4.51A4 4 0 0 0 11 2.82a.77.77 0 0 0-.6-.72 4.01 4.01 0 0 0-4.9 3.96A4.02 4.02 0 0 0 3.73 4.4a.77.77 0 0 0-.95.24 3.98 3.98 0 0 0 .55 5.35 4 4 0 0 0-1.6-.22.76.76 0 0 0-.72.71l-.01.28a4 4 0 0 0 2.65 3.77c-.75.06-1.45.33-2.02.76-.3.22-.4.62-.24.95a4 4 0 0 0 5.49 1.8c.47.42.98.78 1.53 1.07-.67.23-1.3.52-1.91.87a1 1 0 1 0 1 1.73Z" })
    );
  }
  function QuestButtonIcon() {
    return /* @__PURE__ */ __h("div", { style: { pointerEvents: "none", display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" } }, QuestIcon(26, 26));
  }
  function QuestButtonView({ id, className, badgeProps, hasUnread, selected, visible, onPress }) {
    if (!visible) {
      return null;
    }
    return /* @__PURE__ */ __h(
      ServerListItem,
      {
        id,
        className,
        icon: QuestButtonIcon,
        nudgeOnClick: true,
        tooltip: "Quests",
        selected,
        unread: hasUnread,
        badge: badgeProps,
        onClick: onPress,
        onMouseDown: onPress,
        onContextMenu: onPress
      }
    );
  }
  function showQuestButton(displayMode, badgeCount, isOnQuestsPage) {
    return displayMode !== "never" && (displayMode === "always" || badgeCount > 0 || isOnQuestsPage);
  }
  function disguiseHomeButton(pathname) {
    const buttonSettings = useQuestifySettings(["questButtonDisplay", "questButtonBadgeCount", "isOnQuestsPage"]);
    if (!showQuestButton(buttonSettings.questButtonDisplay, buttonSettings.questButtonBadgeCount, buttonSettings.isOnQuestsPage)) {
      return false;
    }
    return pathname === QUEST_PAGE;
  }
  function resolveQuestButtonAction(event, leftAction, middleAction, rightAction) {
    if (event.button === middleClick) {
      return middleAction;
    }
    if (event.button === rightClick) {
      return rightAction;
    }
    if (event.button === leftClick) {
      return leftAction;
    }
    return null;
  }
  function getQuestButtonBadgeProps(badgeCount, indicatorMode, badgeColor) {
    const resolvedColor = badgeColor === null ? null : decimalToRGB(badgeColor);
    return {
      count: indicatorMode === "badge" || indicatorMode === "both" ? badgeCount : 0,
      ...resolvedColor ? { color: `rgb(${resolvedColor.r}, ${resolvedColor.g}, ${resolvedColor.b})` } : {},
      ...resolvedColor ? { textColor: isDarkish(resolvedColor) ? "white" : "black" } : {}
    };
  }
  function QuestButtonContextMenu({ dummy = false }) {
    useQuestRerender();
    const settings2 = useQuestifySettings([
      "autoCompleteQuestCombinations",
      "hiddenQuestCombinations",
      "hiddenQuestStatuses",
      "hiddenQuestTerms",
      "hideNonAutoCompletableQuests",
      "ignoredQuestIDs",
      "usedKonamiCode",
      "allowChangingDangerousSettings",
      "autoEnrollQuests",
      "autoCompleteQuests",
      "autoEnrollQuestsUnpaused",
      "autoCompleteQuestsUnpaused"
    ]);
    const navId = q(dummy ? "dummy-quest-button-context-menu" : "quest-button-context-menu");
    const markAllIgnoredDisabled = dummy || !hasIgnorableQuests();
    const resetIgnoredDisabled = dummy || getIgnoredQuestIDs().length <= 0;
    const noneAutoCompletable = getQueueableAutoCompleteQuests().length <= 0;
    const queueAllQuestsVisible = !isSimultaneousAutoCompleteEnabled() && !noneAutoCompletable;
    const enrollmentRateLimited = isQuestEnrollmentRateLimited();
    const queueAllQuestsInProgress = isProcessingQuests();
    const queueAllQuestsDisabled = dummy || queueAllQuestsInProgress || enrollmentRateLimited;
    const labelSuffix = dummy ? "" : queueAllQuestsInProgress ? " (In-Progress)" : enrollmentRateLimited ? " (Rate-Limited)" : "";
    const clearQueueVisible = queueAllQuestsInProgress || getActiveAutoCompletes().length > 0;
    const automationControlsVisible = settings2.usedKonamiCode === true && settings2.allowChangingDangerousSettings;
    const fetchQuestsDisabled = dummy;
    return /* @__PURE__ */ __h(
      Menu.Menu,
      {
        navId,
        onClose: ContextMenuApi.closeContextMenu,
        "aria-label": "Quest Button Menu"
      },
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: q(`${navId}-mark-all-ignored`),
          label: "Mark All Ignored",
          action: ignoreAllQuests,
          disabled: markAllIgnoredDisabled
        }
      ),
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: q(`${navId}-reset-ignored-list`),
          label: "Reset Ignored List",
          action: resetIgnoredQuests,
          disabled: resetIgnoredDisabled
        }
      ),
      queueAllQuestsVisible && /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: q(`${navId}-queue-all-quests`),
          label: "Queue All Quests" + labelSuffix,
          action: () => {
            const queueAllPromise = processQuests(getQueueableAutoCompleteQuests(), { autoComplete: true });
            rerenderQuests();
            void queueAllPromise.catch((error) => {
              QL.error("QUEST_PROCESSING_FAILED", { error });
            }).finally(() => {
              rerenderQuests();
            });
          },
          disabled: queueAllQuestsDisabled
        }
      ),
      clearQueueVisible && /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: q(`${navId}-clear-queue`),
          label: "Clear Quest Queue",
          action: () => {
            stopAllAutoCompletes({
              manual: true,
              preserveResume: false,
              terminalHeartbeat: true
            });
            rerenderQuests();
          },
          disabled: dummy
        }
      ),
      automationControlsVisible && settings2.autoEnrollQuests && /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: q(`${navId}-pause-auto-enrollment`),
          label: settings2.autoEnrollQuestsUnpaused === false ? "Unpause Auto-Enrollment" : "Pause Auto-Enrollment",
          dontCloseOnAction: true,
          action: () => {
            settings2.autoEnrollQuestsUnpaused = settings2.autoEnrollQuestsUnpaused === false;
            rerenderQuests();
          },
          disabled: dummy
        }
      ),
      automationControlsVisible && settings2.autoCompleteQuests && /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: q(`${navId}-pause-auto-processing`),
          label: settings2.autoCompleteQuestsUnpaused === false ? "Unpause Auto-Processing" : "Pause Auto-Processing",
          dontCloseOnAction: true,
          action: () => {
            settings2.autoCompleteQuestsUnpaused = settings2.autoCompleteQuestsUnpaused === false;
            rerenderQuests();
          },
          disabled: dummy
        }
      ),
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: q(`${navId}-fetch-quests`),
          label: "Fetch Quests",
          action: () => {
            void fetchAndAlertQuests("MANUAL_FETCH");
          },
          disabled: fetchQuestsDisabled
        }
      )
    );
  }
  function QuestButton() {
    const {
      isOnQuestsPage,
      questButtonBadgeColor,
      questButtonDisplay,
      questButtonBadgeCount,
      questButtonLeftClickAction,
      questButtonMiddleClickAction,
      questButtonRightClickAction,
      questButtonIndicator
    } = useQuestifySettings([
      "isOnQuestsPage",
      "questButtonBadgeColor",
      "questButtonDisplay",
      "questButtonBadgeCount",
      "questButtonLeftClickAction",
      "questButtonMiddleClickAction",
      "questButtonRightClickAction",
      "questButtonIndicator"
    ]);
    const staleData = !initialQuestDataFetched;
    const badgeColor = questButtonBadgeColor;
    const badgeCount = staleData ? 0 : questButtonBadgeCount;
    const onQuestsPage = staleData ? false : isOnQuestsPage;
    const displayMode = questButtonDisplay;
    const leftClickAction = questButtonLeftClickAction;
    const middleClickAction = questButtonMiddleClickAction;
    const rightClickAction = questButtonRightClickAction;
    const indicatorMode = questButtonIndicator;
    const lowerBadgeProps = getQuestButtonBadgeProps(badgeCount, indicatorMode, badgeColor);
    const hasUnread = indicatorMode === "pill" || indicatorMode === "both";
    const isVisible = showQuestButton(displayMode, badgeCount, onQuestsPage);
    function handlePress(event) {
      if (event.type === "mousedown" && event.button !== middleClick) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const action = resolveQuestButtonAction(
        event,
        leftClickAction,
        middleClickAction,
        rightClickAction
      );
      if (action === "open-quests") {
        NavigationRouter.transitionTo(QUEST_PAGE);
        return;
      }
      if (action === "plugin-settings") {
        openQuestifySettingsModal(plugins.Questify);
        return;
      }
      if (action === "context-menu") {
        ContextMenuApi.openContextMenu(event, () => /* @__PURE__ */ __h(QuestButtonContextMenu, null));
      }
    }
    return /* @__PURE__ */ __h(
      QuestButtonView,
      {
        id: q("quest-button"),
        className: q("quest-button-container"),
        selected: onQuestsPage,
        visible: isVisible,
        hasUnread: badgeCount > 0 && hasUnread,
        badgeProps: lowerBadgeProps,
        onPress: handlePress
      }
    );
  }
  function DummyQuestButton({
    badgeColor,
    leftClickAction,
    middleClickAction,
    rightClickAction,
    showBadge,
    showPill,
    visible
  }) {
    const badgeCount = showBadge ? 3 : 0;
    const indicatorMode = showBadge ? showPill ? "both" : "badge" : showPill ? "pill" : "none";
    const lowerBadgeProps = getQuestButtonBadgeProps(badgeCount, indicatorMode, badgeColor);
    const [dummySelected, setDummySelected] = useState2(false);
    function handlePress(event) {
      if (event.type === "mousedown" && event.button !== middleClick) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const action = resolveQuestButtonAction(
        event,
        leftClickAction,
        middleClickAction,
        rightClickAction
      );
      if (action === "open-quests") {
        setDummySelected(!dummySelected);
        return;
      }
      if (action === "context-menu") {
        ContextMenuApi.openContextMenu(event, () => /* @__PURE__ */ __h(QuestButtonContextMenu, { dummy: true }));
      }
    }
    return /* @__PURE__ */ __h(
      QuestButtonView,
      {
        id: q("dummy-quest-button"),
        className: q("dummy-quest-button-container", "quest-button-container"),
        selected: dummySelected,
        visible,
        hasUnread: showPill,
        badgeProps: lowerBadgeProps,
        onPress: handlePress
      }
    );
  }

  // shims/utils-clipboard.js
  var copyToClipboard = async (text) => {
    P2.ui.copy(String(text));
  };

  // vendor/Equicord/src/equicordplugins/questify/components/questTileContextMenu.tsx
  function QuestTileContextMenu(children, props, isClaimedMenu = false) {
    const quest = props.quest && refreshQuest(props.quest);
    if (!quest) {
      return;
    }
    const isIgnored = questIsIgnored(quest.id);
    const isEnrolled = Boolean(quest.userStatus?.enrolledAt);
    const isAutoCompleting = getQuestAutoCompleteEntry(quest) != null;
    const canStartAutoComplete = !isClaimedMenu && canAutoCompleteQuest(quest);
    const canEnroll = !isClaimedMenu && !isEnrolled && !quest.userStatus?.completedAt && getQuestStatus(quest, []) === "UNCLAIMED" /* Unclaimed */ && isQuestEnrollmentCompatible(quest);
    const canLaunchActivity = getQuestActivityApplicationId(quest) !== null && (isEnrolled || canEnroll);
    children.unshift(/* @__PURE__ */ __h(Menu.MenuGroup, null, canLaunchActivity && /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: q("launch-activity"),
        label: "Launch Activity",
        action: async () => {
          await enrollAndLaunchQuestActivity(quest);
          rerenderQuests();
        }
      }
    ), canEnroll && /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: q("enroll-in-quest"),
        label: "Enroll in Quest",
        action: async () => {
          if ((await ensureQuestEnrolled(quest)).type === "success") {
            rerenderQuests();
          }
        }
      }
    ), isAutoCompleting ? /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: q("stop-auto-complete"),
        label: "Stop Auto-Complete",
        action: () => {
          stopQuestAutoComplete(quest, {
            manual: true,
            preserveResume: false,
            terminalHeartbeat: true
          });
          rerenderQuests();
        }
      }
    ) : canStartAutoComplete ? /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: q("start-auto-complete"),
        label: "Start Auto-Complete",
        action: async () => {
          if (await enrollAndStartQuestAutoComplete(quest)) {
            rerenderQuests();
          }
        }
      }
    ) : null, !isClaimedMenu && (!isIgnored ? /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: q("ignore-quest"),
        label: "Mark as Ignored",
        action: () => addIgnoredQuest(quest.id)
      }
    ) : /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: q("unignore-quest"),
        label: "Unmark as Ignored",
        action: () => removeIgnoredQuest(quest.id)
      }
    )), /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: q("copy-quest-id"),
        label: "Copy Quest ID",
        action: () => copyToClipboard(quest.id)
      }
    )));
  }

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/settings/automation.ts
  var QuestStore7 = stub("@webpack/common.QuestStore");

  // vendor/Equicord/src/equicordplugins/questify/settings/automation.ts
  var automationSettingKeys = ["usedKonamiCode", "autoEnrollQuests", "autoCompleteQuests", "autoEnrollQuestsUnpaused", "autoCompleteQuestsUnpaused", "allowChangingDangerousSettings", "disableQuestsEverything"];
  var automationStartDelayMs = 1e4;
  var automationActive = false;
  var automationStartTimeout = null;
  function processAutomaticQuests(quests) {
    const settings2 = getQuestifySettings();
    const autoEnroll = settings2.autoEnrollQuests && settings2.autoEnrollQuestsUnpaused !== false;
    const autoComplete = settings2.autoCompleteQuests && settings2.autoCompleteQuestsUnpaused !== false;
    if (!automationActive || automationStartTimeout !== null || settings2.usedKonamiCode !== true || settings2.disableQuestsEverything || !settings2.allowChangingDangerousSettings || !autoEnroll && !autoComplete) {
      return;
    }
    void processQuests(quests, { autoComplete, source: "auto" }).catch((error) => {
      QL.error("AUTOMATIC_QUEST_PROCESSING_FAILED", { error });
    });
  }
  function cancelAutomaticQuestStart() {
    if (automationStartTimeout !== null) {
      clearTimeout(automationStartTimeout);
      automationStartTimeout = null;
      QL.info("QUEST_AUTOMATION_DEBOUNCE_CANCELLED");
    }
  }
  function onAutomationSettingsChanged() {
    stopQuestProcessing("auto");
    cancelAutomaticQuestStart();
    startAutoFetchingQuests(true);
    const settings2 = getQuestifySettings();
    const autoEnroll = settings2.autoEnrollQuests && settings2.autoEnrollQuestsUnpaused !== false;
    const autoComplete = settings2.autoCompleteQuests && settings2.autoCompleteQuestsUnpaused !== false;
    if (settings2.usedKonamiCode !== true || !settings2.allowChangingDangerousSettings || settings2.autoCompleteQuestsUnpaused === false) {
      stopAutomaticAutoCompletes();
    }
    if (!automationActive || settings2.usedKonamiCode !== true || settings2.disableQuestsEverything || !settings2.allowChangingDangerousSettings || !autoEnroll && !autoComplete) {
      return;
    }
    automationStartTimeout = setTimeout(() => {
      automationStartTimeout = null;
      if (initialQuestDataFetched) {
        processAutomaticQuests(Array.from(QuestStore7.quests.values()));
      }
    }, automationStartDelayMs);
    QL.info("QUEST_AUTOMATION_DEBOUNCE_STARTED", { delayMs: automationStartDelayMs, autoEnroll, autoComplete });
  }
  function initializeQuestAutomation() {
    if (automationActive) {
      return;
    }
    automationActive = true;
    for (const key of automationSettingKeys) {
      SettingsStore.addChangeListener(`plugins.Questify.${key}`, onAutomationSettingsChanged);
    }
  }
  function disposeQuestAutomation() {
    automationActive = false;
    cancelAutomaticQuestStart();
    stopQuestProcessing("auto");
    for (const key of automationSettingKeys) {
      SettingsStore.removeChangeListener(`plugins.Questify.${key}`, onAutomationSettingsChanged);
    }
  }

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/settings/notices.tsx
  var Modal = stub("@webpack/common.Modal");

  // vendor/Equicord/src/equicordplugins/questify/settings/dangerous.ts
  function resetDangerousSettings() {
    const settings2 = getQuestifySettings();
    settings2.allowChangingDangerousSettings = defaultAllowChangingDangerousSettings;
    settings2.autoEnrollQuests = defaultAutoEnrollQuests;
    settings2.autoCompleteQuests = defaultAutoCompleteQuests;
    settings2.staggerSequentialAutoCompletes = defaultStaggerSequentialAutoCompletes;
    settings2.autoCompleteQuestsSimultaneously = defaultAutoCompleteQuestsSimultaneously;
    settings2.completeVideoQuestsQuicker = defaultCompleteVideoQuestsQuicker;
    settings2.hideNonAutoCompletableQuests = defaultHideNonAutoCompletableQuests;
    settings2.makeMobileVideoQuestsDesktopCompatible = defaultMakeMobileVideoQuestsDesktopCompatible;
    settings2.preventVideoQuestsPausing = defaultPreventVideoQuestsPausing;
    settings2.resumeInterruptedQuests = defaultResumeInterruptedQuests;
    settings2.autoCompleteQuestCombinations = Array.from(defaultAutoCompleteQuestCombinations);
    validateIgnoredQuests();
  }

  // vendor/Equicord/src/equicordplugins/questify/settings/notices.tsx
  var QuestifyModal = Modal;
  var oneTimeNotices = [
    {
      id: "quest-ban-warning-2026-08-07",
      title: "Questify Notice - August 7th, 2026",
      renderBody: () => /* @__PURE__ */ __h("div", { className: "questify-startup-notice-body" }, /* @__PURE__ */ __h("p", null, "Discord has implemented a Quest Ban system which will temporarily or permanently limit your access to completing Quests and claiming their rewards if you are found to be completing them through unofficial means. Modifying the completion of Quests is against their ", /* @__PURE__ */ __h("a", { href: "https://discord.com/safety/platform-manipulation-policy-explainer", target: "_blank", rel: "noreferrer" }, "Terms of Service"), "."), /* @__PURE__ */ __h("br", null), /* @__PURE__ */ __h("p", null, "The punishment appears limited to loss of access to Quests and their rewards, but Discord may escalate at any time."), /* @__PURE__ */ __h("br", null), /* @__PURE__ */ __h("p", null, "Due to the various methods Discord uses to track users, there's no way to realistically evade detection. If you proceed, understand that Discord likely will detect it at some point.")),
      condition: () => {
        const settings2 = getQuestifySettings();
        return settings2.enabled && settings2.allowChangingDangerousSettings;
      },
      autoAcknowledgeCondition: () => !getQuestifySettings().allowChangingDangerousSettings,
      actions: [
        {
          text: "Keep Using Dangerous Questify Settings",
          variant: "critical-primary"
        },
        {
          text: "Disable Dangerous Questify Settings",
          variant: "primary",
          run: resetDangerousSettings,
          promptForRestart: true
        }
      ]
    },
    {
      id: "quest-ban-warning-2026-08-26",
      title: "Questify Notice - August 26th, 2026",
      dismissable: false,
      renderBody: () => /* @__PURE__ */ __h("div", { className: "questify-startup-notice-body" }, /* @__PURE__ */ __h("p", null, "Discord has begun punishing users of scripts and plugins that modify the completion of Quests. Modifying the completion of Quests is against their ", /* @__PURE__ */ __h("a", { href: "https://discord.com/safety/platform-manipulation-policy-explainer", target: "_blank", rel: "noreferrer" }, "Terms of Service"), "."), /* @__PURE__ */ __h("br", null), /* @__PURE__ */ __h("p", null, "The punishment consists of a temporary or permanent loss of access to Quests and their rewards. ", /* @__PURE__ */ __h("strong", null, "The punishment also consists of an account standing violation which lasts 2 years per violation.")), /* @__PURE__ */ __h("br", null), /* @__PURE__ */ __h("p", null, "Due to the various methods Discord uses to track users, there's no way to realistically evade detection. If you proceed, understand that Discord likely will detect your use at some point.")),
      condition: () => {
        const settings2 = getQuestifySettings();
        return settings2.enabled && settings2.allowChangingDangerousSettings;
      },
      autoAcknowledgeCondition: () => !getQuestifySettings().allowChangingDangerousSettings,
      actions: [
        {
          text: "Keep Using Dangerous Questify Settings",
          variant: "critical-primary",
          disabledFor: 10,
          confirmation: {
            text: "Are You Sure?",
            variant: "critical-secondary",
            disabledFor: 5
          }
        },
        {
          text: "Disable Dangerous Questify Settings",
          variant: "primary",
          run: resetDangerousSettings,
          promptForRestart: true
        }
      ]
    }
  ];
  function acknowledgeNotice(id) {
    const settings2 = getQuestifySettings();
    settings2.acknowledgedNotices = {
      ...settings2.acknowledgedNotices,
      [id]: true
    };
  }
  function runNoticeAction(notice, action, onClose) {
    acknowledgeNotice(notice.id);
    action.run?.();
    onClose();
    setTimeout(() => {
      if (!action.promptForRestart || !promptToRestartIfDirty({ onDecline: showPendingQuestifyNotice })) {
        showPendingQuestifyNotice();
      }
    }, 0);
  }
  function getRemainingSeconds({ startedAt, step }, now) {
    const disabledFor = Math.max(0, step.disabledFor ?? 0);
    return Math.max(0, Math.ceil((startedAt + disabledFor * 1e3 - now) / 1e3));
  }
  function isNoticeDismissable(notice) {
    return notice.dismissable ?? true;
  }
  function OneTimeNoticeModal({ notice, ...modalProps }) {
    const [actionStates, setActionStates] = useState2(() => {
      const startedAt = Date.now();
      return notice.actions.map((step) => ({ step, startedAt }));
    });
    const [now, setNow] = useState2(Date.now);
    const remainingSeconds = actionStates.map((actionState) => getRemainingSeconds(actionState, now));
    const isCountingDown = remainingSeconds.some((seconds) => seconds > 0);
    useEffect2(() => {
      if (!isCountingDown) return;
      const timeout = setTimeout(() => setNow(Date.now()), 250);
      return () => clearTimeout(timeout);
    }, [actionStates, isCountingDown, now]);
    function handleActionClick(actionIndex) {
      const { confirmation } = actionStates[actionIndex].step;
      if (confirmation) {
        const startedAt = Date.now();
        setActionStates((currentStates) => currentStates.map((actionState, index) => index === actionIndex ? { step: confirmation, startedAt } : actionState));
        setNow(startedAt);
        return;
      }
      runNoticeAction(notice, notice.actions[actionIndex], modalProps.onClose);
    }
    return /* @__PURE__ */ __h(
      QuestifyModal,
      {
        ...modalProps,
        dismissable: isNoticeDismissable(notice),
        role: "alertdialog",
        size: "lg",
        title: notice.title,
        actions: actionStates.map(({ step }, actionIndex) => ({
          text: remainingSeconds[actionIndex] > 0 ? `${step.text} (${remainingSeconds[actionIndex]})` : step.text,
          variant: step.variant ?? "primary",
          disabled: remainingSeconds[actionIndex] > 0,
          onClick: () => handleActionClick(actionIndex)
        }))
      },
      notice.renderBody()
    );
  }
  function showPendingQuestifyNotice() {
    for (const notice of oneTimeNotices) {
      if (getQuestifySettings().acknowledgedNotices[notice.id]) {
        continue;
      }
      if (!notice.condition()) {
        if (notice.autoAcknowledgeCondition?.()) {
          acknowledgeNotice(notice.id);
        }
        continue;
      }
      const modalOptions = {
        dismissable: isNoticeDismissable(notice)
      };
      openModal((modalProps) => /* @__PURE__ */ __h(OneTimeNoticeModal, { ...modalProps, notice }), modalOptions);
      return;
    }
  }

  // bridge-shim:@api/Settings::Equicord/src/equicordplugins/questify/settings/store.ts
  var PlainSettings3 = stub("@api/Settings.PlainSettings");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/questify/settings/store.ts
  var store_default = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Card::Equicord/src/equicordplugins/questify/components/shared.tsx
  var shared_default = stub("@components/Card");
  var Card = stub("@components/Card.Card");

  // bridge-stub:@components/Heading::Equicord/src/equicordplugins/questify/components/shared.tsx
  var shared_default2 = stub("@components/Heading");
  var Heading = stub("@components/Heading.Heading");

  // bridge-stub:@components/Paragraph::Equicord/src/equicordplugins/questify/components/shared.tsx
  var shared_default3 = stub("@components/Paragraph");
  var Paragraph = stub("@components/Paragraph.Paragraph");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/components/shared.tsx
  var ColorPicker = stub("@webpack/common.ColorPicker");

  // vendor/Equicord/src/equicordplugins/questify/settings/search.ts
  var searchQuery = "";
  var listeners2 = /* @__PURE__ */ new Set();
  var registeredTerms = /* @__PURE__ */ new Map();
  var emptyComponentPriorities = /* @__PURE__ */ new Map();
  function notifyListeners() {
    listeners2.forEach((listener) => listener());
  }
  function subscribe2(listener) {
    listeners2.add(listener);
    return () => listeners2.delete(listener);
  }
  function getSearchQuery() {
    return searchQuery;
  }
  function setSettingsSearchQuery(query) {
    if (query === searchQuery) return;
    searchQuery = query;
    notifyListeners();
  }
  function useSettingsSearchQuery() {
    return React.useSyncExternalStore(subscribe2, getSearchQuery);
  }
  function collectSettingsSearchTerms(node, componentPriorities = emptyComponentPriorities, priority = 4 /* Text */) {
    if (typeof node === "string" || typeof node === "number") {
      return [{ text: String(node), priority }];
    }
    if (Array.isArray(node)) {
      return node.flatMap((child) => collectSettingsSearchTerms(child, componentPriorities, priority));
    }
    if (!React.isValidElement(node)) {
      return [];
    }
    const { children, label, text, description, tooltip, options } = node.props;
    const childPriority = componentPriorities.get(node.type) ?? priority;
    return [
      ...collectSettingsSearchTerms(children, componentPriorities, childPriority),
      ...collectSettingsSearchTerms(label, componentPriorities, 3 /* Label */),
      ...collectSettingsSearchTerms(text, componentPriorities, 3 /* Label */),
      ...collectSettingsSearchTerms(description, componentPriorities, 4 /* Text */),
      ...collectSettingsSearchTerms(tooltip?.text, componentPriorities, 5 /* Tooltip */),
      ...(options ?? []).flatMap((option) => [
        ...collectSettingsSearchTerms(option.label, componentPriorities, 6 /* Option */),
        ...collectSettingsSearchTerms(option.description, componentPriorities, 7 /* OptionDescription */)
      ])
    ];
  }
  function normalizeSearchText(text) {
    return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "");
  }
  function isOneEditAway(query, word) {
    if (Math.abs(query.length - word.length) > 1) return false;
    let queryIndex = 0;
    let wordIndex = 0;
    let edits = 0;
    while (queryIndex < query.length && wordIndex < word.length) {
      if (query[queryIndex] === word[wordIndex]) {
        queryIndex++;
        wordIndex++;
        continue;
      }
      if (edits++ > 0) return false;
      if (query.length === word.length) {
        const transposed = query[queryIndex] === word[wordIndex + 1] && query[queryIndex + 1] === word[wordIndex];
        queryIndex += transposed ? 2 : 1;
        wordIndex += transposed ? 2 : 1;
      } else if (query.length < word.length) {
        wordIndex++;
      } else {
        queryIndex++;
      }
    }
    return edits + query.length - queryIndex + word.length - wordIndex <= 1;
  }
  function getWordMatchQuality(queryWord, text) {
    if (text.includes(queryWord)) return 0;
    if (queryWord.length < 5) return null;
    return text.split(/\s+/).some((word) => isOneEditAway(queryWord, word)) ? 1 : null;
  }
  function getSettingsSearchMatchScore(query, terms) {
    const queryWords = normalizeSearchText(query).split(/\s+/).filter(Boolean);
    if (queryWords.length === 0) return 0;
    const normalizedTerms = terms.map((term) => ({ ...term, text: normalizeSearchText(term.text) }));
    let bestScore = null;
    for (const term of normalizedTerms) {
      const qualities = queryWords.map((word) => getWordMatchQuality(word, term.text));
      if (qualities.some((quality) => quality === null)) continue;
      const penalty = Math.min(3, qualities.reduce((total, quality) => total + (quality ?? 0), 0));
      const score = term.priority * 4 + penalty;
      bestScore = bestScore === null ? score : Math.min(bestScore, score);
    }
    if (bestScore !== null) return bestScore;
    return queryWords.every((word) => normalizedTerms.some((term) => getWordMatchQuality(word, term.text) !== null)) ? (7 /* OptionDescription */ + 1) * 4 : null;
  }
  function matchesSettingsSearch(query, terms) {
    return getSettingsSearchMatchScore(query, terms) !== null;
  }
  function registerSettingsSearchTerms(id, terms) {
    registeredTerms.set(id, terms);
    notifyListeners();
    return () => {
      registeredTerms.delete(id);
      notifyListeners();
    };
  }
  function getMatchingCardCount() {
    return Array.from(registeredTerms.values()).filter((terms) => matchesSettingsSearch(searchQuery, terms)).length;
  }
  function useSettingsSearchMatchCount() {
    return React.useSyncExternalStore(subscribe2, getMatchingCardCount);
  }

  // vendor/Equicord/src/equicordplugins/questify/components/shared.tsx
  var searchComponentPriorities = /* @__PURE__ */ new Map([
    [SettingsHeader, 0 /* Title */],
    [SettingsDescription, 1 /* Description */],
    [SettingsSubheader, 2 /* Subheading */],
    [SettingsParagraph, 4 /* Text */]
  ]);
  function SettingsCard({ children }) {
    const query = useSettingsSearchQuery();
    const id = React.useId();
    const terms = React.useMemo(() => collectSettingsSearchTerms(children, searchComponentPriorities), [children]);
    const score = getSettingsSearchMatchScore(query, terms);
    const hidden = score === null;
    React.useEffect(() => registerSettingsSearchTerms(id, terms), [id, terms]);
    return /* @__PURE__ */ __h(Card, { variant: "primary", className: q("setting"), hidden, style: { display: hidden ? "none" : void 0, order: query.trim() ? score ?? 0 : void 0 } }, children);
  }
  function SettingsHeader({ children }) {
    return /* @__PURE__ */ __h(Heading, { className: q("setting-header") }, children);
  }
  function SettingsSubheader({ children, className }) {
    return /* @__PURE__ */ __h(Heading, { className: q("setting-subheader", className) }, children);
  }
  function SettingsDescription({ children }) {
    return /* @__PURE__ */ __h(Paragraph, { className: q("setting-description") }, children);
  }
  function SettingsParagraph({ children, className }) {
    return /* @__PURE__ */ __h(Paragraph, { className: q("setting-paragraph", className) }, children);
  }
  function withDimmedClass(className, dimmed) {
    if (!dimmed) return className;
    return [
      ...Array.isArray(className) ? className : [className],
      "dimmed-settings-item"
    ].filter((c) => c !== void 0);
  }
  function SettingsNotice({ children, className }) {
    return /* @__PURE__ */ __h(Paragraph, { className: q("notice-card", className) }, children);
  }
  function SettingsRow({ children, className }) {
    return /* @__PURE__ */ __h("div", { className: q("settings-row", className) }, children);
  }
  function SettingsRowItem({
    children,
    className,
    width = "fill"
  }) {
    return /* @__PURE__ */ __h("div", { className: q(
      "settings-row-item",
      width === "content" ? "settings-row-item-content" : void 0,
      className
    ) }, children);
  }
  var ManaSelect = findComponentByCodeLazy('"data-mana-component":"select"');
  function SettingsSelect({
    label,
    className,
    labelClassName,
    selectClassName,
    tooltip,
    ...props
  }) {
    const selectElement = /* @__PURE__ */ __h("div", { className: q("settings-select", className) }, /* @__PURE__ */ __h(SettingsParagraph, { className: withDimmedClass(labelClassName, !!props.disabled) }, label), /* @__PURE__ */ __h("div", { className: q(selectClassName) }, /* @__PURE__ */ __h(ManaSelect, { ...props })));
    if (tooltip) {
      return /* @__PURE__ */ __h(SettingsTooltip, { text: tooltip.text, position: tooltip.position, wider: tooltip.wider }, selectElement);
    }
    return selectElement;
  }
  var ManaComboSelect = findComponentByCodeLazy("showChevronButton:!0");
  function SettingsComboSelect({
    label,
    className,
    labelClassName,
    selectClassName,
    tooltip,
    ...props
  }) {
    const labelElement = /* @__PURE__ */ __h(SettingsParagraph, { className: withDimmedClass(labelClassName, !!props.disabled) }, label);
    return /* @__PURE__ */ __h("div", { className: q("settings-select", className) }, tooltip ? /* @__PURE__ */ __h(SettingsTooltip, { text: tooltip.text, position: tooltip.position, wider: tooltip.wider }, labelElement) : labelElement, /* @__PURE__ */ __h("div", { className: q(selectClassName) }, /* @__PURE__ */ __h(ManaComboSelect, { ...props })));
  }
  function SettingsTextInput({
    label,
    value,
    onChange,
    onBlur,
    onKeyDown,
    placeholder,
    disabled,
    className,
    labelClassName,
    inputClassName,
    maxLength = null,
    tooltip
  }) {
    const inputElement = /* @__PURE__ */ __h("div", { className: q("settings-text-input", className) }, /* @__PURE__ */ __h(SettingsParagraph, { className: withDimmedClass(labelClassName, !!disabled) }, label), /* @__PURE__ */ __h("div", { className: q("settings-text-input-control", inputClassName) }, /* @__PURE__ */ __h(
      TextInput,
      {
        value,
        onChange,
        onBlur,
        onKeyDown,
        placeholder,
        disabled,
        maxLength
      }
    )));
    if (tooltip) {
      return /* @__PURE__ */ __h(SettingsTooltip, { text: tooltip.text, position: tooltip.position, wider: tooltip.wider }, inputElement);
    }
    return inputElement;
  }
  function ColorPickerWithOnClose(props) {
    const LiveColorPicker = ColorPicker;
    return /* @__PURE__ */ __h(LiveColorPicker, { ...props });
  }
  function SettingsColorPicker({
    className,
    label,
    labelClassName,
    ...props
  }) {
    return /* @__PURE__ */ __h(__Frag, null, label != null && /* @__PURE__ */ __h(SettingsParagraph, { className: withDimmedClass(labelClassName, !!props.disabled) }, label), /* @__PURE__ */ __h("div", { className: q("settings-color-picker", className) }, /* @__PURE__ */ __h(ColorPickerWithOnClose, { ...props })));
  }
  function SettingsSlider({
    className,
    disabled,
    label,
    labelClassName,
    maxValue = 100,
    minValue = 0,
    onChange,
    sliderClassName,
    value
  }) {
    return /* @__PURE__ */ __h("div", { className: q("settings-slider", className) }, /* @__PURE__ */ __h(SettingsParagraph, { className: withDimmedClass(labelClassName, !!disabled) }, label), /* @__PURE__ */ __h("div", { className: q("settings-slider-control-container") }, /* @__PURE__ */ __h(
      Slider,
      {
        minValue,
        maxValue,
        initialValue: value,
        onValueChange: onChange,
        className: q("settings-slider-control", sliderClassName),
        disabled
      }
    )));
  }
  var SwitchWithLabel = findComponentByCodeLazy("switchIconsEnabled:", ".hasIcon?");
  function SettingsSubtleSwitch(props) {
    const switchElement = /* @__PURE__ */ __h("div", { className: q(
      "setting-subtle-switch",
      props.topSpacing ? `margin-top-${props.topSpacing}` : void 0,
      props.bottomSpacing ? `margin-bottom-${props.bottomSpacing}` : void 0,
      withDimmedClass(props.className, !!props.disabled)
    ) }, /* @__PURE__ */ __h(SwitchWithLabel, { ...props }));
    if (props.tooltip) {
      return /* @__PURE__ */ __h(SettingsTooltip, { text: props.tooltip.text, "aria-label": props.tooltip.text, position: props.tooltip.position }, switchElement);
    }
    return switchElement;
  }
  var ManaTooltip = findComponentByCodeLazy("VoidTooltip cannot find DOM node");
  function SettingsTooltip({
    children,
    position,
    text,
    wider,
    className
  }) {
    return /* @__PURE__ */ __h("div", { className: q("settings-tooltip-wrapper", className) }, /* @__PURE__ */ __h(
      ManaTooltip,
      {
        text,
        position,
        color: "brand",
        tooltipStyle: { maxWidth: wider ? "602px" : "350px" },
        tooltipClassName: q("settings-tooltip"),
        tooltipPointerClassName: q("settings-tooltip-pointer"),
        tooltipContentClassName: q("settings-tooltip-content"),
        delay: 50
      },
      (tooltipProps) => /* @__PURE__ */ __h("div", { ...tooltipProps }, children)
    ));
  }
  var ManaButton = findComponentByCodeLazy('"data-mana-component":"button"');

  // vendor/Equicord/src/equicordplugins/questify/components/questButtonSettings.tsx
  var questButtonDisplayOptions = [
    { label: "Always", value: "always" },
    { label: "Unclaimed", value: "unclaimed" },
    { label: "Never", value: "never" }
  ];
  var questButtonIndicatorOptions = [
    { label: "Pill", value: "pill" },
    { label: "Badge", value: "badge" },
    { label: "Both", value: "both" },
    { label: "None", value: "none" }
  ];
  var questButtonClickOptions = [
    { label: "Open Quests", value: "open-quests" },
    { label: "Context Menu", value: "context-menu" },
    { label: "Plugin Settings", value: "plugin-settings" },
    { label: "Nothing", value: "nothing" }
  ];
  function toManaOptions(options) {
    return options.map(({ label, value }) => ({
      id: String(value),
      label,
      value: String(value)
    }));
  }
  var questButtonDisplayManaOptions = toManaOptions(questButtonDisplayOptions);
  var questButtonIndicatorManaOptions = toManaOptions(questButtonIndicatorOptions);
  var questButtonClickManaOptions = toManaOptions(questButtonClickOptions);
  function QuestButtonSetting() {
    const questButton = useQuestifySettings([
      "disableQuestsEverything",
      "questButtonDisplay",
      "questButtonIndicator",
      "questButtonBadgeCount",
      "questButtonBadgeColor",
      "questButtonLeftClickAction",
      "questButtonMiddleClickAction",
      "questButtonRightClickAction"
    ]);
    const disabled = questButton.disableQuestsEverything;
    function updateQuestButtonDisplay(value) {
      if (typeof value !== "string") return;
      getQuestifySettings().questButtonDisplay = value;
      startAutoFetchingQuests(true);
    }
    function updateQuestButtonIndicator(value) {
      if (typeof value !== "string") return;
      getQuestifySettings().questButtonIndicator = value;
      startAutoFetchingQuests(true);
    }
    function updateQuestButtonAction(key, value) {
      if (typeof value !== "string") return;
      getQuestifySettings()[key] = value;
    }
    function updateBadgeColor(value) {
      getQuestifySettings().questButtonBadgeColor = value;
    }
    return /* @__PURE__ */ __h(SettingsCard, null, /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(SettingsHeader, null, " Quest Button "), /* @__PURE__ */ __h(SettingsDescription, null, " Show a Quest Button in the server list with an optional indicator for unclaimed and unignored Quests. ")), enabledOnStartup && /* @__PURE__ */ __h(SettingsRowItem, { width: "content" }, /* @__PURE__ */ __h(
      DummyQuestButton,
      {
        badgeColor: questButton.questButtonBadgeColor,
        leftClickAction: questButton.questButtonLeftClickAction,
        middleClickAction: questButton.questButtonMiddleClickAction,
        rightClickAction: questButton.questButtonRightClickAction,
        showBadge: canShowBadge(questButton.questButtonIndicator),
        showPill: canShowPill(questButton.questButtonIndicator),
        visible: canShowButton(questButton.questButtonDisplay)
      }
    ))), /* @__PURE__ */ __h(SettingsSubheader, { className: "no-top-margin" }, " Button Behavior "), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Left Click Action:",
        options: questButtonClickManaOptions,
        value: questButton.questButtonLeftClickAction,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        onSelectionChange: (value) => updateQuestButtonAction("questButtonLeftClickAction", value)
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Middle Click Action:",
        options: questButtonClickManaOptions,
        value: questButton.questButtonMiddleClickAction,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        onSelectionChange: (value) => updateQuestButtonAction("questButtonMiddleClickAction", value)
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Right Click Action:",
        options: questButtonClickManaOptions,
        value: questButton.questButtonRightClickAction,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        onSelectionChange: (value) => updateQuestButtonAction("questButtonRightClickAction", value)
      }
    ))), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Button Visibility:",
        options: questButtonDisplayManaOptions,
        value: questButton.questButtonDisplay,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        onSelectionChange: updateQuestButtonDisplay,
        tooltip: {
          position: "top",
          text: "Always shows the Quest Button whenever this feature is enabled.\n\nUnclaimed only shows it while you have relevant unclaimed Quest rewards.\n\nNever hides the Quest Button."
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Unclaimed Indicator:",
        options: questButtonIndicatorManaOptions,
        value: questButton.questButtonIndicator,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        onSelectionChange: updateQuestButtonIndicator,
        tooltip: {
          position: "top",
          text: "Pill shows Discord's unread-style marker beside the Quest Button.\n\nBadge shows the number of relevant unclaimed Quest rewards.\n\nBoth shows the pill and badge together.\n\nNone hides unclaimed indicators."
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsColorPicker,
      {
        label: "Badge Color:",
        className: "quest-button-color-picker",
        color: questButton.questButtonBadgeColor,
        disabled,
        onChange: updateBadgeColor,
        showEyeDropper: true
      }
    ))));
  }

  // vendor/Equicord/src/equicordplugins/questify/components/questCombinationSelect.ts
  var REWARD_PREFIX = "reward:";
  var TASK_PREFIX = "task:";
  function orderCombinationKeys(keySet, taskTypes) {
    const ordered = [];
    for (const rewardType of allQuestRewardTypes) {
      for (const taskType of taskTypes) {
        const key = getQuestCombinationKey(rewardType, taskType);
        if (keySet.has(key)) {
          ordered.push(key);
        }
      }
    }
    for (const taskType of taskTypes) {
      for (const rewardType of allQuestRewardTypes) {
        const key = getTaskFirstCombinationKey(taskType, rewardType);
        if (keySet.has(key)) {
          ordered.push(key);
        }
      }
    }
    return ordered;
  }
  function expandOptionValueToKeys(token, taskTypes, taskTypeSet) {
    if (token.startsWith(REWARD_PREFIX)) {
      const rewardType = Number(token.slice(REWARD_PREFIX.length));
      return allQuestRewardTypes.includes(rewardType) ? taskTypes.map((taskType) => getQuestCombinationKey(rewardType, taskType)) : [];
    }
    if (token.startsWith(TASK_PREFIX)) {
      const taskType = token.slice(TASK_PREFIX.length);
      return taskTypeSet.has(taskType) ? allQuestRewardTypes.map((rewardType) => getTaskFirstCombinationKey(taskType, rewardType)) : [];
    }
    const parsed = parseQuestCombinationKey(token);
    return parsed && taskTypeSet.has(parsed.taskType) ? [token] : [];
  }
  function matchQuestCombinationOptions(options, rawQuery) {
    const tokens = rawQuery.trim().toLowerCase().split(/[\s/]+/).filter(Boolean);
    if (tokens.length === 0) {
      return options;
    }
    const comboOptions = options;
    const matchesTokens = (text) => tokens.every((token) => text.toLowerCase().includes(token));
    const results = [];
    const addedIds = /* @__PURE__ */ new Set();
    function pushOption(option) {
      if (addedIds.has(option.id)) {
        return;
      }
      addedIds.add(option.id);
      results.push(option);
    }
    for (const option of comboOptions) {
      if (option.optionKind === "reward-header" && matchesTokens(option.label)) {
        pushOption(option);
        for (const child of comboOptions) {
          if (child.optionKind === "reward-pair" && child.rewardType === option.rewardType) {
            pushOption(child);
          }
        }
      }
    }
    for (const option of comboOptions) {
      if (option.optionKind === "task-header" && matchesTokens(option.label)) {
        pushOption(option);
        for (const child of comboOptions) {
          if (child.optionKind === "task-pair" && child.taskType === option.taskType) {
            pushOption(child);
          }
        }
      }
    }
    const firstToken = tokens[0];
    const matchingPairs = comboOptions.filter(
      (option) => (option.optionKind === "reward-pair" || option.optionKind === "task-pair") && !addedIds.has(option.id) && matchesTokens(option.label)
    );
    for (const option of matchingPairs) {
      if (option.primaryLabel.toLowerCase().includes(firstToken)) {
        pushOption(option);
      }
    }
    for (const option of matchingPairs) {
      pushOption(option);
    }
    return results;
  }
  function useQuestCombinationSelectProps({
    value,
    onChange,
    taskTypes
  }) {
    const taskTypeSet = useMemo2(() => new Set(taskTypes), [taskTypes]);
    const valueKey = Array.isArray(value) ? value.join("|") : "";
    const { selectedKeySet, preservedHiddenKeys } = useMemo2(() => {
      const nextSet = /* @__PURE__ */ new Set();
      const hidden = [];
      const seenHidden = /* @__PURE__ */ new Set();
      if (valueKey) {
        for (const rawKey of valueKey.split("|")) {
          const key = rawKey;
          const parsed = parseQuestCombinationKey(key);
          if (!parsed) {
            continue;
          }
          if (taskTypeSet.has(parsed.taskType)) {
            nextSet.add(key);
          } else if (!seenHidden.has(key)) {
            seenHidden.add(key);
            hidden.push(key);
          }
        }
      }
      return { selectedKeySet: nextSet, preservedHiddenKeys: hidden };
    }, [valueKey, taskTypeSet]);
    const displayValues = useMemo2(() => {
      const values = [];
      if (taskTypes.length > 0) {
        for (const rewardType of allQuestRewardTypes) {
          const rewardKeys = taskTypes.map((taskType) => getQuestCombinationKey(rewardType, taskType));
          if (rewardKeys.every((key) => selectedKeySet.has(key))) {
            values.push(`${REWARD_PREFIX}${rewardType}`);
          } else {
            for (const key of rewardKeys) {
              if (selectedKeySet.has(key)) {
                values.push(key);
              }
            }
          }
        }
      }
      for (const taskType of taskTypes) {
        const taskKeys = allQuestRewardTypes.map((rewardType) => getTaskFirstCombinationKey(taskType, rewardType));
        if (taskKeys.every((key) => selectedKeySet.has(key))) {
          values.push(`${TASK_PREFIX}${taskType}`);
        } else {
          for (const key of taskKeys) {
            if (selectedKeySet.has(key)) {
              values.push(key);
            }
          }
        }
      }
      return values;
    }, [taskTypes, selectedKeySet]);
    const options = useMemo2(() => {
      const nextOptions = [];
      for (const rewardType of allQuestRewardTypes) {
        const rewardLabel = questRewardTypeLabels[rewardType];
        nextOptions.push({
          id: `${REWARD_PREFIX}${rewardType}`,
          value: `${REWARD_PREFIX}${rewardType}`,
          label: rewardLabel,
          primaryLabel: rewardLabel,
          optionKind: "reward-header",
          rewardType
        });
        for (const taskType of taskTypes) {
          const key = getQuestCombinationKey(rewardType, taskType);
          nextOptions.push({
            id: key,
            value: key,
            label: `${rewardLabel} / ${questTaskTypeLabels[taskType]}`,
            primaryLabel: rewardLabel,
            optionKind: "reward-pair",
            rewardType,
            taskType
          });
        }
      }
      for (const taskType of taskTypes) {
        const taskLabel = questTaskTypeLabels[taskType];
        nextOptions.push({
          id: `${TASK_PREFIX}${taskType}`,
          value: `${TASK_PREFIX}${taskType}`,
          label: taskLabel,
          primaryLabel: taskLabel,
          optionKind: "task-header",
          taskType
        });
        for (const rewardType of allQuestRewardTypes) {
          const key = getTaskFirstCombinationKey(taskType, rewardType);
          nextOptions.push({
            id: key,
            value: key,
            label: `${taskLabel} / ${questRewardTypeLabels[rewardType]}`,
            primaryLabel: taskLabel,
            optionKind: "task-pair",
            rewardType,
            taskType
          });
        }
      }
      return nextOptions;
    }, [taskTypes]);
    const handleSelectionChange = useCallback2((rawNext) => {
      const nextValues = Array.isArray(rawNext) ? rawNext : rawNext ? [rawNext] : [];
      if (nextValues.length === 0) {
        onChange([...preservedHiddenKeys]);
        return;
      }
      const prevSet = new Set(displayValues);
      const nextSet = new Set(nextValues);
      const added = nextValues.filter((token) => !prevSet.has(token));
      const removed = displayValues.filter((token) => !nextSet.has(token));
      const nextKeys = new Set(selectedKeySet);
      if (added.length === 1 && removed.length === 0) {
        const targetKeys = expandOptionValueToKeys(added[0], taskTypes, taskTypeSet);
        if (targetKeys.length > 0) {
          if (targetKeys.every((key) => nextKeys.has(key))) {
            targetKeys.forEach((key) => nextKeys.delete(key));
          } else {
            targetKeys.forEach((key) => nextKeys.add(key));
          }
        }
      } else if (removed.length === 1 && added.length === 0) {
        expandOptionValueToKeys(removed[0], taskTypes, taskTypeSet).forEach((key) => nextKeys.delete(key));
      } else {
        nextKeys.clear();
        for (const token of nextValues) {
          expandOptionValueToKeys(token, taskTypes, taskTypeSet).forEach((key) => nextKeys.add(key));
        }
      }
      onChange([...orderCombinationKeys(nextKeys, taskTypes), ...preservedHiddenKeys]);
    }, [displayValues, onChange, preservedHiddenKeys, selectedKeySet, taskTypes, taskTypeSet]);
    return {
      options,
      value: displayValues,
      onSelectionChange: handleSelectionChange,
      customMatchSorter: matchQuestCombinationOptions,
      selectionMode: "multiple",
      clearable: true,
      wrapTags: true,
      closeOnSelect: false
    };
  }

  // vendor/Equicord/src/equicordplugins/questify/components/questFeaturesSetting.tsx
  var disableFeatureOptions = [
    {
      key: "disableSponsoredBanner",
      label: "Sponsored Banner"
    },
    {
      key: "disableFriendsListPromo",
      label: "Friends List Promo"
    },
    {
      key: "disableMembersListPromo",
      label: "Members List Promo"
    },
    {
      key: "disableAccountPanelPromo",
      label: "Account Panel Promo"
    },
    {
      key: "disableAccountPanelQuestProgress",
      label: "Account Panel Progress"
    },
    {
      key: "disableOrbsAndQuestsBadges",
      label: "Quest & Orbs Badges"
    }
  ];
  var disableManaOptions = disableFeatureOptions.map(({ key, label }) => ({
    id: key,
    label,
    value: key
  }));
  function QuestFeaturesSetting() {
    const questFeatures = useQuestifySettings([
      "disableQuestsEverything",
      "disableSponsoredBanner",
      "disableFriendsListPromo",
      "disableMembersListPromo",
      "disableAccountPanelPromo",
      "disableAccountPanelQuestProgress",
      "disableOrbsAndQuestsBadges",
      "resumeInterruptedQuests",
      "allowChangingDangerousSettings",
      "makeMobileVideoQuestsDesktopCompatible",
      "usedKonamiCode",
      "autoEnrollQuests",
      "autoCompleteQuests",
      "staggerSequentialAutoCompletes",
      "autoCompleteQuestsSimultaneously",
      "autoCompleteQuestCombinations",
      "completeVideoQuestsQuicker",
      "preventVideoQuestsPausing",
      "hideNonAutoCompletableQuests"
    ]);
    const compatibleAutoCompleteTaskTypes = useMemo2(() => autoCompleteQuestTaskTypes.filter(isAutoCompleteCompatible), []);
    const selectedDisableValues = disableFeatureOptions.filter(({ key }) => questFeatures[key]).map(({ key }) => key);
    function updateDisableValue(value) {
      const selectedKeys = new Set(Array.isArray(value) ? value : value ? [value] : []);
      for (const { key } of disableFeatureOptions) {
        getQuestifySettings()[key] = selectedKeys.has(key);
      }
    }
    function confirmDangerousSettingChange(body, onConfirm) {
      Alerts.show({
        title: "Are you sure?",
        body,
        confirmText: "Continue",
        confirmVariant: "critical-primary",
        cancelText: "Cancel",
        onConfirm
      });
    }
    const updateAutoCompleteQuestCombinations = useCallback2((combinations) => {
      getQuestifySettings().autoCompleteQuestCombinations = combinations;
      validateIgnoredQuests();
    }, []);
    const autoCompleteComboProps = useQuestCombinationSelectProps({ value: questFeatures.autoCompleteQuestCombinations, onChange: updateAutoCompleteQuestCombinations, taskTypes: compatibleAutoCompleteTaskTypes });
    function updateDisableEverything(checked) {
      function setDisableEverything() {
        getQuestifySettings().disableQuestsEverything = checked;
      }
      if (checked) {
        confirmDangerousSettingChange(
          "This will completely disable Quest functionality.",
          () => {
            resetDangerousSettings();
            setDisableEverything();
          }
        );
      } else {
        setDisableEverything();
      }
    }
    function updateDangerousAccess(checked) {
      function setDangerousAccess() {
        getQuestifySettings().allowChangingDangerousSettings = checked;
      }
      if (checked) {
        confirmDangerousSettingChange(
          "This will allow changing dangerous settings.",
          setDangerousAccess
        );
      } else {
        resetDangerousSettings();
        setDangerousAccess();
      }
    }
    function updateModifyValue(key, checked) {
      getQuestifySettings()[key] = checked;
      if (key === "hideNonAutoCompletableQuests" || key === "makeMobileVideoQuestsDesktopCompatible") {
        validateIgnoredQuests();
      } else if (key === "staggerSequentialAutoCompletes" && !checked) {
        flushPendingAutoCompleteStagger();
      }
    }
    return /* @__PURE__ */ __h(SettingsCard, null, /* @__PURE__ */ __h(SettingsHeader, null, " Quest Features "), /* @__PURE__ */ __h(SettingsDescription, null, " Modify how Quests behave to enhance or remove functionality. "), /* @__PURE__ */ __h(SettingsSubheader, null, " Disable Features "), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        checked: questFeatures.disableQuestsEverything,
        label: "Completely disable Quest functionality:",
        onChange: updateDisableEverything,
        bottomSpacing: "10",
        tooltip: {
          position: "top",
          text: "This will disable all plugin enhancements, hide the Quests page and Quest elements across Discord, and prevent Discord from fetching Quest data. This will not affect the shop as Orbs are too intrinsically tied to it as a secondary currency."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Disable specific features:",
        wrapTags: true,
        options: disableManaOptions,
        value: selectedDisableValues,
        closeOnSelect: false,
        maxOptionsVisible: 7,
        selectionMode: "multiple",
        disabled: questFeatures.disableQuestsEverything,
        onSelectionChange: updateDisableValue,
        tooltip: {
          position: "top",
          text: `Sponsored Banner is a paid-for Quest banner at the top of the Quests page.

Friends List Promo is a card that displays on the "Active Now" section of your Friends List while a user you share a server with is playing a game with an active Quest.

Members List Promo is an icon that displays on members in a server's Members List while they are playing a game with an active Quest.

Account Panel Promo is a paid-for Quest promotion that appears above your user account panel.

Account Panel Progress is the active or completed Quest progress shown above your user account panel.

Quest & Orbs Badges are badges on user profiles for when someone has completed at least one Quest or bought the Orbs badge respectively.`
        }
      }
    ), /* @__PURE__ */ __h(SettingsSubheader, null, " Modify Features "), /* @__PURE__ */ __h(SettingsNotice, { className: ["notice-card-red", questFeatures.disableQuestsEverything ? "dimmed-settings-item" : void 0, questFeatures.allowChangingDangerousSettings ? void 0 : "notice-card-solo", "no-bottom-margin"].filter((c) => c !== void 0) }, /* @__PURE__ */ __h(SettingsParagraph, null, "Discord is known to punish users of scripts or plugins that modify the completion of Quests. Modifying the completion of Quests is against Discord's ", /* @__PURE__ */ __h("a", { href: "https://discord.com/safety/platform-manipulation-policy-explainer", target: "_blank", rel: "noreferrer" }, "Terms of Service"), "."), /* @__PURE__ */ __h("br", null), /* @__PURE__ */ __h(SettingsParagraph, null, "The punishment consists of a temporary or permanent loss of access to Quests and their rewards. ", /* @__PURE__ */ __h("strong", null, "The punishment also consists of an account standing violation which lasts 2 years per violation.")), /* @__PURE__ */ __h("br", null), /* @__PURE__ */ __h(SettingsParagraph, null, "Due to the various methods Discord uses to track users, there's no way to realistically evade detection. If you proceed, understand that Discord likely will detect your use at some point."), /* @__PURE__ */ __h("br", null), /* @__PURE__ */ __h(SettingsParagraph, null, "Use the following toggle to access potentially dangerous settings at your own risk."), /* @__PURE__ */ __h("div", { className: q("settings-button", "allow-dangerous-button") }, /* @__PURE__ */ __h(
      ManaButton,
      {
        text: questFeatures.allowChangingDangerousSettings ? "Reset and disallow changing dangerous settings..." : "Allow changing dangerous settings...",
        variant: questFeatures.allowChangingDangerousSettings ? "critical-secondary" : "critical-primary",
        fullWidth: true,
        disabled: questFeatures.disableQuestsEverything,
        onClick: () => updateDangerousAccess(!questFeatures.allowChangingDangerousSettings),
        size: "sm"
      }
    )), /* @__PURE__ */ __h("div", { style: { display: questFeatures.allowChangingDangerousSettings ? void 0 : "none" } }, /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.hideNonAutoCompletableQuests,
        label: "Hide Non Auto-Completable Quests:",
        onChange: (checked) => updateModifyValue("hideNonAutoCompletableQuests", checked),
        topSpacing: "10",
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "Hide incomplete Quests with an unclaimed or ignored status when no reward and task combination is supported on this platform and enabled in the auto-complete dropdown. Claimed, expired, completed, queued, auto-completing, and in-progress Quests are exempt. Use the Status Order Hidden options to hide those Quests."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.completeVideoQuestsQuicker,
        label: "Accelerate Video Quest auto-completion:",
        onChange: (checked) => updateModifyValue("completeVideoQuestsQuicker", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "Discord allows Video Quests to be completed once 24 seconds less than the duration of the video has passed since you enrolled into the Quest.\n\nThis means that if a Video Quest is 24 seconds or less, or if you enroll in a Video Quest and return later to complete it, it can be completed immediately.\n\nThis setting will only apply to auto-completing Video Quests and relies on the auto-complete setting below. Manually completing Video Quests will still require waiting the full duration and is not dependent on enrollment time."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.preventVideoQuestsPausing,
        label: "Prevent Video Quests from pausing when losing focus:",
        onChange: (checked) => updateModifyValue("preventVideoQuestsPausing", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "Discord forces you to be tabbed into the client for Video Quests to play their video.\n\nThis setting prevents the video from pausing and allows completion to progress as normal.\n\nThis setting applies only to manually completing Video Quests."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.makeMobileVideoQuestsDesktopCompatible,
        label: "Make some mobile-only Video Quests completable on desktop:",
        onChange: (checked) => updateModifyValue("makeMobileVideoQuestsDesktopCompatible", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "Some mobile-only Video Quests can be enrolled in on desktop, but still must be completed on mobile. This setting will allow those to be completed on desktop.\n\nSome mobile-only Video Quests are only enrollable on mobile. For this setting to affect those, you must enroll in those Quests on your mobile device before returning to desktop and refreshing your Quests.\n\nThis setting, when enabled independently, applies only to manually completing Video Quests. Auto-completing mobile Video Quests from desktop relies on the auto-complete setting below, and will implicitly enable this setting as well."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.staggerSequentialAutoCompletes,
        label: "Stagger sequentially auto-completing Quests with 5s-3m delays:",
        onChange: (checked) => updateModifyValue("staggerSequentialAutoCompletes", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "Waits a random delay between 5 seconds and 3 minutes after a Quest finishes before starting the next queued Quest.\n\nThis setting applies only to sequential auto-completion and has no effect when simultaneous completion is enabled below."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.autoCompleteQuestsSimultaneously,
        label: "Simultaneously auto-complete Quests rather than sequentially:",
        onChange: (checked) => updateModifyValue("autoCompleteQuestsSimultaneously", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "By default, attempting to auto-complete multiple Quests will queue them to be completed in order.\n\nThis setting will alternatively allow all auto-complete Quests to run at the same time.\n\nThis setting will only apply to auto-completing Quests and relies on the auto-complete setting below."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.resumeInterruptedQuests,
        label: "Resume interrupted auto-completions after a reload or restart:",
        onChange: (checked) => updateModifyValue("resumeInterruptedQuests", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "This setting will automatically resume any interrupted auto-completions caused by reloads or restarts, including requeuing Quests which had yet to start auto-completing but had been queued."
        }
      }
    ), questFeatures.usedKonamiCode === true && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.autoCompleteQuests,
        label: "Automatically process compatible Quests for auto-completion:",
        onChange: (checked) => updateModifyValue("autoCompleteQuests", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "Complete eligible, visible, unclaimed, unignored, and unexpired Quests that are detected while Discord is running. Only supported reward and task combinations enabled below are included.\n\nAutomatically enrolls in compatible Quests before queuing them for auto-completion. Waits for known rate-limit cooldowns. Stops on unknown errors, rate limits without a retry delay, or repeated enrollment failures."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        checked: questFeatures.autoEnrollQuests,
        label: "Automatically enroll in compatible Quests.",
        onChange: (checked) => updateModifyValue("autoEnrollQuests", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "Enroll in eligible, visible, unclaimed, unignored, and unexpired Quests that are detected while Discord is running.\n\nEnrolls in Quests without queuing them for auto-completion. Waits for known rate-limit cooldowns. Stops on unknown errors, rate limits without a retry delay, or repeated enrollment failures."
        }
      }
    )), /* @__PURE__ */ __h(
      SettingsComboSelect,
      {
        label: "Automatically complete Quests with these reward and task combinations:",
        maxOptionsVisible: 7,
        placeholder: "Search reward and task combinations...",
        disabled: questFeatures.disableQuestsEverything || !questFeatures.allowChangingDangerousSettings,
        ...autoCompleteComboProps,
        tooltip: {
          position: "top",
          wider: true,
          text: "Watch Video on Mobile Quests will only work on mobile Quests which are enrollable on desktop. If a Quest is locked to enrollment on mobile, you must first enroll in it on your mobile device before returning to desktop and refreshing your Quests.\n\nAll video related Quests usually send a stack trace with the progress reports. This means Discord would know exactly which functions were called, and can therefore verify that their own functions initiated the progress. Questify erases this stack trace, but the absence of it will be just as telling as its presence.\n\nPlay on Desktop, Play on PlayStation, Play on Xbox, Play Activity, and Achievement in Activity Quests are only available on official desktop clients due to a limitation imposed by Discord. 3rd party clients such as web extensions, Vesktop, Equibop, and others, do not support auto-completing these Quest types.\n\nAll game related Quests usually send a game fingerprint with the heartbeat reports. This means Discord can use data from tens of thousands of users to determine whether other users are likely using a real game or are emulating the executable. There is no reasonable method to spoof this value, so Questify leaves it blank, but the absence of it will be just as telling as poorly spoofing the value.\n\nSelected reward and task combinations apply to both manually queued and automatically started Quests. Auto-completion starts from Quest buttons on the Quests page or automatic processing. Quests are completed in the order they were queued, unless simultaneous completion is enabled above.\n\nAuto-completing Quests is the riskiest dangerous setting available. Enable it at your own risk."
        }
      }
    ))));
  }

  // bridge-stub:@api/AudioPlayer::Equicord/src/equicordplugins/questify/components/questNotificationsSetting.tsx
  var questNotificationsSetting_default = stub("@api/AudioPlayer");
  var createAudioPlayer = stub("@api/AudioPlayer.createAudioPlayer");
  var defaultAudioNames = stub("@api/AudioPlayer.defaultAudioNames");

  // vendor/Equicord/src/equicordplugins/questify/components/questNotificationsSetting.tsx
  var questFetchIntervalOptions = [
    { id: "30-minutes", label: "30 Minutes", value: String(30 * 60) },
    { id: "45-minutes", label: "45 Minutes", value: String(45 * 60) },
    { id: "1-hour", label: "1 Hour", value: String(60 * 60) },
    { id: "3-hours", label: "3 Hours", value: String(3 * 60 * 60) },
    { id: "6-hours", label: "6 Hours", value: String(6 * 60 * 60) },
    { id: "12-hours", label: "12 Hours", value: String(12 * 60 * 60) }
  ];
  function SoundIcon({ className }) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        viewBox: "0 0 24 24",
        height: 18,
        width: 18,
        fill: "none",
        className,
        "aria-hidden": true
      },
      /* @__PURE__ */ __h("path", { fill: "currentColor", d: "M12 3a1 1 0 0 0-1-1h-.06a1 1 0 0 0-.74.32L5.92 7H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.92l4.28 4.68a1 1 0 0 0 .74.32H11a1 1 0 0 0 1-1V3ZM15.1 20.75c-.58.14-1.1-.33-1.1-.92v-.03c0-.5.37-.92.85-1.05a7 7 0 0 0 0-13.5A1.11 1.11 0 0 1 14 4.2v-.03c0-.6.52-1.06 1.1-.92a9 9 0 0 1 0 17.5Z" }),
      /* @__PURE__ */ __h("path", { fill: "currentColor", d: "M15.16 16.51c-.57.28-1.16-.2-1.16-.83v-.14c0-.43.28-.8.63-1.02a3 3 0 0 0 0-5.04c-.35-.23-.63-.6-.63-1.02v-.14c0-.63.59-1.1 1.16-.83a5 5 0 0 1 0 9.02Z" })
    );
  }
  function getSoundOptions() {
    return defaultAudioNames().map((sound) => ({
      id: sound,
      label: formatSoundName(sound),
      value: sound
    })).sort((a, b) => a.label.localeCompare(b.label));
  }
  function formatSoundName(sound) {
    return sound.toUpperCase().replace(/_/g, " ").replace(/(\d+)/g, " $1");
  }
  function QuestNotificationSoundSelect({
    disabled,
    label,
    onChange,
    onPreview,
    options,
    playingSound,
    tooltip,
    value
  }) {
    function formatOption(option) {
      const sound = option.value || null;
      const isPlaying = sound != null && playingSound === sound;
      function handlePreviewMouseDown(event) {
        event.preventDefault();
        event.stopPropagation();
      }
      function handlePreviewClick(event) {
        event.preventDefault();
        event.stopPropagation();
        if (sound && !disabled) {
          onPreview(sound);
        }
      }
      return {
        ...option,
        trailing: sound ? /* @__PURE__ */ __h(
          "button",
          {
            type: "button",
            className: q("sound-preview-button", isPlaying ? "playing-audio" : void 0),
            "aria-label": `Preview ${option.label}`,
            disabled,
            onMouseDown: handlePreviewMouseDown,
            onClick: handlePreviewClick
          },
          /* @__PURE__ */ __h(SoundIcon, null)
        ) : void 0
      };
    }
    return /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label,
        options,
        value,
        selectionMode: "single",
        disabled,
        clearable: true,
        fullWidth: true,
        maxOptionsVisible: 7,
        placeholder: "DISABLED",
        selectClassName: "sound-select",
        formatOption,
        tooltip,
        onSelectionChange: (nextValue) => {
          if (nextValue != null && typeof nextValue !== "string") return;
          onChange(nextValue ?? null);
        }
      }
    );
  }
  function QuestNotificationsSetting() {
    const questNotifications = useQuestifySettings([
      "newExcludedQuestAlertSound",
      "newExcludedQuestAlertVolume",
      "newQuestAlertSound",
      "newQuestAlertVolume",
      "questFetchInterval",
      "disableQuestsEverything",
      "notifyOnNewExcludedQuests",
      "notifyOnNewQuests",
      "notifyOnQuestComplete",
      "questCompletedAlertSound",
      "questCompletedAlertVolume"
    ]);
    const soundOptions = useMemo2(getSoundOptions, []);
    const activePlayer = useRef2(null);
    const [playingSound, setPlayingSound] = useState2(null);
    const disabled = questNotifications.disableQuestsEverything;
    function clearActivePlayer() {
      const player = activePlayer.current;
      activePlayer.current = null;
      player?.stop();
      setPlayingSound(null);
    }
    function previewSound(sound, volume) {
      if (playingSound === sound) {
        clearActivePlayer();
        return;
      }
      clearActivePlayer();
      function finishPreview() {
        if (activePlayer.current !== player) {
          return;
        }
        activePlayer.current = null;
        setPlayingSound(null);
      }
      const player = createAudioPlayer(sound, { volume: Math.max(0, Math.min(100, volume)), onEnded: finishPreview, onError: finishPreview });
      activePlayer.current = player;
      setPlayingSound(sound);
      player?.play();
    }
    useEffect2(() => clearActivePlayer, []);
    useEffect2(() => {
      if (disabled) {
        clearActivePlayer();
      }
    }, [disabled]);
    function updateFetchInterval(value) {
      if (value != null && typeof value !== "string") return;
      const interval = value == null ? 0 : Number(value);
      getQuestifySettings().questFetchInterval = interval;
      startAutoFetchingQuests(true);
    }
    return /* @__PURE__ */ __h(SettingsCard, null, /* @__PURE__ */ __h(SettingsHeader, null, " Quest Notifications "), /* @__PURE__ */ __h(SettingsDescription, null, "Configure Quest completed and new Quest detected notifications and alerts. "), /* @__PURE__ */ __h(SettingsSubheader, null, " Quest Completed "), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        checked: questNotifications.notifyOnQuestComplete,
        disabled,
        label: "Show a notification when a Quest is completed:",
        onChange: (checked) => {
          getQuestifySettings().notifyOnQuestComplete = checked;
        },
        bottomSpacing: "5"
      }
    ), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, { className: "sound-select-row-item" }, /* @__PURE__ */ __h(
      QuestNotificationSoundSelect,
      {
        label: "Play a sound when a Quest is completed:",
        disabled,
        options: soundOptions,
        value: questNotifications.questCompletedAlertSound,
        playingSound,
        onPreview: (sound) => previewSound(sound, questNotifications.questCompletedAlertVolume),
        onChange: (value) => {
          getQuestifySettings().questCompletedAlertSound = value;
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, { className: "volume-slider-row-item" }, /* @__PURE__ */ __h(
      SettingsSlider,
      {
        label: "Volume:",
        className: "inline-volume-slider",
        disabled,
        value: questNotifications.questCompletedAlertVolume,
        onChange: (value) => {
          getQuestifySettings().questCompletedAlertVolume = value;
        }
      }
    ))), /* @__PURE__ */ __h(SettingsSubheader, null, " New Quests Detected "), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        checked: questNotifications.notifyOnNewQuests,
        disabled,
        label: "Show a notification when new Quests are detected:",
        bottomSpacing: "5",
        onChange: (checked) => {
          getQuestifySettings().notifyOnNewQuests = checked;
          startAutoFetchingQuests(true);
        }
      }
    ), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, { className: "sound-select-row-item" }, /* @__PURE__ */ __h(
      QuestNotificationSoundSelect,
      {
        label: "Play a sound when new Quests are detected:",
        disabled,
        options: soundOptions,
        value: questNotifications.newQuestAlertSound,
        playingSound,
        onPreview: (sound) => previewSound(sound, questNotifications.newQuestAlertVolume),
        onChange: (value) => {
          getQuestifySettings().newQuestAlertSound = value;
          startAutoFetchingQuests(true);
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, { className: "volume-slider-row-item" }, /* @__PURE__ */ __h(
      SettingsSlider,
      {
        label: "Volume:",
        className: "inline-volume-slider",
        disabled,
        value: questNotifications.newQuestAlertVolume,
        onChange: (value) => {
          getQuestifySettings().newQuestAlertVolume = value;
        }
      }
    ))), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        className: "margin-top-14",
        checked: questNotifications.notifyOnNewExcludedQuests,
        disabled,
        label: "Show a notification when new excluded Quests are detected:",
        bottomSpacing: "5",
        onChange: (checked) => {
          getQuestifySettings().notifyOnNewExcludedQuests = checked;
          startAutoFetchingQuests(true);
        },
        tooltip: {
          position: "top",
          text: "Some Quests are excluded from your available Quests list due to region or platform restrictions.\n\nWhen enabled, Questify will fetch their Quest configs, apply your Quest Relevancy filters, print the resolved excluded Quest data to console, and show a separate notification for matching excluded Quests."
        }
      }
    ), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, { className: "sound-select-row-item" }, /* @__PURE__ */ __h(
      QuestNotificationSoundSelect,
      {
        label: "Play a sound when new excluded Quests are detected:",
        disabled,
        options: soundOptions,
        value: questNotifications.newExcludedQuestAlertSound,
        playingSound,
        onPreview: (sound) => previewSound(sound, questNotifications.newExcludedQuestAlertVolume),
        onChange: (value) => {
          getQuestifySettings().newExcludedQuestAlertSound = value;
          startAutoFetchingQuests(true);
        },
        tooltip: {
          position: "top",
          text: "Some Quests are excluded from your available Quests list due to region or platform restrictions.\n\nWhen a sound is selected, Questify will fetch their Quest configs, apply your Quest Relevancy filters, print the resolved excluded Quest data to console, and play this sound for matching excluded Quests."
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, { className: "volume-slider-row-item" }, /* @__PURE__ */ __h(
      SettingsSlider,
      {
        label: "Volume:",
        className: "inline-volume-slider",
        disabled,
        value: questNotifications.newExcludedQuestAlertVolume,
        onChange: (value) => {
          getQuestifySettings().newExcludedQuestAlertVolume = value;
        }
      }
    ))), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        className: "margin-top-12",
        label: "Quest Fetch Interval:",
        options: questFetchIntervalOptions,
        value: questNotifications.questFetchInterval > 0 ? String(questNotifications.questFetchInterval) : null,
        selectionMode: "single",
        disabled,
        clearable: true,
        fullWidth: true,
        placeholder: "DISABLED",
        maxOptionsVisible: questFetchIntervalOptions.length,
        onSelectionChange: updateFetchInterval,
        tooltip: {
          position: "top",
          text: "Discord only fetches Quests on load and when you visit the Quests page.\n\nThis interval periodically fetches Quests for you while the client stays open, so Quest Button indicators and new Quest alerts can stay up to date throughout the day.\n\nThis only runs if enabled and if the Quest Button or Quest Notifications settings are configured in a way which makes fetching periodically meaningful."
        }
      }
    ))));
  }

  // vendor/Equicord/src/equicordplugins/questify/components/questRelevancySetting.tsx
  var TERMS_DEBOUNCE_MS = 400;
  var TERMS_TOOLTIP_TEXT = "Separate terms with commas. Matching is case-insensitive.\n\nOptional strict prefixes narrow a term to one field:\nname: or quest: matches Quest name.\ngame: or title: matches game title.\npub: or publisher: matches game publisher.\n\nTerms without a matching prefix check all three fields.";
  function QuestRelevancySetting() {
    const questRelevancy = useQuestifySettings([
      "disableQuestsEverything",
      "preventNotificationCombinations",
      "preventNotificationTerms",
      "hiddenQuestCombinations",
      "hiddenQuestTerms"
    ]);
    const disabled = questRelevancy.disableQuestsEverything;
    const [preventTermsInput, setPreventTermsInput] = useState2(questRelevancy.preventNotificationTerms);
    const [hiddenTermsInput, setHiddenTermsInput] = useState2(questRelevancy.hiddenQuestTerms);
    const latestPreventTerms = useRef2(preventTermsInput);
    const latestHiddenTerms = useRef2(hiddenTermsInput);
    const lastCommittedPreventTerms = useRef2(questRelevancy.preventNotificationTerms);
    const lastCommittedHiddenTerms = useRef2(questRelevancy.hiddenQuestTerms);
    latestPreventTerms.current = preventTermsInput;
    latestHiddenTerms.current = hiddenTermsInput;
    useEffect2(() => {
      if (questRelevancy.preventNotificationTerms !== lastCommittedPreventTerms.current) {
        lastCommittedPreventTerms.current = questRelevancy.preventNotificationTerms;
        setPreventTermsInput(questRelevancy.preventNotificationTerms);
      }
    }, [questRelevancy.preventNotificationTerms]);
    useEffect2(() => {
      if (questRelevancy.hiddenQuestTerms !== lastCommittedHiddenTerms.current) {
        lastCommittedHiddenTerms.current = questRelevancy.hiddenQuestTerms;
        setHiddenTermsInput(questRelevancy.hiddenQuestTerms);
      }
    }, [questRelevancy.hiddenQuestTerms]);
    const commitPreventNotificationTerms = useCallback2((value) => {
      lastCommittedPreventTerms.current = value;
      if (getQuestifySettings().preventNotificationTerms === value) {
        return;
      }
      getQuestifySettings().preventNotificationTerms = value;
      validateIgnoredQuests();
    }, []);
    const commitHiddenQuestTerms = useCallback2((value) => {
      lastCommittedHiddenTerms.current = value;
      if (getQuestifySettings().hiddenQuestTerms === value) {
        return;
      }
      getQuestifySettings().hiddenQuestTerms = value;
      validateIgnoredQuests();
    }, []);
    useEffect2(() => {
      if (preventTermsInput === questRelevancy.preventNotificationTerms) {
        return;
      }
      const timeout = setTimeout(() => commitPreventNotificationTerms(preventTermsInput), TERMS_DEBOUNCE_MS);
      return () => clearTimeout(timeout);
    }, [preventTermsInput, questRelevancy.preventNotificationTerms, commitPreventNotificationTerms]);
    useEffect2(() => () => {
      commitPreventNotificationTerms(latestPreventTerms.current);
      commitHiddenQuestTerms(latestHiddenTerms.current);
    }, [commitPreventNotificationTerms, commitHiddenQuestTerms]);
    const updatePreventNotificationCombinations = useCallback2((combinations) => {
      getQuestifySettings().preventNotificationCombinations = combinations;
      validateIgnoredQuests();
    }, []);
    const updateHiddenQuestCombinations = useCallback2((combinations) => {
      getQuestifySettings().hiddenQuestCombinations = combinations;
      validateIgnoredQuests();
    }, []);
    const preventNotificationComboProps = useQuestCombinationSelectProps({ value: questRelevancy.preventNotificationCombinations, onChange: updatePreventNotificationCombinations, taskTypes: allQuestTaskTypes });
    const hiddenQuestComboProps = useQuestCombinationSelectProps({ value: questRelevancy.hiddenQuestCombinations, onChange: updateHiddenQuestCombinations, taskTypes: allQuestTaskTypes });
    return /* @__PURE__ */ __h(SettingsCard, null, /* @__PURE__ */ __h(SettingsHeader, null, " Quest Relevancy "), /* @__PURE__ */ __h(SettingsDescription, null, " Filter which Quests are eligible for various Questify settings. Quests that are queued, auto-completing, completed, or have any user progress are exempt from these filters. "), /* @__PURE__ */ __h(SettingsSubheader, null, " Prevent Notifications "), /* @__PURE__ */ __h(
      SettingsComboSelect,
      {
        label: "Quests matching selected reward and task combinations will be ignored by Quest Button visibility, badge count, and new Quest alerts.",
        disabled,
        maxOptionsVisible: 7,
        placeholder: "Search reward and task combinations...",
        ...preventNotificationComboProps
      }
    ), /* @__PURE__ */ __h(
      SettingsTextInput,
      {
        className: "margin-top-9",
        label: "Quests whose Quest name, game title, or publisher contains any of these terms will be ignored by Quest Button visibility, badge count, and new Quest alerts.",
        value: preventTermsInput,
        disabled,
        placeholder: "Separate terms with commas. Matching is case-insensitive.",
        onChange: setPreventTermsInput,
        onBlur: () => commitPreventNotificationTerms(preventTermsInput),
        onKeyDown: (event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            commitPreventNotificationTerms(preventTermsInput);
          }
        },
        tooltip: {
          position: "top",
          wider: true,
          text: TERMS_TOOLTIP_TEXT
        }
      }
    ), /* @__PURE__ */ __h(SettingsSubheader, null, " Hide Quests "), /* @__PURE__ */ __h(
      SettingsComboSelect,
      {
        label: "Quests matching selected reward and task combinations will be hidden from the Quests page and ignored by all Questify settings, including alerts and auto-completion.",
        disabled,
        maxOptionsVisible: 7,
        placeholder: "Search reward and task combinations...",
        ...hiddenQuestComboProps
      }
    ), /* @__PURE__ */ __h(
      SettingsTextInput,
      {
        className: "margin-top-9",
        label: "Quests whose Quest name, game title, or publisher contains any of these terms will be hidden from the Quests page and ignored by all Questify settings, including alerts and auto-completion.",
        value: hiddenTermsInput,
        disabled,
        placeholder: "Separate terms with commas. Matching is case-insensitive.",
        onChange: setHiddenTermsInput,
        onBlur: () => commitHiddenQuestTerms(hiddenTermsInput),
        onKeyDown: (event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            commitHiddenQuestTerms(hiddenTermsInput);
          }
        },
        tooltip: {
          position: "top",
          wider: true,
          text: TERMS_TOOLTIP_TEXT
        }
      }
    ));
  }

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/components/questTilesSetting.tsx
  var QuestStore8 = stub("@webpack/common.QuestStore");

  // shims/utils-discord.js
  var getIntlMessage = (k) => String(k);

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/questify/utils/questTiles.ts
  var LocaleStore = stub("@webpack/common.LocaleStore");
  var QuestStore9 = stub("@webpack/common.QuestStore");

  // vendor/Equicord/src/equicordplugins/questify/utils/questTiles.ts
  var customQuestTileClasses = [
    q("quest-item-restyle"),
    q("quest-item-intense-gradient"),
    q("quest-item-default-gradient"),
    q("quest-item-black-gradient"),
    q("quest-item-hide-gradient"),
    q("quest-item-contrast-logo")
  ];
  var sortFallbacks = {
    unclaimed: defaultUnclaimedSubsort,
    claimed: defaultClaimedSubsort,
    ignored: defaultIgnoredSubsort,
    expired: defaultExpiredSubsort
  };
  var validSubsorts = /* @__PURE__ */ new Set([
    "Recent ASC",
    "Recent DESC",
    "Expiring ASC",
    "Expiring DESC",
    "Claimed ASC",
    "Claimed DESC"
  ]);
  function getTileColorSetting(status, colors) {
    switch (status) {
      case "CLAIMED" /* Claimed */:
        return colors.questTileClaimedColor;
      case "UNCLAIMED" /* Unclaimed */:
        return colors.questTileUnclaimedColor;
      case "IGNORED" /* Ignored */:
        return colors.questTileIgnoredColor;
      case "EXPIRED" /* Expired */:
        return colors.questTileExpiredColor;
      default:
        return null;
    }
  }
  function getQuestTileColor(quest, colors) {
    const questStatus = getQuestStatus(quest, getIgnoredQuestIDs());
    const setting = quest.dummyColor ?? getTileColorSetting(questStatus, colors);
    if (!setting?.enabled) {
      return null;
    }
    return setting.color;
  }
  function getGradientClass(gradient) {
    if (gradient === "black") return q("quest-item-black-gradient");
    if (gradient === "hide") return q("quest-item-hide-gradient");
    if (gradient === "default") return q("quest-item-default-gradient");
    return q("quest-item-intense-gradient");
  }
  function getQuestTileClasses(originalClasses, quest, gradientOverride) {
    const questTiles = useQuestifySettings([
      "disableQuestsEverything",
      "ignoredQuestIDs",
      "questTileUnclaimedColor",
      "questTileClaimedColor",
      "questTileIgnoredColor",
      "questTileExpiredColor",
      "questTileGradient"
    ]);
    const baseClasses = originalClasses.split(" ").filter((cls) => cls && !customQuestTileClasses.includes(cls));
    const colors = {
      questTileUnclaimedColor: questTiles.questTileUnclaimedColor,
      questTileClaimedColor: questTiles.questTileClaimedColor,
      questTileIgnoredColor: questTiles.questTileIgnoredColor,
      questTileExpiredColor: questTiles.questTileExpiredColor
    };
    const color = !questTiles.disableQuestsEverything ? getQuestTileColor(quest, colors) : null;
    if (color == null) {
      return baseClasses.join(" ");
    }
    const returnClasses = [...baseClasses, q("quest-item-restyle")];
    const gradient = gradientOverride ?? questTiles.questTileGradient;
    const gradientClass = getGradientClass(gradient);
    if (gradientClass != null) {
      returnClasses.push(gradientClass);
    }
    if (gradient !== "black" && gradient !== "hide" && !isDarkish(decimalToRGB(color), 0.875)) {
      returnClasses.push(q("quest-item-contrast-logo"));
    }
    return returnClasses.join(" ");
  }
  function getQuestTileStyle(quest) {
    const questTiles = useQuestifySettings([
      "disableQuestsEverything",
      "ignoredQuestIDs",
      "questTileUnclaimedColor",
      "questTileClaimedColor",
      "questTileIgnoredColor",
      "questTileExpiredColor"
    ]);
    const style = {};
    const colors = {
      questTileUnclaimedColor: questTiles.questTileUnclaimedColor,
      questTileClaimedColor: questTiles.questTileClaimedColor,
      questTileIgnoredColor: questTiles.questTileIgnoredColor,
      questTileExpiredColor: questTiles.questTileExpiredColor
    };
    const themeColor = quest && !questTiles.disableQuestsEverything ? getQuestTileColor(quest, colors) : null;
    if (themeColor == null) return style;
    const rgb = decimalToRGB(themeColor);
    const darkish = isDarkish(rgb);
    const sign = darkish ? 1 : -1;
    const questNameColor = adjustRGB(rgb, 200 * sign);
    const rewardTitleColor = adjustRGB(rgb, 150 * sign);
    const rewardDescriptionColor = adjustRGB(rgb, 100 * sign);
    const buttonNormalColor = adjustRGB(rgb, 50 * sign);
    const buttonHoverColor = adjustRGB(rgb, 75 * sign);
    function toRGB(value) {
      return `rgb(${value.r}, ${value.g}, ${value.b})`;
    }
    style["--questify-color"] = toRGB(rgb);
    style["--questify-quest-name"] = toRGB(questNameColor);
    style["--questify-reward-title"] = toRGB(rewardTitleColor);
    style["--questify-reward-description"] = toRGB(rewardDescriptionColor);
    style["--questify-button-normal"] = toRGB(buttonNormalColor);
    style["--questify-button-hover"] = toRGB(buttonHoverColor);
    return style;
  }
  function getQuestClaimDeadlineText(quest) {
    const { config, userStatus } = quest;
    const rewardsExpireAt = config.rewardsConfig?.rewardsExpireAt;
    const deadline = new Date(rewardsExpireAt);
    if (userStatus?.completedAt == null || userStatus.claimedAt != null || !rewardsExpireAt) return null;
    if (!Number.isFinite(deadline.getTime())) return null;
    const expirationDate = deadline.toLocaleDateString(LocaleStore.locale, { month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" });
    return getIntlMessage("QUESTS_CLAIM_BY_DATE", { expirationDate });
  }
  function createSortFunction(subsort) {
    switch (subsort) {
      case "Recent ASC":
        return (a, b) => new Date(a.config.startsAt).getTime() - new Date(b.config.startsAt).getTime();
      case "Recent DESC":
        return (a, b) => new Date(b.config.startsAt).getTime() - new Date(a.config.startsAt).getTime();
      case "Expiring ASC":
        return (a, b) => new Date(a.config.expiresAt).getTime() - new Date(b.config.expiresAt).getTime();
      case "Expiring DESC":
        return (a, b) => new Date(b.config.expiresAt).getTime() - new Date(a.config.expiresAt).getTime();
      case "Claimed ASC":
        return (a, b) => new Date(a.userStatus?.claimedAt || 0).getTime() - new Date(b.userStatus?.claimedAt || 0).getTime();
      case "Claimed DESC":
        return (a, b) => new Date(b.userStatus?.claimedAt || 0).getTime() - new Date(a.userStatus?.claimedAt || 0).getTime();
    }
  }
  function getValidSubsort(value, fallback) {
    return validSubsorts.has(value) ? value : fallback;
  }
  function getValidQuestOrder(value) {
    const validStatuses = new Set(defaultQuestOrder);
    const configuredOrder = Array.isArray(value) ? value : defaultQuestOrder;
    const order = Array.from(new Set(configuredOrder.filter((status) => validStatuses.has(status))));
    for (const status of defaultQuestOrder) {
      if (!order.includes(status)) {
        order.push(status);
      }
    }
    return order;
  }
  function injectDesktopVideoQuestTasks(quests, includeQuest) {
    for (const quest of quests) {
      if (!includeQuest(quest)) {
        continue;
      }
      const tasks = quest.config.taskConfigV2?.tasks;
      const mobileVideoTask = tasks?.["WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */];
      if (!tasks || !mobileVideoTask || tasks["WATCH_VIDEO" /* WATCH_VIDEO */]) {
        continue;
      }
      const desktopVideoTask = {
        ...mobileVideoTask,
        type: "WATCH_VIDEO" /* WATCH_VIDEO */
      };
      markInjectedDesktopVideoTask(desktopVideoTask);
      const reorderedTasks = {};
      for (const [taskType, task] of Object.entries(tasks)) {
        if (taskType === "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */) {
          reorderedTasks["WATCH_VIDEO" /* WATCH_VIDEO */] = desktopVideoTask;
        }
        reorderedTasks[taskType] = task;
      }
      quest.config.taskConfigV2.tasks = reorderedTasks;
    }
  }
  function useQuestHomeVisibility(hero, isLoading, confirmedEmpty) {
    const settings2 = useQuestifySettings([
      "disableQuestsEverything",
      "disableSponsoredBanner",
      "ignoredQuestIDs",
      "hiddenQuestStatuses",
      "hiddenQuestCombinations",
      "hiddenQuestTerms",
      "hideNonAutoCompletableQuests",
      "autoCompleteQuestCombinations"
    ]);
    const questRerenderTrigger = useQuestRerender();
    const [showHiddenQuests, setShowHiddenQuests] = useState2(false);
    const quests = useStateFromStores([QuestStore9], () => QuestStore9.quests);
    const hideBanner = settings2.disableQuestsEverything || settings2.disableSponsoredBanner;
    const ignoredQuestIdsKey = getIgnoredQuestIDs().join("|");
    const hiddenStatusesKey = Array.isArray(settings2.hiddenQuestStatuses) ? settings2.hiddenQuestStatuses.join("|") : "";
    const hiddenCombinationsKey = Array.isArray(settings2.hiddenQuestCombinations) ? settings2.hiddenQuestCombinations.join("|") : "";
    const autoCompleteCombinationsKey = Array.isArray(settings2.autoCompleteQuestCombinations) ? settings2.autoCompleteQuestCombinations.join("|") : "";
    const heroState = useMemo2(() => {
      if (hideBanner) {
        return { questHomeHero: null, isLoading: false, confirmedEmpty: true };
      }
      if (showHiddenQuests || !hero || !Array.isArray(hero.questIds) || hero.questIds.length === 0) {
        return { questHomeHero: hero, isLoading, confirmedEmpty };
      }
      const ignoredQuestIds = ignoredQuestIdsKey ? ignoredQuestIdsKey.split("|") : [];
      let hasAccessibleQuest = false;
      let hasHiddenQuest = false;
      const visibleQuestIds = [];
      for (const questId of hero.questIds) {
        const quest = quests.get(questId);
        if (!quest) {
          visibleQuestIds.push(questId);
          continue;
        }
        hasAccessibleQuest = true;
        if (isQuestHidden(quest, ignoredQuestIds)) {
          hasHiddenQuest = true;
        } else {
          visibleQuestIds.push(questId);
        }
      }
      if (!hasHiddenQuest) {
        return { questHomeHero: hero, isLoading, confirmedEmpty };
      }
      const hasVisibleAccessibleQuest = visibleQuestIds.some((questId) => quests.has(questId));
      if (hasAccessibleQuest && !hasVisibleAccessibleQuest) {
        return { questHomeHero: null, isLoading: false, confirmedEmpty: true };
      }
      return { questHomeHero: { ...hero, questIds: visibleQuestIds }, isLoading, confirmedEmpty };
    }, [
      hero,
      isLoading,
      confirmedEmpty,
      showHiddenQuests,
      quests,
      hideBanner,
      ignoredQuestIdsKey,
      hiddenStatusesKey,
      hiddenCombinationsKey,
      settings2.hiddenQuestTerms,
      settings2.hideNonAutoCompletableQuests,
      autoCompleteCombinationsKey,
      questRerenderTrigger
    ]);
    return { ...heroState, hideBanner, showHiddenQuests, setShowHiddenQuests };
  }
  function sortQuests(quests, page) {
    const questSorting = useQuestifySettings([
      "disableQuestsEverything",
      "ignoredQuestIDs",
      "makeMobileVideoQuestsDesktopCompatible",
      "completeVideoQuestsQuicker",
      "questOrder",
      "hiddenQuestStatuses",
      "hiddenQuestCombinations",
      "hiddenQuestTerms",
      "hideNonAutoCompletableQuests",
      "unclaimedSubsort",
      "claimedSubsort",
      "ignoredSubsort",
      "expiredSubsort",
      "autoCompleteQuestCombinations"
    ]);
    if (questSorting.disableQuestsEverything) {
      return quests;
    }
    const ignoredQuestIds = getIgnoredQuestIDs();
    if (page) {
      const hasHiddenQuests = questSorting.hiddenQuestStatuses.length > 0 || questSorting.hideNonAutoCompletableQuests || questSorting.hiddenQuestCombinations.length > 0 || questSorting.hiddenQuestTerms.trim().length > 0;
      const displayedQuests = !page.showHiddenQuests && hasHiddenQuests ? quests.filter((quest) => !isQuestHidden(quest, ignoredQuestIds)) : quests;
      const injectAllDesktopVideo = questSorting.makeMobileVideoQuestsDesktopCompatible;
      const injectAutoCompleteDesktopVideo = hasEnabledAutoCompleteTaskType(questSorting.autoCompleteQuestCombinations, "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */);
      if (injectAllDesktopVideo || injectAutoCompleteDesktopVideo) {
        injectDesktopVideoQuestTasks(
          displayedQuests,
          (quest) => injectAllDesktopVideo || questTaskMatchesAutoCompleteCombinations(quest, "WATCH_VIDEO_ON_MOBILE" /* WATCH_VIDEO_ON_MOBILE */, questSorting.autoCompleteQuestCombinations)
        );
      }
      quests = displayedQuests;
      if (page.sortMethod !== "questify") {
        return page.showHiddenQuests ? [...quests] : quests;
      }
    }
    const questGroups = {
      claimed: [],
      expired: [],
      ignored: [],
      unclaimed: [],
      unknown: []
    };
    for (const quest of quests) {
      switch (getQuestStatus(quest, ignoredQuestIds)) {
        case "CLAIMED" /* Claimed */:
          questGroups.claimed.push(quest);
          break;
        case "UNCLAIMED" /* Unclaimed */:
          questGroups.unclaimed.push(quest);
          break;
        case "EXPIRED" /* Expired */:
          questGroups.expired.push(quest);
          break;
        case "IGNORED" /* Ignored */:
          questGroups.ignored.push(quest);
          break;
        default:
          questGroups.unknown.push(quest);
          break;
      }
    }
    const unclaimedSortFunction = createSortFunction(getValidSubsort(questSorting.unclaimedSubsort, sortFallbacks.unclaimed));
    questGroups.unclaimed.sort((a, b) => {
      const aCompleted = !!a.userStatus?.completedAt;
      const bCompleted = !!b.userStatus?.completedAt;
      if (aCompleted !== bCompleted) {
        return aCompleted ? 1 : -1;
      }
      return unclaimedSortFunction(a, b);
    });
    questGroups.claimed.sort(createSortFunction(getValidSubsort(questSorting.claimedSubsort, sortFallbacks.claimed)));
    questGroups.ignored.sort(createSortFunction(getValidSubsort(questSorting.ignoredSubsort, sortFallbacks.ignored)));
    questGroups.expired.sort(createSortFunction(getValidSubsort(questSorting.expiredSubsort, sortFallbacks.expired)));
    return [
      ...getValidQuestOrder(questSorting.questOrder).flatMap((status) => questGroups[status.toLowerCase()]),
      ...questGroups.unknown
    ];
  }
  function appendHiddenQuestStatuses(quests) {
    const { hiddenQuestStatuses } = getQuestifySettings();
    if (!hiddenQuestStatuses.length) return quests;
    const visible = [];
    const hiddenGroups = /* @__PURE__ */ new Map();
    const ignoredQuestIds = getIgnoredQuestIDs();
    for (const status of defaultQuestOrder) {
      if (hiddenQuestStatuses.includes(status)) hiddenGroups.set(status, []);
    }
    for (const quest of quests) {
      const group2 = hiddenGroups.get(getQuestStatus(quest, ignoredQuestIds)) ?? visible;
      group2.push(quest);
    }
    return visible.concat(...hiddenGroups.values());
  }
  var showHiddenFilter = { group: "questify", filter: "show_hidden_quests", label: "Show Hidden Quests" };
  var questifyFilterGroup = { heading: "Questify", options: [showHiddenFilter] };
  function getQuestFilterMenuProps(selectedFilters, onChange, { showHiddenQuests, setShowHiddenQuests }) {
    return {
      selectedFilters: showHiddenQuests ? [...selectedFilters, showHiddenFilter] : selectedFilters,
      onChange(filters2) {
        const nativeFilters = filters2.filter((filter) => filter.group !== showHiddenFilter.group);
        setShowHiddenQuests(nativeFilters.length !== filters2.length);
        if (nativeFilters.length !== selectedFilters.length || nativeFilters.some((filter, index) => filter !== selectedFilters[index])) {
          onChange(nativeFilters);
        }
      }
    };
  }
  function shouldPreloadQuestAssets() {
    const settings2 = getQuestifySettings();
    return !settings2.disableQuestsEverything && settings2.questTilePreload;
  }
  function getLastSortChoice() {
    const { rememberQuestPageSort, lastQuestPageSort } = getQuestifySettings();
    return rememberQuestPageSort ? lastQuestPageSort : "questify";
  }
  function setLastSortChoice(sort) {
    getQuestifySettings().lastQuestPageSort = sort || "questify";
  }
  function getFilterChoiceKey({ group: group2, filter }) {
    return JSON.stringify([group2, filter]);
  }
  function serializeFilterChoices(filters2) {
    return JSON.stringify(filters2.map(({ group: group2, filter }) => [group2, filter]));
  }
  function getLastFilterChoices() {
    const { rememberQuestPageFilters, lastQuestPageFilters } = getQuestifySettings();
    if (!rememberQuestPageFilters) {
      return null;
    }
    return Object.values(lastQuestPageFilters ?? {}).filter((item) => Boolean(item?.group && item?.filter)).map(({ group: group2, filter }) => ({ group: group2, filter }));
  }
  var cachedResolvedFiltersKey = null;
  var cachedResolvedFilters = [];
  function resolveFilterChoices(urlFilters, fallback) {
    const filters2 = urlFilters ?? getLastFilterChoices() ?? fallback;
    if (filters2.length === 0) {
      return fallback;
    }
    const key = serializeFilterChoices(filters2);
    if (key !== cachedResolvedFiltersKey) {
      cachedResolvedFiltersKey = key;
      cachedResolvedFilters = filters2.map(({ group: group2, filter }) => ({ group: group2, filter }));
    }
    return cachedResolvedFilters;
  }
  function setLastFilterChoices(filters2) {
    const currentMap = getQuestifySettings().lastQuestPageFilters ?? {};
    if (!filters2?.length) {
      if (Object.keys(currentMap).length > 0) {
        getQuestifySettings().lastQuestPageFilters = {};
      }
      return;
    }
    if (!filters2.every((filter) => filter?.group && filter?.filter)) {
      return;
    }
    const nextMap = filters2.reduce((acc, { group: group2, filter }) => {
      const item = { group: group2, filter };
      acc[getFilterChoiceKey(item)] = item;
      return acc;
    }, {});
    const currentEntries = Object.values(currentMap).filter((item) => Boolean(item?.group && item?.filter));
    const nextEntries = Object.values(nextMap);
    if (Object.keys(currentMap).length === nextEntries.length && serializeFilterChoices(currentEntries) === serializeFilterChoices(nextEntries)) {
      return;
    }
    getQuestifySettings().lastQuestPageFilters = nextMap;
  }

  // vendor/Equicord/src/equicordplugins/questify/components/questTilesSetting.tsx
  var QuestTile = findComponentByCodeLazy(".rowIndex,trackGuildAndChannelMetadata");
  var gradientOptions = [
    { label: "Intense Restyle Gradient", value: "intense" },
    { label: "Default Restyle Gradient", value: "default" },
    { label: "Subtle Black Gradient", value: "black" },
    { label: "No Gradient", value: "hide" }
  ];
  var gradientManaOptions = gradientOptions.map(({ label, value }) => ({
    id: value,
    label,
    value
  }));
  var preloadManaOptions = [
    { id: "true", label: "Load All Quest Assets On Page Load", value: "true" },
    { id: "false", label: "Load Quest Assets During Page Scroll", value: "false" }
  ];
  var colorOptions = [
    {
      key: "questTileUnclaimedColor",
      label: "Unclaimed",
      defaultValue: defaultQuestTileUnclaimedColorSetting
    },
    {
      key: "questTileClaimedColor",
      label: "Claimed",
      defaultValue: defaultQuestTileClaimedColorSetting
    },
    {
      key: "questTileIgnoredColor",
      label: "Ignored",
      defaultValue: defaultQuestTileIgnoredColorSetting
    },
    {
      key: "questTileExpiredColor",
      label: "Expired",
      defaultValue: defaultQuestTileExpiredColorSetting
    }
  ];
  var defaultPreviewColorKey = "questTileUnclaimedColor";
  function getRandomQuest() {
    const quests = Array.from(QuestStore8.quests.values());
    return quests.length > 0 ? quests[Math.floor(Math.random() * quests.length)] : null;
  }
  function cloneDummyQuest(quest, dummyColor) {
    return {
      ...structuredClone(quest),
      dummyColor
    };
  }
  function DummyQuestTile({
    disabled,
    dummyQuest,
    dummyGradient
  }) {
    const classes = getQuestTileClasses(q("dummy-quest"), dummyQuest, dummyGradient);
    const style = getQuestTileStyle(dummyQuest);
    return /* @__PURE__ */ __h(
      "div",
      {
        className: q("dummy-quest-preview", disabled ? "dimmed-settings-item" : void 0),
        style,
        inert: true
      },
      /* @__PURE__ */ __h(
        QuestTile,
        {
          className: classes,
          quest: dummyQuest
        }
      )
    );
  }
  function DummyQuestPreview({
    disabled,
    dummyColor,
    dummyGradient
  }) {
    const sourceQuest = useStateFromStores([QuestStore8], getRandomQuest);
    const dummyQuest = useMemo2(
      () => sourceQuest ? cloneDummyQuest(sourceQuest, dummyColor) : null,
      [dummyColor, sourceQuest]
    );
    if (!dummyQuest) return null;
    return /* @__PURE__ */ __h(
      DummyQuestTile,
      {
        disabled,
        dummyQuest,
        dummyGradient
      }
    );
  }
  function QuestTilesSetting() {
    const questTiles = useQuestifySettings([
      "disableQuestsEverything",
      "questTileUnclaimedColor",
      "questTileClaimedColor",
      "questTileIgnoredColor",
      "questTileExpiredColor",
      "questTileGradient",
      "questTilePreload"
    ]);
    const [previewColorKey, setPreviewColorKey] = useState2(defaultPreviewColorKey);
    const disabled = questTiles.disableQuestsEverything;
    const previewColor = questTiles[previewColorKey];
    function updateColor(key, nextColor) {
      setPreviewColorKey(key);
      getQuestifySettings()[key] = nextColor;
    }
    function updateColorValue(key, setting, value) {
      if (typeof value !== "number") return;
      updateColor(key, {
        enabled: setting.enabled,
        color: value
      });
    }
    function updateColorEnabled(key, setting, enabled) {
      updateColor(key, {
        ...setting,
        enabled
      });
    }
    function updateGradient(value) {
      if (typeof value !== "string") return;
      getQuestifySettings().questTileGradient = value;
    }
    function updatePreload(value) {
      if (typeof value !== "string") return;
      const preload = value === "true";
      getQuestifySettings().questTilePreload = preload;
      rerenderQuests();
    }
    return /* @__PURE__ */ __h(SettingsCard, null, /* @__PURE__ */ __h(SettingsHeader, null, " Quest Tiles "), /* @__PURE__ */ __h(SettingsDescription, null, " Highlight Quests with optional theme colors for visibility. "), /* @__PURE__ */ __h(SettingsSubheader, null, " Tile Behavior "), /* @__PURE__ */ __h(SettingsRow, { className: "quest-tile-behavior-row" }, /* @__PURE__ */ __h(SettingsRowItem, { className: "quest-tile-gradient-row-item" }, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Gradient Style:",
        options: gradientManaOptions,
        value: questTiles.questTileGradient,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        maxOptionsVisible: gradientManaOptions.length,
        onSelectionChange: updateGradient,
        tooltip: {
          position: "top",
          text: "Intense and Default use the selected tile color in the asset gradient.\n\nSubtle Black keeps a darker neutral gradient for contrast.\n\nNo Gradient removes the asset gradient, which can make some Quest artwork harder to read."
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, { className: "quest-tile-preload-row-item" }, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Asset Preload:",
        options: preloadManaOptions,
        value: String(questTiles.questTilePreload),
        selectionMode: "single",
        disabled,
        fullWidth: true,
        maxOptionsVisible: preloadManaOptions.length,
        onSelectionChange: updatePreload,
        tooltip: {
          position: "top",
          text: "Loading all assets when the Quests page opens reduces layout shifting while scrolling.\n\nLoading during page scroll is closer to Discord's default behavior and may use less work up front."
        }
      }
    ))), /* @__PURE__ */ __h(SettingsSubheader, null, " Tile Colors "), /* @__PURE__ */ __h(SettingsRow, { className: "quest-tile-color-row" }, colorOptions.map(({ key, label }) => {
      const setting = questTiles[key];
      return /* @__PURE__ */ __h(SettingsRowItem, { key, className: "quest-tile-color-row-item" }, /* @__PURE__ */ __h(
        "div",
        {
          onFocusCapture: () => setPreviewColorKey(key),
          onPointerDownCapture: () => setPreviewColorKey(key)
        },
        /* @__PURE__ */ __h(
          SettingsColorPicker,
          {
            label: `${label}:`,
            className: ["quest-tile-color-picker", setting.enabled ? "" : "disabled-color-picker"].filter(Boolean),
            color: setting.color,
            disabled: disabled || !setting.enabled,
            onChange: (value) => updateColorValue(key, setting, value),
            showEyeDropper: true
          }
        )
      ), /* @__PURE__ */ __h("div", { className: q("settings-button", "quest-tile-color-button") }, /* @__PURE__ */ __h(
        ManaButton,
        {
          text: setting.enabled ? "Disable" : "Enable",
          variant: setting.enabled ? "critical-secondary" : "primary",
          disabled,
          fullWidth: true,
          size: "sm",
          onClick: () => updateColorEnabled(key, setting, !setting.enabled)
        }
      )));
    })), enabledOnStartup && /* @__PURE__ */ __h(
      DummyQuestPreview,
      {
        disabled,
        dummyColor: previewColor,
        dummyGradient: questTiles.questTileGradient
      }
    ));
  }

  // vendor/Equicord/src/equicordplugins/questify/components/reorderQuestsSetting.tsx
  var questStatusOptions = [
    { label: "Unclaimed", value: "UNCLAIMED" },
    { label: "Claimed", value: "CLAIMED" },
    { label: "Ignored", value: "IGNORED" },
    { label: "Expired", value: "EXPIRED" }
  ];
  var questPositionManaOptions = ["First", "Second", "Third", "Fourth"].map((label, index) => ({
    id: String(index),
    label,
    value: String(index)
  }));
  questPositionManaOptions.push({ id: "hidden", label: "Hidden", value: "hidden" });
  var baseSubsortOptions = [
    { label: "Added (Newest)", value: "Recent DESC" },
    { label: "Added (Oldest)", value: "Recent ASC" }
  ];
  var expiringSubsortOptions = [
    ...baseSubsortOptions,
    { label: "Expiring (Soonest)", value: "Expiring ASC" },
    { label: "Expiring (Latest)", value: "Expiring DESC" }
  ];
  var expiredSubsortOptions = [
    ...baseSubsortOptions,
    { label: "Expired (Most Recent)", value: "Expiring DESC" },
    { label: "Expired (Least Recent)", value: "Expiring ASC" }
  ];
  var claimedSubsortOptions = [
    ...baseSubsortOptions,
    { label: "Claimed (Most Recent)", value: "Claimed DESC" },
    { label: "Claimed (Least Recent)", value: "Claimed ASC" }
  ];
  function toManaOptions2(options) {
    return options.map(({ label, value }) => ({
      id: value,
      label,
      value
    }));
  }
  var unclaimedSubsortManaOptions = toManaOptions2(expiringSubsortOptions);
  var claimedSubsortManaOptions = toManaOptions2(claimedSubsortOptions);
  var ignoredSubsortManaOptions = toManaOptions2(expiringSubsortOptions);
  var expiredSubsortManaOptions = toManaOptions2(expiredSubsortOptions);
  var subsortTooltips = {
    unclaimedSubsort: "Completed but unclaimed Quests stay below incomplete unclaimed Quests, then this subsort is applied within those groups.",
    claimedSubsort: "Claimed Quests can be sorted by claim time or by when the Quest was added.",
    ignoredSubsort: "Ignored Quests still keep their ignored group position, then this subsort controls their order inside that group.",
    expiredSubsort: "Expired Quests can be sorted by expiration time or by when the Quest was added."
  };
  function sanitizeQuestOrder(order) {
    const validStatuses = new Set(defaultQuestOrder);
    const sanitized = Array.isArray(order) ? order.filter((status) => validStatuses.has(status)) : [];
    const uniqueOrder = Array.from(new Set(sanitized));
    for (const status of defaultQuestOrder) {
      if (!uniqueOrder.includes(status)) {
        uniqueOrder.push(status);
      }
    }
    return uniqueOrder;
  }
  function ReorderQuestsSetting() {
    const reorderQuests = useQuestifySettings([
      "disableQuestsEverything",
      "questOrder",
      "hiddenQuestStatuses",
      "unclaimedSubsort",
      "claimedSubsort",
      "ignoredSubsort",
      "expiredSubsort",
      "rememberQuestPageSort",
      "rememberQuestPageFilters"
    ]);
    const disabled = reorderQuests.disableQuestsEverything;
    const questOrder = sanitizeQuestOrder(reorderQuests.questOrder);
    function updateQuestOrder(status, value) {
      if (typeof value !== "string") return;
      const hiddenStatuses = new Set(reorderQuests.hiddenQuestStatuses);
      if (value === "hidden") {
        hiddenStatuses.add(status);
        getQuestifySettings().hiddenQuestStatuses = Array.from(hiddenStatuses);
        validateIgnoredQuests();
        return;
      }
      const index = Number(value);
      if (!Number.isInteger(index) || index < 0 || index >= questOrder.length) return;
      const nextOrder = [...questOrder];
      const previousIndex = nextOrder.indexOf(status);
      nextOrder[previousIndex] = nextOrder[index];
      nextOrder[index] = status;
      hiddenStatuses.delete(status);
      getQuestifySettings().questOrder = nextOrder;
      getQuestifySettings().hiddenQuestStatuses = Array.from(hiddenStatuses);
      validateIgnoredQuests();
    }
    function updateSubsort(key, value) {
      if (typeof value !== "string") return;
      getQuestifySettings()[key] = value;
      rerenderQuests();
    }
    function updateRememberSetting(key, checked) {
      getQuestifySettings()[key] = checked;
    }
    return /* @__PURE__ */ __h(SettingsCard, null, /* @__PURE__ */ __h(SettingsHeader, null, " Reorder Quests "), /* @__PURE__ */ __h(SettingsDescription, null, " Sort Quests by their status when the Questify sort option is selected on the Quests page. Hidden statuses are filtered out with any sort option. "), /* @__PURE__ */ __h(SettingsSubheader, null, " Status Order "), /* @__PURE__ */ __h(SettingsRow, null, questStatusOptions.map(({ label, value: status }) => /* @__PURE__ */ __h(SettingsRowItem, { key: status }, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: `${label}:`,
        options: questPositionManaOptions,
        value: reorderQuests.hiddenQuestStatuses.includes(status) ? "hidden" : String(questOrder.indexOf(status)),
        selectionMode: "single",
        disabled,
        fullWidth: true,
        maxOptionsVisible: questPositionManaOptions.length,
        onSelectionChange: (value) => updateQuestOrder(status, value),
        tooltip: {
          position: "top",
          text: "Selecting an occupied position swaps the two statuses. Hidden statuses are removed from the Quest lists."
        }
      }
    )))), /* @__PURE__ */ __h(SettingsSubheader, null, " Subsorts "), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Unclaimed Subsort:",
        options: unclaimedSubsortManaOptions,
        value: reorderQuests.unclaimedSubsort,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        maxOptionsVisible: unclaimedSubsortManaOptions.length,
        onSelectionChange: (value) => updateSubsort("unclaimedSubsort", value),
        tooltip: {
          position: "top",
          text: subsortTooltips.unclaimedSubsort
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Claimed Subsort:",
        options: claimedSubsortManaOptions,
        value: reorderQuests.claimedSubsort,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        maxOptionsVisible: claimedSubsortManaOptions.length,
        onSelectionChange: (value) => updateSubsort("claimedSubsort", value),
        tooltip: {
          position: "top",
          text: subsortTooltips.claimedSubsort
        }
      }
    ))), /* @__PURE__ */ __h(SettingsRow, null, /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Ignored Subsort:",
        options: ignoredSubsortManaOptions,
        value: reorderQuests.ignoredSubsort,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        maxOptionsVisible: ignoredSubsortManaOptions.length,
        onSelectionChange: (value) => updateSubsort("ignoredSubsort", value),
        tooltip: {
          position: "top",
          text: subsortTooltips.ignoredSubsort
        }
      }
    )), /* @__PURE__ */ __h(SettingsRowItem, null, /* @__PURE__ */ __h(
      SettingsSelect,
      {
        label: "Expired Subsort:",
        options: expiredSubsortManaOptions,
        value: reorderQuests.expiredSubsort,
        selectionMode: "single",
        disabled,
        fullWidth: true,
        maxOptionsVisible: expiredSubsortManaOptions.length,
        onSelectionChange: (value) => updateSubsort("expiredSubsort", value),
        tooltip: {
          position: "top",
          text: subsortTooltips.expiredSubsort
        }
      }
    ))), /* @__PURE__ */ __h(SettingsSubheader, null, " Quest Page Memory "), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        checked: reorderQuests.rememberQuestPageSort,
        disabled,
        label: "Remember the selected Quest page sort:",
        onChange: (checked) => updateRememberSetting("rememberQuestPageSort", checked),
        bottomSpacing: "5",
        tooltip: {
          position: "top",
          text: "When disabled, the Quests page opens with the Questify sort option each time."
        }
      }
    ), /* @__PURE__ */ __h(
      SettingsSubtleSwitch,
      {
        checked: reorderQuests.rememberQuestPageFilters,
        disabled,
        label: "Remember the selected Quest page filters:",
        onChange: (checked) => updateRememberSetting("rememberQuestPageFilters", checked),
        tooltip: {
          position: "top",
          text: "When disabled, the Quests page opens without task or reward filters each time."
        }
      }
    ));
  }

  // vendor/Equicord/src/equicordplugins/questify/components/settingsSearch.tsx
  var KONAMI_CODE_LABEL = "Konami Code";
  var KONAMI_ARROWS = { ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192" };
  function SettingsSearch() {
    const query = useSettingsSearchQuery();
    const matchCount = useSettingsSearchMatchCount();
    const [inputValue, setInputValue] = useState2(query);
    useEffect2(() => {
      if (!inputValue.trim() || inputValue === KONAMI_CODE_LABEL) {
        setSettingsSearchQuery("");
        return;
      }
      const timeout = setTimeout(() => setSettingsSearchQuery(inputValue), 250);
      return () => clearTimeout(timeout);
    }, [inputValue]);
    useEffect2(() => () => setSettingsSearchQuery(""), []);
    function handleChange(value) {
      const code = value.toLowerCase().replace(/[\s,]/g, "").replace(/up/g, "\u2191").replace(/down/g, "\u2193").replace(/left/g, "\u2190").replace(/right/g, "\u2192");
      if (code === "\u2191\u2191\u2193\u2193\u2190\u2192\u2190\u2192ba") {
        const settings2 = getQuestifySettings();
        settings2.usedKonamiCode = settings2.usedKonamiCode !== true;
        showToast({ text: `Quest Automation ${settings2.usedKonamiCode ? "Unlocked" : "Locked"}.`, variant: "success", duration: 5e3 });
        setInputValue(KONAMI_CODE_LABEL);
        setSettingsSearchQuery("");
        return;
      }
      setInputValue(value);
    }
    function handleKeyDown(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.nativeEvent.isComposing) return;
      const arrow = KONAMI_ARROWS[event.key];
      if (!arrow) return;
      const input = event.target;
      if (!(input instanceof HTMLInputElement)) return;
      event.preventDefault();
      const isCodeLabel = input.value === KONAMI_CODE_LABEL;
      const start = isCodeLabel ? 0 : input.selectionStart ?? input.value.length;
      const end = isCodeLabel ? input.value.length : input.selectionEnd ?? start;
      input.setRangeText(arrow, start, end, "end");
      handleChange(input.value);
    }
    return /* @__PURE__ */ __h("div", { className: q("settings-search") }, /* @__PURE__ */ __h(
      TextInput,
      {
        type: "search",
        "aria-label": "Search Questify Settings",
        placeholder: "Search Questify Settings...",
        value: inputValue,
        onChange: handleChange,
        onKeyDown: handleKeyDown
      }
    ), query.trim() && matchCount === 0 && /* @__PURE__ */ __h("div", { className: q("settings-search-empty"), role: "status" }, "No matching settings."));
  }

  // vendor/Equicord/src/equicordplugins/questify/settings/store.ts
  var MIGRATION_TARGET = 2;
  if (PlainSettings3.plugins.Questify) {
    let currentSettings = PlainSettings3.plugins.Questify;
    const initialMigrationVersion = currentSettings.migrationVersion;
    let migrationVersion = initialMigrationVersion ?? 0;
    if (migrationVersion === 0) {
      currentSettings = { enabled: currentSettings.enabled, migrationVersion: 1 };
      PlainSettings3.plugins.Questify = currentSettings;
      migrationVersion = 1;
    }
    if (migrationVersion === 1) {
      const oldIncludedTypes = currentSettings.questButtonIncludedTypes && typeof currentSettings.questButtonIncludedTypes === "object" ? currentSettings.questButtonIncludedTypes : null;
      const oldAutoCompleteTypes = currentSettings.autoCompleteQuestTypes && typeof currentSettings.autoCompleteQuestTypes === "object" ? currentSettings.autoCompleteQuestTypes : null;
      if (oldIncludedTypes) {
        const excludedCombinations = [];
        for (const rewardType of allQuestRewardTypes) {
          const rewardIncluded = oldIncludedTypes[rewardType] !== false;
          for (const taskType of allQuestTaskTypes) {
            const taskIncluded = oldIncludedTypes[taskType] !== false;
            if (!(rewardIncluded && taskIncluded)) {
              excludedCombinations.push(getQuestCombinationKey(rewardType, taskType));
            }
          }
        }
        currentSettings.preventNotificationCombinations = excludedCombinations;
      }
      if (oldAutoCompleteTypes) {
        const enabledTasks = autoCompleteQuestTaskTypes.filter(
          (taskType) => oldAutoCompleteTypes[taskType] === true && (!oldIncludedTypes || oldIncludedTypes[taskType] !== false)
        );
        const allowedRewards = oldIncludedTypes ? allQuestRewardTypes.filter((rewardType) => oldIncludedTypes[rewardType] !== false) : Array.from(allQuestRewardTypes);
        const autoCompleteCombinations = [];
        for (const rewardType of allowedRewards) {
          for (const taskType of enabledTasks) {
            autoCompleteCombinations.push(getQuestCombinationKey(rewardType, taskType));
          }
        }
        currentSettings.autoCompleteQuestCombinations = autoCompleteCombinations;
      }
      delete currentSettings.questButtonIncludedTypes;
      delete currentSettings.autoCompleteQuestTypes;
      currentSettings.migrationVersion = 2;
      migrationVersion = 2;
    }
    if (migrationVersion !== initialMigrationVersion) {
      SettingsStore.markAsChanged();
    }
  }
  var settings = definePluginSettings({
    migrationVersion: {
      type: OptionType.NUMBER,
      description: "The current migration version of the settings.",
      default: MIGRATION_TARGET,
      hidden: true
    },
    acknowledgedNotices: {
      type: OptionType.CUSTOM,
      description: "One-time notices that the user has acknowledged.",
      default: { ...defaultAcknowledgedNotices },
      hidden: true
    },
    settingsSearch: {
      type: OptionType.COMPONENT,
      component: store_default.wrap(SettingsSearch),
      description: "Search Questify settings."
    },
    questFeatures: {
      type: OptionType.COMPONENT,
      component: store_default.wrap(QuestFeaturesSetting),
      description: "Select which Quest features to disable."
    },
    disableQuestsEverything: {
      type: OptionType.BOOLEAN,
      description: "Disable all Quest features.",
      default: defaultDisableQuestsEverything,
      restartNeeded: true,
      hidden: true
    },
    disableSponsoredBanner: {
      type: OptionType.BOOLEAN,
      description: "Disable the sponsored banner on the Quest page.",
      default: defaultDisableSponsoredBanner,
      hidden: true
    },
    disableAccountPanelPromo: {
      type: OptionType.BOOLEAN,
      description: "Disable the promoted Quest popup above your account panel.",
      default: defaultDisableAccountPanelPromo,
      hidden: true
    },
    disableAccountPanelQuestProgress: {
      type: OptionType.BOOLEAN,
      description: "Disable active and completed Quest progress above your account panel.",
      default: defaultDisableAccountPanelQuestProgress,
      restartNeeded: true,
      hidden: true
    },
    disableOrbsAndQuestsBadges: {
      type: OptionType.BOOLEAN,
      description: "Disable the Quest badge on user profiles.",
      default: defaultDisableOrbsAndQuestsBadges,
      restartNeeded: true,
      hidden: true
    },
    disableFriendsListPromo: {
      type: OptionType.BOOLEAN,
      description: "Disable the promotion of Quests for games played by friends.",
      default: defaultDisableFriendsListPromo,
      restartNeeded: true,
      hidden: true
    },
    disableMembersListPromo: {
      type: OptionType.BOOLEAN,
      description: "Disable the actively playing icon in members list items.",
      default: defaultDisableMembersListPromo,
      restartNeeded: true,
      hidden: true
    },
    allowChangingDangerousSettings: {
      type: OptionType.BOOLEAN,
      description: "Allow changing dangerous settings.",
      default: defaultAllowChangingDangerousSettings,
      hidden: true
    },
    resumeInterruptedQuests: {
      type: OptionType.BOOLEAN,
      description: "Resume auto-completing Quests after a reload or restart.",
      default: defaultResumeInterruptedQuests,
      restartNeeded: true,
      hidden: true
    },
    makeMobileVideoQuestsDesktopCompatible: {
      type: OptionType.BOOLEAN,
      description: "Make mobile-only Video Quests compatible with desktop.",
      default: defaultMakeMobileVideoQuestsDesktopCompatible,
      restartNeeded: true,
      hidden: true
    },
    hideNonAutoCompletableQuests: {
      type: OptionType.BOOLEAN,
      description: "Hide incomplete Quests without a supported and enabled auto-complete task.",
      default: defaultHideNonAutoCompletableQuests,
      hidden: true
    },
    autoEnrollQuests: {
      type: OptionType.BOOLEAN,
      description: "Automatically enroll in eligible available Quests on successful fetches while Discord is running.",
      default: defaultAutoEnrollQuests,
      hidden: true
    },
    autoCompleteQuests: {
      type: OptionType.BOOLEAN,
      description: "Automatically enroll in and complete eligible available Quests with supported and enabled task types on successful fetches while Discord is running.",
      default: defaultAutoCompleteQuests,
      hidden: true
    },
    staggerSequentialAutoCompletes: {
      type: OptionType.BOOLEAN,
      description: "Stagger sequentially auto-completing Quests with 5s-3m delays.",
      default: defaultStaggerSequentialAutoCompletes,
      hidden: true
    },
    autoCompleteQuestsSimultaneously: {
      type: OptionType.BOOLEAN,
      description: "Simultaneously auto-complete Quests rather than sequentially.",
      default: defaultAutoCompleteQuestsSimultaneously,
      restartNeeded: true,
      hidden: true
    },
    completeVideoQuestsQuicker: {
      type: OptionType.BOOLEAN,
      description: "Use Discord's progress leeway and elapsed enrollment time for Video Quest auto-completion.",
      default: defaultCompleteVideoQuestsQuicker,
      restartNeeded: true,
      hidden: true
    },
    preventVideoQuestsPausing: {
      type: OptionType.BOOLEAN,
      description: "Prevent pausing the video when the Quest modal loses focus.",
      default: defaultPreventVideoQuestsPausing,
      restartNeeded: true,
      hidden: true
    },
    autoCompleteQuestCombinations: {
      type: OptionType.CUSTOM,
      description: "Which reward and task combinations to auto-complete.",
      default: Array.from(defaultAutoCompleteQuestCombinations),
      restartNeeded: true,
      hidden: true
    },
    questRelevancy: {
      type: OptionType.COMPONENT,
      component: store_default.wrap(QuestRelevancySetting),
      description: "Filter which Quests are eligible for various Questify settings."
    },
    preventNotificationCombinations: {
      type: OptionType.CUSTOM,
      description: "Reward and task combinations ignored by Quest Button visibility, badge count, and new Quest alerts.",
      default: Array.from(defaultPreventNotificationCombinations),
      hidden: true
    },
    preventNotificationTerms: {
      type: OptionType.STRING,
      description: "Comma-separated terms ignored by Quest Button visibility, badge count, and new Quest alerts.",
      default: defaultPreventNotificationTerms,
      hidden: true
    },
    hiddenQuestCombinations: {
      type: OptionType.CUSTOM,
      description: "Reward and task combinations hidden from the Quests page and ignored by all Questify settings.",
      default: Array.from(defaultHiddenQuestCombinations),
      hidden: true
    },
    hiddenQuestTerms: {
      type: OptionType.STRING,
      description: "Comma-separated terms hidden from the Quests page and ignored by all Questify settings.",
      default: defaultHiddenQuestTerms,
      hidden: true
    },
    questButton: {
      type: OptionType.COMPONENT,
      component: store_default.wrap(QuestButtonSetting),
      description: "Customize the Quest button in the server list."
    },
    questButtonDisplay: {
      type: OptionType.CUSTOM,
      description: "Which display type to use for the Quest button in the server list.",
      default: defaultQuestButtonDisplay,
      restartNeeded: true,
      hidden: true
    },
    questButtonIndicator: {
      type: OptionType.CUSTOM,
      description: "Which display type to use for the unclaimed indicator on the Quest button in the server list.",
      default: defaultQuestButtonIndicator,
      hidden: true
    },
    questButtonBadgeCount: {
      type: OptionType.NUMBER,
      description: "The current number of relevant unclaimed Quests.",
      default: defaultQuestButtonBadgeCount,
      hidden: true
    },
    questButtonBadgeColor: {
      type: OptionType.NUMBER | OptionType.CUSTOM,
      description: "The color of the Quest button badge in the server list.",
      default: defaultQuestButtonBadgeColor,
      hidden: true
    },
    questButtonLeftClickAction: {
      type: OptionType.CUSTOM,
      description: "The action to perform when left-clicking the Quest button in the server list.",
      default: defaultLeftClickAction,
      hidden: true
    },
    questButtonMiddleClickAction: {
      type: OptionType.CUSTOM,
      description: "The action to perform when middle-clicking the Quest button in the server list.",
      default: defaultMiddleClickAction,
      hidden: true
    },
    questButtonRightClickAction: {
      type: OptionType.CUSTOM,
      description: "The action to perform when right-clicking the Quest button in the server list.",
      default: defaultRightClickAction,
      hidden: true
    },
    questNotifications: {
      type: OptionType.COMPONENT,
      component: store_default.wrap(QuestNotificationsSetting),
      description: "Configure Quest completed and new Quest detected notifications."
    },
    notifyOnQuestComplete: {
      type: OptionType.BOOLEAN,
      description: "Show a notification when a Quest is completed.",
      default: defaultNotifyOnQuestComplete,
      hidden: true
    },
    notifyOnNewQuests: {
      type: OptionType.BOOLEAN,
      description: "Show a notification when new Quests are detected.",
      default: defaultNotifyOnNewQuests,
      hidden: true
    },
    notifyOnNewExcludedQuests: {
      type: OptionType.BOOLEAN,
      description: "Show a notification when new excluded Quests are detected.",
      default: defaultNotifyOnNewExcludedQuests,
      hidden: true
    },
    questCompletedAlertSound: {
      type: OptionType.STRING | OptionType.CUSTOM,
      description: "The sound to play when a Quest is completed.",
      default: defaultQuestCompletedAlertSound,
      hidden: true
    },
    questCompletedAlertVolume: {
      type: OptionType.NUMBER,
      description: "The volume for the Quest completed alert sound.",
      default: defaultQuestCompletedAlertVolume,
      hidden: true
    },
    questFetchInterval: {
      type: OptionType.NUMBER,
      description: "The interval in seconds to fetch Quests from Discord.",
      default: defaultQuestFetchInterval,
      hidden: true
    },
    newQuestAlertSound: {
      type: OptionType.STRING | OptionType.CUSTOM,
      description: "The sound to play when new Quests are detected.",
      default: defaultNewQuestAlertSound,
      hidden: true
    },
    newQuestAlertVolume: {
      type: OptionType.NUMBER,
      description: "The volume for the new Quest alert sound.",
      default: defaultNewQuestAlertVolume,
      hidden: true
    },
    newExcludedQuestAlertSound: {
      type: OptionType.STRING | OptionType.CUSTOM,
      description: "The sound to play when new excluded Quests are detected.",
      default: defaultNewExcludedQuestAlertSound,
      hidden: true
    },
    newExcludedQuestAlertVolume: {
      type: OptionType.NUMBER,
      description: "The volume for the new excluded Quest alert sound.",
      default: defaultNewExcludedQuestAlertVolume,
      hidden: true
    },
    questTiles: {
      type: OptionType.COMPONENT,
      component: store_default.wrap(QuestTilesSetting),
      description: "Customize the appearance of Quest tiles in the Quests page."
    },
    questTileUnclaimedColor: {
      type: OptionType.CUSTOM,
      description: "The color of unclaimed Quest tiles in the Quests page.",
      default: { ...defaultQuestTileUnclaimedColorSetting },
      hidden: true
    },
    questTileClaimedColor: {
      type: OptionType.CUSTOM,
      description: "The color of claimed Quest tiles in the Quests page.",
      default: { ...defaultQuestTileClaimedColorSetting },
      hidden: true
    },
    questTileIgnoredColor: {
      type: OptionType.CUSTOM,
      description: "The color of ignored Quest tiles in the Quests page.",
      default: { ...defaultQuestTileIgnoredColorSetting },
      hidden: true
    },
    questTileExpiredColor: {
      type: OptionType.CUSTOM,
      description: "The color of expired Quest tiles in the Quests page.",
      default: { ...defaultQuestTileExpiredColorSetting },
      hidden: true
    },
    questTileGradient: {
      type: OptionType.STRING,
      description: "Style of the gradient used in the Quest tiles.",
      default: defaultQuestTileGradient,
      hidden: true
    },
    questTilePreload: {
      type: OptionType.BOOLEAN,
      description: "Attempt to preload the assets for the Quest tiles.",
      default: defaultQuestTilePreload,
      hidden: true
    },
    reorderQuests: {
      type: OptionType.COMPONENT,
      description: "Sort Quests by their status.",
      component: store_default.wrap(ReorderQuestsSetting)
    },
    questOrder: {
      type: OptionType.CUSTOM,
      description: "Sort order for Quest status groups.",
      default: Array.from(defaultQuestOrder),
      hidden: true
    },
    hiddenQuestStatuses: {
      type: OptionType.CUSTOM,
      description: "Quest status groups to hide.",
      default: Array.from(defaultHiddenQuestStatuses),
      hidden: true
    },
    unclaimedSubsort: {
      type: OptionType.STRING,
      description: "Subsort method for unclaimed Quests.",
      default: defaultUnclaimedSubsort,
      hidden: true
    },
    claimedSubsort: {
      type: OptionType.STRING,
      description: "Subsort method for claimed Quests.",
      default: defaultClaimedSubsort,
      hidden: true
    },
    ignoredSubsort: {
      type: OptionType.STRING,
      description: "Subsort method for ignored Quests.",
      default: defaultIgnoredSubsort,
      hidden: true
    },
    expiredSubsort: {
      type: OptionType.STRING,
      description: "Subsort method for expired Quests.",
      default: defaultExpiredSubsort,
      hidden: true
    },
    isOnQuestsPage: {
      type: OptionType.BOOLEAN,
      description: "Whether the user is currently on the Quests page.",
      default: defaultIsOnQuestsPage,
      hidden: true
    },
    rememberQuestPageSort: {
      type: OptionType.BOOLEAN,
      description: "Remember the last used sort on the Quests page.",
      default: defaultRememberQuestPageSort,
      hidden: true
    },
    rememberQuestPageFilters: {
      type: OptionType.BOOLEAN,
      description: "Remember the last used filters on the Quests page.",
      default: defaultRememberQuestPageFilters,
      hidden: true
    },
    lastQuestPageSort: {
      type: OptionType.STRING,
      description: "Remember the last used sort on the Quests page.",
      default: defaultLastQuestPageSort,
      hidden: true
    },
    lastQuestPageFilters: {
      type: OptionType.CUSTOM,
      description: "Remember the last used filters on the Quests page.",
      default: defaultLastQuestPageFilters,
      hidden: true
    },
    ignoredQuestIDs: {
      type: OptionType.CUSTOM,
      description: "An array of Quest IDs that are ignored.",
      default: defaultIgnoredQuestIDs,
      hidden: true
    },
    resumeQuestIDs: {
      type: OptionType.CUSTOM,
      description: "An array of Quest IDs that are being or are queued to be auto-completed in the background.",
      default: defaultResumeQuestIDs,
      hidden: true
    }
  }).withPrivateSettings();

  // bridge-empty:./styles.css?managed::Equicord/src/equicordplugins/questify/index.tsx
  var questify_default4 = "";

  // vendor/Equicord/src/equicordplugins/questify/index.tsx
  var isPluginStarted = false;
  var activeAccountUserId = null;
  var accountSessionGeneration = 0;
  var didAttemptAutoCompleteResume = false;
  var notifiedCompletedQuests = /* @__PURE__ */ new Set();
  var optimisticProgressQuests = /* @__PURE__ */ new Set();
  var enabledOnStartup = PlainSettings.plugins.Questify?.enabled;
  function syncOptimisticProgressQuest(questId) {
    if (!questId) {
      return false;
    }
    const quest = QuestStore.getQuest(questId);
    const hasOptimisticProgress = Boolean(quest?.userStatus) && hasQuestOptimisticProgress(quest);
    const hadOptimisticProgress = optimisticProgressQuests.has(questId);
    if (hasOptimisticProgress === hadOptimisticProgress) {
      return false;
    }
    if (hasOptimisticProgress) {
      optimisticProgressQuests.add(questId);
    } else {
      optimisticProgressQuests.delete(questId);
    }
    return true;
  }
  function createQuestEnrollmentGuard() {
    const userId = getCurrentUserId();
    const generation = accountSessionGeneration;
    return () => userId !== null && getCurrentUserId() === userId && accountSessionGeneration === generation;
  }
  function setOnQuestsPage(force) {
    getQuestifySettings().isOnQuestsPage = force ?? window.location.pathname === QUEST_PAGE;
  }
  function startPerAccountTasks(source) {
    const userId = getCurrentUserId();
    if (!isPluginStarted || getQuestifySettings().disableQuestsEverything || !userId || activeAccountUserId === userId) {
      return;
    }
    if (activeAccountUserId) {
      accountSessionGeneration++;
      stopPerAccountTasks("ACCOUNT_CHANGE");
    }
    setInitialQuestDataFetched(false);
    didAttemptAutoCompleteResume = false;
    const startedAt = Date.now();
    setOnQuestsPage();
    initializeQuestAutomation();
    startAutoFetchingQuests();
    fetchAndDispatchQuests();
    activeAccountUserId = userId;
    QL.info(`START_TASKS-${source.toUpperCase()}`, { startedAt });
  }
  function stopPerAccountTasks(source, preserveResume = true) {
    const stoppedAt = Date.now();
    setOnQuestsPage();
    disposeQuestAutomation();
    stopAutoFetchingQuests();
    notifiedCompletedQuests.clear();
    optimisticProgressQuests.clear();
    stopAllAutoCompletes({ manual: false, preserveResume, terminalHeartbeat: true, userId: activeAccountUserId });
    activeAccountUserId = null;
    QL.info(`STOP_TASKS-${source.toUpperCase()}`, { stoppedAt });
  }
  function resumeAutoCompletesIfReady() {
    if (didAttemptAutoCompleteResume || !initialQuestDataFetched) {
      return;
    }
    didAttemptAutoCompleteResume = true;
    resumeInterruptedAutoCompletes();
  }
  var Button2 = findComponentByCodeLazy("BUTTON_LOADING_STARTED_LABEL)),");
  function renderEnrolledIncompleteButton(args) {
    const props = getQuestButtonProps({ quest: args.quest });
    if (!props) {
      return null;
    }
    return /* @__PURE__ */ __h(ErrorBoundary, { noop: true }, /* @__PURE__ */ __h(
      Button2,
      {
        size: args.size,
        variant: "secondary",
        disabled: false,
        fullWidth: true,
        ...props
      }
    ));
  }
  function renderOrbsBalance(balance) {
    return /* @__PURE__ */ __h("span", { style: { fontSize: "90%" } }, balance);
  }
  var questify_default5 = utils_types_default({
    name: "Questify",
    description: "Enhance specific Quest features, disable annoyances, or completely remove Quests.",
    tags: ["Appearance", "Customisation", "Privacy", "Utility"],
    authors: [EquicordDevs.Etorix],
    dependencies: ["AudioPlayerAPI", "ServerListAPI"],
    startAt: StartAt.Init,
    // Needed in order to beat Read All Messages to inserting above the server list.
    managedStyle: questify_default4,
    settings,
    appendHiddenQuestStatuses,
    canOpenDevToolsWindow,
    canAutoCompleteQuest,
    createQuestEnrollmentGuard,
    disguiseHomeButton,
    renderEnrolledIncompleteButton,
    getActiveAutoCompletes,
    getQuestProcessingBatches,
    getLastSortChoice,
    getQuestAutoCompleteProgress,
    getQuestEmbedProgress,
    getQuestButtonProps,
    getQuestClaimDeadlineText,
    getQuestFilterMenuProps,
    getQuestPanelOverride,
    getQuestPanelPercentComplete,
    getQuestPanelSubtitleText,
    getQuestTileClasses,
    getQuestTileStyle,
    getSettingsModalOpen,
    hasEnabledAutoCompleteQuestTypes,
    normalizeQuestName,
    openDevToolsWindow,
    processQuestForAutoComplete,
    questifyFilterGroup,
    rerenderQuests,
    resolveFilterChoices,
    setHeartbeatStackTracePatchSucceeded,
    setLastFilterChoices,
    setLastSortChoice,
    setVideoProgressStackTracePatchSucceeded,
    shouldForceQuestPanelVisible,
    shouldPreloadQuestAssets,
    shouldRestoreExpiredQuest,
    sortQuests,
    stopQuestAutoComplete,
    useQuestHomeVisibility,
    useQuestRerender,
    renderOrbsBalance,
    patches: [
      {
        // Prevent color picker modal and dummy Quest button context menu modal
        // from force scrolling back up to the top of the settings when closed.
        find: ",NodeFilter.SHOW_ELEMENT,{acceptNode:function(",
        replacement: {
          match: /\.focus\(\)/g,
          replace: ".focus({preventScroll:$self.getSettingsModalOpen()?!0:undefined})"
        }
      },
      {
        // Prevents the DMs Quests tab from counting as part of the
        // DM button highlight logic while the Quest button is visible.
        find: "GLOBAL_DISCOVERY),",
        predicate: () => !getQuestifySettings().disableQuestsEverything && showQuestButton(getQuestifySettings().questButtonDisplay, 1, true),
        replacement: {
          match: /(pathname:(\i)}.{0,400}?return )/,
          replace: "$1$self.disguiseHomeButton($2)?false:"
        }
      },
      {
        // Hides the Quest icon on members list nameplates.
        find: '("ActivityStatus"),',
        predicate: () => getQuestifySettings().disableQuestsEverything || getQuestifySettings().disableMembersListPromo,
        replacement: {
          match: /,hasQuest:(?=\i=!1)/,
          replace: ",questifyInvalid1:"
        }
      },
      {
        // Hides the Friends List "Active Now" promotion.
        find: "`application-stream-",
        predicate: () => getQuestifySettings().disableQuestsEverything || getQuestifySettings().disableFriendsListPromo,
        replacement: [
          {
            match: /(?<=let{party:\i,onChannelContextMenu:\i,)quest:(\i)/,
            replace: "questifyInvalid2:$1=null"
          }
        ]
      },
      {
        // Hides Quests tab in the DMs tab list.
        find: '.QUEST_HOME)},"quests")',
        predicate: () => getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            match: /(?<="family-center"\)(?:&&undefined)?:null,)/,
            replace: "null&&"
          }
        ]
      },
      {
        // Hides the Quest & Orbs badges on user profiles.
        find: ".VIDEO_TILE_BACKGROUND]:12",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything && getQuestifySettings().disableOrbsAndQuestsBadges,
        replacement: [
          {
            match: /(,{badges:\i)(?=,overflowCount:\i,displayProfile:\i)/,
            replace: '$1.filter(badge=>!["quest_completed","orb_profile_badge"].includes(badge.id))'
          }
        ]
      },
      {
        // Overrides the account panel Quest popup and progress display.
        find: 'collapsed-with-rewards":"collapsed-without-rewards',
        replacement: {
          match: /(?<=function\(\)\{)(let (\i)=\(0,\i\.\i\)\(\),\i=\(0,\i\.\i\)\(.{0,55}?\);)(?=switch\(\2\.type\)\{case (\i\.\i\.QUEST):)/,
          replace: "void $self.useQuestRerender();$1$2=$self.getQuestPanelOverride($2,$3);if(null==$2)return null;"
        }
      },
      {
        // Prevents fetching Quests.
        find: 'type:"QUESTS_FETCH_CURRENT_QUESTS_BEGIN"',
        group: true,
        predicate: () => getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            // QUESTS_FETCH_CURRENT_QUESTS_BEGIN
            match: /(?<=if\(\i.\i.isFetchingCurrentQuests)/,
            replace: "||true"
          },
          {
            // QUESTS_FETCH_QUEST_TO_DELIVER_BEGIN
            match: /(?=let [^;]+\.recordQuestRequestAttempt\()/,
            replace: "return;"
          }
        ]
      },
      {
        // Fixes the progress tracking for Quests.
        find: ",{progressTextAnimation:",
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: {
          match: /(let{percentComplete:[^}]+}=)(\i)/,
          replace: "const questifyProgress=$self.getQuestPanelPercentComplete({...$2,quest:$2.children?.props?.quest});$1Object.assign({},$2,questifyProgress??{})"
        }
      },
      {
        // Overrides the title and subtitle to provide more useful information for Quests being completed.
        find: '"progress-title"',
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: {
          match: /(?<={quest:(\i).{0,250}?return.{0,150}?,percentComplete:\i.{0,280}?"progress-title",children.{0,115}?children:)(\i.{0,50}"progress-subtitle",isTextTransition:!0,children.{0,115}?children:)/,
          replace: "$self.normalizeQuestName($1)??$2$self.getQuestPanelSubtitleText($1)??"
        }
      },
      {
        // Formats the Orbs balance in the default balance counter on the Quests page with locale string formatting.
        find: '("BalanceCounter")',
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            match: /(`\${(\i).toFixed\(0\)}`.length)/,
            replace: "$1+($2>=1e6?0.8:$2>=1e3?0.4:0)"
          },
          {
            match: /(?<=children:\i.to\(\i=>`\${\i).toFixed\(0\)/,
            replace: ".toLocaleString(undefined,{maximumFractionDigits:0})"
          }
        ]
      },
      {
        // Formats the Orbs balance in the balance popout on the Quests page with locale string formatting.
        find: 'location:"BalanceWidgetMenu"',
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            match: /(?<=children:)(\i\?\?0)/,
            replace: "$self.renderOrbsBalance(($1).toLocaleString(undefined,{maximumFractionDigits:0}))"
          }
        ]
      },
      {
        // Guards enrollment results across account changes and exposes native errors.
        find: 'type:"QUESTS_ENROLL_BEGIN",',
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            match: /\i\.\i\.dispatch\(\{type:"QUESTS_ENROLL_BEGIN",questId:\i\}\);/,
            replace: "const questifyEnrollmentIsCurrent=$self.createQuestEnrollmentGuard();$&"
          },
          {
            match: /(?=return \i\.\i\.dispatch\(\{type:"QUESTS_ENROLL_SUCCESS",)/,
            replace: 'if(!questifyEnrollmentIsCurrent())return{type:"cancelled"};'
          },
          {
            match: /catch\{(return \i\.\i\.dispatch\(\{type:"QUESTS_ENROLL_FAILURE",questId:\i\}\),\{type:"unknown_error")/,
            replace: 'catch(error){if(!questifyEnrollmentIsCurrent())return{type:"cancelled"};$1,error'
          }
        ]
      },
      {
        // Removes stack traces from Quest auto-complete network actions and marks both patches as healthy.
        find: "NetworkActionNames.QUEST_VIDEO_PROGRESS,",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything && hasEnabledAutoCompleteQuestTypes(),
        replacement: [
          {
            match: /(async function \i\(\i,\i\)\{await \i\.\i\.post\(\{url:\i\.\i\.QUESTS_VIDEO_PROGRESS.{0,250}?stack_trace:)Error\(\)\.stack\?\?""/,
            replace: '$self.setVideoProgressStackTracePatchSucceeded();$1""'
          },
          {
            match: /(async function \i\(\i\)\{let\{questId:\i,streamKey:\i.{0,450}?stack_trace:)Error\(\)\.stack\?\?""/,
            replace: '$self.setHeartbeatStackTracePatchSucceeded();$1""'
          }
        ]
      },
      {
        // Prevents video quests from pausing on lost focus or visibility.
        find: "trackQuestVideoFocusChange:",
        predicate: () => !getQuestifySettings().disableQuestsEverything && getQuestifySettings().preventVideoQuestsPausing,
        replacement: {
          match: /(?<=pauseOnLostVisibility:)!\i/,
          replace: "false"
        }
      },
      {
        find: "removeExpiredQuests:!0",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            match: /(?<=,{questHomeHero:(\i),isLoading:(\i),confirmedEmpty:(\i)}=.{0,300}?ORBS_BALANCE_MENU}\)},\[\]\);)/,
            replace: "const questifyVisibility=$self.useQuestHomeVisibility($1,$2,$3);({questHomeHero:$1,isLoading:$2,confirmedEmpty:$3}=questifyVisibility);"
          },
          {
            match: /(?<=banner:\i===\i.\i.ALL&&!\i&&)/,
            replace: "!questifyVisibility.hideBanner&&"
          },
          {
            // Share the temporary checkbox with the All Quests list.
            match: /(?=,GridComponent:\i\?)/,
            replace: ",questifyVisibility"
          },
          {
            // Render the Questify group through Discord's checkbox list.
            match: /(\i)(\.map\(\(\i,\i\)=>\{let \i=\i\.options\.map\((\i)=>\(\{label:)/,
            replace: "[...$1,$self.questifyFilterGroup]$2$3.label??"
          },
          {
            match: /(?<=,)\{onChange:(\i),selectedFilters:(\i)\}/,
            replace: "$self.getQuestFilterMenuProps($2,$1,questifyVisibility)"
          },
          {
            // Clear the temporary checkbox when the empty-state Clear Filters button is clicked, without clearing it during hero scrollToQuest.
            match: /(?<=,onClearFilters:)(\i)(?=\}\))/,
            replace: "()=>{questifyVisibility.setShowHiddenQuests(false);$1();}"
          },
          {
            // Subscribes the Quest page sort/filter state to Questify rerenders.
            match: /\{(GridComponent:\i=\i,ref:\i,\.\.\.\i\}=\i,\i=\i\.useRef\(null\),)/,
            replace: "{questifyVisibility,$1questRerenderTrigger=$self.useQuestRerender(),"
          },
          {
            // Set the initial sort method.
            match: /(?<=\?\?)(\i\.\i\.SUGGESTED)/,
            replace: "$self.getLastSortChoice()??$1"
          },
          {
            // Stabilize selected filters across URL and remembered sources and update sort/filter memory when they change.
            match: /(useMemo\(\(\)=>)(.{0,180}?get\(\i\)\))\?\?(\i),\[(\i)\]\),(\i=\i\.useCallback\((\i)=>{)(.{0,60}?useCallback\((\i)=>{)/,
            replace: "$1$self.resolveFilterChoices($2,$3),[$4,questRerenderTrigger]),$5$self.setLastSortChoice($6);$7$self.setLastFilterChoices($8);$self.rerenderQuests();"
          },
          {
            // Update the last used sort and filter choices when the toggle setting for either is changed.
            match: /\{(sortMethod:(\i),filters:(\i),removeExpiredQuests:!0\}\),\[\2,\3)/,
            replace: "$self.setLastSortChoice($2),$self.setLastFilterChoices($3),{showHiddenQuests:questifyVisibility.showHiddenQuests,$1,questifyVisibility.showHiddenQuests"
          }
        ]
      },
      {
        find: "config.taskConfigV2.tasks).length)return",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything && hasEnabledAutoCompleteQuestTypes(),
        replacement: [
          {
            // Overwrite button props for UNENROLLED Quests.
            match: /(?<=,text:\i,icon:\i,iconPosition:\i,fullWidth:!0)(?=,"aria-disabled":\i\|\|void 0)/,
            replace: ",...($self.getQuestButtonProps(arguments[0])??{})"
          },
          {
            // Overwrite button props for ENROLLED/INCOMPLETE Quests.
            match: /(case \i\.\i\.(?:ENROLLED|INCOMPLETE):return)(?=\(0,\i\.jsx\)\(\i,\{quest:(\i),taskType:\i(?:\.type)?,size:(\i),)/g,
            replace: "$1 $self.renderEnrolledIncompleteButton({quest:$2,size:$3})||"
          }
        ]
      },
      {
        // Overwrite button props for Quest bar.
        find: 'collapsed-with-rewards":"collapsed-without-rewards',
        predicate: () => !getQuestifySettings().disableQuestsEverything && hasEnabledAutoCompleteQuestTypes(),
        replacement: {
          match: /(?<=SELECT&&!\i&&!\i,(\i)=null;)(return )(\i\?\i=\(0,\i.\i\)\(\i,{quest:(\i))/,
          replace: 'const questifyButton=$self.renderEnrolledIncompleteButton({quest:$4,size:"sm"});$2questifyButton?$1=questifyButton:$3'
        }
      },
      {
        // Keeps Questify completion progress visible when Discord marks the native Quest bar dismissed.
        find: "handleGameSheetOpened:",
        predicate: () => !getQuestifySettings().disableQuestsEverything && !getQuestifySettings().disableAccountPanelQuestProgress,
        replacement: {
          match: /(?<=isLoading:\i}=\(0,\i\.\i\)\(\),\i=\i\.useContext\(\i\.\i\),\i=\i\|\|\i&&)(\i)/,
          replace: "($1||$self.shouldForceQuestPanelVisible(arguments[0].quest))"
        }
      },
      {
        find: "questNameHeadingId",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            // Prefer the auto-complete CTA over the console platform selector.
            match: /(\i===\i\.\i\.ENROLLED&&)(?=\(0,\i\.\i\)\((\i)\))/,
            replace: "$1!$self.canAutoCompleteQuest($2)&&"
          },
          {
            // Prefer the auto-complete CTA over the desktop-only external-link row.
            match: /(\(\i===\i\.\i\.ENROLLED\|\|\i===\i\.\i\.INCOMPLETE\)&&)(?=\(0,\i\.\i\)\((\i)\))/,
            replace: "$1!$self.canAutoCompleteQuest($2)&&"
          },
          {
            // Let completed/claimed Quests with CTAs use the generalized CTA row.
            match: /(\(\i===\i\.\i\.COMPLETED\|\|\i===\i\.\i\.CLAIMED\)&&)(?=\(0,\i\.\i\)\((\i)\))/,
            replace: "$1!$2.config.ctaConfig&&"
          },
          {
            // Always expose the external CTA when the Quest has one configured.
            match: /(?<=wrap:!1,children:\[)(\i)(?=&&\(0,\i\.jsx\)\(\i,\{quest:(\i))/,
            replace: "($2.config.ctaConfig||$1)"
          }
        ]
      },
      {
        find: ".GameProfileSources.QuestEmbed,",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            // Subscribes each Quest message embed to Questify's manual rerender trigger.
            match: /(?<=function \i\(\i\){)(?=let\{quest:\i,location:\i,questContentPosition:\i,sourceQuestContent:)/,
            replace: "void $self.useQuestRerender();"
          },
          {
            // Overrides the progress tracking for Quest embeds.
            match: /(?<=\{completedRatio:\i,completedRatioDisplay:\i\}=)(\(0,\i\.\i\)\((\i)\))/,
            replace: "Object.assign({},$1,$self.getQuestEmbedProgress($2)??{})"
          },
          {
            // Adds Questify tile classes and inline CSS variables.
            match: /(?<=className:)(\i\(\)\(\i.\i,\i.\i\)(?=,onMouseEnter:\i))/,
            replace: "$self.getQuestTileClasses($1,arguments[0].quest),style:$self.getQuestTileStyle(arguments[0].quest)"
          }
        ]
      },
      {
        // Show the reward claim deadline on completed, unclaimed Quest Home cards.
        find: "questNameHeadingId",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            match: /(?=let{quest:\i,isHovering)/,
            replace: "let questifyClaimDeadline=$self.getQuestClaimDeadlineText(arguments[0].quest);"
          },
          {
            match: /(?<=gamePublisher}\)\]}\),)(\i)(.{0,80}?children:)(?=\i\.intl\.format\(\i\.\i#{intl::QUESTS_TILE_BANNER_ENDS_DATE})/,
            replace: "($1&&questifyClaimDeadline==null)$2questifyClaimDeadline??"
          }
        ]
      },
      {
        find: "questNameHeadingId",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            // Subscribes each Quest tile to Questify's manual rerender trigger.
            match: /(?=return\(0,\i\.\i\)\(\i\.\i\.Provider,\{value:)/,
            replace: "void $self.useQuestRerender();"
          },
          {
            // Adds Questify tile classes and inline CSS variables.
            match: /(?<=className:)(\i\(\)\(\i\.\i,\i,.{1,40}?\))(?=,onMouseEnter)/,
            replace: "$self.getQuestTileClasses($1,arguments[0].quest),style:$self.getQuestTileStyle(arguments[0].quest)"
          },
          {
            // Skips the reward placeholder when assets are preloaded.
            match: /(?<=showPlaceholder:)(!\i)(?=,width)/g,
            replace: "$self.shouldPreloadQuestAssets()?!1:$1"
          },
          {
            // Disables lazy loading for Quest art when preloading is enabled.
            match: /(?<=onLoadComplete:\i,lazyLoad:)!0/g,
            replace: "$self.shouldPreloadQuestAssets()?!1:!0"
          },
          {
            // Treats the banner & reward content as visible so it loads immediately when preloading.
            match: /(?<=isVisibleInViewport:)(\i)(?=,sourceQuestContent:\i\}\))/g,
            replace: "$self.shouldPreloadQuestAssets()?true:$1"
          }
        ]
      },
      {
        // Adds the Questify sort option to Discord's Quest sort enum.
        find: 'EXPIRING_SOON="expiring_soon"',
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: {
          match: /(?<=\(\((\i)=\{\}\))(?=\.SUGGESTED="suggested",)/,
          replace: '.QUESTIFY="questify",$1'
        }
      },
      {
        // Labels the injected Questify sort option in the dropdown.
        find: "has no rewards configured`",
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: {
          match: /(?=case (\i\.\i)\.SUGGESTED)/,
          replace: 'case $1.QUESTIFY:return"Questify";'
        }
      },
      {
        find: 'CLAIMED="claimed",',
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            // Applies Questify filtering and sorting before Discord's Quest list hooks.
            match: /,(\i)=new Map\((\i)\.map/,
            replace: ";const questRerenderTrigger=$self.useQuestRerender();const questifySorted=$self.sortQuests($2,arguments[1]??{});const questifyListChanged=questifySorted!==$2;$2=questifySorted;let $1=new Map($2.map"
          },
          {
            // Restore expired Quests hidden by the Expired status filter when Show Hidden Quests is checked.
            match: /(\i)\.removeExpiredQuests&&.{0,60}?\((\i)\.userStatus\)/,
            replace: "$&&&!($1.showHiddenQuests&&$self.shouldRestoreExpiredQuest($2))"
          },
          {
            // Keep restored status groups below the selected sort's visible results.
            match: /(?<=return\{quests:)(\i)(?=,excludedQuests:\i,isFetchingCurrentQuests:)/,
            replace: "arguments[1]?.showHiddenQuests?$self.appendHiddenQuestStatuses($1):$1"
          },
          {
            // Bypasses Discord's memo cache when Questify changes the list.
            match: /(?<=if\()(?=\i\.current\.length>0&&\i\.current===)/,
            replace: "!questifyListChanged&&"
          },
          {
            // Bypasses the claimed Quest cache when Questify changes the list.
            match: /(?<=if\()(?=\i\.current\.length>0&&\i\.current\.length===)/,
            replace: "!questifyListChanged&&"
          },
          {
            // If we already applied Questify's sort, skip further sorting.
            match: /(?<=\{sortMethod:(\i).{0,800}?return )((\i).sort)/,
            replace: '$1==="questify"?$3:$2'
          },
          {
            // Recomputes Discord's Quest list memo when Questify settings or rerenders change.
            match: /(?=]\)\),\i=\(\i=\i.useMemo\(\(\)=>\i.filter)/,
            replace: ",questRerenderTrigger,questifySorted"
          }
        ]
      },
      {
        // Sorts the "Claimed Quests" tabs.
        find: ".ALL)}):(",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: [
          {
            match: /(return \i&&0===\i.length.{0,150}?children:)\[\.\.\.(\i).{0,100}?claimedAt\?\?""\)\)/,
            replace: "const questifySorted=$self.sortQuests($2);$1questifySorted"
          }
        ]
      },
      {
        // Allow non-shareable Quests to embed in chat and to have
        // their share URLs copyable from the embed context menu.
        find: ".sharePolicy!==",
        group: true,
        predicate: () => !getQuestifySettings().disableQuestsEverything,
        replacement: {
          match: /(?<=return )(?=\i.sharePolicy!==\i.\i.NOT_SHAREABLE)/,
          replace: "true||"
        }
      }
    ],
    flux: {
      CHANNEL_SELECT() {
        setOnQuestsPage();
      },
      QUESTS_FETCH_CURRENT_QUESTS_SUCCESS(data) {
        setInitialQuestDataFetched(true);
        QL.log("QUESTS_FETCH_CURRENT_QUESTS_SUCCESS", data);
        optimisticProgressQuests.clear();
        for (const quest of QuestStore.quests.values()) {
          if (quest.userStatus && hasQuestOptimisticProgress(quest)) {
            optimisticProgressQuests.add(quest.id);
          }
        }
        validateIgnoredQuests(data.quests);
        resumeAutoCompletesIfReady();
        processAutomaticQuests(data.quests);
      },
      QUESTS_ENROLL_SUCCESS(data) {
        QL.log("QUESTS_ENROLL_SUCCESS", data);
        syncOptimisticProgressQuest(data?.enrolledQuestUserStatus?.questId);
        validateIgnoredQuests();
      },
      QUESTS_CLAIM_REWARD_SUCCESS(data) {
        QL.log("QUESTS_CLAIM_REWARD_SUCCESS", data);
        validateIgnoredQuests();
      },
      QUESTS_SEND_HEARTBEAT_SUCCESS(data) {
        QL.log("QUESTS_SEND_HEARTBEAT_SUCCESS", data);
        validateIgnoredQuests();
      },
      QUESTS_UPDATE_OPTIMISTIC_PROGRESS(data) {
        if (syncOptimisticProgressQuest(data?.questId)) {
          QL.log("QUESTS_UPDATE_OPTIMISTIC_PROGRESS", data);
          validateIgnoredQuests();
        }
      },
      QUESTS_RESET_OPTIMISTIC_PROGRESS(data) {
        QL.log("QUESTS_RESET_OPTIMISTIC_PROGRESS", data);
        if (data?.questId) {
          optimisticProgressQuests.delete(data.questId);
        }
        validateIgnoredQuests();
      },
      QUESTS_USER_STATUS_UPDATE(data) {
        QL.log("QUESTS_USER_STATUS_UPDATE", data);
        const userStatus = snakeToCamel(data).userStatus;
        const claimedAt = !!userStatus?.claimedAt;
        const completedRecently = userStatus?.completedAt ? Date.now() - new Date(userStatus.completedAt).getTime() <= 5e3 : false;
        syncOptimisticProgressQuest(userStatus?.questId);
        validateIgnoredQuests();
        if (completedRecently && !claimedAt && !notifiedCompletedQuests.has(userStatus.questId)) {
          const questifySettings = getQuestifySettings();
          const completedQuest = QuestStore.getQuest(userStatus.questId);
          if (!completedQuest) {
            return;
          }
          notifiedCompletedQuests.add(userStatus.questId);
          if (questifySettings.notifyOnQuestComplete) {
            notifyQuestCompletion(completedQuest);
          }
          if (questifySettings.questCompletedAlertSound) {
            playAudio(
              questifySettings.questCompletedAlertSound,
              { volume: Math.max(0, Math.min(100, questifySettings.questCompletedAlertVolume)) }
            );
          }
        }
      },
      USER_SETTINGS_MODAL_OPEN() {
        setSettingsModalOpen(true);
      },
      USER_SETTINGS_MODAL_CLOSE() {
        setSettingsModalOpen(false);
        promptToRestartIfDirty();
      },
      CONNECTION_OPEN() {
        startPerAccountTasks("CONNECTION_OPEN");
      },
      async CURRENT_USER_UPDATE() {
        await onceReady;
        startPerAccountTasks("CURRENT_USER_UPDATE");
      },
      LOGIN_SUCCESS() {
        startPerAccountTasks("LOGIN_SUCCESS");
      },
      LOGOUT() {
        accountSessionGeneration++;
        setInitialQuestDataFetched(false);
        stopPerAccountTasks("LOGOUT");
      },
      RUNNING_GAMES_CHANGE(data) {
        stopAutoCompletesForRunningGames(data.games.map((game) => game.id));
      }
    },
    contextMenus: {
      "quests-entry": QuestTileContextMenu
    },
    renderQuestifyButton: ErrorBoundary.wrap(QuestButton, { noop: true }),
    start() {
      isPluginStarted = true;
      if (!enabledOnStartup && PlainSettings.plugins.Questify?.enabled) {
        setRestartDirty(true);
      }
      initializeRestartTracking(settings);
      if (enabledOnStartup) {
        addServerListElement(ServerListRenderPosition.Above, this.renderQuestifyButton);
      }
      onceReady.then(() => {
        if (!isPluginStarted) {
          return;
        }
        showPendingQuestifyNotice();
        if (!getQuestifySettings().disableQuestsEverything) {
          startPerAccountTasks("PLUGIN_START");
        } else {
          removeServerListElement(ServerListRenderPosition.Above, this.renderQuestifyButton);
        }
      });
    },
    stop() {
      isPluginStarted = false;
      const pluginEnabled = Settings.plugins.Questify?.enabled;
      const userId = activeAccountUserId ?? getCurrentUserId();
      disposeRestartTracking();
      removeServerListElement(ServerListRenderPosition.Above, this.renderQuestifyButton);
      stopPerAccountTasks("PLUGIN_STOP", pluginEnabled);
      if (!pluginEnabled && userId) {
        resetQuestsToResume(void 0, userId);
      }
    }
  });

  // bridge-entry:entry
  startPlugin(questify_default5);
})();
