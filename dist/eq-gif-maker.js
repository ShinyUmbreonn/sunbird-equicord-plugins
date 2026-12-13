// @description Create and caption GIFs from any media in chat or the GIF picker. (Equicord GifMaker, some features missing)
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
  var btoa = (s) => {
    s = String(s);
    let out = "";
    for (let i = 0; i < s.length; i += 3) {
      const a = s.charCodeAt(i), b = s.charCodeAt(i + 1), c = s.charCodeAt(i + 2);
      out += A[a >> 2] + A[(a & 3) << 4 | (b || 0) >> 4] + (i + 1 < s.length ? A[(b & 15) << 2 | (c || 0) >> 6] : "=") + (i + 2 < s.length ? A[c & 63] : "=");
    }
    return out;
  };
  var atob = (s) => {
    s = String(s).replace(/[=\s]+/g, "");
    let out = "", bits = 0, acc = 0;
    for (const ch of s) {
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
      let s = String(url);
      if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) {
        if (!base) throw new TypeError(`Invalid URL: ${s}`);
        const b = new _URL(base);
        s = s.startsWith("//") ? `${b.protocol}${s}` : s.startsWith("/") ? `${b.origin}${s}` : `${b.origin}${b.pathname.replace(/[^/]*$/, "")}${s}`;
      }
      const m = /^([a-z][a-z0-9+.-]*:)(?:\/\/(?:([^@/?#]*)@)?([^/?#:]*)(?::(\d+))?)?([^?#]*)(\?[^#]*)?(#.*)?$/i.exec(s);
      if (!m) throw new TypeError(`Invalid URL: ${s}`);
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
  var utf8Encode = (s) => {
    const out = [];
    for (const ch of String(s)) {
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
    encode(s = "") {
      return utf8Encode(s);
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
        const s = Number(n).toFixed(d).replace(/\.?0+$/, "");
        const [i, f] = s.split(".");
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
      segment(s) {
        return Array.from(String(s), (c, i) => ({ segment: c, index: i }));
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
    const find = (ctx, key) => runMenuPatch(patches, navId, propsFor(ctx)).find((r) => rowKey(r) === key);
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
          return !!find(ctx, key);
        }
      };
      if (row.children.length) opts.children = row.children.map((c, i) => ({ label: c.label, danger: c.danger, onPress: (ctx) => press(find(ctx, key)?.children[i]) }));
      else opts.onPress = (ctx) => press(find(ctx, key));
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
  var SettingsStore = stub("SettingsStore");
  var migratePluginSettings = () => {
  };

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/gifMaker/index.tsx
  var gifMaker_default = stub("@components/Button");
  var Button = stub("@components/Button.Button");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/gifMaker/index.tsx
  var gifMaker_default2 = stub("@components/Icons");
  var GifIcon = stub("@components/Icons.GifIcon");
  var RemixIcon = stub("@components/Icons.RemixIcon");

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

  // shims/utils-discord.js
  var getCurrentChannel = () => state.channelId ? channelObj(state.channelId) : null;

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

  // bridge-stub:@components/margins::Equicord/src/utils/margins.ts
  var margins_default = stub("@components/margins");
  var Margins = stub("@components/margins.Margins");

  // shims/utils-types.js
  var utils_types_default = definePlugin;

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

  // shims/webpack-common.js
  var React = react_default;
  var { useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports;
  var ReactDOM = stub("ReactDOM");
  var createRoot = stub("createRoot");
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
  var openModal = () => {
    warn("modals aren't available on Phoenix");
    return "modal";
  };
  var ModalRoot = stub("ModalRoot");
  var ModalHeader = stub("ModalHeader");
  var ModalContent = stub("ModalContent");
  var ModalFooter = stub("ModalFooter");
  var ModalCloseButton = stub("ModalCloseButton");
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;
  var TextInput = stub("TextInput");
  var TextArea = stub("TextArea");
  var Select = stub("Select");
  var SearchableSelect = stub("SearchableSelect");
  var Switch = stub("Switch");
  var Slider = stub("Slider");
  var Button2 = stub("Button");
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

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/gifMaker/index.tsx
  var Modal = stub("@webpack/common.Modal");
  var UploadHandler = stub("@webpack/common.UploadHandler");

  // vendor/Equicord/src/equicordplugins/gifMaker/fonts.ts
  var loadedFontFamilies = /* @__PURE__ */ new Set(["Arial"]);
  var loadingFontFamilies = /* @__PURE__ */ new Map();
  var createGoogleFontUrl = (family, options = "") => `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family).replace(/%20/g, "+")}${options}&display=swap`;
  function getFontFamilyCss(fontFamily) {
    const escaped = fontFamily.trim().replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    return `"${escaped || "Arial"}", sans-serif`;
  }
  function getCanvasFont(size, fontFamily) {
    return `${size}px ${getFontFamilyCss(fontFamily)}`;
  }
  function parseFontFaces(css) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
    const fontDisplays = /* @__PURE__ */ new Set(["auto", "block", "fallback", "optional", "swap"]);
    return Array.from(sheet.cssRules).filter((rule) => rule.type === CSSRule.FONT_FACE_RULE).map((rule) => {
      const src = rule.style.getPropertyValue("src");
      const url = src.match(/url\((["']?)(.*?)\1\)/)?.[2];
      if (!url) return null;
      return {
        descriptors: {
          display: fontDisplays.has(rule.style.getPropertyValue("font-display")) ? rule.style.getPropertyValue("font-display") : "swap",
          stretch: rule.style.getPropertyValue("font-stretch") || void 0,
          style: rule.style.getPropertyValue("font-style") || "normal",
          unicodeRange: rule.style.getPropertyValue("unicode-range") || void 0,
          weight: rule.style.getPropertyValue("font-weight") || "400"
        },
        url
      };
    }).filter((face) => face !== null);
  }
  async function loadFontFace(family, url, descriptors) {
    try {
      const response = await fetch(url);
      if (!response.ok) return false;
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      try {
        const font = new FontFace(family, `url(${objectUrl})`, descriptors);
        await font.load();
        document.fonts.add(font);
        return true;
      } catch {
        return false;
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    } catch {
      return false;
    }
  }
  function loadGoogleFont(fontFamily) {
    const family = fontFamily.trim();
    if (!family || loadedFontFamilies.has(family)) return Promise.resolve();
    const loading = loadingFontFamilies.get(family);
    if (loading) return loading;
    const loadPromise = (async () => {
      try {
        const response = await fetch(createGoogleFontUrl(family));
        if (!response.ok) return;
        const css = await response.text();
        if (!css) return;
        const faces = parseFontFaces(css);
        const results = await Promise.all(faces.map((face) => loadFontFace(family, face.url, face.descriptors)));
        const loaded = results.some(Boolean);
        if (loaded) loadedFontFamilies.add(family);
      } catch {
      }
    })();
    loadingFontFamilies.set(family, loadPromise);
    return loadPromise;
  }
  var cachedFonts = null;
  var fontsPromise = null;
  async function fetchAllGoogleFonts() {
    if (cachedFonts) return cachedFonts;
    if (fontsPromise) return fontsPromise;
    fontsPromise = fetch("https://fonts.google.com/$rpc/fonts.fe.catalog.actions.metadata.MetadataService/FontSearch", {
      body: JSON.stringify([["", null, null, null, null, null, 1], [5], null, 400]),
      headers: {
        "content-type": "application/json+protobuf",
        "x-user-agent": "grpc-web-javascript/0.1"
      },
      method: "POST"
    }).then((response) => response.ok ? response.json() : null).then((data) => {
      const rows = Array.isArray(data?.[1]) ? data[1] : [];
      const fonts = [];
      for (const row of rows) {
        if (!Array.isArray(row) || !Array.isArray(row[1])) continue;
        const fontData = row[1];
        const family = typeof fontData[0] === "string" ? fontData[0] : "";
        if (!family || family.length > 100 || !/^[a-zA-Z0-9\s\-_']+$/.test(family)) continue;
        const displayName = typeof fontData[1] === "string" ? fontData[1] : family;
        const authors = Array.isArray(fontData[2]) ? fontData[2].filter((author) => typeof author === "string") : [];
        const category = typeof fontData[3] === "number" ? fontData[3] : void 0;
        const variants = Array.isArray(fontData[6]) ? fontData[6].filter((variant) => Array.isArray(variant)).map((variant) => {
          const axesSource = Array.isArray(variant[0]) ? variant[0] : [];
          const axes = axesSource.filter((axis) => Array.isArray(axis)).map((axis) => {
            const tag = axis[0];
            const min = axis[1];
            const max = axis[2];
            if (typeof tag !== "string" || typeof min !== "number" || typeof max !== "number") {
              return null;
            }
            return { tag, min, max };
          }).filter((axis) => axis !== null);
          return { axes };
        }) : [];
        fonts.push({
          authors,
          category,
          displayName,
          family,
          popularity: 0,
          variants
        });
      }
      fonts.sort((a, b) => a.family.localeCompare(b.family));
      cachedFonts = fonts;
      return fonts;
    }).catch(() => {
      cachedFonts = [];
      return cachedFonts;
    });
    return fontsPromise;
  }

  // vendor/Equicord/src/equicordplugins/gifMaker/captions/caption.ts
  function measureTextLines(ctx, text, fontSize, fontFamily, maxWidth) {
    ctx.font = getCanvasFont(fontSize, fontFamily);
    const words = text.split(" ");
    const lines = [];
    let currentLine = "";
    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    return { lines, lineHeight: fontSize * 1.2 };
  }
  var captionCaption = {
    type: "caption",
    name: "Caption",
    render: (ctx, width, captionHeight, options) => {
      const { captionText, captionSize, fontFamily } = options;
      if (!captionText || captionHeight <= 0) return;
      const maxWidth = width - 20;
      const { lines, lineHeight } = measureTextLines(ctx, captionText, captionSize, fontFamily, maxWidth);
      const padding = 10;
      const areaHeight = lines.length * lineHeight + padding * 2;
      const drawY = (captionHeight - areaHeight) / 2;
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, width, captionHeight);
      ctx.fillStyle = "black";
      ctx.font = getCanvasFont(captionSize, fontFamily);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], width / 2, drawY + padding + i * lineHeight);
      }
    }
  };

  // vendor/Equicord/src/equicordplugins/gifMaker/captions/none.ts
  var noneCaption = {
    type: "none",
    name: "None",
    render: () => {
    }
  };

  // vendor/Equicord/src/equicordplugins/gifMaker/captions/speechbubble.ts
  function bezierPoint(t, start, control, end) {
    const x = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * control[0] + t * t * end[0];
    const y = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * control[1] + t * t * end[1];
    return [x, y];
  }
  function moveAway(point, from, distance) {
    const dx = point[0] - from[0];
    const dy = point[1] - from[1];
    const length = Math.sqrt(dx ** 2 + dy ** 2);
    if (length === 0) return point;
    const scale = distance / length;
    return [point[0] + dx * scale, point[1] + dy * scale];
  }
  function renderSpeechbubble(ctx, width, height, tipX, tipY, tipBase) {
    const start = [0, height * 0.1];
    const control = [width * 0.5, height * 0.2];
    const end = [width, height * 0.1];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(...start);
    ctx.quadraticCurveTo(...control, ...end);
    ctx.lineTo(width, 0);
    ctx.lineTo(0, 0);
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(...start);
    ctx.quadraticCurveTo(...control, ...end);
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();
    const tipWidth = 0.2;
    const base1 = bezierPoint(tipBase, start, control, end);
    const base2 = bezierPoint(tipBase + tipWidth, start, control, end);
    const tip = [tipX, tipY];
    const bgDistance = 5;
    ctx.beginPath();
    ctx.moveTo(...moveAway(base1, tip, bgDistance));
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(...moveAway(base2, tip, bgDistance));
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(...base1);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(...base2);
    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  var speechbubbleCaption = {
    type: "speechbubble",
    name: "Bubble",
    render: (ctx, width, height, options) => {
      renderSpeechbubble(ctx, width, height, options.bubbleTipX, options.bubbleTipY, options.bubbleTipBase);
    }
  };

  // vendor/Equicord/src/equicordplugins/gifMaker/captions/index.ts
  var CAPTIONS = [
    noneCaption,
    captionCaption,
    speechbubbleCaption
  ];

  // bridge-empty:./styles.css?managed::Equicord/src/equicordplugins/gifMaker/index.tsx
  var gifMaker_default3 = "";

  // vendor/Equicord/src/equicordplugins/gifMaker/types.ts
  var DEFAULT_OPTIONS = {
    width: 256,
    height: 256,
    captionMode: "none",
    captionText: "",
    captionSize: 40,
    fontFamily: "Arial",
    bubbleTipX: 80,
    bubbleTipY: 80,
    bubbleTipBase: 0.1
  };

  // vendor/Equicord/src/equicordplugins/gifMaker/utils/contextMenu.ts
  var MEDIA_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif", "video/mp4", "video/webm", "video/quicktime"];
  var MEDIA_EXT_RE = /\.(png|jpe?g|webp|gif|mp4|webm|mov)([?#]|$)/i;
  var VIDEO_EXT_RE = /\.(mp4|webm|mov)([?#]|$)/i;
  var GIF_EXT_RE = /\.gif([?#]|$)/i;
  function getMediaInfo(props) {
    const msg = props.message;
    const directAttachment = props.attachment;
    if (directAttachment?.proxy_url && MEDIA_TYPES.some((t) => directAttachment.content_type?.startsWith(t))) {
      return {
        url: directAttachment.proxy_url ?? directAttachment.url,
        isVideo: directAttachment.content_type?.startsWith("video/") && !GIF_EXT_RE.test(directAttachment.proxy_url ?? directAttachment.url ?? "") || false,
        sourceWidth: directAttachment.width,
        sourceHeight: directAttachment.height
      };
    }
    const msgAttachment = msg?.attachments?.find((a) => MEDIA_TYPES.some((t) => a.content_type?.startsWith(t)));
    if (msgAttachment?.proxy_url) {
      return {
        url: msgAttachment.proxy_url ?? msgAttachment.url,
        isVideo: msgAttachment.content_type?.startsWith("video/") && !GIF_EXT_RE.test(msgAttachment.proxy_url ?? msgAttachment.url ?? "") || false,
        sourceWidth: msgAttachment.width,
        sourceHeight: msgAttachment.height
      };
    }
    const contentUrl = msg?.content?.match(/\bhttps?:\/\/\S+?\.gif(?:[?#][^\s.,;:!?)\]}"'»]*)?(?=$|\s|[,;:!?)\]}>"'»]|\.(?=\s|$))/i)?.[0];
    if (contentUrl) {
      return { url: contentUrl, isVideo: false };
    }
    if (msg?.embeds) {
      for (const embed of msg.embeds) {
        const i = embed?.image ?? embed?.thumbnail;
        const iurl = i?.proxyURL ?? i?.url;
        const gifUrl = [embed.url, iurl].find((u) => u && GIF_EXT_RE.test(u));
        if (gifUrl) {
          return { url: gifUrl, isVideo: false, sourceWidth: i?.width, sourceHeight: i?.height };
        }
        const v = embed?.video;
        if (v?.proxyURL || v?.url) {
          return { url: v.proxyURL ?? (v.url || ""), isVideo: true, sourceWidth: v.width, sourceHeight: v.height };
        }
        if (iurl) {
          return { url: iurl, isVideo: false, sourceWidth: i?.width, sourceHeight: i?.height };
        }
      }
    }
    const linkUrl = props.itemHref ?? props.itemSrc ?? props.src;
    if (linkUrl && MEDIA_EXT_RE.test(linkUrl)) {
      return {
        url: linkUrl,
        isVideo: VIDEO_EXT_RE.test(linkUrl)
      };
    }
    return null;
  }
  function clamp(val, min, max, fallback) {
    return lodash.clamp(val || fallback, min, max);
  }
  function getInitialSize(maxW, maxH, sourceWidth, sourceHeight, storedWidth, storedHeight) {
    if (sourceWidth && sourceHeight) {
      if (sourceWidth <= maxW && sourceHeight <= maxH) {
        return [sourceWidth, sourceHeight];
      }
      const scale = Math.min(maxW / sourceWidth, maxH / sourceHeight);
      return [Math.round(sourceWidth * scale), Math.round(sourceHeight * scale)];
    }
    return [storedWidth ?? DEFAULT_OPTIONS.width, storedHeight ?? DEFAULT_OPTIONS.height];
  }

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

  // bridge-stub:gifenc::Equicord/src/equicordplugins/gifMaker/utils/encoder.ts
  var encoder_default = stub("gifenc");
  var applyPalette = stub("gifenc.applyPalette");
  var GIFEncoder = stub("gifenc.GIFEncoder");
  var quantize = stub("gifenc.quantize");

  // bridge-stub:gifuct-js::Equicord/src/equicordplugins/gifMaker/utils/encoder.ts
  var encoder_default2 = stub("gifuct-js");
  var decompressFrame = stub("gifuct-js.decompressFrame");
  var parseGIF = stub("gifuct-js.parseGIF");

  // vendor/Equicord/src/equicordplugins/gifMaker/utils/gifPicker.ts
  var URL_KEYWORDS = ["url", "src", "proxy"];
  var URL_CONTAINER_KEYS = ["gif", "media", "image", "video", "thumbnail", "preview", "result", "item"];
  function normalizeUrl(url) {
    return url.startsWith("//") ? `https:${url}` : url;
  }
  function looksLikeUrl(value) {
    return value.startsWith("http://") || value.startsWith("https://") || value.startsWith("//");
  }
  function collectCandidateUrls(source, depth = 0, out = /* @__PURE__ */ new Set()) {
    if (!source || depth > 2) return out;
    if (typeof source === "string") {
      if (looksLikeUrl(source)) out.add(normalizeUrl(source));
      return out;
    }
    if (Array.isArray(source)) {
      for (const entry of source) collectCandidateUrls(entry, depth + 1, out);
      return out;
    }
    if (typeof source !== "object") return out;
    for (const [key, value] of Object.entries(source)) {
      const keyLower = key.toLowerCase();
      if (typeof value === "string") {
        if (looksLikeUrl(value) && URL_KEYWORDS.some((keyword) => keyLower.includes(keyword))) {
          out.add(normalizeUrl(value));
        }
        continue;
      }
      if (value && typeof value === "object" && URL_CONTAINER_KEYS.some((keyword) => keyLower.includes(keyword))) {
        collectCandidateUrls(value, depth + 1, out);
      }
    }
    return out;
  }
  function scoreUrl(url) {
    const { host } = new URL(url);
    let score = 0;
    if (host.endsWith("discordapp.net") || host.endsWith("discordapp.com")) score += 100;
    if (host.includes("images-ext")) score += 20;
    if (host.includes("media.discordapp.net") || host.includes("cdn.discordapp.com")) score += 10;
    if (host.endsWith("klipy.com")) score += 5;
    if (host.endsWith("tenor.com")) score += 5;
    return score;
  }
  function mediaExtScore(url) {
    const path = url.split(/[?#]/, 1)[0].toLowerCase();
    if (/\.(gif|webp|mp4|webm|m4v)$/.test(path)) return 2;
    if (/\.(png|jpe?g)$/.test(path)) return 1;
    return 0;
  }
  function orderCandidateUrls(preferred, candidates) {
    return Array.from(candidates).sort(
      (a, b) => mediaExtScore(b) - mediaExtScore(a) || (a === preferred ? -1 : b === preferred ? 1 : 0) || scoreUrl(b) - scoreUrl(a)
    );
  }
  function isLikelyVideoUrl(url) {
    return /\.(webm|mp4|m4v)(\?|$)/i.test(url);
  }
  function ensureGifUrl(url) {
    if (/\.gif(\?|$)/i.test(url)) return url;
    const parsed = new URL(url);
    const host = parsed.hostname;
    if (host.includes("tenor.com")) {
      const segs = parsed.pathname.split("/").filter(Boolean);
      const file = segs[segs.length - 1];
      if (!file || !/\.mp4$/i.test(file)) return url;
      const id = segs[segs.length - 2];
      const gifId = id.replace(/Po$/, "d").replace(/P1$/, "AM");
      if (gifId === id) return url;
      segs[segs.length - 2] = gifId;
      segs[segs.length - 1] = file.replace(/\.mp4$/i, ".gif");
      parsed.pathname = "/" + segs.join("/");
      return parsed.href;
    }
    if (host.includes("giphy.com")) {
      const last = parsed.pathname.split("/").filter(Boolean).pop();
      const gifId = last?.split("-").pop() ?? "";
      if (/^[A-Za-z0-9]{10,}$/.test(gifId)) return `https://i.giphy.com/${gifId}.gif`;
      return url;
    }
    return url;
  }
  function stripDiscordFormatParam(url) {
    const parsed = new URL(url);
    if (/discord(app)?\.(com|net|gg)/i.test(parsed.hostname)) {
      parsed.searchParams.delete("format");
      parsed.searchParams.delete("animated");
      parsed.searchParams.delete("width");
      parsed.searchParams.delete("height");
    }
    return parsed.href;
  }

  // vendor/Equicord/src/equicordplugins/gifMaker/utils/encoder.ts
  var MAX_FRAMES = 200;
  var INTERNAL_FPS = 30;
  var PALETTE_COLORS = 255;
  var FETCH_TIMEOUT_MS = 3e4;
  var ALLOWED_MEDIA_HOSTS = /* @__PURE__ */ new Set([
    "cdn.discordapp.com",
    "images-ext-1.discordapp.net",
    "images-ext-2.discordapp.net",
    "media.discordapp.net",
    "media.tenor.com",
    "tenor.com",
    "static.klipy.com",
    "media.giphy.com",
    "media0.giphy.com",
    "media1.giphy.com",
    "media2.giphy.com",
    "media3.giphy.com",
    "media4.giphy.com"
  ]);
  var MediaNative = VencordNative?.pluginHelpers?.gifMaker;
  var blobUrlMap = /* @__PURE__ */ new WeakMap();
  function isDiscordCdnUrl(url) {
    try {
      return ALLOWED_MEDIA_HOSTS.has(new URL(url).hostname);
    } catch {
      return false;
    }
  }
  async function fetchFullGifBytes(url) {
    const resolved = resolveMediaUrl(url);
    if (MediaNative) {
      const { data } = await MediaNative.fetchMedia(resolved);
      return new Uint8Array(data);
    }
    const res = await fetch(resolved, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    if (!res.ok) throw new Error(`fetch failed: ${res.status}`);
    return new Uint8Array(await res.arrayBuffer());
  }
  async function getMediaBlobUrl(url) {
    if (MediaNative) {
      const { data, type } = await MediaNative.fetchMedia(url);
      if (data) return URL.createObjectURL(new Blob([data], { type }));
    }
    const res = await fetch(url, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  }
  var mediaProxyParser = /^https:\/\/(?:images-ext-\d+|cdn)\.discord(?:app|cdn)\.net\/external\/[^/]+\/(?<protocol>https?)\/(?<rest>.+)$/i;
  function resolveMediaUrl(url) {
    const normalized = url.startsWith("//") ? `https:${url}` : url;
    const stripped = stripDiscordFormatParam(normalized);
    const match = stripped.match(mediaProxyParser);
    if (match?.groups) {
      const { protocol, rest: rest2 } = match.groups;
      return `${decodeURIComponent(protocol)}://${decodeURIComponent(rest2)}`;
    }
    return stripped;
  }
  function cleanupBlobUrl(el) {
    const blobUrl = blobUrlMap.get(el);
    if (blobUrl) {
      URL.revokeObjectURL(blobUrl);
      blobUrlMap.delete(el);
    }
  }
  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
      img.crossOrigin = "anonymous";
      const resolved = resolveMediaUrl(url);
      if (isDiscordCdnUrl(resolved)) {
        getMediaBlobUrl(resolved).then((blobUrl) => {
          blobUrlMap.set(img, blobUrl);
          img.src = blobUrl;
        }).catch(reject);
      } else {
        img.src = resolved;
      }
    });
  }
  function createVideoElement(src) {
    return new Promise((resolve, reject) => {
      const v = document.createElement("video");
      v.preload = "auto";
      v.muted = true;
      v.crossOrigin = "anonymous";
      v.setAttribute("style", "position:fixed;left:-99999px;top:0;width:1px;height:1px;pointer-events:none;");
      document.body.append(v);
      const timer = setTimeout(() => {
        v.remove();
        reject(new Error("Video load timed out"));
      }, 6e4);
      v.addEventListener("loadedmetadata", () => {
        clearTimeout(timer);
        const { duration, videoWidth, videoHeight } = v;
        if (!isFinite(duration) || duration <= 0 || !videoWidth || !videoHeight) {
          v.remove();
          reject(new Error(`Invalid video: duration=${duration} w=${videoWidth} h=${videoHeight}`));
          return;
        }
        resolve(v);
      }, { once: true });
      v.addEventListener("error", () => {
        clearTimeout(timer);
        v.remove();
        reject(new Error(`Video load failed: ${src} (code=${v.error?.code})`));
      }, { once: true });
      v.src = src;
      v.load();
    });
  }
  function loadVideo(url) {
    const resolved = resolveMediaUrl(url);
    if (isDiscordCdnUrl(resolved)) {
      return getMediaBlobUrl(resolved).then(
        (blobUrl) => createVideoElement(blobUrl).then((video) => {
          blobUrlMap.set(video, blobUrl);
          return video;
        })
      );
    }
    return createVideoElement(resolved);
  }
  async function waitForMediaTime(video, t, isCancelled) {
    while (true) {
      if (video.error) throw new Error(`Video failed while playing (code=${video.error.code})`);
      if (isCancelled?.()) throw new Error("Video capture timed out");
      if (video.ended || video.currentTime >= t) return;
      await sleep(15);
    }
  }
  function getCaptionHeight(ctx, width, options) {
    if (options.captionMode === "caption" && options.captionText) {
      const { lines, lineHeight } = measureTextLines(ctx, options.captionText, options.captionSize, options.fontFamily, width - 20);
      return Math.ceil(lines.length * lineHeight + 20);
    }
    return 0;
  }
  async function encodeFrames(width, height, options, frameCount, drawFrame, delays) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return new Blob();
    const captionHeight = getCaptionHeight(ctx, width, options);
    const gifHeight = height + captionHeight;
    canvas.width = width;
    canvas.height = gifHeight;
    const defaultDelay = Math.round(1e3 / INTERNAL_FPS);
    const frameData = [];
    for (let i = 0; i < frameCount; i++) {
      ctx.clearRect(0, 0, width, gifHeight);
      ctx.save();
      ctx.translate(0, captionHeight);
      await drawFrame(ctx, i);
      ctx.restore();
      const caption = CAPTIONS.find((c) => c.type === options.captionMode);
      if (caption) {
        ctx.save();
        caption.render(ctx, width, captionHeight > 0 ? captionHeight : height, options);
        ctx.restore();
      }
      frameData.push(ctx.getImageData(0, 0, width, gifHeight).data);
      if (i % 20 === 19) await sleep(0);
    }
    const frameLen = width * gifHeight * 4;
    const sampleCount = Math.min(frameCount, 32);
    const samples = new Uint8ClampedArray(sampleCount * frameLen);
    for (let i = 0; i < sampleCount; i++) {
      samples.set(frameData[Math.floor(i * frameCount / sampleCount)], i * frameLen);
    }
    const palette = quantize(samples, PALETTE_COLORS);
    const gif = GIFEncoder();
    for (let i = 0; i < frameCount; i++) {
      const index = applyPalette(frameData[i], palette);
      gif.writeFrame(index, width, gifHeight, {
        delay: delays ? delays[i] : defaultDelay,
        palette: i === 0 ? palette : void 0
      });
      if (i % 20 === 19) await sleep(0);
    }
    gif.finish();
    const bytes = gif.bytesView();
    return new Blob([new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength)], { type: "image/gif" });
  }
  async function createGifFromImage(url, options) {
    const img = await loadImage(url);
    try {
      return await encodeFrames(options.width, options.height, options, 1, (ctx) => {
        ctx.drawImage(img, 0, 0, options.width, options.height);
      });
    } finally {
      cleanupBlobUrl(img);
    }
  }
  async function createGifFromVideo(url, options) {
    const video = await loadVideo(url);
    try {
      const { duration } = video;
      const frameCount = Math.max(1, Math.min(
        Math.floor(duration * INTERNAL_FPS),
        MAX_FRAMES
      ));
      const interval = duration / frameCount;
      const delay = Math.round(interval * 1e3);
      const delays = new Array(frameCount).fill(delay);
      const rate = Math.min(16, Math.max(1, duration / 8));
      video.playbackRate = rate;
      let captureTimer;
      let cancelled = false;
      let rejectCapture = () => {
      };
      const captureTimeout = new Promise((_, reject) => {
        rejectCapture = reject;
      });
      const captureFail = () => {
        cancelled = true;
        rejectCapture(new Error("Video capture timed out"));
      };
      const bumpDeadline = (ms) => {
        clearTimeout(captureTimer);
        captureTimer = setTimeout(captureFail, ms);
      };
      bumpDeadline(Math.max(3e4, duration / rate * 1e3 + 15e3));
      try {
        return await Promise.race([
          (async () => {
            await video.play();
            await waitForMediaTime(video, 0.01, () => cancelled);
            return encodeFrames(options.width, options.height, options, frameCount, async (ctx, i) => {
              if (cancelled) throw new Error("Video capture timed out");
              await waitForMediaTime(video, i * interval, () => cancelled);
              ctx.drawImage(video, 0, 0, options.width, options.height);
              bumpDeadline(3e4);
            }, delays);
          })(),
          captureTimeout
        ]);
      } finally {
        clearTimeout(captureTimer);
        video.pause();
        video.remove();
      }
    } finally {
      cleanupBlobUrl(video);
    }
  }
  function hasExt(url, ext) {
    try {
      const normalized = url.startsWith("//") ? `https:${url}` : url;
      const match = normalized.match(mediaProxyParser);
      const resolved = match?.groups ? `${decodeURIComponent(match.groups.protocol)}://${decodeURIComponent(match.groups.rest)}` : normalized;
      return new URL(resolved).pathname.toLowerCase().endsWith(ext);
    } catch {
      return url.toLowerCase().endsWith(ext);
    }
  }
  async function createGif(url, isVideo, options) {
    if (isVideo) return createGifFromVideo(url, options);
    if (hasExt(url, ".gif") || hasExt(url, ".webp")) {
      try {
        return await createGifFromAnimatedImage(url, options);
      } catch (err) {
        if (!(err instanceof Error) || err.message !== "No animated frames found") {
          throw err;
        }
      }
    }
    return createGifFromImage(url, options);
  }
  function sniffType(bytes) {
    if (bytes.length >= 12 && bytes[4] === 102 && bytes[5] === 116 && bytes[6] === 121 && bytes[7] === 112) return "video/mp4";
    if (bytes.length >= 6 && bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70) return "image/gif";
    if (bytes.length >= 12 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) return "image/webp";
    if (bytes.length >= 8 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) return "image/png";
    return null;
  }
  function getImageDecoderCtor() {
    const ctor = globalThis.ImageDecoder;
    return typeof ctor === "function" ? ctor : void 0;
  }
  async function createGifFromDecodableImage(bytes, type, options) {
    const Decoder = getImageDecoderCtor();
    if (!Decoder) throw new Error("Unsupported animated image format");
    const decoder = new Decoder({ data: bytes, type });
    try {
      await decoder.tracks.ready;
      const count = Math.min(decoder.tracks.selectedTrack?.frameCount ?? 0, MAX_FRAMES);
      if (count <= 1) throw new Error("No animated frames found");
      const delays = [];
      return await encodeFrames(
        options.width,
        options.height,
        options,
        count,
        async (ctx, i) => {
          const frame = (await decoder.decode({ frameIndex: i })).image;
          delays.push(Math.round((frame.duration || 33333) / 1e3));
          try {
            ctx.drawImage(frame, 0, 0, options.width, options.height);
          } finally {
            frame.close();
          }
        },
        delays
      );
    } finally {
      decoder.close();
    }
  }
  async function createGifFromAnimatedImage(url, options) {
    const bytes = await fetchFullGifBytes(url);
    const type = sniffType(bytes);
    if (type === "video/mp4") {
      const blobUrl = URL.createObjectURL(new Blob([bytes.buffer], { type: "video/mp4" }));
      try {
        return await createGifFromVideo(blobUrl, options);
      } finally {
        URL.revokeObjectURL(blobUrl);
      }
    }
    if (type === "image/gif") return createGifFromParsedImages(bytes, options);
    if (!type) throw new Error("Unsupported animated image format");
    return createGifFromDecodableImage(bytes, type, options);
  }
  async function createGifFromParsedImages(bytes, options) {
    const parsedGif = parseGIF(bytes.buffer);
    const gifFrames = parsedGif.frames.filter((f) => "image" in f && !!f.image).slice(0, MAX_FRAMES);
    if (gifFrames.length <= 1) throw new Error("No animated frames found");
    const gifW = parsedGif.lsd.width;
    const gifH = parsedGif.lsd.height;
    const composite = document.createElement("canvas");
    composite.width = gifW;
    composite.height = gifH;
    const ctx = composite.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Failed to get canvas context for GIF compositing.");
    const patchCanvas = document.createElement("canvas");
    const totalFrames = gifFrames.length;
    const rendered = [];
    const delays = [];
    let prev;
    let restoreState = null;
    for (let i = 0; i < totalFrames; i++) {
      const frame = decompressFrame(gifFrames[i], parsedGif.gct, true);
      delays.push(frame.delay);
      if (prev) {
        if (prev.disposalType === 2) {
          ctx.clearRect(prev.dims.left, prev.dims.top, prev.dims.width, prev.dims.height);
        } else if (prev.disposalType === 3 && restoreState) {
          ctx.putImageData(restoreState, 0, 0);
        }
      }
      if (frame.disposalType === 3) restoreState = ctx.getImageData(0, 0, gifW, gifH);
      const patchData = new ImageData(
        new Uint8ClampedArray(frame.patch),
        frame.dims.width,
        frame.dims.height
      );
      patchCanvas.width = frame.dims.width;
      patchCanvas.height = frame.dims.height;
      const patchCtx = patchCanvas.getContext("2d");
      if (!patchCtx) throw new Error("Failed to get canvas context for patch rendering.");
      patchCtx.putImageData(patchData, 0, 0);
      ctx.drawImage(patchCanvas, frame.dims.left, frame.dims.top);
      const snap = document.createElement("canvas");
      snap.width = options.width;
      snap.height = options.height;
      const snapCtx = snap.getContext("2d");
      if (!snapCtx) throw new Error("Failed to get canvas context for frame snapshot.");
      snapCtx.drawImage(composite, 0, 0, options.width, options.height);
      rendered.push(snap);
      prev = frame;
      if (i % 20 === 19) {
        await sleep(0);
      }
    }
    return await encodeFrames(
      options.width,
      options.height,
      options,
      totalFrames,
      (encodeCtx, i) => {
        encodeCtx.drawImage(rendered[i], 0, 0);
      },
      delays
    );
  }

  // vendor/Equicord/src/equicordplugins/gifMaker/index.tsx
  var cl = classNameFactory("vc-gifmaker-");
  var logger = new Logger("gifMaker");
  var settings = definePluginSettings({
    lastWidth: {
      type: OptionType.NUMBER,
      default: DEFAULT_OPTIONS.width,
      hidden: true,
      description: ""
    },
    lastHeight: {
      type: OptionType.NUMBER,
      default: DEFAULT_OPTIONS.height,
      hidden: true,
      description: ""
    },
    lastCaptionMode: {
      type: OptionType.STRING,
      default: DEFAULT_OPTIONS.captionMode,
      hidden: true,
      description: ""
    },
    lastCaptionText: {
      type: OptionType.STRING,
      default: DEFAULT_OPTIONS.captionText,
      hidden: true,
      description: ""
    },
    lastCaptionSize: {
      type: OptionType.NUMBER,
      default: DEFAULT_OPTIONS.captionSize,
      hidden: true,
      description: ""
    },
    lastFontFamily: {
      type: OptionType.STRING,
      default: DEFAULT_OPTIONS.fontFamily,
      hidden: true,
      description: ""
    },
    lastBubbleTipBase: {
      type: OptionType.NUMBER,
      default: DEFAULT_OPTIONS.bubbleTipBase,
      hidden: true,
      description: ""
    },
    maxWidth: {
      type: OptionType.NUMBER,
      default: 1024,
      description: "Maximum auto-fit width."
    },
    maxHeight: {
      type: OptionType.NUMBER,
      default: 576,
      description: "Maximum auto-fit height."
    }
  });
  var GIFMAKER_ID = "vc-gifmaker";
  function resolveInitialSize(sourceWidth, sourceHeight, storedWidth, storedHeight) {
    return getInitialSize(settings.store.maxWidth, settings.store.maxHeight, sourceWidth, sourceHeight, storedWidth, storedHeight);
  }
  var messageContextMenuPatch = (children, props) => {
    const info = getMediaInfo(props);
    if (!info) return;
    children.push(
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: GIFMAKER_ID,
          label: "Make GIF",
          icon: GifIcon,
          leadingAccessory: { type: "icon", icon: GifIcon },
          action: () => openModal((modalProps) => /* @__PURE__ */ __h(GifMakerModal, { url: info.url, isVideo: info.isVideo, sourceWidth: info.sourceWidth, sourceHeight: info.sourceHeight, ...modalProps }))
        }
      )
    );
  };
  var imageContextMenuPatch = (children, props) => {
    if (!props?.src) return;
    if ("href" in props && !props.src) return;
    if (props.target?.classList?.contains("emoji")) return;
    const info = getMediaInfo(props);
    if (!info) return;
    children.push(
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: GIFMAKER_ID,
          label: "Make GIF",
          icon: GifIcon,
          leadingAccessory: { type: "icon", icon: GifIcon },
          action: () => openModal((modalProps) => /* @__PURE__ */ __h(GifMakerModal, { url: info.url, isVideo: info.isVideo, sourceWidth: info.sourceWidth, sourceHeight: info.sourceHeight, ...modalProps }))
        }
      )
    );
  };
  var gifPickerContextMenuPatch = (children, props) => {
    if (!props?.src) return;
    children.push(
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "gif-maker-edit",
          key: "gif-maker-edit",
          label: "Edit GIF",
          icon: RemixIcon,
          leadingAccessory: { type: "icon", icon: RemixIcon },
          action: () => openGifMakerFromItem(props)
        }
      )
    );
  };
  function FontOptionLabel({ option }) {
    React.useEffect(() => {
      void loadGoogleFont(option.value);
    }, [option.value]);
    return /* @__PURE__ */ __h("span", { style: { fontFamily: getFontFamilyCss(option.value) } }, option.label);
  }
  function SelectedFontLabel({ options }) {
    const option = options[0];
    return option ? /* @__PURE__ */ __h(FontOptionLabel, { option }) : null;
  }
  function FontSelector({ initialFont, onSelect }) {
    const [fonts, setFonts] = React.useState([]);
    const [selectedFont, setSelectedFont] = React.useState(initialFont !== "Arial" ? initialFont : null);
    React.useEffect(() => {
      void fetchAllGoogleFonts().then((fetchedFonts) => {
        setFonts(fetchedFonts);
      });
    }, []);
    const options = fonts.map((font) => ({
      key: font.family,
      label: font.displayName,
      value: font.family
    }));
    const handleSelect = (fontFamily) => {
      setSelectedFont(fontFamily);
      const font = fonts.find((entry) => entry.family === fontFamily);
      if (!font) return;
      void loadGoogleFont(fontFamily);
      onSelect(font);
    };
    if (!fonts.length) {
      return /* @__PURE__ */ __h("div", null, "Loading fonts...");
    }
    return /* @__PURE__ */ __h(
      Select,
      {
        placeholder: "Select a font...",
        options,
        maxVisibleItems: 10,
        closeOnSelect: true,
        select: handleSelect,
        isSelected: (value) => value === selectedFont,
        serialize: (value) => String(value),
        renderOptionLabel: (option) => /* @__PURE__ */ __h(FontOptionLabel, { option }),
        renderOptionValue: (options2) => /* @__PURE__ */ __h(SelectedFontLabel, { options: options2 })
      }
    );
  }
  function GifMakerModal({ url, isVideo, sourceWidth, sourceHeight, ...props }) {
    const [options, setOptions] = useState2(() => {
      const [width, height] = resolveInitialSize(sourceWidth, sourceHeight, settings.store.lastWidth, settings.store.lastHeight);
      return {
        width,
        height,
        captionMode: settings.store.lastCaptionMode,
        captionText: settings.store.lastCaptionText,
        captionSize: settings.store.lastCaptionSize,
        fontFamily: settings.store.lastFontFamily || DEFAULT_OPTIONS.fontFamily,
        bubbleTipX: DEFAULT_OPTIONS.bubbleTipX,
        bubbleTipY: DEFAULT_OPTIONS.bubbleTipY,
        bubbleTipBase: settings.store.lastBubbleTipBase
      };
    });
    const [gifBlob, setGifBlob] = useState2(null);
    const [previewUrl, setPreviewUrl] = useState2(null);
    const [generating, setGenerating] = useState2(false);
    const [error, setError] = useState2(null);
    const previewRef = useRef2(null);
    const optionsRef = useRef2(options);
    const generationRef = useRef2(0);
    optionsRef.current = options;
    const patch = (partial) => {
      setOptions((prev) => {
        const next2 = { ...prev, ...partial };
        settings.store.lastWidth = next2.width;
        settings.store.lastHeight = next2.height;
        settings.store.lastCaptionMode = next2.captionMode;
        settings.store.lastCaptionText = next2.captionText;
        settings.store.lastCaptionSize = next2.captionSize;
        settings.store.lastFontFamily = next2.fontFamily;
        settings.store.lastBubbleTipBase = next2.bubbleTipBase;
        return next2;
      });
    };
    useEffect2(() => {
      if (sourceWidth && sourceHeight) {
        const [w, h] = resolveInitialSize(sourceWidth, sourceHeight);
        setOptions((prev) => ({ ...prev, width: w, height: h }));
        return;
      }
      if (isVideo) {
        loadVideo(url).then((v) => {
          const [w, h] = resolveInitialSize(v.videoWidth, v.videoHeight);
          setOptions((prev) => ({ ...prev, width: w, height: h }));
          cleanupBlobUrl(v);
          v.remove();
        }).catch((err) => logger.error("auto-detect video failed", err));
        return;
      }
      loadImage(url).then((img) => {
        const [w, h] = resolveInitialSize(img.naturalWidth, img.naturalHeight);
        setOptions((prev) => ({ ...prev, width: w, height: h }));
        cleanupBlobUrl(img);
      }).catch((err) => logger.error("auto-detect image failed", err));
    }, [sourceWidth, sourceHeight]);
    useEffect2(() => {
      const timer = setTimeout(() => {
        const gen = ++generationRef.current;
        setGenerating(true);
        const { current } = optionsRef;
        createGif(url, isVideo, current).then((blob) => {
          if (gen !== generationRef.current) return;
          setError(null);
          setGifBlob(blob);
          setPreviewUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return URL.createObjectURL(blob);
          });
          setGenerating(false);
        }).catch((err) => {
          if (gen !== generationRef.current) return;
          logger.error("GIF generation failed", err);
          setError(err instanceof Error ? err.message : String(err));
          setGenerating(false);
        });
      }, 300);
      return () => clearTimeout(timer);
    }, [options.captionMode, options.captionText, options.captionSize, options.fontFamily, options.bubbleTipX, options.bubbleTipY, options.bubbleTipBase, options.width, options.height]);
    const handlePreviewClick = (e) => {
      if (options.captionMode !== "speechbubble") return;
      const img = previewRef.current;
      if (!img) return;
      const rect = img.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * options.width;
      const y = (e.clientY - rect.top) / rect.height * options.height;
      patch({ bubbleTipX: x, bubbleTipY: y });
    };
    const handleExport = () => {
      if (!gifBlob) return;
      saveFile(new File([gifBlob], "export.gif", { type: "image/gif" }));
    };
    const handleSend = () => {
      if (!gifBlob) return;
      const channel = getCurrentChannel();
      if (!channel) return;
      const file = new File([gifBlob], "export.gif", { type: "image/gif" });
      UploadHandler.promptToUpload([file], channel, 0);
      props.onClose?.();
    };
    return /* @__PURE__ */ __h(
      Modal,
      {
        ...props,
        size: "lg",
        title: "Make GIF",
        actions: [
          {
            text: "Send",
            variant: "primary",
            onClick: handleSend
          },
          {
            text: "Export",
            variant: "primary",
            onClick: handleExport
          }
        ]
      },
      /* @__PURE__ */ __h("div", { className: cl("modal-body") }, /* @__PURE__ */ __h("div", { className: cl("preview-section") }, /* @__PURE__ */ __h("div", { className: cl("preview-wrapper") }, /* @__PURE__ */ __h(
        "img",
        {
          ref: previewRef,
          alt: "GIF preview",
          src: previewUrl ?? "",
          onClick: handlePreviewClick,
          className: cl("preview", { "preview-generating": generating, "preview-crosshair": options.captionMode === "speechbubble" })
        }
      ), generating && /* @__PURE__ */ __h("div", { className: cl("generating-overlay") }, "Generating GIF..."), error && !generating && /* @__PURE__ */ __h("div", { className: cl("error-overlay") }, error))), /* @__PURE__ */ __h("div", { className: cl("controls-section") }, /* @__PURE__ */ __h("div", { className: cl("section-heading") }, "Captions"), /* @__PURE__ */ __h("div", { style: { display: "flex", gap: 8 }, className: Margins.bottom16 }, CAPTIONS.map((c) => /* @__PURE__ */ __h(
        Button,
        {
          key: c.type,
          size: "min",
          onClick: () => patch({ captionMode: c.type }),
          variant: options.captionMode === c.type ? "primary" : "secondary"
        },
        c.name
      ))), options.captionMode === "caption" && /* @__PURE__ */ __h("div", { className: cl("section") }, /* @__PURE__ */ __h("div", { className: Margins.bottom16 }, /* @__PURE__ */ __h("label", { className: cl("label") }, "Text"), /* @__PURE__ */ __h(
        TextInput,
        {
          value: options.captionText,
          onChange: (v) => patch({ captionText: v }),
          placeholder: "Enter caption..."
        }
      )), /* @__PURE__ */ __h("div", { className: "vc-gifmaker-font-range" }, /* @__PURE__ */ __h("div", null, "Font"), /* @__PURE__ */ __h("div", { className: cl("font-selector") }, /* @__PURE__ */ __h(
        FontSelector,
        {
          initialFont: options.fontFamily,
          onSelect: (font) => {
            patch({ fontFamily: font.family });
          }
        }
      ))), /* @__PURE__ */ __h("div", { className: "vc-gifmaker-font-range" }, /* @__PURE__ */ __h("div", null, "Font size"), /* @__PURE__ */ __h(
        Slider,
        {
          initialValue: options.captionSize,
          onValueChange: (v) => patch({ captionSize: v }),
          markers: [10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 100],
          minValue: 10,
          maxValue: 100
        }
      ), /* @__PURE__ */ __h("span", null, options.captionSize.toFixed(2), "px"))), options.captionMode === "speechbubble" && /* @__PURE__ */ __h("div", { className: cl("section") }, /* @__PURE__ */ __h("div", { className: cl("section-hint") }, "Click on the preview to position the bubble tip"), /* @__PURE__ */ __h("div", { className: "vc-gifmaker-font-range" }, /* @__PURE__ */ __h("div", null, "Tip Base"), /* @__PURE__ */ __h(
        Slider,
        {
          initialValue: Math.round(options.bubbleTipBase * 100),
          onValueChange: (v) => patch({ bubbleTipBase: v / 100 }),
          minValue: 0,
          maxValue: 80
        }
      ), /* @__PURE__ */ __h("span", null, Math.round(options.bubbleTipBase * 100), "%"))), /* @__PURE__ */ __h("div", { className: cl("section-heading") }, "Dimensions"), /* @__PURE__ */ __h("div", { className: cl("dims-row") }, /* @__PURE__ */ __h("div", { className: cl("field") }, /* @__PURE__ */ __h("label", { className: cl("label") }, "Width"), /* @__PURE__ */ __h(
        "input",
        {
          type: "number",
          min: 32,
          max: 1024,
          value: options.width,
          onChange: (e) => patch({ width: Number(e.target.value) }),
          onBlur: (e) => patch({ width: clamp(Number(e.target.value), 32, 1024, 32) }),
          className: cl("input"),
          "aria-label": "Width"
        }
      )), /* @__PURE__ */ __h("div", { className: cl("field") }, /* @__PURE__ */ __h("label", { className: cl("label") }, "Height"), /* @__PURE__ */ __h(
        "input",
        {
          type: "number",
          min: 32,
          max: 1024,
          value: options.height,
          onChange: (e) => patch({ height: Number(e.target.value) }),
          onBlur: (e) => patch({ height: clamp(Number(e.target.value), 32, 1024, 32) }),
          className: cl("input"),
          "aria-label": "Height"
        }
      )))))
    );
  }
  function openGifMakerFromItem(item) {
    const directUrl = typeof item.url === "string" ? item.url : typeof item.src === "string" ? item.src : null;
    const candidates = collectCandidateUrls(item);
    const adjustedCandidates = /* @__PURE__ */ new Set();
    if (directUrl) adjustedCandidates.add(normalizeUrl(directUrl));
    for (const candidate of candidates) {
      adjustedCandidates.add(candidate);
    }
    const preferredUrl = directUrl ? normalizeUrl(directUrl) : null;
    const orderedUrls = orderCandidateUrls(preferredUrl, adjustedCandidates);
    if (!orderedUrls.length) return;
    const firstUrl = ensureGifUrl(orderedUrls[0]);
    const cleanedUrl = stripDiscordFormatParam(firstUrl);
    const isVideo = isLikelyVideoUrl(cleanedUrl);
    openModal((modalProps) => /* @__PURE__ */ __h(GifMakerModal, { url: cleanedUrl, isVideo, ...modalProps }));
  }
  migratePluginSettings("GifMaker", "gifMaker");
  var gifMaker_default4 = utils_types_default({
    name: "GifMaker",
    description: "Create and caption GIFs from any media in chat or the GIF picker.",
    authors: [EquicordDevs.Leon135, EquicordDevs.benjii],
    tags: ["Emotes", "Media"],
    settings,
    managedStyle: gifMaker_default3,
    contextMenus: {
      "message": messageContextMenuPatch,
      "image-context": imageContextMenuPatch,
      "gif-picker": gifPickerContextMenuPatch
    },
    start() {
      void fetchAllGoogleFonts();
    }
  });

  // bridge-entry:entry
  startPlugin(gifMaker_default4);
})();
