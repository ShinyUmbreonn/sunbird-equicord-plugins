// @description Adds the ability to create an inspirational quote image from a message. (Equicord Quoter)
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
    const find = (nodes) => {
      for (const n of nodes) {
        if (!isElement(n)) continue;
        if (n.type === "svg") return n;
        const inner = find(n.props.children);
        if (inner) return inner;
      }
      return null;
    };
    try {
      const svg = find(expand(node));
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
  var store = new Proxy({}, { get: (_, k) => state.settings?.store?.[k], set: (_, k, v) => {
    if (state.settings) state.settings.store[k] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k) => k === "plugins" ? new Proxy({}, { get: () => store }) : k === "store" ? store : store[k]
  });
  var SettingsStore = stub("SettingsStore");

  // bridge-stub:@components/FormSwitch::Equicord/src/equicordplugins/quoter/index.tsx
  var quoter_default = stub("@components/FormSwitch");
  var FormSwitch = stub("@components/FormSwitch.FormSwitch");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k) => dev(String(k)) });
  var EquicordDevs = Devs;
  var utils_constants_default = stub("constants");

  // shims/utils-discord.js
  var getCurrentChannel = () => state.channelId ? channelObj(state.channelId) : null;

  // shims/utils-types.js
  var utils_types_default = definePlugin;

  // shims/webpack-common.js
  var { useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports;
  var noop = () => {
  };
  var NEEDS = { UserStore: "users", ChannelStore: "channels", GuildStore: "guilds", GuildRoleStore: "guilds", GuildMemberStore: "members", MessageStore: "messages", RelationshipStore: "relationships", VoiceStateStore: "voice", PresenceStore: "presences" };
  var store2 = (name, impl) => new Proxy({ addChangeListener: noop, removeChangeListener: noop, addReactChangeListener: noop, removeReactChangeListener: noop, ...impl }, {
    get: (t, k) => (NEEDS[name] && want(NEEDS[name]), k in t ? t[k] : typeof k === "symbol" || k === "then" ? void 0 : stub(`${name}.${String(k)}`))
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
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;
  var TextInput = /* @__PURE__ */ stub("TextInput");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/quoter/index.tsx
  var Modal = stub("@webpack/common.Modal");
  var UploadHandler = stub("@webpack/common.UploadHandler");

  // vendor/Equicord/src/equicordplugins/quoter/components/QuoteIcon.tsx
  function QuoteIcon() {
    return /* @__PURE__ */ __h("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor" }, /* @__PURE__ */ __h(
      "path",
      {
        d: "M21 3C21.5523 3 22 3.44772 22 4V18C22 18.5523 21.5523 19 21 19H6.455L2 22.5V4C2 3.44772 2.44772 3 3 3H21ZM20 5H4V18.385L5.76333 17H20V5ZM10.5153 7.4116L10.9616 8.1004C9.29402 9.0027 9.32317 10.4519 9.32317 10.7645C9.47827 10.7431 9.64107 10.7403 9.80236 10.7553C10.7045 10.8389 11.4156 11.5795 11.4156 12.5C11.4156 13.4665 10.6321 14.25 9.66558 14.25C9.12905 14.25 8.61598 14.0048 8.29171 13.6605C7.77658 13.1137 7.5 12.5 7.5 11.5052C7.5 9.75543 8.72825 8.18684 10.5153 7.4116ZM15.5153 7.4116L15.9616 8.1004C14.294 9.0027 14.3232 10.4519 14.3232 10.7645C14.4783 10.7431 14.6411 10.7403 14.8024 10.7553C15.7045 10.8389 16.4156 11.5795 16.4156 12.5C16.4156 13.4665 15.6321 14.25 14.6656 14.25C14.1291 14.25 13.616 14.0048 13.2917 13.6605C12.7766 13.1137 12.5 12.5 12.5 11.5052C12.5 9.75543 13.7283 8.18684 15.5153 7.4116Z"
      }
    ));
  }

  // vendor/Equicord/src/equicordplugins/quoter/types.ts
  var CANVAS_CONFIG = {
    width: 1200,
    height: 600,
    quoteAreaWidth: 520,
    quoteAreaX: 640,
    maxContentHeight: 480
  };
  var FONT_SIZES = {
    initial: 42,
    minimum: 18,
    decrement: 2,
    lineHeightMultiplier: 1.25,
    authorMultiplier: 0.6,
    usernameMultiplier: 0.45,
    authorMinimum: 22,
    usernameMinimum: 18,
    watermark: 18
  };
  var SPACING = {
    authorTop: 60,
    username: 10,
    gradientStart: 200,
    gradientWidth: 400,
    watermarkPadding: 20
  };

  // bridge-stub:gifenc::Equicord/src/equicordplugins/quoter/utils.tsx
  var utils_default = stub("gifenc");
  var applyPalette = stub("gifenc.applyPalette");
  var GIFEncoder = stub("gifenc.GIFEncoder");
  var quantize = stub("gifenc.quantize");

  // vendor/Equicord/src/equicordplugins/quoter/utils.tsx
  var CUSTOM_EMOJI_REGEX = /<a?:(\w+):(\d+)>/g;
  var CUSTOM_EMOJI_PLACEHOLDER = "\uFFFC";
  var CUSTOM_EMOJI_SIZE_MULTIPLIER = 1.15;
  var CUSTOM_EMOJI_BASELINE_OFFSET = 0.85;
  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) return reject(new Error("Failed to create Blob"));
        resolve(blob);
      }, "image/png");
    });
  }
  async function fetchImageAsBlob(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch image: ${response.status} ${response.statusText}`);
    return await response.blob();
  }
  function fixUpQuote(quote) {
    let result = quote;
    const mentionMatches = result.match(/<@!?\d+>/g);
    if (mentionMatches) {
      mentionMatches.forEach((match) => {
        const userId = match.replace(/[<@!>]/g, "");
        const user = UserStore.getUser(userId);
        if (user?.username) result = result.replace(match, `@${user.username}`);
      });
    }
    return result;
  }
  function generateFileNamePreview(message) {
    const words = message.split(" ");
    const preview = words.length > 6 ? words.slice(0, 6).join(" ") : words.join(" ");
    return preview.slice(0, 10);
  }
  function getFileExtension(saveAsGif) {
    return saveAsGif ? "gif" : "png";
  }
  function getMimeType(saveAsGif) {
    return saveAsGif ? "image/gif" : "image/png";
  }
  var fontLoadingPromise = null;
  async function ensureFontLoaded() {
    if (fontLoadingPromise) return fontLoadingPromise;
    fontLoadingPromise = (async () => {
      if (!document.getElementById("quoter-font-style")) {
        const style = document.createElement("style");
        style.id = "quoter-font-style";
        style.textContent = `
                @import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@300&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Momo+Signature&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..700;1,400..700&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700&display=swap');
            `;
        document.head.appendChild(style);
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
    })();
    return fontLoadingPromise;
  }
  function resetFontLoading() {
    fontLoadingPromise = null;
  }
  async function canvasToGif(canvas) {
    const gif = GIFEncoder();
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Failed to get 2D rendering context");
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const palette = quantize(data, 256);
    const index = applyPalette(data, palette);
    gif.writeFrame(index, canvas.width, canvas.height, {
      transparent: false,
      palette
    });
    gif.finish();
    return new Blob([new Uint8Array(gif.bytesView())], { type: "image/gif" });
  }
  async function loadAvatarImage(avatarUrl) {
    const avatarBlob = await fetchImageAsBlob(avatarUrl);
    const avatar = new Image();
    const blobUrl = URL.createObjectURL(avatarBlob);
    try {
      await new Promise((resolve, reject) => {
        avatar.onload = () => resolve();
        avatar.onerror = () => reject(new Error("Failed to load avatar image"));
        avatar.src = blobUrl;
      });
      return avatar;
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  }
  function applyGrayscaleFilter(ctx, config) {
    ctx.globalCompositeOperation = "saturation";
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, config.width, config.height);
    ctx.globalCompositeOperation = "source-over";
  }
  function drawGradientOverlay(ctx, config) {
    const gradient = ctx.createLinearGradient(
      config.height - SPACING.gradientWidth,
      0,
      config.height,
      0
    );
    gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 1)");
    ctx.fillStyle = gradient;
    ctx.fillRect(config.height - SPACING.gradientWidth, 0, SPACING.gradientWidth, config.height);
  }
  function extractCustomEmojis(text) {
    const emojis = [];
    const cleanText = text.replace(CUSTOM_EMOJI_REGEX, (match, name, id) => {
      emojis.push({
        id,
        name,
        animated: match.startsWith("<a:")
      });
      return CUSTOM_EMOJI_PLACEHOLDER;
    });
    return { text: cleanText, emojis };
  }
  async function loadImageFromBlob(blob) {
    const image = new Image();
    const blobUrl = URL.createObjectURL(blob);
    try {
      await new Promise((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error("Failed to load image"));
        image.src = blobUrl;
      });
      return image;
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  }
  async function loadCustomEmojiImage(emoji) {
    const animatedVariants = emoji.animated ? [true, false] : [false];
    for (const animated of animatedVariants) {
      try {
        const blob = await fetchImageAsBlob(IconUtils.getEmojiURL({
          id: emoji.id,
          animated,
          size: 96
        }));
        return await loadImageFromBlob(blob);
      } catch {
        continue;
      }
    }
    return null;
  }
  async function loadCustomEmojiImages(emojis) {
    if (!emojis.length) return /* @__PURE__ */ new Map();
    const unique = /* @__PURE__ */ new Map();
    emojis.forEach((emoji) => {
      const key = `${emoji.id}:${emoji.animated ? "a" : "s"}`;
      if (!unique.has(key)) unique.set(key, emoji);
    });
    const entries = await Promise.all(
      Array.from(unique.entries()).map(async ([key, emoji]) => [key, await loadCustomEmojiImage(emoji)])
    );
    return entries.reduce((acc, [key, image]) => {
      if (image) acc.set(key, image);
      return acc;
    }, /* @__PURE__ */ new Map());
  }
  function measureTextWithCustomEmojis(ctx, text, fontSize) {
    const emojiSize = fontSize * CUSTOM_EMOJI_SIZE_MULTIPLIER;
    let width = 0;
    let start = 0;
    for (let i = 0; i < text.length; i++) {
      if (text[i] !== CUSTOM_EMOJI_PLACEHOLDER) continue;
      width += ctx.measureText(text.slice(start, i)).width;
      width += emojiSize;
      start = i + 1;
    }
    width += ctx.measureText(text.slice(start)).width;
    return width;
  }
  function calculateTextLines(ctx, text, fontSize, font, maxWidth) {
    ctx.font = `300 ${fontSize}px '${font}', sans-serif`;
    const words = text.split(" ");
    const lines = [];
    let currentLine = [];
    words.forEach((word) => {
      if (measureTextWithCustomEmojis(ctx, word, fontSize) > maxWidth) {
        if (currentLine.length) {
          lines.push(currentLine.join(" "));
          currentLine = [];
        }
        let chunk = "";
        for (const char of word) {
          const testChunk = chunk + char;
          if (measureTextWithCustomEmojis(ctx, testChunk, fontSize) > maxWidth) {
            if (chunk) lines.push(chunk);
            chunk = char;
          } else {
            chunk = testChunk;
          }
        }
        if (chunk) lines.push(chunk);
      } else {
        const testLine = [...currentLine, word].join(" ");
        if (measureTextWithCustomEmojis(ctx, testLine, fontSize) > maxWidth && currentLine.length) {
          lines.push(currentLine.join(" "));
          currentLine = [word];
        } else {
          currentLine.push(word);
        }
      }
    });
    if (currentLine.length) {
      lines.push(currentLine.join(" "));
    }
    return lines;
  }
  function calculateOptimalFontSize(ctx, quote, font, config) {
    let fontSize = FONT_SIZES.initial;
    while (fontSize >= FONT_SIZES.minimum) {
      const lines2 = calculateTextLines(ctx, quote, fontSize, font, config.quoteAreaWidth);
      const lineHeight2 = fontSize * FONT_SIZES.lineHeightMultiplier;
      const authorFontSize2 = Math.max(FONT_SIZES.authorMinimum, fontSize * FONT_SIZES.authorMultiplier);
      const usernameFontSize2 = Math.max(FONT_SIZES.usernameMinimum, fontSize * FONT_SIZES.usernameMultiplier);
      const totalHeight2 = lines2.length * lineHeight2 + SPACING.authorTop + authorFontSize2 + SPACING.username + usernameFontSize2;
      if (totalHeight2 <= config.maxContentHeight) {
        return { fontSize, lineHeight: lineHeight2, authorFontSize: authorFontSize2, usernameFontSize: usernameFontSize2, lines: lines2, totalHeight: totalHeight2 };
      }
      fontSize -= FONT_SIZES.decrement;
    }
    const lines = calculateTextLines(ctx, quote, FONT_SIZES.minimum, font, config.quoteAreaWidth);
    const lineHeight = FONT_SIZES.minimum * FONT_SIZES.lineHeightMultiplier;
    const authorFontSize = FONT_SIZES.authorMinimum;
    const usernameFontSize = FONT_SIZES.usernameMinimum;
    const totalHeight = lines.length * lineHeight + SPACING.authorTop + authorFontSize + SPACING.username + usernameFontSize;
    return { fontSize: FONT_SIZES.minimum, lineHeight, authorFontSize, usernameFontSize, lines, totalHeight };
  }
  function drawQuoteText(ctx, calculation, font, config, emojis, emojiImages) {
    ctx.fillStyle = "#fff";
    ctx.font = `300 ${calculation.fontSize}px '${font}', sans-serif`;
    const emojiSize = calculation.fontSize * CUSTOM_EMOJI_SIZE_MULTIPLIER;
    let quoteY = (config.height - calculation.totalHeight) / 2;
    let emojiIndex = 0;
    calculation.lines.forEach((line) => {
      const xOffset = (config.quoteAreaWidth - measureTextWithCustomEmojis(ctx, line, calculation.fontSize)) / 2;
      let x = config.quoteAreaX + xOffset;
      let segmentStart = 0;
      quoteY += calculation.lineHeight;
      for (let i = 0; i < line.length; i++) {
        if (line[i] !== CUSTOM_EMOJI_PLACEHOLDER) continue;
        const segment = line.slice(segmentStart, i);
        if (segment) {
          ctx.fillText(segment, x, quoteY);
          x += ctx.measureText(segment).width;
        }
        const emoji = emojis[emojiIndex++];
        if (emoji) {
          const key = `${emoji.id}:${emoji.animated ? "a" : "s"}`;
          const image = emojiImages.get(key);
          if (image) {
            const y = quoteY - emojiSize * CUSTOM_EMOJI_BASELINE_OFFSET;
            ctx.drawImage(image, x, y, emojiSize, emojiSize);
          } else {
            ctx.fillText("\u25A1", x, quoteY);
          }
        }
        x += emojiSize;
        segmentStart = i + 1;
      }
      const tail = line.slice(segmentStart);
      if (tail) {
        ctx.fillText(tail, x, quoteY);
      }
    });
    return quoteY;
  }
  function drawAuthorInfo(ctx, author, calculation, config, startY) {
    const name = author.globalName || author.username;
    ctx.font = `italic 300 ${calculation.authorFontSize}px 'M PLUS Rounded 1c', sans-serif`;
    ctx.fillStyle = "#fff";
    const authorText = `- ${name}`;
    const authorX = config.quoteAreaX + (config.quoteAreaWidth - ctx.measureText(authorText).width) / 2;
    const authorY = startY + SPACING.authorTop;
    ctx.fillText(authorText, authorX, authorY);
    ctx.font = `300 ${calculation.usernameFontSize}px 'M PLUS Rounded 1c', sans-serif`;
    ctx.fillStyle = "#888";
    const username = `@${author.username}`;
    const usernameX = config.quoteAreaX + (config.quoteAreaWidth - ctx.measureText(username).width) / 2;
    const usernameY = authorY + SPACING.username + calculation.usernameFontSize;
    ctx.fillText(username, usernameX, usernameY);
  }
  function drawWatermark(ctx, watermark, config) {
    ctx.fillStyle = "#888";
    ctx.font = `300 ${FONT_SIZES.watermark}px 'M PLUS Rounded 1c', sans-serif`;
    const watermarkText = watermark.slice(0, 32);
    const watermarkX = config.width - ctx.measureText(watermarkText).width - SPACING.watermarkPadding;
    const watermarkY = config.height - SPACING.watermarkPadding;
    ctx.fillText(watermarkText, watermarkX, watermarkY);
  }
  async function createQuoteImage(options) {
    const { avatarUrl, quote: rawQuote, grayScale, author, watermark, showWatermark, saveAsGif, quoteFont } = options;
    await ensureFontLoaded();
    const quote = fixUpQuote(rawQuote);
    const { text: quoteText, emojis } = extractCustomEmojis(quote);
    const emojiImages = await loadCustomEmojiImages(emojis);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Failed to get 2D rendering context");
    canvas.width = CANVAS_CONFIG.width;
    canvas.height = CANVAS_CONFIG.height;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, CANVAS_CONFIG.width, CANVAS_CONFIG.height);
    const avatar = await loadAvatarImage(avatarUrl);
    ctx.drawImage(avatar, 0, 0, CANVAS_CONFIG.height, CANVAS_CONFIG.height);
    if (grayScale) {
      applyGrayscaleFilter(ctx, CANVAS_CONFIG);
    }
    drawGradientOverlay(ctx, CANVAS_CONFIG);
    const calculation = calculateOptimalFontSize(ctx, quoteText, quoteFont, CANVAS_CONFIG);
    const quoteEndY = drawQuoteText(ctx, calculation, quoteFont, CANVAS_CONFIG, emojis, emojiImages);
    drawAuthorInfo(ctx, author, calculation, CANVAS_CONFIG, quoteEndY);
    if (showWatermark && watermark) {
      drawWatermark(ctx, watermark, CANVAS_CONFIG);
    }
    return saveAsGif ? await canvasToGif(canvas) : await canvasToBlob(canvas);
  }

  // vendor/Equicord/src/equicordplugins/quoter/index.tsx
  var settings = definePluginSettings({
    quoteFont: {
      type: OptionType.SELECT,
      description: "Font for quote text (author/username always use M PLUS Rounded 1c)",
      options: [
        { label: "M PLUS Rounded 1c", value: "M PLUS Rounded 1c" /* MPlusRounded */, default: true },
        { label: "Open Sans", value: "Open Sans" /* OpenSans */ },
        { label: "Momo Signature", value: "Momo Signature" /* MomoSignature */ },
        { label: "Lora", value: "Lora" /* Lora */ },
        { label: "Merriweather", value: "Merriweather" /* Merriweather */ }
      ]
    },
    watermark: {
      type: OptionType.STRING,
      description: "Custom watermark text (max 32 characters)",
      default: "Made with Equicord"
    },
    grayscale: {
      type: OptionType.BOOLEAN,
      description: "Enable grayscale by default",
      default: true,
      hidden: true
    },
    showWatermark: {
      type: OptionType.BOOLEAN,
      description: "Show watermark by default",
      default: false,
      hidden: true
    },
    saveAsGif: {
      type: OptionType.BOOLEAN,
      description: "Save as GIF by default",
      default: false,
      hidden: true
    }
  });
  var quoter_default2 = utils_types_default({
    name: "Quoter",
    description: "Adds the ability to create an inspirational quote image from a message.",
    tags: ["Chat"],
    authors: [Devs.Samwich, Devs.thororen, EquicordDevs.neoarz, Devs.prism],
    settings,
    async start() {
      await ensureFontLoaded();
    },
    stop() {
      const style = document.getElementById("quoter-font-style");
      if (style) style.remove();
      resetFontLoading();
    },
    contextMenus: {
      "message": (children, { message }) => {
        if (!message.content) return;
        const buttonElement = /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            id: "vc-quote",
            label: "Quote",
            icon: QuoteIcon,
            leadingAccessory: { type: "icon", icon: QuoteIcon },
            action: () => openModal((props) => /* @__PURE__ */ __h(QuoteModal, { message, ...props }))
          }
        );
        children.push(buttonElement);
      }
    }
  });
  function QuoteModal({ message, ...props }) {
    const [gray, setGray] = useState2(settings.store.grayscale);
    const [showWatermark, setShowWatermark] = useState2(settings.store.showWatermark);
    const [saveAsGif, setSaveAsGif] = useState2(settings.store.saveAsGif);
    const [watermarkText, setWatermarkText] = useState2(settings.store.watermark);
    const [quoteImage, setQuoteImage] = useState2(null);
    const [previewUrl, setPreviewUrl] = useState2(null);
    const { quoteFont } = settings.store;
    useEffect2(() => {
      settings.store.grayscale = gray;
      settings.store.showWatermark = showWatermark;
      settings.store.saveAsGif = saveAsGif;
    }, [gray, showWatermark, saveAsGif]);
    const generateImage = async () => {
      const image = await createQuoteImage({
        avatarUrl: IconUtils.getUserAvatarURL(message.author, true, 512),
        quote: message.content,
        grayScale: gray,
        author: message.author,
        watermark: watermarkText,
        showWatermark,
        saveAsGif,
        quoteFont
      });
      setQuoteImage(image);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      const newUrl = URL.createObjectURL(image);
      setPreviewUrl(newUrl);
      document.getElementById("quoterPreview")?.setAttribute("src", newUrl);
    };
    useEffect2(() => {
      generateImage();
    }, [gray, showWatermark, saveAsGif, watermarkText, quoteFont]);
    useEffect2(() => {
      return () => {
        if (previewUrl) {
          URL.revokeObjectURL(previewUrl);
        }
      };
    }, [previewUrl]);
    const handleExport = () => {
      if (!quoteImage) return;
      const preview = generateFileNamePreview(message.content);
      const extension = getFileExtension(saveAsGif);
      const url = URL.createObjectURL(quoteImage);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${preview} - ${message.author.username}.${extension}`;
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    };
    const handleSendInChat = () => {
      if (!quoteImage) return;
      const channel = getCurrentChannel();
      if (!channel) return;
      const preview = generateFileNamePreview(message.content);
      const extension = getFileExtension(saveAsGif);
      const mimeType = getMimeType(saveAsGif);
      const file = new File([quoteImage], `${preview} - ${message.author.username}.${extension}`, { type: mimeType });
      UploadHandler.promptToUpload([file], channel, 0);
      props.onClose?.();
    };
    return /* @__PURE__ */ __h(
      Modal,
      {
        ...props,
        size: "md",
        title: "Catch Them In 4K.",
        actions: [
          {
            text: "Export",
            variant: "primary",
            onClick: handleExport
          },
          {
            text: "Send",
            variant: "primary",
            onClick: handleSendInChat
          }
        ]
      },
      /* @__PURE__ */ __h("img", { alt: "Quote preview", src: "", id: "quoterPreview", style: { borderRadius: "20px", width: "100%", marginBottom: "20px" } }),
      /* @__PURE__ */ __h(FormSwitch, { title: "Grayscale", value: gray, onChange: setGray }),
      /* @__PURE__ */ __h(
        FormSwitch,
        {
          title: "Save as GIF",
          value: saveAsGif,
          onChange: setSaveAsGif,
          description: "Saves/Sends the image as a GIF instead of a PNG"
        }
      ),
      /* @__PURE__ */ __h(
        FormSwitch,
        {
          title: "Show Watermark",
          value: showWatermark,
          onChange: setShowWatermark,
          hideBorder: showWatermark
        }
      ),
      showWatermark && /* @__PURE__ */ __h("div", { style: { marginTop: "8px", marginBottom: "20px" } }, /* @__PURE__ */ __h(
        TextInput,
        {
          value: watermarkText,
          onChange: setWatermarkText,
          placeholder: "Watermark text (max 32 characters)",
          maxLength: 32
        }
      ))
    );
  }

  // bridge-entry:entry
  startPlugin(quoter_default2, "".split(" "));
})();
