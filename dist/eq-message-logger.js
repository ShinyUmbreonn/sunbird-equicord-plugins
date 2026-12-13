// @description Temporarily logs deleted and edited messages. (Equicord MessageLogger, some features missing)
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

  // shims/api-contextmenu.js
  function findGroupChildrenByChildId(id, children) {
    const walk = (list) => {
      if (!Array.isArray(list)) return null;
      for (const c of list) {
        if (isElement(c) && c.props?.id === id) return list;
        const inner = isElement(c) ? walk([].concat(c.props?.children ?? [])) : null;
        if (inner) return inner;
      }
      return null;
    };
    return walk(children) ?? children;
  }

  // bridge-stub:@api/MessageUpdater::Equicord/src/plugins/messageLogger/index.tsx
  var messageLogger_default = stub("@api/MessageUpdater");
  var updateMessage = stub("@api/MessageUpdater.updateMessage");

  // bridge-stub:@api/PluginManager::Equicord/src/plugins/messageLogger/index.tsx
  var messageLogger_default2 = stub("@api/PluginManager");
  var isPluginEnabled = stub("@api/PluginManager.isPluginEnabled");

  // shims/api-settings.js
  var store = new Proxy({}, { get: (_, k) => state.settings?.store?.[k], set: (_, k, v) => {
    if (state.settings) state.settings.store[k] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k) => k === "plugins" ? new Proxy({}, { get: () => store }) : k === "store" ? store : store[k]
  });
  var SettingsStore = stub("SettingsStore");

  // bridge-stub:@api/Styles::Equicord/src/plugins/messageLogger/index.tsx
  var messageLogger_default3 = stub("@api/Styles");
  var disableStyle = stub("@api/Styles.disableStyle");
  var enableStyle = stub("@api/Styles.enableStyle");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/messageLogger/index.tsx
  var messageLogger_default4 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Icons::Equicord/src/plugins/messageLogger/index.tsx
  var messageLogger_default5 = stub("@components/Icons");
  var EyeIcon = stub("@components/Icons.EyeIcon");
  var HistoryIcon = stub("@components/Icons.HistoryIcon");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k) => dev(String(k)) });
  var EquicordDevs = Devs;
  var SUPPORT_CHANNEL_ID = "1026515880080842772";
  var utils_constants_default = stub("constants");

  // bridge-shim:@utils/constants::Equicord/src/plugins/messageLogger/index.tsx
  var EQUIBOT_USER_ID = stub("@utils/constants.EQUIBOT_USER_ID");
  var VC_SUPPORT_CATEGORY_ID = stub("@utils/constants.VC_SUPPORT_CATEGORY_ID");
  var VENBOT_USER_ID = stub("@utils/constants.VENBOT_USER_ID");

  // shims/utils-discord.js
  var getIntlMessage = (k) => String(k);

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

  // bridge-stub:@debug/loadLazyChunks::Equicord/src/utils/misc.ts
  var misc_default = stub("@debug/loadLazyChunks");
  var loadLazyChunks = stub("@debug/loadLazyChunks.loadLazyChunks");

  // shims/webpack-common.js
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
  var Parser = { parse: (s2) => s2, parseTopic: (s2) => s2, defaultRules: {}, reactParserFor: () => (s2) => s2 };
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

  // bridge-empty:./deleteStyleOverlay.css?managed::Equicord/src/plugins/messageLogger/index.tsx
  var messageLogger_default6 = "";

  // bridge-empty:./deleteStyleText.css?managed::Equicord/src/plugins/messageLogger/index.tsx
  var messageLogger_default7 = "";

  // vendor/Equicord/src/plugins/messageLogger/diffUtils.ts
  var DISCORD_TOKEN_RE = /<(?:a?:\w+:\d+|(?:@!?|@&|#)\d+|t:-?\d+(?::[tTdDfFR])?|\/[\w -]+:\d+|id:[\w-]+)>/uy;
  var URL_RE = /https?:\/\/[^\s<>]+/uy;
  var KEYCAP_RE = /[0-9#*]\uFE0F?\u20E3/uy;
  var WORD_RE = /[\p{L}\p{N}_][\p{L}\p{N}_\p{M}]*(?:['’][\p{L}\p{N}_][\p{L}\p{N}_\p{M}]*)*/uy;
  var SPACE_RE = /\r?\n|[^\S\r\n]+/uy;
  var NON_ASCII_RE = /[^\p{L}\p{N}_\s\x00-\x7F]+/uy;
  var PUNCT_RE = /^\p{P}+$/u;
  var GRAPHEME_SEGMENTER = new Intl.Segmenter(void 0, { granularity: "grapheme" });
  var MAX_DP_CELLS = 25e4;
  function hasUnmatchedClose(str, open, close) {
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
      if (str[i] === open) depth++;
      else if (str[i] === close) depth--;
    }
    return depth < 0;
  }
  function trimUrl(url) {
    let end = url.length;
    while (end > 0) {
      const ch = url[end - 1];
      if (`.,!?;:'"`.includes(ch)) {
        end--;
      } else if (ch === ")" && hasUnmatchedClose(url.slice(0, end), "(", ")")) {
        end--;
      } else if (ch === "]" && hasUnmatchedClose(url.slice(0, end), "[", "]")) {
        end--;
      } else {
        break;
      }
    }
    return url.slice(0, end);
  }
  function splitGraphemes(text) {
    return Array.from(GRAPHEME_SEGMENTER.segment(text), (s2) => s2.segment);
  }
  function tokenizeMessage(text) {
    const tokens = [];
    let i = 0;
    while (i < text.length) {
      if (text[i] === "<") {
        DISCORD_TOKEN_RE.lastIndex = i;
        const match = DISCORD_TOKEN_RE.exec(text);
        if (match) {
          tokens.push({ text: match[0], kind: "atomic" });
          i += match[0].length;
          continue;
        }
      }
      if (text[i] === "h") {
        URL_RE.lastIndex = i;
        const match = URL_RE.exec(text);
        if (match) {
          const url = trimUrl(match[0]);
          if (url.length > url.indexOf("://") + 3) {
            tokens.push({ text: url, kind: "atomic" });
            i += url.length;
            continue;
          }
        }
      }
      KEYCAP_RE.lastIndex = i;
      const keycap = KEYCAP_RE.exec(text);
      if (keycap) {
        tokens.push({ text: keycap[0], kind: "atomic" });
        i += keycap[0].length;
        continue;
      }
      WORD_RE.lastIndex = i;
      const word = WORD_RE.exec(text);
      if (word) {
        tokens.push({ text: word[0], kind: "word" });
        i += word[0].length;
        continue;
      }
      SPACE_RE.lastIndex = i;
      const space = SPACE_RE.exec(text);
      if (space) {
        tokens.push({ text: space[0], kind: "space" });
        i += space[0].length;
        continue;
      }
      if (text.charCodeAt(i) < 128) {
        tokens.push({ text: text[i], kind: "punct" });
        i++;
        continue;
      }
      NON_ASCII_RE.lastIndex = i;
      const nonAscii = NON_ASCII_RE.exec(text);
      if (nonAscii) {
        for (const { segment } of GRAPHEME_SEGMENTER.segment(nonAscii[0])) {
          tokens.push({ text: segment, kind: PUNCT_RE.test(segment) ? "punct" : "atomic" });
        }
        i += nonAscii[0].length;
        continue;
      }
      tokens.push({ text: text[i], kind: "punct" });
      i++;
    }
    return tokens;
  }
  function tokenWeight(token) {
    if (token.kind === "space" || token.kind === "punct") return 1;
    return Math.max(16, token.text.length * 4);
  }
  function diffSequence(oldItems, newItems, getKey, getWeight) {
    let prefix = 0;
    const minLen = Math.min(oldItems.length, newItems.length);
    while (prefix < minLen && getKey(oldItems[prefix]) === getKey(newItems[prefix])) {
      prefix++;
    }
    let suffix = 0;
    while (suffix < minLen - prefix && getKey(oldItems[oldItems.length - 1 - suffix]) === getKey(newItems[newItems.length - 1 - suffix])) {
      suffix++;
    }
    const ops = [];
    for (let k = 0; k < prefix; k++) {
      ops.push({ type: "unchanged", token: oldItems[k] });
    }
    const oldMid = oldItems.slice(prefix, oldItems.length - suffix);
    const newMid = newItems.slice(prefix, newItems.length - suffix);
    const n = oldMid.length;
    const m = newMid.length;
    if (n === 0 || m === 0 || n * m > MAX_DP_CELLS) {
      for (const token of oldMid) ops.push({ type: "removed", token });
      for (const token of newMid) ops.push({ type: "added", token });
    } else {
      const cols = m + 1;
      const dp = new Int32Array((n + 1) * cols);
      for (let i2 = 1; i2 <= n; i2++) {
        const oldKey = getKey(oldMid[i2 - 1]);
        const weight = getWeight ? getWeight(oldMid[i2 - 1]) : 1;
        const row = i2 * cols;
        const prevRow = (i2 - 1) * cols;
        for (let j2 = 1; j2 <= m; j2++) {
          if (oldKey === getKey(newMid[j2 - 1])) {
            dp[row + j2] = dp[prevRow + j2 - 1] + weight;
          } else {
            const up = dp[prevRow + j2];
            const left = dp[row + j2 - 1];
            dp[row + j2] = up >= left ? up : left;
          }
        }
      }
      const midOps = [];
      let i = n;
      let j = m;
      while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && getKey(oldMid[i - 1]) === getKey(newMid[j - 1])) {
          midOps.push({ type: "unchanged", token: oldMid[i - 1] });
          i--;
          j--;
        } else if (j > 0 && (i === 0 || dp[i * cols + (j - 1)] >= dp[(i - 1) * cols + j])) {
          midOps.push({ type: "added", token: newMid[j - 1] });
          j--;
        } else {
          midOps.push({ type: "removed", token: oldMid[i - 1] });
          i--;
        }
      }
      for (let k = midOps.length - 1; k >= 0; k--) {
        ops.push(midOps[k]);
      }
    }
    for (let k = oldItems.length - suffix; k < oldItems.length; k++) {
      ops.push({ type: "unchanged", token: oldItems[k] });
    }
    return ops;
  }
  function pushPart(parts, type, text) {
    if (!text) return;
    const last = parts[parts.length - 1];
    if (last && last.type === type) {
      last.text += text;
    } else {
      parts.push({ type, text });
    }
  }
  function refineEdit(removed, added) {
    if (!removed.length || !added.length) return void 0;
    if (removed.some((t) => t.kind === "space" || t.kind === "atomic") || added.some((t) => t.kind === "space" || t.kind === "atomic")) {
      return void 0;
    }
    if (!removed.some((t) => t.kind === "word") || !added.some((t) => t.kind === "word")) {
      return void 0;
    }
    const oldGraphemes = splitGraphemes(joinTokens(removed));
    const newGraphemes = splitGraphemes(joinTokens(added));
    const ops = diffSequence(oldGraphemes, newGraphemes, (s2) => s2);
    let kept = 0;
    const parts = [];
    for (const op of ops) {
      if (op.type === "unchanged") kept++;
      pushPart(parts, op.type, op.token);
    }
    return kept * 2 > Math.max(oldGraphemes.length, newGraphemes.length) ? parts : void 0;
  }
  function isCollapsibleSpace(tokens) {
    return tokens.every((t) => t.kind === "space" && !t.text.includes("\n"));
  }
  function joinTokens(tokens) {
    return tokens.map((t) => t.text).join("");
  }
  function createWordDiff(oldText, newText) {
    if (oldText === newText) {
      return oldText ? [{ type: "unchanged", text: oldText }] : [];
    }
    const ops = diffSequence(tokenizeMessage(oldText), tokenizeMessage(newText), (t) => t.text, tokenWeight);
    const segments = [];
    for (const op of ops) {
      const last = segments[segments.length - 1];
      if (op.type === "unchanged") {
        if (last?.kind === "unchanged") {
          last.tokens.push(op.token);
        } else {
          segments.push({ kind: "unchanged", tokens: [op.token] });
        }
      } else if (last?.kind === "edit") {
        if (op.type === "removed") last.removed.push(op.token);
        else last.added.push(op.token);
      } else {
        segments.push({
          kind: "edit",
          removed: op.type === "removed" ? [op.token] : [],
          added: op.type === "added" ? [op.token] : []
        });
      }
    }
    for (const seg of segments) {
      if (seg.kind === "edit") {
        seg.refined = refineEdit(seg.removed, seg.added);
      }
    }
    const merged = [];
    for (const seg of segments) {
      const prev = merged[merged.length - 1];
      const prevEdit = merged[merged.length - 2];
      if (seg.kind === "edit" && !seg.refined && prev?.kind === "unchanged" && isCollapsibleSpace(prev.tokens) && prevEdit?.kind === "edit" && !prevEdit.refined) {
        merged.pop();
        prevEdit.removed.push(...prev.tokens, ...seg.removed);
        prevEdit.added.push(...prev.tokens, ...seg.added);
        continue;
      }
      merged.push(seg);
    }
    const result = [];
    for (const seg of merged) {
      if (seg.kind === "unchanged") {
        pushPart(result, "unchanged", joinTokens(seg.tokens));
      } else if (seg.refined) {
        for (const part of seg.refined) {
          pushPart(result, part.type, part.text);
        }
      } else {
        pushPart(result, "removed", joinTokens(seg.removed));
        pushPart(result, "added", joinTokens(seg.added));
      }
    }
    return result;
  }
  function createMessageDiff(previousContent, currentContent) {
    return createWordDiff(previousContent, currentContent);
  }

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/messageLogger/HistoryModal.tsx
  var HistoryModal_default = stub("@components/ErrorBoundary");

  // bridge-stub:@components/FormSwitch::Equicord/src/plugins/messageLogger/HistoryModal.tsx
  var HistoryModal_default2 = stub("@components/FormSwitch");
  var FormSwitch = stub("@components/FormSwitch.FormSwitch");

  // bridge-stub:@components/margins::Equicord/src/plugins/messageLogger/HistoryModal.tsx
  var HistoryModal_default3 = stub("@components/margins");
  var Margins = stub("@components/margins.Margins");

  // bridge-stub:@components/TooltipContainer::Equicord/src/plugins/messageLogger/HistoryModal.tsx
  var HistoryModal_default4 = stub("@components/TooltipContainer");
  var TooltipContainer = stub("@components/TooltipContainer.TooltipContainer");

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

  // bridge-shim:@webpack/common::Equicord/src/plugins/messageLogger/HistoryModal.tsx
  var Modal = stub("@webpack/common.Modal");
  var TabBar = stub("@webpack/common.TabBar");

  // vendor/Equicord/src/plugins/messageLogger/HistoryModal.tsx
  var CodeContainerClasses = findCssClassesLazy("markup", "codeContainer");
  var MiscClasses = findCssClassesLazy("messageContent", "markupRtl");
  var cl = classNameFactory("vc-ml-modal-");
  function openHistoryModal(message) {
    openModal(
      (props) => /* @__PURE__ */ __h(HistoryModal_default, null, /* @__PURE__ */ __h(
        HistoryModal,
        {
          modalProps: props,
          message
        }
      ))
    );
  }
  function HistoryModal({ modalProps, message }) {
    const [currentTab, setCurrentTab] = useState2(message.editHistory.length);
    const [showDiff, setShowDiff] = useState2(settings.store.showEditDiffs);
    const timestamps = [message.firstEditTimestamp, ...message.editHistory.map((m) => m.timestamp)];
    const contents = [...message.editHistory.map((m) => m.content), message.content];
    return /* @__PURE__ */ __h(
      Modal,
      {
        ...modalProps,
        size: "lg",
        title: "Message Edit History"
      },
      /* @__PURE__ */ __h(FormSwitch, { title: "Show Diff", value: showDiff, onChange: setShowDiff }),
      /* @__PURE__ */ __h(
        TabBar,
        {
          type: "top",
          look: "brand",
          className: classes("vc-settings-tab-bar", cl("tab-bar")),
          selectedItem: currentTab,
          onItemSelect: setCurrentTab
        },
        message.firstEditTimestamp.getTime() !== message.timestamp.getTime() && /* @__PURE__ */ __h(TooltipContainer, { text: "This edit state was not logged so it can't be displayed." }, /* @__PURE__ */ __h(
          TabBar.Item,
          {
            className: "vc-settings-tab-bar-item",
            id: -1,
            disabled: true
          },
          /* @__PURE__ */ __h(
            Timestamp,
            {
              className: cl("timestamp"),
              timestamp: message.timestamp,
              isEdited: true,
              isInline: false
            }
          )
        )),
        timestamps.map((timestamp, index) => /* @__PURE__ */ __h(
          TabBar.Item,
          {
            key: index,
            className: "vc-settings-tab-bar-item",
            id: index
          },
          /* @__PURE__ */ __h(
            Timestamp,
            {
              className: cl("timestamp"),
              timestamp,
              isEdited: true,
              isInline: false
            }
          )
        ))
      ),
      /* @__PURE__ */ __h("div", { className: classes(CodeContainerClasses.markup, MiscClasses.messageContent, Margins.top20) }, parseEditContent(contents[currentTab], message, showDiff ? currentTab === contents.length - 1 ? void 0 : contents[contents.length - 1] : void 0))
    );
  }

  // vendor/Equicord/src/plugins/messageLogger/index.tsx
  var MessageClasses = findCssClassesLazy("edited", "communicationDisabled", "isSystemMessage");
  var disabledDiffMessages = /* @__PURE__ */ new Set();
  function scheduleMicrotask(fn) {
    if (typeof queueMicrotask === "function") queueMicrotask(fn);
    else setTimeout(fn, 0);
  }
  function addDeleteStyle() {
    if (settings.store.deleteStyle === "text") {
      enableStyle(messageLogger_default7);
      disableStyle(messageLogger_default6);
    } else {
      disableStyle(messageLogger_default7);
      enableStyle(messageLogger_default6);
    }
  }
  var buttonsToRemove = [
    "edit",
    "reply",
    "forward",
    "thread",
    "pin",
    "delete",
    "mark-unread",
    "apps",
    "bookmark",
    "reminder"
  ];
  function clearMessageHistory(msg) {
    if (msg.deleted) {
      FluxDispatcher.dispatch({
        type: "MESSAGE_DELETE",
        channelId: msg.channel_id,
        id: msg.id,
        mlDeleted: true
      });
    } else {
      const attachments = msg.attachments?.filter((a) => !a.deleted);
      updateMessage(msg.channel_id, msg.id, { editHistory: [], attachments });
    }
  }
  function doesMessageHaveHistory(message) {
    return message.deleted || !!message.editHistory?.length || message.attachments?.some((a) => a.deleted);
  }
  var REMOVE_HISTORY_ID = "ml-remove-history";
  var TOGGLE_DELETE_STYLE_ID = "ml-toggle-style";
  var TOGGLE_DIFF_VIEW_ID = "ml-toggle-diff";
  var patchMessageContextMenu = (children, { message }) => {
    const { deleted, id, channel_id } = message;
    if (!doesMessageHaveHistory(message)) return;
    if (deleted) {
      for (const id2 of buttonsToRemove) {
        const group2 = findGroupChildrenByChildId(id2, children);
        if (group2) {
          const index = group2.findIndex((c) => c?.props?.id === id2);
          group2.splice(index, 1);
        }
      }
    }
    toggle: {
      if (!deleted) break toggle;
      const domElement = document.getElementById(
        `chat-messages-${channel_id}-${id}`
      );
      if (!domElement) break toggle;
      children.push(
        /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            id: TOGGLE_DELETE_STYLE_ID,
            key: TOGGLE_DELETE_STYLE_ID,
            label: "Toggle Deleted Highlight",
            leadingAccessory: { type: "icon", icon: EyeIcon },
            action: () => domElement.classList.toggle("messagelogger-deleted")
          }
        )
      );
    }
    if (doesMessageHaveHistory(message) && settings.store.showEditDiffs) {
      const isDisabled = disabledDiffMessages.has(id);
      children.push(
        /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            id: TOGGLE_DIFF_VIEW_ID,
            key: TOGGLE_DIFF_VIEW_ID,
            label: isDisabled ? "Enable Diff View" : "Disable Diff View",
            color: "danger",
            action: () => {
              if (isDisabled) disabledDiffMessages.delete(id);
              else disabledDiffMessages.add(id);
              const domElement = document.getElementById(`chat-messages-${channel_id}-${id}`);
              domElement?.classList.toggle("messagelogger-diff-disabled", disabledDiffMessages.has(id));
              updateMessage(channel_id, id);
            }
          }
        )
      );
    }
    let label;
    if (!isPluginEnabled("MessageLoggerEnhanced")) {
      label = "Clear Message History";
    } else {
      label = "Remove Message (Temporary)";
    }
    children.push(
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: REMOVE_HISTORY_ID,
          key: REMOVE_HISTORY_ID,
          label,
          leadingAccessory: { type: "icon", icon: HistoryIcon },
          color: "danger",
          action: () => {
            clearMessageHistory(message);
          }
        }
      )
    );
  };
  var patchChannelContextMenu = (children, { channel }) => {
    const messages = MessageStore.getMessages(channel?.id);
    if (!messages?.some((msg) => doesMessageHaveHistory(msg))) return;
    const group2 = findGroupChildrenByChildId("mark-channel-read", children) ?? children;
    group2.push(
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "vc-ml-clear-channel",
          label: "Clear Message Log",
          color: "danger",
          action: () => {
            messages.forEach((msg) => {
              clearMessageHistory(msg);
            });
          }
        }
      )
    );
  };
  function applyAggregatedCustomContent(message, key, nodes) {
    const payload = {
      __messageloggerDiff: true,
      __messageloggerDiffKey: key,
      content: /* @__PURE__ */ __h("div", { key }, nodes)
    };
    const existingKey = message.customRenderedContent?.__messageloggerDiffKey;
    const shouldCommit = existingKey !== key;
    message.__messageloggerLastAppliedKey = key;
    message.customRenderedContent = payload;
    scheduleMicrotask(() => {
      if (message.__messageloggerLastAppliedKey !== key) return;
      message.customRenderedContent = payload;
      if (shouldCommit) {
        updateMessage(message.channel_id, message.id, { customRenderedContent: payload });
      }
    });
  }
  function clearCustomRenderedContent(message) {
    const existing = message.customRenderedContent;
    if (!existing?.__messageloggerDiff) return;
    const lastKey = message.__messageloggerLastAppliedKey;
    delete message.__messageloggerLastAppliedKey;
    delete message.customRenderedContent;
    scheduleMicrotask(() => {
      const current = message.customRenderedContent;
      if (current?.__messageloggerDiff) return;
      const currentKey = message.__messageloggerLastAppliedKey;
      if (typeof currentKey === "string" && currentKey !== lastKey) return;
      updateMessage(message.channel_id, message.id, { customRenderedContent: null });
    });
  }
  function createDiffSegment(part, message, key, highlightType) {
    const parsedContent = Parser.parse(part.text, true, {
      channelId: message.channel_id,
      messageId: message.id,
      allowLinks: true,
      allowHeading: true,
      allowList: true,
      allowEmojiLinks: true,
      viewingChannelId: SelectedChannelStore.getChannelId()
    });
    let className;
    if (part.type === "added" || part.type === "removed") {
      if (!highlightType || highlightType === part.type) {
        className = `messagelogger-diff-${part.type}`;
      }
    }
    return /* @__PURE__ */ __h("span", { key, className }, parsedContent);
  }
  function renderDiffParts(diffParts, message) {
    return diffParts.map((part, index) => createDiffSegment(part, message, index));
  }
  function buildViewSegments(diffParts, view) {
    const segments = [];
    for (const part of diffParts) {
      if (view === "original" && part.type === "added" || view === "updated" && part.type === "removed") {
        continue;
      }
      const last = segments[segments.length - 1];
      if (last && last.type === part.type) {
        last.text += part.text;
      } else {
        segments.push({ ...part });
      }
    }
    return segments;
  }
  var DIFF_BREAKING_MARKDOWN_RE = /`|~~|\|\||\*|_|\[[^\]]*\]\([^)]*\)|^\s*(?:#{1,3} |-# |>>> |> |[-*] |\d+\. )/m;
  function diffWouldBreakMarkdown(previous, current) {
    return DIFF_BREAKING_MARKDOWN_RE.test(previous) || DIFF_BREAKING_MARKDOWN_RE.test(current);
  }
  function parseEditContent(content, message, previousContent) {
    const perMessageDiffEnabled = !disabledDiffMessages.has(message.id);
    const aggregatedState = message.__messageloggerAggregated;
    if (previousContent && content !== previousContent && settings.store.showEditDiffs && perMessageDiffEnabled && !diffWouldBreakMarkdown(previousContent, content)) {
      const diffParts = createMessageDiff(content, previousContent);
      const originalSegments = buildViewSegments(diffParts, "original");
      const updatedSegments = buildViewSegments(diffParts, "updated");
      const useSeparatedDiffs = settings.store.separatedDiffs;
      if (useSeparatedDiffs) {
        const highlightCurrent = previousContent === message.content;
        if (highlightCurrent) {
          if (aggregatedState) {
            applyAggregatedCustomContent(message, aggregatedState.key, aggregatedState.aggregatedNodes);
          } else {
            const diffKey = `${message.id}:current:${message.content}:${message.editedTimestamp?.valueOf?.() ?? 0}`;
            applyAggregatedCustomContent(message, diffKey, renderDiffParts(updatedSegments, message));
          }
        } else if (!aggregatedState && message.customRenderedContent?.__messageloggerDiff) {
          clearCustomRenderedContent(message);
        }
        return /* @__PURE__ */ __h("div", { className: "messagelogger-diff-view" }, originalSegments.length ? /* @__PURE__ */ __h("div", { className: "messagelogger-diff-original" }, renderDiffParts(originalSegments, message)) : null, !highlightCurrent && updatedSegments.length ? /* @__PURE__ */ __h("div", { className: "messagelogger-diff-updated" }, renderDiffParts(updatedSegments, message)) : null);
      }
      if (!aggregatedState && message.customRenderedContent?.__messageloggerDiff) {
        clearCustomRenderedContent(message);
      }
      return renderDiffParts(diffParts, message);
    }
    if (!aggregatedState && message.customRenderedContent?.__messageloggerDiff) {
      clearCustomRenderedContent(message);
    }
    return Parser.parse(content, true, {
      channelId: message.channel_id,
      messageId: message.id,
      allowLinks: true,
      allowHeading: true,
      allowList: true,
      allowEmojiLinks: true,
      viewingChannelId: SelectedChannelStore.getChannelId()
    });
  }
  var settings = definePluginSettings({
    deleteStyle: {
      type: OptionType.SELECT,
      description: "The style of deleted messages",
      default: "text",
      options: [
        { label: "Red text", value: "text", default: true },
        { label: "Red overlay", value: "overlay" }
      ],
      onChange: () => addDeleteStyle()
    },
    logDeletes: {
      type: OptionType.BOOLEAN,
      description: "Whether to log deleted messages",
      default: true
    },
    collapseDeleted: {
      type: OptionType.BOOLEAN,
      description: "Whether to collapse deleted messages, similar to blocked messages",
      default: false,
      restartNeeded: true
    },
    logEdits: {
      type: OptionType.BOOLEAN,
      description: "Whether to log edited messages",
      default: true
    },
    logDeletedAttachments: {
      type: OptionType.BOOLEAN,
      description: "Whether to log deleted attachments",
      default: true,
      restartNeeded: true
    },
    inlineEdits: {
      type: OptionType.BOOLEAN,
      description: "Whether to display edit history as part of message content",
      default: true
    },
    ignoreBots: {
      type: OptionType.BOOLEAN,
      description: "Whether to ignore messages by bots",
      default: true
    },
    ignoreSelf: {
      type: OptionType.BOOLEAN,
      description: "Whether to ignore messages by yourself",
      default: false
    },
    ignoreSelfEdits: {
      type: OptionType.BOOLEAN,
      description: "Whether to ignore edits by yourself",
      default: false
    },
    ignoreUsers: {
      type: OptionType.STRING,
      description: "Comma-separated list of user IDs to ignore",
      default: "",
      multiline: true
    },
    ignoreChannels: {
      type: OptionType.STRING,
      description: "Comma-separated list of channel IDs to ignore",
      default: "",
      multiline: true
    },
    ignoreGuilds: {
      type: OptionType.STRING,
      description: "Comma-separated list of guild IDs to ignore",
      default: "",
      multiline: true
    },
    showEditDiffs: {
      type: OptionType.BOOLEAN,
      description: "Show visual differences between edited message versions",
      default: false,
      onChange: (value) => {
        if (!value && settings.store.separatedDiffs) {
          settings.store.separatedDiffs = false;
        }
      }
    },
    separatedDiffs: {
      type: OptionType.BOOLEAN,
      description: "Separate addition and removals in diffs for a more readable differential",
      default: false
    }
  }, {
    separatedDiffs: {
      disabled() {
        return !this.store.showEditDiffs;
      }
    },
    ignoreSelfEdits: {
      disabled() {
        return this.store.ignoreSelf;
      }
    }
  });
  var messageLogger_default8 = utils_types_default({
    name: "MessageLogger",
    description: "Temporarily logs deleted and edited messages.",
    tags: ["Chat", "Utility"],
    authors: [Devs.rushii, Devs.Ven, Devs.AutumnVN, Devs.Nickyux, Devs.Kyuuhachi, Devs.sadan, EquicordDevs.justjxke, Devs.f3tch],
    dependencies: ["MessageUpdaterAPI"],
    isModified: true,
    settings,
    contextMenus: {
      message: patchMessageContextMenu,
      "channel-context": patchChannelContextMenu,
      "thread-context": patchChannelContextMenu,
      "user-context": patchChannelContextMenu,
      "gdm-context": patchChannelContextMenu
    },
    start() {
      addDeleteStyle();
    },
    messagePopoverButton: {
      icon: HistoryIcon,
      render(message) {
        const current = MessageStore.getMessage(message.channel_id, message.id);
        if (!current || !doesMessageHaveHistory(current))
          return null;
        return {
          label: "Clear history",
          icon: HistoryIcon,
          onClick: () => {
            const latest = MessageStore.getMessage(message.channel_id, message.id);
            if (!latest) return;
            clearMessageHistory(latest);
          }
        };
      }
    },
    renderEdits: messageLogger_default4.wrap(
      ({
        message: { id: messageId, channel_id: channelId }
      }) => {
        const message = useStateFromStores(
          [MessageStore],
          () => MessageStore.getMessage(channelId, messageId),
          null,
          (oldMsg, newMsg) => oldMsg?.editHistory === newMsg?.editHistory && oldMsg?.diffViewDisabled === newMsg?.diffViewDisabled && oldMsg?.content === newMsg?.content && (oldMsg?.editedTimestamp?.valueOf?.() ?? 0) === (newMsg?.editedTimestamp?.valueOf?.() ?? 0)
        );
        const { showEditDiffs, inlineEdits, separatedDiffs } = settings.use(["showEditDiffs", "inlineEdits", "separatedDiffs"]);
        const history = message.editHistory ?? [];
        const useAggregatedDiff = inlineEdits && showEditDiffs && separatedDiffs && history.length > 0 && !diffWouldBreakMarkdown(history[0].content, message.content);
        if (useAggregatedDiff) {
          const original = history[0];
          const diffKey = `${message.id}:${history.length}:${message.content}:${message.editedTimestamp?.valueOf?.() ?? 0}`;
          let aggregatedState = message.__messageloggerAggregated;
          if (!aggregatedState || aggregatedState.key !== diffKey) {
            const aggregatedDiff = createMessageDiff(original.content, message.content);
            const originalSegments = buildViewSegments(aggregatedDiff, "original");
            const aggregatedSegments = buildViewSegments(aggregatedDiff, "updated");
            const originalNodes = originalSegments.length ? renderDiffParts(originalSegments, message) : Parser.parse(original.content, true, {
              channelId: message.channel_id,
              messageId: message.id,
              allowLinks: true,
              allowHeading: true,
              allowList: true,
              allowEmojiLinks: true,
              viewingChannelId: SelectedChannelStore.getChannelId()
            });
            const aggregatedNodes = renderDiffParts(aggregatedSegments, message);
            aggregatedState = {
              key: diffKey,
              originalNodes,
              aggregatedNodes,
              originalTimestamp: original.timestamp
            };
            message.__messageloggerAggregated = aggregatedState;
          }
          applyAggregatedCustomContent(message, aggregatedState.key, aggregatedState.aggregatedNodes);
          return /* @__PURE__ */ __h("div", { key: `diff-aggregated-${messageId}` }, /* @__PURE__ */ __h("div", { className: "messagelogger-edited", key: "ml-aggregated-original" }, aggregatedState.originalNodes, /* @__PURE__ */ __h(
            Timestamp,
            {
              timestamp: aggregatedState.originalTimestamp,
              isEdited: true,
              isInline: false
            },
            /* @__PURE__ */ __h("span", { className: MessageClasses.edited }, " ", "(", getIntlMessage("MESSAGE_EDITED"), ")")
          )));
        }
        if (message.__messageloggerAggregated) {
          delete message.__messageloggerAggregated;
        }
        if (message.customRenderedContent?.__messageloggerDiff) {
          clearCustomRenderedContent(message);
        }
        return inlineEdits && /* @__PURE__ */ __h("div", { key: disabledDiffMessages.has(messageId) ? `diff-off-${messageId}` : `diff-on-${messageId}` }, history.map((edit, idx) => {
          const nextContent = idx === history.length - 1 ? message.content : history[idx + 1]?.content;
          return /* @__PURE__ */ __h("div", { key: idx, className: "messagelogger-edited" }, parseEditContent(edit.content, message, nextContent), /* @__PURE__ */ __h(
            Timestamp,
            {
              timestamp: edit.timestamp,
              isEdited: true,
              isInline: false
            },
            /* @__PURE__ */ __h("span", { className: MessageClasses.edited }, " ", "(", getIntlMessage("MESSAGE_EDITED"), ")")
          ));
        }));
      },
      { noop: true }
    ),
    makeEdit(newMessage, oldMessage) {
      return {
        timestamp: new Date(newMessage.edited_timestamp),
        content: oldMessage.content
      };
    },
    handleUpdateAttachments(newMessage) {
      const oldMessage = MessageStore.getMessage(newMessage.channel_id, newMessage.id);
      if (!oldMessage || this.shouldIgnore(newMessage, true)) {
        return newMessage.attachments;
      }
      if (!newMessage.attachments?.length) {
        return oldMessage.attachments.map((a) => ({ ...a, deleted: true }));
      }
      return oldMessage.attachments.map(
        (oldAttachment) => newMessage.attachments.find((a) => a.id === oldAttachment.id) ?? { ...oldAttachment, deleted: true }
      ).concat(newMessage.attachments.filter((a) => !oldMessage.attachments.some((o) => o.id === a.id)));
    },
    handleDelete(cache, data, isBulk) {
      try {
        if (cache == null || !isBulk && !cache.has(data.id)) return cache;
        const mutate = (id) => {
          const msg = cache.get(id);
          if (!msg) return;
          const EPHEMERAL = 64;
          const shouldIgnore = data.mlDeleted || (msg.flags & EPHEMERAL) === EPHEMERAL || this.shouldIgnore(msg);
          if (shouldIgnore) {
            cache = cache.remove(id);
          } else {
            cache = cache.update(
              id,
              (m) => m.set("deleted", true).set(
                "attachments",
                m.attachments.map((a) => (a.deleted = true, a))
              )
            );
          }
        };
        if (isBulk) {
          data.ids.forEach(mutate);
        } else {
          mutate(data.id);
        }
      } catch (e) {
        new Logger("MessageLogger").error("Error during handleDelete", e);
      }
      return cache;
    },
    shouldIgnore(message, isEdit = false) {
      try {
        const {
          ignoreBots,
          ignoreSelf,
          ignoreSelfEdits,
          ignoreUsers,
          ignoreChannels,
          ignoreGuilds,
          logEdits,
          logDeletes
        } = settings.store;
        const myId = UserStore.getCurrentUser().id;
        return ignoreBots && message.author?.bot || ignoreSelf && message.author?.id === myId || ignoreSelfEdits && isEdit && message.author?.id === myId || ignoreUsers.includes(message.author?.id) || ignoreChannels.includes(message.channel_id) || ignoreChannels.includes(
          ChannelStore.getChannel(message.channel_id)?.parent_id
        ) || (isEdit ? !logEdits : !logDeletes) || ignoreGuilds.includes(ChannelStore.getChannel(message.channel_id)?.guild_id) || // Ignore Venbot in the support channels (love you venbot!!!)
        message.author?.id === VENBOT_USER_ID && ChannelStore.getChannel(message.channel_id)?.parent_id === VC_SUPPORT_CATEGORY_ID || message.author?.id === EQUIBOT_USER_ID && ChannelStore.getChannel(message.channel_id)?.id === SUPPORT_CHANNEL_ID;
      } catch (e) {
        return false;
      }
    },
    // It is possible to replace a message in place by creating a new message with the same nonce as an existing one.
    // This is not considered an edit since it's a new message. Thus it bypasses our edit logging and can be used to "delete" a message by replacing it with an empty one.
    // This fixes that bypass
    normalizeNonce(msg) {
      try {
        if (!msg.nonce || msg.author.id === AuthenticationStore.getId()) return;
        const prevMsg = MessageStore.getMessage(msg.channel_id, msg.nonce);
        if (!prevMsg || prevMsg.state !== "SENT") return;
        if (prevMsg.id !== msg.id) {
          delete msg.nonce;
        }
      } catch (e) {
        console.error("[MessageLogger] Error normalizing nonce");
      }
    },
    EditMarker: messageLogger_default4.wrap(({ message, className, children, ...props }) => {
      return /* @__PURE__ */ __h(
        "span",
        {
          ...props,
          className: classes("messagelogger-edit-marker", className),
          onClick: () => openHistoryModal(message),
          role: "button"
        },
        children
      );
    }, { noop: true }),
    // DELETED_MESSAGE_COUNT: getMessage("{count, plural, =0 {No deleted messages} one {{count} deleted message} other {{count} deleted messages}}")
    // TODO: Find a better way to generate intl messages
    DELETED_MESSAGE_COUNT: () => ({
      ast: [[
        6,
        "count",
        {
          "=0": ["No deleted messages"],
          one: [
            [
              1,
              "count"
            ],
            " deleted message"
          ],
          other: [
            [
              1,
              "count"
            ],
            " deleted messages"
          ]
        },
        0,
        "cardinal"
      ]]
    }),
    /**
     * Get the reaction target for a reaction command like `+:emoji:`
     *
     * in the case of something like
     * >actual message
     * >deleted message
     * >chatbox
     * discord would grab and try to react to the deleted message
     *
     * https://github.com/Vendicated/Vencord/issues/4063
     */
    getReactionTarget(channelId) {
      const msgs = MessageStore.getMessages(channelId)._array;
      return msgs.findLast((msg) => !msg.deleted);
    },
    patches: [
      {
        find: '"MessageStore"',
        replacement: [
          {
            // Add deleted=true to all target messages in the MESSAGE_DELETE event
            match: /(?<=MESSAGE_DELETE:function\((\i)\)\{)(?=let.{0,100}(\i\.\i)\.getOrCreate)/,
            replace: `
                        let cache = $2.getOrCreate($1.channelId);
                        cache = $self.handleDelete(cache, $1, false);
                        $2.commit(cache);
                        return;
                    `
          },
          {
            // Add deleted=true to all target messages in the MESSAGE_DELETE_BULK event
            match: /(?<=MESSAGE_DELETE_BULK:function\((\i)\){)(?=let.{0,100}(\i\.\i)\.getOrCreate)/,
            replace: `
                        let cache = $2.getOrCreate($1.channelId);
                        cache = $self.handleDelete(cache, $1, true);
                        $2.commit(cache);
                        return;
                    `
          },
          {
            // Add current cached content + new edit time to cached message's editHistory
            match: /(MESSAGE_UPDATE:function\((\i)\).+?)\.update\((\i)/,
            replace: `
                        $1
                        .update($3, m =>
                            (($2.message.flags & 64) === 64 || $self.shouldIgnore($2.message, true)) ? m :
                            $2.message.edited_timestamp && $2.message.content !== m.content ?
                                m.set('editHistory',[...(m.editHistory || []), $self.makeEdit($2.message, m)]) :
                                m
                        )
                        .update($3
                    `
          },
          {
            // fix up key (edit last message) attempting to edit a deleted message
            match: /(?<=getLastEditableMessage\(\i\)\{.{0,200}\.find\((\i)=>)/,
            replace: "!$1.deleted &&"
          }
        ]
      },
      {
        // Message domain model
        find: "}addReaction(",
        replacement: [
          {
            match: /this\.customRenderedContent=(\i)\.customRenderedContent,/,
            replace: "this.customRenderedContent = $1.customRenderedContent,this.deleted = $1.deleted || false,this.editHistory = $1.editHistory || [],this.firstEditTimestamp = $1.firstEditTimestamp || this.editedTimestamp || this.timestamp,this.diffViewDisabled = $1.diffViewDisabled || false,"
          }
        ]
      },
      {
        // Updated message transformer
        find: ".PREMIUM_REFERRAL&&(",
        replacement: [
          {
            // Pass through editHistory & deleted to the "edited message" transformer
            match: /(?<=null!=\i\.edited_timestamp\)return )\i\(\i,\{reactions:(\i)\.reactions.{0,50}\}\)/,
            replace: "Object.assign($&,{ deleted:$1.deleted, editHistory:$1.editHistory, firstEditTimestamp:$1.firstEditTimestamp, diffViewDisabled:$1.diffViewDisabled })"
          },
          // just mark deleted attachments as deleted on MESSAGE_UPDATE
          {
            match: /attachments:(\i)\.attachments\?\?\[\],/,
            predicate: () => settings.store.logDeletedAttachments,
            replace: "attachments: $self.handleUpdateAttachments($1),"
          }
        ]
      },
      {
        // Attachment renderer
        find: "#{intl::REMOVE_ATTACHMENT_TOOLTIP_TEXT}",
        replacement: [
          // add deleted class to deleted attachments
          {
            // we can't use arguments[0] because we patch a nested **non-arrow** function
            match: /\.SPOILER,(?=\[\i\.\i\]:)(?<=item:(\i),.{0,200}?)/,
            replace: '$&"messagelogger-deleted-attachment": $1?.originalItem?.deleted,'
          },
          // dont allow deleting attachments from deleted messages
          {
            match: /(?<=\{let\{[^}]*?item:(\i),autoPlayGif:\i,)canRemoveItem:(\i)(?=,onRemoveItem:)/,
            replace: "_canRemoveItem:$2 = arguments[0].canRemoveItem && !$1?.originalItem?.deleted"
          }
        ]
      },
      {
        // Base message component renderer
        find: "Message must not be a thread starter message",
        replacement: [
          {
            // Append messagelogger-deleted to classNames if deleted
            match: /\)\("li",\{(.+?),className:/,
            replace: ')("li",{$1,className:(arguments[0].message.deleted ? "messagelogger-deleted " : "")+'
          }
        ]
      },
      {
        // Message content renderer
        find: ".SEND_FAILED,",
        replacement: {
          // Render editHistory behind the message content
          match: /\]:\i.isUnsupported.{0,20}?,children:\[/,
          replace: "$&arguments[0]?.message?.editHistory?.length>0&&$self.renderEdits(arguments[0]),"
        }
      },
      {
        find: "#{intl::MESSAGE_EDITED}",
        replacement: {
          // Make edit marker clickable
          match: /(isInline:!1,children:.{0,50}?)"span",\{(?=className:)/,
          replace: "$1$self.EditMarker,{message:arguments[0].message,"
        }
      },
      {
        // ReferencedMessageStore
        find: '"ReferencedMessageStore"',
        replacement: [
          {
            match: /(?<=MESSAGE_DELETE:function\(\i\)\{)/,
            replace: "return;"
          },
          {
            match: /(?<=MESSAGE_DELETE_BULK:function\(\i\)\{)/,
            replace: "return;"
          }
        ]
      },
      {
        // Message context base menu
        find: ".MESSAGE,commandTargetId:",
        replacement: [
          {
            // Remove the first section if message is deleted
            match: /children:(\[""===.+?\])/,
            replace: "children:arguments[0].message.deleted?[]:$1"
          }
        ]
      },
      {
        // Message grouping
        find: "NON_COLLAPSIBLE.has(",
        replacement: {
          match: /if\((\i)\.blocked\)return \i\.\i\.MESSAGE_GROUP_BLOCKED;/,
          replace: '$&else if($1.deleted) return"MESSAGE_GROUP_DELETED";'
        },
        predicate: () => settings.store.collapseDeleted
      },
      {
        // Message group rendering
        find: "#{intl::NEW_MESSAGES_ESTIMATED_WITH_DATE}",
        replacement: [
          {
            match: /(\i).type===\i\.\i\.MESSAGE_GROUP_BLOCKED\|\|/,
            replace: '$&$1.type==="MESSAGE_GROUP_DELETED"||'
          },
          {
            match: /(\i).type===\i\.\i\.MESSAGE_GROUP_BLOCKED\?(\i)=.*?:/,
            replace: '$&$1.type==="MESSAGE_GROUP_DELETED"?$2=$self.DELETED_MESSAGE_COUNT:'
          }
        ],
        predicate: () => settings.store.collapseDeleted
      },
      {
        find: "this.truncateTop",
        replacement: {
          match: /receiveMessage\((\i)\)\{/,
          replace: "$& $self.normalizeNonce($1);"
        }
      },
      {
        find: "anyScopeRegex(/^\\+:(.+?): *$/)",
        replacement: {
          match: /(?<=anyScopeRegex\(\/\^\\\+:\(\.\+\?\): \*\$\/\),action\(\i,\i\)\{.{10,80}?\i=)\i\.\i\.getMessages\((\i\.id)\)\.last\(\)/,
          replace: "$self.getReactionTarget($1)"
        }
      }
    ]
  });

  // bridge-entry:entry
  startPlugin(messageLogger_default8);
})();
