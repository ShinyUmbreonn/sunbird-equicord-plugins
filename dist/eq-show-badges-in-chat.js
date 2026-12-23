// @description Shows the message author's badges beside their name in chat. (Equicord ShowBadgesInChat)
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

  // bridge-stub:@api/Badges::Equicord/src/plugins/_api/badges/index.tsx
  var badges_default = stub("@api/Badges");
  var _getBadges = stub("@api/Badges._getBadges");
  var BadgePosition = stub("@api/Badges.BadgePosition");
  var BadgeRarity = stub("@api/Badges.BadgeRarity");
  var BadgeUserArgs = stub("@api/Badges.BadgeUserArgs");
  var DirectoryBadge = stub("@api/Badges.DirectoryBadge");
  var ProfileBadge = stub("@api/Badges.ProfileBadge");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/_api/badges/index.tsx
  var badges_default2 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Icons::Equicord/src/plugins/_api/badges/index.tsx
  var badges_default3 = stub("@components/Icons");
  var CopyIcon = stub("@components/Icons.CopyIcon");
  var LinkIcon = stub("@components/Icons.LinkIcon");

  // bridge-stub:@components/settings/tabs::Equicord/src/plugins/_api/badges/index.tsx
  var badges_default4 = stub("@components/settings/tabs");
  var openContributorModal = stub("@components/settings/tabs.openContributorModal");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k) => dev(String(k)) });
  var EquicordDevs = Devs;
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

  // shims/utils-discord.js
  var fetchUserProfile = async (id) => {
    const r = await P3.discord.get(`/users/${id}/profile`);
    return r.ok ? r.json() : null;
  };

  // bridge-shim:@utils/discord::Equicord/src/plugins/_api/badges/index.tsx
  var copyWithToast = stub("@utils/discord.copyWithToast");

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

  // bridge-stub:@debug/loadLazyChunks::Equicord/src/utils/misc.ts
  var misc_default = stub("@debug/loadLazyChunks");
  var loadLazyChunks = stub("@debug/loadLazyChunks.loadLazyChunks");

  // shims/webpack-common.js
  var { useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports;
  var useStateFromStores = (_stores, fn) => fn();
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
  var UserProfileStore = /* @__PURE__ */ store("UserProfileStore", { getUserProfile: () => void 0, isFetchingProfile: () => false });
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
  var ContextMenuApi = { openContextMenu: noop, closeContextMenu: noop, openContextMenuLazy: noop };
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;

  // bridge-stub:~plugins::Equicord/src/utils/misc.ts
  var misc_default2 = stub("~plugins");
  var PluginMeta = stub("~plugins.PluginMeta");

  // vendor/Equicord/src/utils/constants.ts
  var platform = navigator.platform.toLowerCase();
  var IS_WINDOWS = platform.startsWith("win");
  var IS_MAC = platform.startsWith("mac");
  var IS_LINUX = platform.startsWith("linux");
  var IS_MOBILE = navigator.userAgent.includes("Mobi");
  var Devs2 = /* @__PURE__ */ Object.freeze({
    Ven: {
      name: "V",
      id: 343383572805058560n
    },
    Apexo: {
      name: "Apexo",
      id: 228548952687902720n
    },
    Arjix: {
      name: "ArjixWasTaken",
      id: 674710789138939916n,
      badge: false
    },
    Cyn: {
      name: "Cynosphere",
      id: 150745989836308480n
    },
    Trwy: {
      name: "trey",
      id: 354427199023218689n
    },
    Megu: {
      name: "Megumin",
      id: 545581357812678656n
    },
    botato: {
      name: "botato",
      id: 440990343899643943n
    },
    fawn: {
      name: "fawn",
      id: 336678828233588736n
    },
    rushii: {
      name: "rushii",
      id: 295190422244950017n
    },
    Glitch: {
      name: "Glitchy",
      id: 269567451199569920n
    },
    Samu: {
      name: "Samu",
      id: 702973430449832038n
    },
    Nyako: {
      name: "nyako",
      id: 118437263754395652n
    },
    MaiKokain: {
      name: "Mai",
      id: 722647978577363026n
    },
    amy: {
      name: "Amy",
      id: 603229858612510720n
    },
    katlyn: {
      name: "katlyn",
      id: 250322741406859265n
    },
    nea: {
      name: "nea",
      id: 310702108997320705n
    },
    Nuckyz: {
      name: "Nuckyz",
      id: 235834946571337729n
    },
    D3SOX: {
      name: "D3SOX",
      id: 201052085641281538n
    },
    Nickyux: {
      name: "Nickyux",
      id: 427146305651998721n
    },
    mantikafasi: {
      name: "mantikafasi",
      id: 287555395151593473n
    },
    Xinto: {
      name: "Xinto",
      id: 423915768191647755n
    },
    JacobTm: {
      name: "Jacob.Tm",
      id: 302872992097107991n
    },
    DustyAngel47: {
      name: "DustyAngel47",
      id: 714583473804935238n
    },
    BanTheNons: {
      name: "BanTheNons",
      id: 460478012794863637n
    },
    BigDuck: {
      name: "BigDuck",
      id: 1024588272623681609n
    },
    AverageReactEnjoyer: {
      name: "Average React Enjoyer",
      id: 1004904120056029256n
    },
    adryd: {
      name: "adryd",
      id: 0n
    },
    Tyman: {
      name: "Tyman",
      id: 487443883127472129n
    },
    afn: {
      name: "afn",
      id: 420043923822608384n
    },
    KraXen72: {
      name: "KraXen72",
      id: 379304073515499530n
    },
    kemo: {
      name: "kemo",
      id: 715746190813298788n
    },
    Ducko: {
      name: "Ducko",
      id: 506482395269169153n
    },
    jewdev: {
      name: "jewdev",
      id: 222369866529636353n
    },
    Luna: {
      name: "Luny",
      id: 821472922140803112n
    },
    Vap: {
      name: "Vap0r1ze",
      id: 454072114492866560n
    },
    KingFish: {
      name: "King Fish",
      id: 499400512559382538n
    },
    Commandtechno: {
      name: "Commandtechno",
      id: 296776625432035328n
    },
    TheSun: {
      name: "sunnie",
      id: 406028027768733696n
    },
    rae: {
      name: "rae",
      id: 1398136199503282277n
    },
    pointy: {
      name: "pointy",
      id: 99914384989519872n
    },
    SammCheese: {
      name: "Samm-Cheese",
      id: 372148345894076416n
    },
    zt: {
      name: "zt",
      id: 289556910426816513n
    },
    captain: {
      name: "Captain",
      id: 347366054806159360n
    },
    nick: {
      name: "nick",
      id: 347884694408265729n,
      badge: false
    },
    whqwert: {
      name: "whqwert",
      id: 586239091520176128n
    },
    lewisakura: {
      name: "lewisakura",
      id: 96269247411400704n
    },
    RuiNtD: {
      name: "RuiNtD",
      id: 157917665162297344n
    },
    hunt: {
      name: "hunt-g",
      id: 222800179697287168n
    },
    cloudburst: {
      name: "cloudburst",
      id: 892128204150685769n
    },
    Aria: {
      name: "Syncxv",
      id: 549244932213309442n
    },
    TheKodeToad: {
      name: "TheKodeToad",
      id: 706152404072267788n
    },
    LordElias: {
      name: "LordElias",
      id: 319460781567639554n
    },
    juby: {
      name: "Juby210",
      id: 324622488644616195n
    },
    Alyxia: {
      name: "Alyxia Sother",
      id: 952185386350829688n
    },
    Remty: {
      name: "Remty",
      id: 335055032204656642n
    },
    skyevg: {
      name: "skyevg",
      id: 1090310844283363348n
    },
    Dziurwa: {
      name: "Dziurwa",
      id: 1001086404203389018n
    },
    arHSM: {
      name: "arHSM",
      id: 841509053422632990n
    },
    AutumnVN: {
      name: "AutumnVN",
      id: 393694671383166998n
    },
    pylix: {
      name: "pylix",
      id: 492949202121261067n
    },
    Tyler: {
      name: "\\\\GGTyler\\\\",
      id: 143117463788191746n
    },
    RyanCaoDev: {
      name: "RyanCaoDev",
      id: 952235800110694471n
    },
    FieryFlames: {
      name: "Fiery",
      id: 890228870559698955n
    },
    KannaDev: {
      name: "Kanna",
      id: 317728561106518019n
    },
    carince: {
      name: "carince",
      id: 818323528755314698n
    },
    PandaNinjas: {
      name: "PandaNinjas",
      id: 455128749071925248n
    },
    CatNoir: {
      name: "CatNoir",
      id: 260371016348336128n
    },
    outfoxxed: {
      name: "outfoxxed",
      id: 837425748435796060n
    },
    UwUDev: {
      name: "UwU",
      id: 691413039156690994n
    },
    amia: {
      name: "amia",
      id: 142007603549962240n
    },
    phil: {
      name: "phil",
      id: 305288513941667851n
    },
    ImLvna: {
      name: "lillith <3",
      id: 799319081723232267n
    },
    rad: {
      name: "rad",
      id: 610945092504780823n
    },
    AndrewDLO: {
      name: "Andrew-DLO",
      id: 434135504792059917n
    },
    HypedDomi: {
      name: "HypedDomi",
      id: 354191516979429376n
    },
    Rini: {
      name: "rini",
      id: 0n
    },
    castdrian: {
      name: "castdrian",
      id: 224617799434108928n
    },
    Arrow: {
      name: "arrow",
      id: 958158495302176778n
    },
    bb010g: {
      name: "bb010g",
      id: 72791153467990016n
    },
    Dolfies: {
      name: "Dolfies",
      id: 852892297661906993n
    },
    RuukuLada: {
      name: "RuukuLada",
      id: 119705748346241027n
    },
    blahajZip: {
      name: "blahaj.zip",
      id: 683954422241427471n
    },
    archeruwu: {
      name: "archer_uwu",
      id: 160068695383736320n
    },
    ProffDea: {
      name: "ProffDea",
      id: 609329952180928513n
    },
    UlyssesZhan: {
      name: "UlyssesZhan",
      id: 586808226058862623n
    },
    ant0n: {
      name: "ant0n",
      id: 145224646868860928n
    },
    Board: {
      name: "BoardTM",
      id: 285475344817848320n
    },
    philipbry: {
      name: "philipbry",
      id: 554994003318276106n
    },
    Korbo: {
      name: "Korbo",
      id: 455856406420258827n
    },
    maisymoe: {
      name: "maisy",
      id: 257109471589957632n
    },
    Lexi: {
      name: "Lexi",
      id: 506101469787717658n
    },
    Mopi: {
      name: "Mopi",
      id: 1022189106614243350n
    },
    Grzesiek11: {
      name: "Grzesiek11",
      id: 368475654662127616n
    },
    Samwich: {
      name: "Samwich",
      id: 976176454511509554n
    },
    coolelectronics: {
      name: "coolelectronics",
      id: 696392247205298207n
    },
    Av32000: {
      name: "Av32000",
      id: 593436735380127770n
    },
    Noxillio: {
      name: "Noxillio",
      id: 138616536502894592n
    },
    Kyuuhachi: {
      name: "Kyuuhachi",
      id: 236588665420251137n
    },
    nin0dev: {
      name: "nin0dev",
      id: 1395533040914141235n
    },
    Elvyra: {
      name: "Elvyra",
      id: 708275751816003615n
    },
    HappyEnderman: {
      name: "Happy enderman",
      id: 1083437693347827764n
    },
    Vishnya: {
      name: "Vishnya",
      id: 282541644484575233n
    },
    Inbestigator: {
      name: "Inbestigator",
      id: 761777382041714690n
    },
    newwares: {
      name: "newwares",
      id: 421405303951851520n
    },
    JohnyTheCarrot: {
      name: "JohnyTheCarrot",
      id: 132819036282159104n
    },
    puv: {
      name: "puv",
      id: 469441552251355137n
    },
    IcedMarina: {
      name: "icedmarina",
      id: 594406131670188042n
    },
    nakoyasha: {
      name: "nakoyasha",
      id: 222069018507345921n
    },
    Sqaaakoi: {
      name: "Sqaaakoi",
      id: 259558259491340288n
    },
    iamme: {
      name: "i am me",
      id: 984392761929256980n
    },
    Byeoon: {
      name: "byeoon",
      id: 495683688474869781n
    },
    Kaitlyn: {
      name: "kaitlyn",
      id: 306158896630988801n
    },
    PolisanTheEasyNick: {
      name: "Oleh Polisan",
      id: 242305263313485825n
    },
    HAHALOSAH: {
      name: "HAHALOSAH",
      id: 903418691268513883n
    },
    GabiRP: {
      name: "GabiRP",
      id: 507955112027750401n
    },
    ImBanana: {
      name: "Im_Banana",
      id: 635250116688871425n
    },
    xocherry: {
      name: "xocherry",
      id: 221288171013406720n
    },
    ScattrdBlade: {
      name: "ScattrdBlade",
      id: 678007540608532491n
    },
    goodbee: {
      name: "goodbee",
      id: 658968552606400512n
    },
    Moxxie: {
      name: "Moxxie",
      id: 712653921692155965n
    },
    Ethan: {
      name: "Ethan",
      id: 721717126523781240n
    },
    nyx: {
      name: "verticalsync.",
      id: 1280505961546649633n
    },
    nekohaxx: {
      name: "nekohaxx",
      id: 1176270221628153886n
    },
    Antti: {
      name: "Antti",
      id: 312974985876471810n
    },
    Joona: {
      name: "Joona",
      id: 297410829589020673n
    },
    sadan: {
      name: "sadan",
      id: 521819891141967883n
    },
    Kylie: {
      name: "Cookie",
      id: 721853658941227088n
    },
    AshtonMemer: {
      name: "AshtonMemer",
      id: 373657230530052099n
    },
    surgedevs: {
      name: "Chloe",
      id: 1084592643784331324n
    },
    Lumap: {
      name: "Lumap",
      id: 585278686291427338n
    },
    Obsidian: {
      name: "Obsidian",
      id: 683171006717755446n
    },
    SerStars: {
      name: "SerStars",
      id: 861631850681729045n
    },
    niko: {
      name: "niko",
      id: 341377368075796483n
    },
    relitrix: {
      name: "Relitrix",
      id: 423165393901715456n
    },
    RamziAH: {
      name: "RamziAH",
      id: 1279957227612147747n
    },
    ThaUnknown: {
      name: "ThaUnknown_",
      id: 252390917665718273n
    },
    SomeAspy: {
      name: "SomeAspy",
      id: 516750892372852754n
    },
    jamesbt365: {
      name: "jamesbt365",
      id: 158567567487795200n
    },
    Darxoon: {
      name: "Darxoon",
      id: 409745838898937866n
    },
    samsam: {
      name: "samsam",
      id: 400482410279469056n
    },
    Cootshk: {
      name: "Cootshk",
      id: 921605971577548820n
    },
    koish1: {
      name: "koish1",
      id: 291089948709486593n,
      badge: false
    },
    thororen: {
      name: "thororen",
      id: 848339671629299742n
    },
    alfred: {
      name: "alfred",
      id: 1038466644353232967n
    },
    vv: {
      name: "VV",
      id: 254866377087778816n
    },
    u32: {
      name: "u32",
      id: 1063237286818488351n
    },
    prism: {
      name: "prism",
      id: 390884143749136386n
    },
    creations: {
      name: "creations",
      id: 209830981060788225n
    },
    nightmaresan: {
      name: "NightmareSan",
      id: 304239816466235392n
    },
    angelcube: {
      name: "angelcube",
      id: 958505257288208446n
    },
    Lunascape: {
      name: "Lunascape",
      id: 383365021415243776n
    },
    paige: {
      name: "paige",
      id: 1375697625864601650n
    },
    jax: {
      name: "jax",
      id: 1409995768395464754n
    },
    yuna0x0: {
      name: "yuna0x0",
      id: 213656926414831616n
    },
    theo: {
      name: "theo",
      id: 1081551899397992509n
    },
    scattagain: {
      name: "Amelia",
      id: 1098234477626544180n
    },
    Davri: {
      name: "Davri",
      id: 457579346282938368n
    },
    Kaede: {
      name: "Kaede",
      id: 1492642701320126504n
    },
    c0nnorgg: {
      name: "c0nnorgg",
      id: 1088882977985003620n
    },
    f3tch: {
      name: "f3tch",
      id: 1016388460929626174n
    },
    kaxtusik: {
      name: "kaxtusik",
      id: 549599621056561152n
    },
    Kaerion: {
      name: "Kaerion",
      id: 1409130527973441658n
    },
    imnotplayinginreallife: {
      name: "I'm not playing in real life",
      id: 841939724306087986n
    },
    Nays: {
      name: "Nays",
      id: 344871509677965313n
    },
    BioTomateDE: {
      name: "BioTomateDE",
      id: 1383525574508679228n
    },
    NiNoX: {
      name: "NiNoX",
      id: 123435354958200833n
    },
    Cramber: {
      name: "Cramber",
      id: 342564015974907914n
    }
  });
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
  var VencordDevsById = /* @__PURE__ */ (() => Object.freeze(Object.fromEntries(
    Object.entries(Devs2).filter((d) => d[1].id !== 0n).map(([_, v]) => [v.id, v])
  )))();
  var EquicordDevsById = /* @__PURE__ */ (() => Object.freeze(Object.fromEntries(
    Object.entries(EquicordDevs2).filter((d) => d[1].id !== 0n).map(([_, v]) => [v.id, v])
  )))();

  // vendor/Equicord/src/utils/misc.ts
  var isPluginDev = (id) => Object.hasOwn(VencordDevsById, id);
  var shouldShowContributorBadge = (id) => isPluginDev(id) && VencordDevsById[id].badge !== false;
  var isEquicordPluginDev = (id) => Object.hasOwn(EquicordDevsById, id) || isPluginDev(id) && Object.values(misc_default2).some(
    (p) => PluginMeta[p.name]?.folderName.startsWith("src/equicordplugins/") && p.authors.some((a) => a.id.toString() === id)
  );
  var shouldShowEquicordContributorBadge = (id) => isEquicordPluginDev(id) && (EquicordDevsById[id] ?? VencordDevsById[id]).badge !== false;
  function pluralise(amount, singular, plural = singular + "s") {
    return amount === 1 ? `${amount} ${singular}` : `${amount} ${plural}`;
  }
  var pluralize = pluralise;

  // shims/utils-types.js
  var utils_types_default = definePlugin;

  // bridge-stub:~plugins::Equicord/src/plugins/_api/badges/index.tsx
  var badges_default5 = stub("~plugins");
  var PluginMeta2 = stub("~plugins.PluginMeta");

  // shims/api-settings.js
  var store2 = new Proxy({}, { get: (_, k) => state.settings?.store?.[k], set: (_, k, v) => {
    if (state.settings) state.settings.store[k] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k) => k === "plugins" ? new Proxy({}, { get: () => store2 }) : k === "store" ? store2 : store2[k]
  });
  var useSettings = () => Settings;
  var SettingsStore = stub("SettingsStore");

  // bridge-stub:@components/Flex::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var BadgeDirectoryDetail_default = stub("@components/Flex");
  var Flex = stub("@components/Flex.Flex");

  // bridge-stub:@components/Link::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var BadgeDirectoryDetail_default2 = stub("@components/Link");
  var Link = stub("@components/Link.Link");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var BadgeDirectoryDetail_default3 = stub("@components/Paragraph");
  var Paragraph = stub("@components/Paragraph.Paragraph");

  // bridge-stub:@components/settings/DonateButton::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var BadgeDirectoryDetail_default4 = stub("@components/settings/DonateButton");
  var DonateButton = stub("@components/settings/DonateButton.DonateButton");
  var InviteButton = stub("@components/settings/DonateButton.InviteButton");
  var TranslateButton = stub("@components/settings/DonateButton.TranslateButton");

  // bridge-stub:@components/settings/SpecialCard::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var BadgeDirectoryDetail_default5 = stub("@components/settings/SpecialCard");
  var SpecialCard = stub("@components/settings/SpecialCard.SpecialCard");

  // bridge-stub:@components/settings/tabs/plugins/PluginCard::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var BadgeDirectoryDetail_default6 = stub("@components/settings/tabs/plugins/PluginCard");
  var PluginCard = stub("@components/settings/tabs/plugins/PluginCard.PluginCard");

  // bridge-shim:@utils/constants::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var EquicordDevsById2 = stub("@utils/constants.EquicordDevsById");
  var VencordDevsById2 = stub("@utils/constants.VencordDevsById");

  // bridge-stub:~plugins::Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var BadgeDirectoryDetail_default7 = stub("~plugins");
  var PluginMeta3 = stub("~plugins.PluginMeta");

  // vendor/Equicord/src/plugins/_api/badges/BadgeDirectoryDetail.tsx
  var DONOR_BACKGROUND_IMAGE = "https://media.discordapp.net/stickers/1311070116305436712.png?size=2048";
  var VENNIE_DONATOR_IMAGE = "https://cdn.discordapp.com/emojis/1238120638020063377.png";
  var TRANSLATOR_IMAGE = "https://badge.equicord.org/translator.png";
  var EQUICORD_DONOR_IMAGE = "https://cdn.discordapp.com/emojis/1026533090627174460.png";
  function BadgeDirectoryDetailContent({
    badge,
    userId,
    isViewingOtherUser,
    isContributor,
    isTranslator,
    donorType
  }) {
    useSettings();
    const currentUser = useStateFromStores([UserStore], () => UserStore.getCurrentUser());
    const targetUserId = userId ?? badge?.userId ?? (isViewingOtherUser ? void 0 : currentUser?.id);
    const isSelf = currentUser?.id === targetUserId || !isViewingOtherUser;
    const user = useStateFromStores([UserStore], () => targetUserId ? UserStore.getUser(targetUserId) : null);
    const profile = useStateFromStores([UserProfileStore], () => targetUserId ? UserProfileStore.getUserProfile(targetUserId) : null);
    useEffect2(() => {
      if (!profile && targetUserId && !user?.bot) {
        fetchUserProfile(targetUserId);
      }
    }, [targetUserId, user?.bot, profile]);
    const plugins = useMemo2(() => {
      if (!isContributor || !targetUserId) return [];
      const allPlugins = Object.values(BadgeDirectoryDetail_default7);
      const authorDev = VencordDevsById2[targetUserId] || EquicordDevsById2[targetUserId];
      const pluginsByAuthor = authorDev ? allPlugins.filter((p) => p.authors.includes(authorDev)) : allPlugins.filter(
        (p) => PluginMeta3[p.name]?.userPlugin && p.authors.some((a) => a.id.toString() === targetUserId) || p.authors.some((a) => a.name === user?.username)
      );
      return pluginsByAuthor.filter((p) => !p.name.endsWith("API")).sort((a, b) => Number(a.required ?? false) - Number(b.required ?? false));
    }, [isContributor, targetUserId, user?.username]);
    if (isContributor) {
      const ContributedHyperLink = /* @__PURE__ */ __h(Link, { href: "https://github.com/Equicord/Equicord" }, "contributed");
      return /* @__PURE__ */ __h("div", { className: "vc-badge-directory-section" }, /* @__PURE__ */ __h(Paragraph, null, plugins.length ? isSelf ? /* @__PURE__ */ __h(__Frag, null, "You have ", ContributedHyperLink, " to ", pluralize(plugins.length, "plugin"), "!") : /* @__PURE__ */ __h(__Frag, null, "This person has ", ContributedHyperLink, " to ", pluralize(plugins.length, "plugin"), "!") : isSelf ? /* @__PURE__ */ __h(__Frag, null, "You have not made any plugins yet. You likely ", ContributedHyperLink, " in other ways!") : /* @__PURE__ */ __h(__Frag, null, "This person has not made any plugins. They likely ", ContributedHyperLink, " in other ways!")), !!plugins.length && /* @__PURE__ */ __h("div", { className: "vc-badge-directory-plugins" }, plugins.map((p) => /* @__PURE__ */ __h(
        PluginCard,
        {
          key: p.name,
          plugin: p,
          disabled: p.required ?? false,
          onRestartNeeded: () => showToast({ text: "Restart to apply changes!" })
        }
      ))));
    }
    if (isTranslator) {
      return /* @__PURE__ */ __h("div", { className: "vc-badge-directory-section vc-badge-directory-translator vc-badge-directory-dark" }, /* @__PURE__ */ __h(
        SpecialCard,
        {
          className: "vc-special-card-dark",
          subtitle: isSelf ? "Thank you for translating!" : "This user is an Equicord translator!",
          description: isSelf ? "Awarded for helping expand Equicord's language support." : "Awarded to contributors who expand Equicord's language support by translating content for the community.",
          cardImage: TRANSLATOR_IMAGE,
          backgroundImage: DONOR_BACKGROUND_IMAGE,
          backgroundColor: "#232428"
        },
        /* @__PURE__ */ __h(Flex, { gap: "0.5em", style: { marginTop: "0.75em" } }, /* @__PURE__ */ __h(TranslateButton, { variant: "overlayPrimary" }))
      ));
    }
    if (donorType) {
      return /* @__PURE__ */ __h("div", { className: `vc-badge-directory-section ${donorType === "equicord" ? "vc-badge-directory-equicord-donor vc-badge-directory-dark" : ""}` }, /* @__PURE__ */ __h(
        SpecialCard,
        {
          className: donorType === "equicord" ? "vc-special-card-dark" : "",
          title: donorType === "equicord" ? void 0 : "Donations",
          subtitle: isSelf ? "Thank you for donating!" : donorType === "equicord" ? "This user is an Equicord donor!" : "This user is a Vencord donor!",
          description: isSelf ? donorType === "equicord" ? "Manage your perks by making a ticket in Equicord's server." : "Manage your perks by messaging @vending.machine." : donorType === "equicord" ? "Support Equicord to get your own badge and perks!" : "Support Vencord to get your own badge and perks!",
          cardImage: donorType === "equicord" ? EQUICORD_DONOR_IMAGE : VENNIE_DONATOR_IMAGE,
          backgroundImage: DONOR_BACKGROUND_IMAGE,
          backgroundColor: donorType === "equicord" ? "#232428" : "#ED87A9"
        },
        /* @__PURE__ */ __h(Flex, { gap: "0.5em", style: { marginTop: "0.75em" } }, /* @__PURE__ */ __h(
          DonateButton,
          {
            equicord: donorType === "equicord",
            variant: "overlayPrimary"
          }
        ), /* @__PURE__ */ __h(InviteButton, { variant: "secondary" }))
      ));
    }
    return null;
  }
  function BadgeDirectoryDetail({
    badge,
    userId,
    isViewingOtherUser
  }) {
    const badgeId = String(badge?.badge_id ?? "");
    const originalBadgeId = badge?.originalBadgeId ?? "";
    const iconUrl = badge?.simple_icon_url ?? "";
    const isTranslator = badge?.name === "Equicord Translator";
    const isContributor = ["vencord_contributor_badge", "equicord_contributor_badge", "user_plugin_contributor_badge"].includes(originalBadgeId);
    const donorType = isTranslator ? void 0 : iconUrl.startsWith("https://badge.equicord.org/badges/") ? "equicord" : iconUrl.startsWith("https://badges.vencord.dev/badges/") ? "vencord" : void 0;
    if (!isContributor && !donorType && !isTranslator) return null;
    return /* @__PURE__ */ __h(
      BadgeDirectoryDetailContent,
      {
        key: badgeId,
        badge,
        userId,
        isViewingOtherUser,
        isContributor,
        isTranslator,
        donorType
      }
    );
  }

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/_api/badges/modals.tsx
  var modals_default = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Flex::Equicord/src/plugins/_api/badges/modals.tsx
  var modals_default2 = stub("@components/Flex");
  var Flex2 = stub("@components/Flex.Flex");

  // bridge-stub:@components/Heading::Equicord/src/plugins/_api/badges/modals.tsx
  var modals_default3 = stub("@components/Heading");
  var Heading = stub("@components/Heading.Heading");

  // bridge-stub:@components/Heart::Equicord/src/plugins/_api/badges/modals.tsx
  var modals_default4 = stub("@components/Heart");
  var Heart = stub("@components/Heart.Heart");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/_api/badges/modals.tsx
  var modals_default5 = stub("@components/Paragraph");
  var Paragraph2 = stub("@components/Paragraph.Paragraph");

  // bridge-stub:@components/settings::Equicord/src/plugins/_api/badges/modals.tsx
  var modals_default6 = stub("@components/settings");
  var DonateButton2 = stub("@components/settings.DonateButton");
  var TranslateButton2 = stub("@components/settings.TranslateButton");

  // bridge-stub:@components/margins::Equicord/src/utils/margins.ts
  var margins_default = stub("@components/margins");
  var Margins = stub("@components/margins.Margins");

  // bridge-shim:@webpack/common::Equicord/src/plugins/_api/badges/modals.tsx
  var Modal = stub("@webpack/common.Modal");

  // vendor/Equicord/src/plugins/_api/badges/modals.tsx
  function VencordDonorModal() {
    openModal((props) => /* @__PURE__ */ __h(modals_default, { noop: true, onError: () => {
      props.onClose();
      VencordNative.native.openExternal("https://github.com/sponsors/Vendicated");
    } }, /* @__PURE__ */ __h(
      Modal,
      {
        ...props,
        title: /* @__PURE__ */ __h(
          Heading,
          {
            tag: "h2",
            style: {
              width: "100%",
              textAlign: "center",
              margin: 0
            }
          },
          /* @__PURE__ */ __h(Flex2, { justifyContent: "center", alignItems: "center", gap: "0.5em" }, /* @__PURE__ */ __h(Heart, null), "Vencord Donor")
        )
      },
      /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(Flex2, null, /* @__PURE__ */ __h(
        "img",
        {
          role: "presentation",
          src: "https://cdn.discordapp.com/emojis/1026533070955872337.png",
          alt: "",
          style: { margin: "auto" }
        }
      ), /* @__PURE__ */ __h(
        "img",
        {
          role: "presentation",
          src: "https://cdn.discordapp.com/emojis/1026533090627174460.png",
          alt: "",
          style: { margin: "auto" }
        }
      )), /* @__PURE__ */ __h("div", { style: { padding: "1em" } }, /* @__PURE__ */ __h(Paragraph2, null, "This Badge is a special perk for Vencord Donors"), /* @__PURE__ */ __h(Paragraph2, { className: Margins.top20 }, "Please consider supporting the development of Vencord by becoming a donor. It would mean a lot!!"))),
      /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(Flex2, { justifyContent: "center", style: { width: "100%" } }, /* @__PURE__ */ __h(DonateButton2, null)))
    )));
  }
  function EquicordDonorModal() {
    openModal((props) => /* @__PURE__ */ __h(modals_default, { noop: true, onError: () => {
      props.onClose();
      VencordNative.native.openExternal("https://github.com/sponsors/thororen1234");
    } }, /* @__PURE__ */ __h(
      Modal,
      {
        ...props,
        title: /* @__PURE__ */ __h(
          Heading,
          {
            tag: "h2",
            style: {
              width: "100%",
              textAlign: "center",
              margin: 0
            }
          },
          /* @__PURE__ */ __h(Flex2, { justifyContent: "center", alignItems: "center", gap: "0.5em" }, /* @__PURE__ */ __h(Heart, null), "Equicord Donor")
        )
      },
      /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(Flex2, null, /* @__PURE__ */ __h(
        "img",
        {
          role: "presentation",
          src: "https://cdn.discordapp.com/emojis/1026533070955872337.png",
          alt: "",
          style: { margin: "auto" }
        }
      ), /* @__PURE__ */ __h(
        "img",
        {
          role: "presentation",
          src: "https://cdn.discordapp.com/emojis/1026533090627174460.png",
          alt: "",
          style: { margin: "auto" }
        }
      )), /* @__PURE__ */ __h("div", { style: { padding: "1em" } }, /* @__PURE__ */ __h(Paragraph2, null, "This Badge is a special perk for Equicord (Not Vencord) Donors"), /* @__PURE__ */ __h(Paragraph2, { className: Margins.top20 }, "Please consider supporting the development of Equicord by becoming a donor. It would mean a lot! :3"))),
      /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(Flex2, { justifyContent: "center", style: { width: "100%" } }, /* @__PURE__ */ __h(DonateButton2, { equicord: true })))
    )));
  }
  function EquicordTranslatorModal() {
    openModal((props) => /* @__PURE__ */ __h(modals_default, { noop: true, onError: () => {
      props.onClose();
    } }, /* @__PURE__ */ __h(
      Modal,
      {
        ...props,
        title: /* @__PURE__ */ __h(
          Heading,
          {
            tag: "h2",
            style: {
              width: "100%",
              textAlign: "center",
              margin: 0
            }
          },
          /* @__PURE__ */ __h(Flex2, { justifyContent: "center", alignItems: "center", gap: "0.5em" }, "Equicord Translator")
        )
      },
      /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(Flex2, null, /* @__PURE__ */ __h(
        "img",
        {
          className: "vc-translate-modal-icon",
          role: "presentation",
          src: "https://badge.equicord.org/translator.png",
          alt: ""
        }
      )), /* @__PURE__ */ __h("div", { className: "vc-translate-modal-paragraph" }, /* @__PURE__ */ __h(Paragraph2, null, "Awarded to contributors who expand Equicord\u2019s language support by translating content for the community."))),
      /* @__PURE__ */ __h("div", null, /* @__PURE__ */ __h(Flex2, { justifyContent: "center", style: { width: "100%" } }, /* @__PURE__ */ __h(TranslateButton2, null)))
    )));
  }

  // vendor/Equicord/src/plugins/_api/badges/index.tsx
  var ContributorBadge = {
    id: "vencord_contributor_badge",
    description: "Vencord Contributor",
    infoLabel: "Vencord",
    rarity: BadgeRarity.MYTHIC,
    iconSrc: "https://cdn.discordapp.com/emojis/1562267648857997356.webp?size=128",
    largeIconSrc: "https://cdn.discordapp.com/emojis/1562267648857997356.webp?size=512",
    position: BadgePosition.START,
    shouldShow: ({ userId }) => shouldShowContributorBadge(userId),
    onClick: (_, { userId }) => openContributorModal(UserStore.getUser(userId))
  };
  var EquicordContributorBadge = {
    id: "equicord_contributor_badge",
    description: "Equicord Contributor",
    infoLabel: "Equicord",
    rarity: BadgeRarity.MYTHIC,
    iconSrc: "https://cdn.discordapp.com/emojis/1563740725726683167.webp?size=128",
    largeIconSrc: "https://cdn.discordapp.com/emojis/1563740725726683167.webp?size=512",
    position: BadgePosition.START,
    shouldShow: ({ userId }) => shouldShowEquicordContributorBadge(userId),
    onClick: (_, { userId }) => openContributorModal(UserStore.getUser(userId)),
    props: {
      style: {
        borderRadius: "50%",
        transform: "scale(0.9)"
      }
    }
  };
  var UserPluginContributorBadge = {
    id: "user_plugin_contributor_badge",
    description: "User Plugin Contributor",
    infoLabel: "Equicord",
    rarity: BadgeRarity.MYTHIC,
    iconSrc: "https://cdn.discordapp.com/emojis/1419345679729295420.webp?size=128",
    largeIconSrc: "https://cdn.discordapp.com/emojis/1419345679729295420.webp?size=512",
    position: BadgePosition.START,
    shouldShow: ({ userId }) => {
      if (true) return false;
      const allPlugins = Object.values(badges_default5);
      return allPlugins.some((p) => {
        const pluginMeta = PluginMeta2[p.name];
        return pluginMeta?.userPlugin && p.authors.some((a) => a.id.toString() === userId);
      });
    },
    onClick: (_, { userId }) => openContributorModal(UserStore.getUser(userId)),
    props: {
      style: {
        borderRadius: "50%",
        transform: "scale(0.9)"
      }
    }
  };
  var DonorBadges = {};
  var EquicordDonorBadges = {};
  var DirectoryBadges = {};
  var directoryState = {};
  async function loadBadges(url, noCache = false) {
    const init = {};
    if (noCache) init.cache = "no-cache";
    return await fetch(url, init).then((r) => r.json());
  }
  async function loadAllBadges(noCache = false) {
    const vencordBadges = await loadBadges("https://badges.vencord.dev/badges.json", noCache);
    const equicordBadges = await loadBadges("https://badge.equicord.org/badges.json", noCache);
    DonorBadges = vencordBadges;
    EquicordDonorBadges = equicordBadges;
    DirectoryBadges = {};
  }
  var intervalId;
  function toDirectoryBadge(b, userId) {
    const id = `vc-${userId}-${b.id}`;
    return DirectoryBadges[id] ?? (DirectoryBadges[id] = {
      badge_id: id,
      name: b.name ?? b.description ?? "",
      description: b.detail ?? b.description ?? b.name ?? "",
      info_label: b.infoLabel ?? "Equicord",
      rarity: b.rarity ?? BadgeRarity.COMMON,
      simple_icon_url: b.iconSrc,
      complex_icon_static_url: b.largeIconSrc ?? b.iconSrc,
      obtained_at: b.obtainedAt,
      is_earnable: false,
      owned: true,
      hidden: false,
      tiers: [],
      userId,
      originalBadgeId: b.id
    });
  }
  function BadgeContextMenu({ badge }) {
    return /* @__PURE__ */ __h(
      Menu.Menu,
      {
        navId: "vc-badge-context",
        onClose: ContextMenuApi.closeContextMenu,
        "aria-label": "Badge Options"
      },
      badge.description && /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "vc-badge-copy-name",
          label: "Copy Badge Name",
          action: () => copyWithToast(badge.description),
          leadingAccessory: { type: "icon", icon: CopyIcon }
        }
      ),
      badge.iconSrc && /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "vc-badge-copy-link",
          label: "Copy Badge Image Link",
          action: () => copyWithToast(badge.iconSrc),
          leadingAccessory: { type: "icon", icon: LinkIcon }
        }
      )
    );
  }
  var badges_default6 = utils_types_default({
    name: "BadgeAPI",
    description: "API to add badges to users",
    authors: [Devs.Megu, Devs.Ven, Devs.TheSun, Devs.kaxtusik],
    required: true,
    patches: [
      {
        find: "#{intl::PROFILE_USER_BADGES}",
        replacement: [
          {
            match: /alt:" ","aria-hidden":!0,src:.{0,50}(\i).iconSrc/,
            replace: "...$1.props,$&"
          },
          {
            match: /(?<=fallbackIconSrc:.{0,50}?)children:(?=.{0,50}?(\i)\.id)/,
            replace: "children:$1.component?$self.renderBadgeComponent({...$1}):"
          },
          // handle onClick and onContextMenu
          {
            match: /href:(\i)\.link/,
            replace: "...$self.getBadgeMouseEventHandlers($1),$&"
          },
          {
            match: /legacyBadgeId:(\i),userId:(\i),.{0,100}?=\i,\i=\(0,\i\.\i\)\(\1\)/,
            replace: "$&??$self.getDirectoryBadgeId($1,$2)"
          }
        ]
      },
      {
        find: "getLegacyUsername(){",
        replacement: {
          match: /getBadges\(\)\{.{0,100}?return\[/,
          replace: "$&...$self.getBadges(this),"
        }
      },
      {
        find: '"BadgeDirectoryStore"',
        replacement: {
          match: /getBadgeById\((\i),(\i)\)\{/,
          replace: "$&const vencordBadge=$self.getDirectoryBadge($1);if(vencordBadge)return vencordBadge;"
        }
      },
      {
        find: "badge_directory_closed",
        replacement: [
          {
            match: /(\i\.\i\.getBadges\((\i)\))(?=:\[\],\[\2\]\))/,
            replace: "[...$1,...$self.getDirectoryBadges($2)]"
          },
          {
            match: /(?<=\}\),)(?=null!=(\i)&&(?:\(\i\?)?\(0,\i\.jsx\)\(\i,\{badge:\1,.{0,100}?isViewingOtherUser:(\i),.{0,100}?displayedUserId:(\i))/,
            replace: "$self.setDirectoryBadgeState($1,$3,$2),"
          },
          {
            match: /(?<=!\i&&\i)(?=\]\}\))/,
            replace: ",$self.renderDirectoryBadgeContent()"
          }
        ]
      }
    ],
    // for access from the console or other plugins
    get DonorBadges() {
      return DonorBadges;
    },
    get EquicordDonorBadges() {
      return EquicordDonorBadges;
    },
    toolboxActions: {
      async "Refetch Badges"() {
        await loadAllBadges(true);
        showToast({ text: "Successfully refetched badges!", variant: "success" });
      }
    },
    userProfileBadges: [ContributorBadge, EquicordContributorBadge, UserPluginContributorBadge],
    async start() {
      await loadAllBadges();
      clearInterval(intervalId);
      intervalId = setInterval(loadAllBadges, 1e3 * 60 * 30);
    },
    async stop() {
      clearInterval(intervalId);
      DirectoryBadges = {};
      directoryState = {};
    },
    getBadges(profile) {
      if (!profile) return [];
      try {
        return _getBadges(profile);
      } catch (e) {
        new Logger("BadgeAPI#getBadges").error(e);
        return [];
      }
    },
    getDirectoryBadge(id) {
      return DirectoryBadges[id];
    },
    getDirectoryBadges(userId) {
      return this.getBadges({ userId, guildId: "" }).filter((b) => b.iconSrc).map((b) => toDirectoryBadge(b, userId));
    },
    getDirectoryBadgeId(badgeId, userId) {
      if (!userId) return;
      const badge = this.getBadges({ userId, guildId: "" }).find((b) => b.id === badgeId && b.iconSrc);
      if (badge) return toDirectoryBadge(badge, userId).badge_id;
    },
    renderBadgeComponent: badges_default2.wrap((badge) => {
      const Component2 = badge.component;
      return /* @__PURE__ */ __h(Component2, { ...badge });
    }, { noop: true }),
    setDirectoryBadgeState(badge, userId, isViewingOtherUser) {
      directoryState = { badge, userId, isViewingOtherUser };
      return null;
    },
    renderDirectoryBadgeContent() {
      const badgeId = typeof directoryState.badge?.badge_id === "string" ? directoryState.badge.badge_id : typeof directoryState.badge?.badge_id === "number" ? String(directoryState.badge.badge_id) : "";
      return /* @__PURE__ */ __h(badges_default2, { key: badgeId, noop: true }, /* @__PURE__ */ __h(
        BadgeDirectoryDetail,
        {
          badge: directoryState.badge,
          userId: directoryState.userId,
          isViewingOtherUser: directoryState.isViewingOtherUser
        }
      ));
    },
    getBadgeMouseEventHandlers(badge) {
      const handlers = {};
      if (!badge) return handlers;
      const { onClick, onContextMenu } = badge;
      if (onClick) handlers.onClick = (e) => onClick(e, badge);
      if (onContextMenu) handlers.onContextMenu = (e) => onContextMenu(e, badge);
      return handlers;
    },
    getDonorBadges(userId) {
      return DonorBadges[userId]?.map((badge, idx) => {
        let largeIconSrc = void 0;
        if (badge["2"]) {
          const url = new URL(badge.badge);
          url.pathname = url.pathname.replace(/(\.[^/.]+)$/, "@2x$1");
          largeIconSrc = url.toString();
        }
        return {
          id: `vencord_donor_badge_${idx}`,
          iconSrc: badge.badge,
          largeIconSrc,
          description: badge.tooltip,
          name: badge.tooltip,
          infoLabel: "Vencord Donor",
          rarity: BadgeRarity.MYTHIC,
          position: BadgePosition.START,
          props: {
            style: {
              borderRadius: "50%",
              transform: "scale(0.9)"
              // The image is a bit too big compared to default badges
            }
          },
          onContextMenu(event, badge2) {
            ContextMenuApi.openContextMenu(event, () => /* @__PURE__ */ __h(BadgeContextMenu, { badge: badge2 }));
          },
          onClick() {
            return VencordDonorModal();
          }
        };
      });
    },
    getEquicordDonorBadges(userId) {
      return EquicordDonorBadges[userId]?.map((badge, idx) => ({
        id: `equicord_donor_badge_${idx}`,
        iconSrc: badge.badge,
        description: badge.tooltip,
        name: badge.tooltip,
        infoLabel: badge.tooltip === "Equicord Translator" ? "Equicord" : "Equicord Donor",
        rarity: BadgeRarity.MYTHIC,
        position: BadgePosition.START,
        props: {
          style: {
            borderRadius: "50%",
            transform: "scale(0.9)"
            // The image is a bit too big compared to default badges
          }
        },
        onContextMenu(event, badge2) {
          ContextMenuApi.openContextMenu(event, () => /* @__PURE__ */ __h(BadgeContextMenu, { badge: badge2 }));
        },
        onClick() {
          return badge.tooltip === "Equicord Translator" ? EquicordTranslatorModal() : EquicordDonorModal();
        }
      }));
    }
  });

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

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/showBadgesInChat/settings.tsx
  var settings_default = stub("@components/Text");
  var Text = stub("@components/Text.Text");

  // vendor/Equicord/src/equicordplugins/showBadgesInChat/settings.tsx
  var settings = definePluginSettings({
    showEquicordDonor: {
      type: OptionType.BOOLEAN,
      description: "Enable to show Equicord Donor badges in chat.",
      hidden: true,
      default: true
    },
    EquicordDonorPosition: {
      type: OptionType.NUMBER,
      description: "The position of the Equicord Donor badges.",
      hidden: true,
      default: 0
    },
    showEquicordContributor: {
      type: OptionType.BOOLEAN,
      description: "Enable to show Equicord Contributor badges in chat.",
      hidden: true,
      default: true
    },
    EquicordContributorPosition: {
      type: OptionType.NUMBER,
      description: "The position of the Equicord Contributor badge.",
      hidden: true,
      default: 1
    },
    showVencordDonor: {
      type: OptionType.BOOLEAN,
      description: "Enable to show Vencord donor badges in chat.",
      hidden: true,
      default: true
    },
    VencordDonorPosition: {
      type: OptionType.NUMBER,
      description: "The position of the Vencord Donor badges.",
      hidden: true,
      default: 4
    },
    showVencordContributor: {
      type: OptionType.BOOLEAN,
      description: "Enable to show Vencord contributor badges in chat.",
      hidden: true,
      default: true
    },
    VencordContributorPosition: {
      type: OptionType.NUMBER,
      description: "The position of the Vencord Contributor badge.",
      hidden: true,
      default: 5
    },
    showDiscordProfile: {
      type: OptionType.BOOLEAN,
      description: "Enable to show Discord profile badges in chat.",
      hidden: true,
      default: true
    },
    DiscordProfilePosition: {
      type: OptionType.NUMBER,
      description: "The position of the Discord profile badges.",
      hidden: true,
      default: 6
    },
    showDiscordNitro: {
      type: OptionType.BOOLEAN,
      description: "Enable to show Discord Nitro badges in chat.",
      hidden: true,
      default: true
    },
    DiscordNitroPosition: {
      type: OptionType.NUMBER,
      description: "The position of the Discord Nitro badge.",
      hidden: true,
      default: 7
    },
    badgeSettings: {
      type: OptionType.COMPONENT,
      description: "Setup badge layout and visibility",
      component: () => /* @__PURE__ */ __h(BadgeSettings, null)
    }
  });
  var settings_default2 = settings;
  var BadgeSettings = () => {
    const [images, setImages] = useState2([
      { src: "https://badge.equicord.org/donor.webp", shown: settings.store.showEquicordDonor, title: "Equicord donor badges", key: "EquicordDonor", position: settings.store.EquicordDonorPosition },
      { src: "https://equicord.org/assets/favicon.png", shown: settings.store.showEquicordContributor, title: "Equicord contributor badge", key: "EquicordContributer", position: settings.store.EquicordContributorPosition },
      { src: "https://cdn.discordapp.com/emojis/1026533070955872337.png", shown: settings.store.showVencordDonor, title: "Vencord donor badges", key: "VencordDonor", position: settings.store.VencordDonorPosition },
      { src: "https://cdn.discordapp.com/emojis/1092089799109775453.png", shown: settings.store.showVencordContributor, title: "Vencord contributor badge", key: "VencordContributer", position: settings.store.VencordContributorPosition },
      { src: "https://cdn.discordapp.com/badge-icons/bf01d1073931f921909045f3a39fd264.png", shown: settings.store.showDiscordProfile, title: "Discord profile badges (HypeSquad, Discord Staff, Early Supporter, etc.)", key: "DiscordProfile", position: settings.store.DiscordProfilePosition },
      { src: "https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png", shown: settings.store.showDiscordNitro, title: "Nitro badge", key: "DiscordNitro", position: settings.store.DiscordNitroPosition }
    ]);
    useEffect2(() => {
      images.forEach((image) => {
        switch (image.key) {
          case "EquicordDonor":
            settings.store.EquicordDonorPosition = image.position;
            settings.store.showEquicordDonor = image.shown;
            break;
          case "EquicordContributer":
            settings.store.EquicordContributorPosition = image.position;
            settings.store.showEquicordContributor = image.shown;
            break;
          case "VencordDonor":
            settings.store.VencordDonorPosition = image.position;
            settings.store.showVencordDonor = image.shown;
            break;
          case "VencordContributer":
            settings.store.VencordContributorPosition = image.position;
            settings.store.showVencordContributor = image.shown;
            break;
          case "DiscordProfile":
            settings.store.DiscordProfilePosition = image.position;
            settings.store.showDiscordProfile = image.shown;
            break;
          case "DiscordNitro":
            settings.store.DiscordNitroPosition = image.position;
            settings.store.showDiscordNitro = image.shown;
            break;
          default:
            break;
        }
      });
    }, [images]);
    const handleDragStart = (e, index) => {
      if (!images[index].shown) {
        e.preventDefault();
      } else {
        e.dataTransfer.setData("index", index);
      }
    };
    const handleDragOver = (e) => {
      e.preventDefault();
    };
    const handleDrop = (e, dropIndex) => {
      const dragIndex = e.dataTransfer.getData("index");
      const newImages = [...images];
      const draggedImage = newImages[dragIndex];
      newImages.splice(dragIndex, 1);
      newImages.splice(dropIndex, 0, draggedImage);
      newImages.forEach((image, index) => {
        image.position = index;
      });
      setImages(newImages);
    };
    const toggleDisable = (index) => {
      const newImages = [...images];
      newImages[index].shown = !newImages[index].shown;
      setImages(newImages);
    };
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Text, null, "Drag the badges to reorder them, you can click to enable/disable a specific badge type."), /* @__PURE__ */ __h("div", { className: "vc-sbic-badge-settings" }, /* @__PURE__ */ __h("img", { className: "vc-sbic-settings-avatar", src: UserStore.getCurrentUser().getAvatarURL() }), /* @__PURE__ */ __h(Text, { className: "vc-sbic-settings-username" }, UserStore.getCurrentUser().globalName), images.sort((a, b) => a.position - b.position).map((image, index) => /* @__PURE__ */ __h(
      "div",
      {
        key: image.key,
        className: `vc-sbic-image-container ${!image.shown ? "vc-sbic-disabled" : ""}`,
        onDragOver: (e) => handleDragOver(e),
        onDrop: (e) => handleDrop(e, index),
        onClick: () => toggleDisable(index)
      },
      /* @__PURE__ */ __h(
        "img",
        {
          src: image.src,
          draggable: image.shown,
          onDragStart: (e) => handleDragStart(e, index),
          title: image.title
        }
      )
    ))));
  };

  // vendor/Equicord/src/equicordplugins/showBadgesInChat/index.tsx
  var { roleIcon } = findCssClassesLazy("roleIcon", "separator");
  var RoleIconComponent = findComponentByCodeLazy("#{intl::ROLE_ICON_ALT_TEXT}");
  var discordBadges = Object.freeze([
    [0, "Discord Staff", "5e74e9b61934fc1f67c65515d1f7e60d"],
    [1, "Partnered Server Owner", "3f9748e53446a137a052f3454e2de41e"],
    [2, "HypeSquad Events", "bf01d1073931f921909045f3a39fd264"],
    [6, "HypeSquad Bravery", "8a88d63823d8a71cd5e390baa45efa02"],
    [7, "HypeSquad Brilliance", "011940fd013da3f7fb926e4a1cd2e618"],
    [8, "HypeSquad Balance", "3aa41de486fa12454c3761e8e223442e"],
    [3, "Discord Bug Hunter", "2717692c7dca7289b35297368a940dd0"],
    [14, "Discord Bug Hunter", "848f79194d4be5ff5f81505cbd0ce1e6"],
    [17, "Early Verified Bot Developer", "6df5892e0f35b051f8b61eace34f4967"],
    [9, "Early Supporter", "7060786766c9c840eb3019e725d2b358"],
    [18, "Moderator Programs Alumni", "fee1624003e2fee35cb398e125dc479b"]
  ]);
  function CheckBadge({ badge, author }) {
    switch (badge) {
      case "EquicordDonor":
        return /* @__PURE__ */ __h("span", { style: { order: settings_default2.store.EquicordDonorPosition } }, badges_default6.getEquicordDonorBadges(author.id)?.map((badge2) => /* @__PURE__ */ __h(
          RoleIconComponent,
          {
            key: author.id,
            className: roleIcon,
            name: badge2.description,
            size: 20,
            src: badge2.iconSrc
          }
        )));
      case "EquicordContributer":
        return isEquicordPluginDev(author.id) ? /* @__PURE__ */ __h("span", { style: { order: settings_default2.store.EquicordContributorPosition } }, /* @__PURE__ */ __h(
          RoleIconComponent,
          {
            className: roleIcon,
            name: "Equicord Contributor",
            size: 20,
            src: "https://equicord.org/assets/favicon.png"
          }
        )) : null;
      case "VencordDonor":
        return /* @__PURE__ */ __h("span", { style: { order: settings_default2.store.VencordDonorPosition } }, badges_default6.getDonorBadges(author.id)?.map((badge2) => /* @__PURE__ */ __h(
          RoleIconComponent,
          {
            key: author.id,
            className: roleIcon,
            name: badge2.description,
            size: 20,
            src: badge2.iconSrc
          }
        )));
      case "VencordContributer":
        return isPluginDev(author.id) ? /* @__PURE__ */ __h("span", { style: { order: settings_default2.store.VencordContributorPosition } }, /* @__PURE__ */ __h(
          RoleIconComponent,
          {
            className: roleIcon,
            name: "Vencord Contributor",
            size: 20,
            src: "https://cdn.discordapp.com/emojis/1092089799109775453.png"
          }
        )) : null;
      case "DiscordProfile":
        const chatBadges = discordBadges.filter((badge2) => (author.flags || author.publicFlags) & 1 << badge2[0]).map((badge2) => /* @__PURE__ */ __h(
          RoleIconComponent,
          {
            key: author.id,
            className: roleIcon,
            name: badge2[1],
            size: 20,
            src: `https://cdn.discordapp.com/badge-icons/${badge2[2]}.png`
          }
        ));
        return chatBadges.length > 0 ? /* @__PURE__ */ __h("span", { style: { order: settings_default2.store.DiscordProfilePosition } }, chatBadges) : null;
      case "DiscordNitro":
        return (author?.premiumType ?? 0) > 0 ? /* @__PURE__ */ __h("span", { style: { order: settings_default2.store.DiscordNitroPosition } }, /* @__PURE__ */ __h(
          RoleIconComponent,
          {
            className: roleIcon,
            name: "Discord Nitro" + (author.premiumType === 3 ? " Basic" : author.premiumType === 1 ? " Classic" : ""),
            size: 20,
            src: "https://cdn.discordapp.com/badge-icons/2ba85e8026a8614b640c2837bcdfe21b.png"
          }
        )) : null;
      default:
        return null;
    }
  }
  function ChatBadges({ author }) {
    return /* @__PURE__ */ __h("span", { className: "vc-sbic-badge-row", style: { margin: "2px" } }, settings_default2.store.showEquicordDonor && /* @__PURE__ */ __h(CheckBadge, { badge: "EquicordDonor", author }), settings_default2.store.showEquicordContributor && /* @__PURE__ */ __h(CheckBadge, { badge: "EquicordContributer", author }), settings_default2.store.showVencordDonor && /* @__PURE__ */ __h(CheckBadge, { badge: "VencordDonor", author }), settings_default2.store.showVencordContributor && /* @__PURE__ */ __h(CheckBadge, { badge: "VencordContributer", author }), settings_default2.store.showDiscordProfile && /* @__PURE__ */ __h(CheckBadge, { badge: "DiscordProfile", author }), settings_default2.store.showDiscordNitro && /* @__PURE__ */ __h(CheckBadge, { badge: "DiscordNitro", author }));
  }
  var showBadgesInChat_default = utils_types_default({
    name: "ShowBadgesInChat",
    authors: [Devs.Inbestigator, EquicordDevs.KrystalSkull],
    description: "Shows the message author's badges beside their name in chat.",
    dependencies: ["MessageDecorationsAPI"],
    tags: ["Appearance", "Chat"],
    settings: settings_default2,
    renderMessageDecoration(props) {
      return props.message?.author ? /* @__PURE__ */ __h(ChatBadges, { author: props.message.author }) : null;
    }
  });

  // bridge-entry:entry
  startPlugin(showBadgesInChat_default, "".split(" "));
})();
