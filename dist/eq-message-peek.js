// @description Shows the last message preview and timestamp in the Direct Messages list. (Equicord MessagePeek, some features missing)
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

  // bridge-stub:@api/PluginManager::Equicord/src/equicordplugins/messagePeek/index.tsx
  var messagePeek_default = stub("@api/PluginManager");
  var isPluginEnabled = stub("@api/PluginManager.isPluginEnabled");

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
  function vcMember(m) {
    if (!m || "userId" in m) return m;
    const top = state.guilds.get(m.guildId)?.roleList?.filter((r) => m.roles?.includes(r.id)).sort((a, b) => b.position - a.position) ?? [];
    const color = top.find((r) => r.color)?.color;
    return { ...m, userId: m.user_id ?? m.user?.id, guildId: m.guildId, nick: m.nick ?? null, roles: m.roles ?? [], joinedAt: m.joined_at, premiumSince: m.premium_since ?? null, communicationDisabledUntil: m.communication_disabled_until ?? null, colorString: color ? `#${color.toString(16).padStart(6, "0")}` : void 0, highestRoleId: top[0]?.id, hoistRoleId: top.find((r) => r.hoist)?.id };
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
  var memberOf = (g2, id) => {
    want("members");
    const m = state.members.get(`${g2}:${id}`);
    if (!m) askMember(`${g2}:${id}`);
    return vcMember(m);
  };
  var askGuildMembers = batch(async ([...guilds]) => {
    for (const g2 of guilds) for (const r of await sql(`SELECT ${J} AS v FROM members WHERE k LIKE ?`, `${g2}:%`) ?? []) setMember(g2, parse(r.v));
  });
  var membersOf = (g2) => {
    want("members");
    askGuildMembers(g2);
    return [...state.members.values()].filter((m) => m.guildId === g2).map(vcMember);
  };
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
  var ApplicationCommandOptionType = { SUB_COMMAND: 1, SUB_COMMAND_GROUP: 2, STRING: 3, INTEGER: 4, BOOLEAN: 5, USER: 6, CHANNEL: 7, ROLE: 8, MENTIONABLE: 9, NUMBER: 10, ATTACHMENT: 11 };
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
    const settings8 = { def, store: store4, plain: store4, use: () => store4, pluginName: "", onChange() {
    }, withPrivateSettings: () => settings8, get: (k2) => read(k2), set: (k2, v) => write(k2, v) };
    state.settings = settings8;
    return settings8;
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
  var migratePluginSettings = () => {
  };
  var migratePluginSetting = () => {
  };

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/messagePeek/index.tsx
  var messagePeek_default2 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/messagePeek/index.tsx
  var messagePeek_default3 = stub("@components/Icons");
  var AttachmentIcon = stub("@components/Icons.AttachmentIcon");
  var GifIcon = stub("@components/Icons.GifIcon");
  var ImageIcon = stub("@components/Icons.ImageIcon");
  var Microphone = stub("@components/Icons.Microphone");
  var StickerIcon = stub("@components/Icons.StickerIcon");
  var VideoIcon = stub("@components/Icons.VideoIcon");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/betterActivities/index.tsx
  var betterActivities_default = stub("@components/ErrorBoundary");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k2) => dev(String(k2)) });
  var EquicordDevs = Devs;
  var utils_constants_default = stub("constants");

  // shims/utils-types.js
  var StartAt = { Init: "Init", DOMContentLoaded: "DOMContentLoaded", WebpackReady: "WebpackReady" };
  var utils_types_default = definePlugin;

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/betterActivities/patch-helpers/activityList.tsx
  var activityList_default = stub("@components/ErrorBoundary");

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

  // shims/webpack-common.js
  var React = react_default;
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
  var SelectedChannelStore = /* @__PURE__ */ store2("SelectedChannelStore", {
    getChannelId: () => state.channelId,
    getCurrentlySelectedChannelId: () => state.channelId,
    getMostRecentSelectedTextChannelId: () => state.channelId,
    getVoiceChannelId: () => state.voice.get(state.me?.id)?.channel_id ?? null,
    getLastSelectedChannelId: () => state.channelId
  });
  var SelectedGuildStore = /* @__PURE__ */ store2("SelectedGuildStore", {
    getGuildId: () => state.guildId,
    getLastSelectedGuildId: () => state.guildId
  });
  var GuildStore = /* @__PURE__ */ store2("GuildStore", {
    getGuild: (id) => state.guilds.get(id),
    getGuilds: () => Object.fromEntries(state.guilds),
    getGuildsArray: () => [...state.guilds.values()],
    getGuildIds: () => [...state.guilds.keys()],
    getGuildCount: () => state.guilds.size,
    getRoles: (id) => state.guilds.get(id)?.roles ?? {},
    getRole: (g2, r) => state.guilds.get(g2)?.roles[r]
  });
  var GuildRoleStore = /* @__PURE__ */ store2("GuildRoleStore", {
    getRole: (g2, r) => state.guilds.get(g2)?.roles[r],
    getSortedRoles: (g2) => [...state.guilds.get(g2)?.roleList ?? []].sort((a, b) => b.position - a.position),
    getRolesSnapshot: (g2) => state.guilds.get(g2)?.roles ?? {},
    getEveryoneRole: (g2) => state.guilds.get(g2)?.roles[g2]
  });
  var GuildMemberStore = /* @__PURE__ */ store2("GuildMemberStore", {
    getMember: memberOf,
    getTrueMember: memberOf,
    getSelfMember: (g2) => memberOf(g2, state.me?.id),
    getNick: (g2, u) => memberOf(g2, u)?.nick ?? null,
    isMember: (g2, u) => !!memberOf(g2, u),
    getMembers: membersOf,
    getMemberIds: (g2) => membersOf(g2).map((m) => m.userId)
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
  var REL = { friend: 1, blocked: 2, incoming: 3, outgoing: 4, implicit: 5 };
  var RelationshipStore = /* @__PURE__ */ store2("RelationshipStore", {
    getRelationshipType: (id) => state.relationships.get(id)?.type ?? 0,
    isFriend: (id) => state.relationships.get(id)?.type === REL.friend,
    isBlocked: (id) => state.relationships.get(id)?.type === REL.blocked,
    isBlockedOrIgnored: (id) => state.relationships.get(id)?.type === REL.blocked,
    isIgnored: (id) => !!state.relationships.get(id)?.ignored,
    isIgnoredForMessage: () => false,
    getNickname: (id) => state.relationships.get(id)?.nickname ?? null,
    getFriendIDs: () => [...state.relationships].filter(([, r]) => r.type === REL.friend).map(([id]) => id),
    getBlockedIDs: () => [...state.relationships].filter(([, r]) => r.type === REL.blocked).map(([id]) => id),
    getPendingCount: () => [...state.relationships.values()].filter((r) => r.type === REL.incoming).length,
    getRelationships: () => Object.fromEntries([...state.relationships].map(([id, r]) => [id, r.type])),
    getMutualFriends: () => []
  });
  var PresenceStore = /* @__PURE__ */ store2("PresenceStore", {
    getStatus: (id) => state.presences.get(id)?.status ?? "offline",
    getActivities: (id) => state.presences.get(id)?.activities ?? [],
    getClientStatus: (id) => state.presences.get(id)?.client_status ?? {},
    getState: () => {
      const all = [...state.presences];
      return { statuses: Object.fromEntries(all.map(([k2, p]) => [k2, p.status])), activities: Object.fromEntries(all.map(([k2, p]) => [k2, p.activities ?? []])), clientStatuses: Object.fromEntries(all.map(([k2, p]) => [k2, p.client_status ?? {}])) };
    }
  });
  var StreamerModeStore = /* @__PURE__ */ store2("StreamerModeStore", { enabled: false });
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
  var SnowflakeUtils = {
    extractTimestamp: (id) => Number((BigInt(id) >> 22n) + 1420070400000n),
    fromTimestamp: (ts) => String(BigInt(ts) - 1420070400000n << 22n),
    age: (id) => Date.now() - Number((BigInt(id) >> 22n) + 1420070400000n),
    compare: (a, b) => BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0
  };
  var showToast = (m) => P3.ui.toast(typeof m === "string" ? m : String(m?.text ?? m?.message ?? ""));
  var visit = (path) => {
    if (!go(path)) warn(`can't open ${path}`);
  };
  var NavigationRouter = { transitionTo: visit, transitionToGuild: (g2, c, m) => visit(`/channels/${g2 ?? "@me"}${c ? `/${c}` : ""}${m ? `/${m}` : ""}`), back: noop, forward: noop, getHistory: () => ({ location: { pathname: state.channelId ? `/channels/${state.guildId ?? "@me"}/${state.channelId}` : "/" } }) };
  var Parser = { parse: (s2) => s2, parseTopic: (s2) => s2, defaultRules: {}, reactParserFor: () => (s2) => s2 };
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
  var Tooltip = ({ children }) => typeof children === "function" ? children({}) : children;
  var TextInput = /* @__PURE__ */ stub("TextInput");
  var Select = /* @__PURE__ */ stub("Select");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/betterActivities/components/ActivityTooltip.tsx
  var ActivityTooltip_default = stub("@components/ErrorBoundary");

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

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/betterActivities/utils.tsx
  var ApplicationStore = stub("@webpack/common.ApplicationStore");

  // vendor/Equicord/src/equicordplugins/betterActivities/settings.tsx
  var settings = definePluginSettings({
    memberList: {
      type: OptionType.BOOLEAN,
      description: "Show activity icons in the member list",
      default: true,
      restartNeeded: true
    },
    iconSize: {
      type: OptionType.SLIDER,
      description: "Size of the activity icons",
      markers: [10, 15, 20],
      default: 15,
      stickToMarkers: false
    },
    specialFirst: {
      type: OptionType.BOOLEAN,
      description: "Show special activities first (Currently Spotify and Twitch)",
      default: true,
      restartNeeded: false
    },
    renderGifs: {
      type: OptionType.BOOLEAN,
      description: "Allow rendering GIFs",
      default: true,
      restartNeeded: false
    },
    removeGameActivityStatus: {
      type: OptionType.BOOLEAN,
      description: "Remove game activity icon and status",
      default: false,
      restartNeeded: true
    },
    divider: {
      type: OptionType.COMPONENT,
      description: "",
      component: () => /* @__PURE__ */ __h("div", { style: {
        width: "100%",
        height: 1,
        borderTop: "thin solid var(--input-border-default, var(--input-border))",
        paddingTop: 5,
        paddingBottom: 5
      } })
    },
    userPopout: {
      type: OptionType.BOOLEAN,
      description: "Show all activities in the profile popout/sidebar",
      default: true,
      restartNeeded: true
    },
    hideTooltip: {
      type: OptionType.BOOLEAN,
      description: "Hides activities in various places",
      default: true
    },
    allActivitiesStyle: {
      type: OptionType.SELECT,
      description: "Style for showing all activities",
      options: [
        {
          default: true,
          label: "Carousel",
          value: "carousel"
        },
        {
          label: "List",
          value: "list"
        }
      ]
    }
  });

  // vendor/Equicord/src/equicordplugins/betterActivities/utils.tsx
  var { fetchApplication } = findByPropsLazy("fetchApplication");
  var fetchedApplications = /* @__PURE__ */ new Map();
  var xboxUrl = "/assets/9a15d086141be29d9fcd.png";
  var ActivityView = findComponentByCodeLazy('location:"UserProfileActivityCard",');
  var cl = classNameFactory("vc-bactivities-");
  function getActivityApplication(activity) {
    if (!activity) return void 0;
    const { application_id } = activity;
    if (!application_id) return void 0;
    let application = ApplicationStore.getApplication(application_id);
    if (!application && fetchedApplications.has(application_id)) {
      application = fetchedApplications.get(application_id);
    }
    return application ?? void 0;
  }
  function getApplicationIcons(activities, preferSmall = false) {
    const applicationIcons = [];
    const applications = activities.filter((activity) => activity != null && (activity.application_id || activity.platform || activity.id?.startsWith("spotify:")));
    for (const activity of applications) {
      const { assets, application_id, platform: platform2, id } = activity;
      if (!application_id && !platform2 && !id?.startsWith("spotify:")) continue;
      if (assets) {
        const { small_image, small_text, large_image, large_text } = assets;
        const smallText = small_text ?? "Small Text";
        const largeText = large_text ?? "Large Text";
        const addImage = (image, alt) => {
          if (image.startsWith("mp:")) {
            const discordMediaLink = `https://media.discordapp.net/${image.replace(/mp:/, "")}`;
            if (settings.store.renderGifs || !discordMediaLink.endsWith(".gif")) {
              applicationIcons.push({
                image: { src: discordMediaLink, alt },
                activity
              });
            }
          } else if (image.startsWith("spotify:")) {
            const url = `https://i.scdn.co/image/${image.split(":")[1]}`;
            applicationIcons.push({
              image: { src: url, alt },
              activity
            });
          } else {
            const src = `https://cdn.discordapp.com/app-assets/${application_id}/${image}.png`;
            applicationIcons.push({
              image: { src, alt },
              activity
            });
          }
        };
        if (preferSmall) {
          if (small_image) {
            addImage(small_image, smallText);
          } else if (large_image) {
            addImage(large_image, largeText);
          }
        } else {
          if (large_image) {
            addImage(large_image, largeText);
          } else if (small_image) {
            addImage(small_image, smallText);
          }
        }
      } else if (application_id) {
        let application = ApplicationStore.getApplication(application_id);
        if (!application) {
          if (fetchedApplications.has(application_id)) {
            application = fetchedApplications.get(application_id);
          } else {
            fetchedApplications.set(application_id, null);
            fetchApplication(application_id).then((app) => {
              fetchedApplications.set(application_id, app);
            }).catch(console.error);
          }
        }
        if (application) {
          if (application.icon) {
            const src = `https://cdn.discordapp.com/app-icons/${application.id}/${application.icon}.png`;
            applicationIcons.push({
              image: { src, alt: application.name },
              activity,
              application
            });
          } else if (platform2 === "xbox") {
            applicationIcons.push({
              image: { src: xboxUrl, alt: "Xbox" },
              activity,
              application
            });
          }
        } else if (platform2 === "xbox") {
          applicationIcons.push({
            image: { src: xboxUrl, alt: "Xbox" },
            activity
          });
        }
      } else if (platform2 === "xbox") {
        applicationIcons.push({
          image: { src: xboxUrl, alt: "Xbox" },
          activity
        });
      }
    }
    return applicationIcons;
  }

  // vendor/Equicord/src/equicordplugins/betterActivities/components/ActivityTooltip.tsx
  function ActivityTooltip({ activity, application, user }) {
    const currentUser = UserStore.getCurrentUser();
    if (!currentUser) return null;
    return /* @__PURE__ */ __h(ActivityTooltip_default, null, /* @__PURE__ */ __h("div", { className: cl("activity-tooltip") }, /* @__PURE__ */ __h(
      ActivityView,
      {
        activity,
        user,
        application,
        currentUser
      }
    )));
  }

  // vendor/Equicord/src/equicordplugins/betterActivities/components/TwitchIcon.tsx
  function TwitchIcon(props) {
    return /* @__PURE__ */ __h("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 256 268", ...props }, /* @__PURE__ */ __h("path", { fill: "#5a3e85", d: "M17.458 0L0 46.556v186.201h63.983v34.934h34.931l34.898-34.934h52.36L256 162.954V0zm23.259 23.263H232.73v128.029l-40.739 40.741H128L93.113 226.92v-34.886H40.717zm64.008 116.405H128V69.844h-23.275zm63.997 0h23.27V69.844h-23.27z" }));
  }

  // vendor/Equicord/src/equicordplugins/betterActivities/patch-helpers/activityList.tsx
  var DefaultActivityIcon = findComponentByCodeLazy("M5 2a3 3 0 0 0-3 3v14a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3H5Zm6.81 7c-.54 0-1 .26-1.23.61A1 1 0 0 1 8.92 8.5 3.49 3.49 0 0 1 11.82 7c1.81 0 3.43 1.38 3.43 3.25 0 1.45-.98 2.61-2.27 3.06a1 1 0 0 1-1.96.37l-.19-1a1 1 0 0 1 .98-1.18c.87 0 1.44-.63 1.44-1.25S12.68 9 11.81 9ZM13 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm7-10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM18.5 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM7 18.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM5.5 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z");
  function patchActivityList({ activities: rawActivities, user, hideTooltip }) {
    const icons = [];
    if (user.bot || settings.store.hideTooltip && hideTooltip) return null;
    const activities = rawActivities?.filter((a) => a != null) ?? [];
    const applicationIcons = getApplicationIcons(activities);
    if (applicationIcons.length) {
      const compareImageSource = (a, b) => {
        return a.image?.src === b.image?.src;
      };
      const uniqueIcons = applicationIcons.filter((element, index, array) => {
        return array.findIndex((el) => compareImageSource(el, element)) === index;
      });
      for (const appIcon of uniqueIcons) {
        icons.push({
          iconElement: /* @__PURE__ */ __h("img", { ...appIcon.image }),
          tooltip: /* @__PURE__ */ __h(ActivityTooltip, { activity: appIcon.activity, application: appIcon.application, user })
        });
      }
    }
    const addActivityIcon = (activityName, IconComponent) => {
      const activityIndex = activities.findIndex(({ name }) => name === activityName);
      if (activityIndex !== -1) {
        const activity = activities[activityIndex];
        const iconObject = {
          iconElement: /* @__PURE__ */ __h(IconComponent, null),
          tooltip: /* @__PURE__ */ __h(ActivityTooltip, { activity, user })
        };
        if (settings.store.specialFirst) {
          icons.unshift(iconObject);
        } else {
          icons.splice(activityIndex, 0, iconObject);
        }
      }
    };
    addActivityIcon("Twitch", TwitchIcon);
    if (icons.length) {
      const iconStyle = {
        "--icon-size": `${settings.store.iconSize}px`
      };
      return /* @__PURE__ */ __h(activityList_default, { noop: true }, /* @__PURE__ */ __h("div", { className: cl("row") }, icons.map(({ iconElement, tooltip }, i) => /* @__PURE__ */ __h("div", { key: i, className: cl("icon"), style: iconStyle }, tooltip ? /* @__PURE__ */ __h(Tooltip, { text: tooltip }, ({ onMouseEnter, onMouseLeave }) => /* @__PURE__ */ __h(
        "div",
        {
          onMouseEnter,
          onMouseLeave
        },
        iconElement
      )) : iconElement))));
    } else {
      const shouldShow = activities.filter((a) => a.type !== 4).length !== icons.length;
      if (shouldShow) {
        return /* @__PURE__ */ __h(DefaultActivityIcon, { size: "xs" });
      }
    }
    return null;
  }

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/betterActivities/patch-helpers/popout.tsx
  var popout_default = stub("@components/ErrorBoundary");

  // vendor/Equicord/src/equicordplugins/betterActivities/components/Caret.tsx
  function Caret({ disabled, direction }) {
    return /* @__PURE__ */ __h("svg", { className: `vc-bactivities-caret-${direction.toLowerCase()} ${disabled && "disabled"}`, width: "24", height: "24", viewBox: "0 0 24 24" }, /* @__PURE__ */ __h("path", { fill: "currentColor", fillRule: "evenodd", clipRule: "evenodd", d: "M16.59 8.59004L12 13.17L7.41 8.59004L6 10L12 16L18 10L16.59 8.59004Z" }));
  }

  // vendor/Equicord/src/equicordplugins/betterActivities/components/CarouselControls.tsx
  function CarouselControls({ activities, currentActivity, onActivityChange }) {
    const currentIndex = activities.findIndex((a) => a.id === currentActivity.id);
    return /* @__PURE__ */ __h(
      "div",
      {
        className: cl("controls"),
        style: {
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between"
        }
      },
      /* @__PURE__ */ __h(Tooltip, { text: "Left", tooltipClassName: cl("controls-tooltip") }, ({
        onMouseEnter,
        onMouseLeave
      }) => {
        return /* @__PURE__ */ __h(
          "span",
          {
            onMouseEnter,
            onMouseLeave,
            onClick: () => {
              if (currentIndex - 1 >= 0) {
                onActivityChange(activities[currentIndex - 1]);
              } else {
                onActivityChange(activities[activities.length - 1]);
              }
            }
          },
          /* @__PURE__ */ __h(
            Caret,
            {
              disabled: currentIndex < 1,
              direction: "left"
            }
          )
        );
      }),
      /* @__PURE__ */ __h("div", { className: cl("controls-carousel") }, activities.map((activity, index) => /* @__PURE__ */ __h(
        "div",
        {
          key: "dot--" + index,
          onClick: () => onActivityChange(activity),
          className: cl("controls-dot", currentActivity.id === activity.id && "controls-selected")
        }
      ))),
      /* @__PURE__ */ __h(Tooltip, { text: "Right", tooltipClassName: cl("controls-tooltip") }, ({
        onMouseEnter,
        onMouseLeave
      }) => {
        return /* @__PURE__ */ __h(
          "span",
          {
            onMouseEnter,
            onMouseLeave,
            onClick: () => {
              if (currentIndex + 1 < activities.length) {
                onActivityChange(activities[currentIndex + 1]);
              } else {
                onActivityChange(activities[0]);
              }
            }
          },
          /* @__PURE__ */ __h(
            Caret,
            {
              disabled: currentIndex >= activities.length - 1,
              direction: "right"
            }
          )
        );
      })
    );
  }

  // vendor/Equicord/src/equicordplugins/betterActivities/patch-helpers/popout.tsx
  function showAllActivitiesComponent({ activity, user, ...props }) {
    const currentUser = UserStore.getCurrentUser();
    if (!currentUser) return null;
    const [currentActivity, setCurrentActivity] = useState2(
      activity?.type !== 4 ? activity : null
    );
    const activities = useStateFromStores(
      [PresenceStore],
      () => PresenceStore.getActivities(user.id).filter((activity2) => activity2 != null && activity2.type !== 4)
    );
    useEffect2(() => {
      if (!activities.length) {
        setCurrentActivity(null);
        return;
      }
      const existing = currentActivity && activities.find((a) => a.id === currentActivity.id);
      if (!existing) {
        setCurrentActivity(activities[0]);
      } else if (existing !== currentActivity) {
        setCurrentActivity(existing);
      }
    }, [activities]);
    const generalProps = useMemo2(() => Object.keys(props).reduce((acc, key) => {
      if (key !== "renderActions" && key !== "application") acc[key] = props[key];
      return acc;
    }, {}), [props]);
    if (!activities.length) return null;
    if (settings.store.allActivitiesStyle === "carousel") {
      if (!currentActivity) return null;
      return /* @__PURE__ */ __h(popout_default, { noop: true }, /* @__PURE__ */ __h("div", { style: { display: "flex", flexDirection: "column" } }, activity && currentActivity?.application_id === activity.application_id ? /* @__PURE__ */ __h(
        ActivityView,
        {
          activity: currentActivity,
          user,
          currentUser,
          ...props
        }
      ) : /* @__PURE__ */ __h(
        ActivityView,
        {
          activity: currentActivity,
          user,
          application: getActivityApplication(currentActivity),
          currentUser,
          ...generalProps
        }
      ), activities.length > 1 && currentActivity && /* @__PURE__ */ __h(
        CarouselControls,
        {
          activities,
          currentActivity,
          onActivityChange: setCurrentActivity
        }
      )));
    } else {
      return /* @__PURE__ */ __h(popout_default, { noop: true }, /* @__PURE__ */ __h(
        "div",
        {
          style: {
            display: "flex",
            flexDirection: "column",
            gap: "5px"
          }
        },
        activities.map((activity2, index) => index === 0 ? /* @__PURE__ */ __h(
          ActivityView,
          {
            key: index,
            activity: activity2,
            user,
            currentUser,
            ...props
          }
        ) : /* @__PURE__ */ __h(
          ActivityView,
          {
            key: index,
            activity: activity2,
            user,
            application: getActivityApplication(activity2),
            currentUser,
            ...generalProps
          }
        ))
      ));
    }
  }

  // vendor/Equicord/src/equicordplugins/betterActivities/index.tsx
  migratePluginSettings("BetterActivities", "MemberListActivities");
  var betterActivities_default2 = utils_types_default({
    name: "BetterActivities",
    description: "Shows activity icons in the member list and allows showing all activities",
    authors: [Devs.D3SOX, Devs.Arjix, Devs.AutumnVN, Devs.thororen],
    tags: ["Activity"],
    settings,
    renderActivityList: (props) => /* @__PURE__ */ __h(betterActivities_default, { noop: true }, /* @__PURE__ */ __h(patchActivityList, { ...props })),
    renderAllActivities: (props) => /* @__PURE__ */ __h(betterActivities_default, { noop: true }, /* @__PURE__ */ __h(showAllActivitiesComponent, { ...props })),
    patches: [
      {
        // Patch activity icons
        find: '"ActivityStatus"),',
        replacement: [
          {
            match: /(?<=className:\i,children:\[).*?(?=\i\(.{0,4}\),\i&&)/,
            replace: "",
            predicate: () => settings.store.removeGameActivityStatus
          },
          {
            match: /(?<=className:\i,children:\[\i\(.{0,15}\),)null.*?tooltipClassName:\i\}\),/,
            replace: "",
            predicate: () => settings.store.removeGameActivityStatus
          },
          {
            match: /(?<=hideTooltip:.{0,4}}=(\i).*?{}\))\]/g,
            replace: ",$self.renderActivityList($1)]",
            predicate: () => settings.store.memberList
          }
        ]
      },
      {
        // Show all activities in the user popout/sidebar
        find: '"UserProfilePopout");',
        replacement: {
          match: /((\i)=.{0,10}(\i)\.id\).*?)\(0,\i\.jsxs?.{0,150}onClose:\i\}\)(?=.{0,30}userId:\i\.id)/,
          replace: "$1$self.renderAllActivities({ activity: $2, user: $3 })"
        },
        predicate: () => settings.store.userPopout
      }
    ]
  });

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

  // shims/api-commands.js
  var RequiredMessageOption = { name: "message", description: "The message", type: ApplicationCommandOptionType.STRING, required: true };
  var OptionalMessageOption = { ...RequiredMessageOption, required: false };

  // shims/api-datastore.js
  var api_datastore_exports = {};
  __export(api_datastore_exports, {
    DataStore: () => DataStore,
    clear: () => clear,
    createStore: () => createStore,
    default: () => api_datastore_default,
    del: () => del,
    entries: () => entries,
    get: () => get,
    getMany: () => getMany,
    keys: () => keys,
    promisifyRequest: () => promisifyRequest,
    set: () => set,
    setMany: () => setMany,
    update: () => update
  });
  var k = (key) => `ds:${typeof key === "string" ? key : JSON.stringify(key)}`;
  var get = async (key) => P3.storage.get(k(key));
  var set = async (key, value) => {
    P3.storage.set(k(key), value);
  };
  var del = async (key) => {
    P3.storage.delete(k(key));
  };
  var update = async (key, fn) => {
    P3.storage.set(k(key), fn(P3.storage.get(k(key))));
  };
  var keys = async () => P3.storage.keys().filter((x) => x.startsWith("ds:")).map((x) => x.slice(3));
  var entries = async () => keys().then((ks) => ks.map((x) => [x, P3.storage.get(k(x))]));
  var getMany = async (ks) => ks.map((x) => P3.storage.get(k(x)));
  var setMany = async (es) => {
    for (const [a, b] of es) P3.storage.set(k(a), b);
  };
  var clear = async () => {
    for (const x of P3.storage.keys()) if (x.startsWith("ds:")) P3.storage.delete(x);
  };
  var createStore = () => ({});
  var promisifyRequest = async (x) => x;
  var DataStore = { get, set, del, update, keys, entries, getMany, setMany, clear };
  var api_datastore_default = DataStore;

  // shims/api-index.js
  var Badges = stub("Api.Badges");
  var ChatButtons = stub("Api.ChatButtons");
  var HeaderBar = stub("Api.HeaderBar");
  var MessageUpdater = stub("Api.MessageUpdater");
  var Notices = stub("Api.Notices");
  var NicknameIcons = stub("Api.NicknameIcons");
  var ProfileCollections = stub("Api.ProfileCollections");
  var ProfileSections = stub("Api.ProfileSections");
  var ServerList = stub("Api.ServerList");
  var Styles = stub("Api.Styles");
  var SurfaceClasses = stub("Api.SurfaceClasses");
  var Themes = stub("Api.Themes");
  var UserArea = stub("Api.UserArea");
  var UserSettings = stub("Api.UserSettings");
  var AudioPlayer = stub("Api.AudioPlayer");

  // bridge-stub:@api/PluginManager::Equicord/src/plugins/showMeYourName/index.tsx
  var showMeYourName_default = stub("@api/PluginManager");
  var isPluginEnabled2 = stub("@api/PluginManager.isPluginEnabled");

  // bridge-stub:@components/Button::Equicord/src/plugins/showMeYourName/index.tsx
  var showMeYourName_default2 = stub("@components/Button");
  var TextButton = stub("@components/Button.TextButton");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/showMeYourName/index.tsx
  var showMeYourName_default3 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Heading::Equicord/src/plugins/showMeYourName/index.tsx
  var showMeYourName_default4 = stub("@components/Heading");
  var Heading = stub("@components/Heading.Heading");

  // bridge-stub:@components/Heading::Equicord/src/equicordplugins/customUserColors/SetColorModal.tsx
  var SetColorModal_default = stub("@components/Heading");
  var Heading2 = stub("@components/Heading.Heading");

  // bridge-stub:@components/margins::Equicord/src/utils/margins.ts
  var margins_default = stub("@components/margins");
  var Margins = stub("@components/margins.Margins");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/customUserColors/SetColorModal.tsx
  var ColorPicker = stub("@webpack/common.ColorPicker");
  var Modal = stub("@webpack/common.Modal");

  // vendor/Equicord/src/equicordplugins/customUserColors/SetColorModal.tsx
  var cl2 = classNameFactory("vc-customColors-");
  function SetColorModal({ id, modalProps }) {
    const initialColor = parseInt(colors[id], 16) || 372735;
    const [colorPickerColor, setColorPickerColor] = useState2(initialColor);
    function setUserColor(color) {
      setColorPickerColor(color);
    }
    function handleKey(e) {
      if (e.key === "Enter")
        saveUserColor();
    }
    async function saveUserColor() {
      colors[id] = colorPickerColor.toString(16).padStart(6, "0");
      await set(DATASTORE_KEY, colors);
      modalProps.onClose();
    }
    async function deleteUserColor() {
      delete colors[id];
      await set(DATASTORE_KEY, colors);
      modalProps.onClose();
    }
    return /* @__PURE__ */ __h(
      Modal,
      {
        ...modalProps,
        size: "sm",
        title: "Custom Color",
        actions: [
          {
            text: "Save",
            variant: "primary",
            onClick: saveUserColor
          },
          {
            text: "Delete Entry",
            variant: "dangerPrimary",
            onClick: deleteUserColor
          }
        ]
      },
      /* @__PURE__ */ __h("div", { onKeyDown: handleKey, className: cl2("modal-content") }, /* @__PURE__ */ __h("section", { className: Margins.bottom16 }, /* @__PURE__ */ __h(Heading2, { tag: "h3", className: Margins.bottom8 }, "Pick a Color"), /* @__PURE__ */ __h(
        ColorPicker,
        {
          color: colorPickerColor,
          onChange: setUserColor,
          showEyeDropper: false
        }
      )))
    );
  }

  // vendor/Equicord/src/equicordplugins/customUserColors/index.tsx
  var DATASTORE_KEY = "equicord-customcolors";
  var colors = {};
  (async () => {
    colors = await get(DATASTORE_KEY) || {};
  })();
  var requireSettingsMenu = extractAndLoadChunksLazy(['type:"USER_SETTINGS_MODAL_OPEN"']);
  var ColorIcon = () => {
    return /* @__PURE__ */ __h(
      "svg",
      {
        viewBox: "0 0 20 20",
        fill: "currentColor",
        "aria-hidden": "true",
        width: "18",
        height: "18"
      },
      /* @__PURE__ */ __h("path", { d: "m9.17 12.67 2.16 2.16a1 1 0 0 0 .99.25l2.57-.75A3 3 0 0 0 16.6 13l4.91-8.05a1.8 1.8 0 0 0-2.47-2.47L11 7.39a3 3 0 0 0-1.32 1.72l-.75 2.57a1 1 0 0 0 .25.99ZM8.03 13.14c.27.07.51.23.7.43l1.7 1.7c.2.19.36.43.43.7A4 4 0 0 1 7 21H2a1 1 0 1 1 0-2c.68 0 1.13-.77 1.04-1.44a4 4 0 0 1 5-4.42Z" })
    );
  };
  var userContextMenuPatch = (children, { user }) => {
    if (user?.id == null) return;
    const setCustomColorItem = /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        label: "Set Color",
        id: "set-color",
        icon: ColorIcon,
        leadingAccessory: { type: "icon", icon: ColorIcon },
        action: async () => {
          await requireSettingsMenu();
          openModal((modalProps) => /* @__PURE__ */ __h(SetColorModal, { id: user.id, modalProps }));
        }
      }
    );
    children.push(/* @__PURE__ */ __h(Menu.MenuSeparator, null), setCustomColorItem);
  };
  var channelContextMenuPatch = (children, { channel }) => {
    if (channel?.id == null) return;
    const setCustomColorItem = /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        label: "Set Color",
        id: "set-color",
        icon: ColorIcon,
        leadingAccessory: { type: "icon", icon: ColorIcon },
        action: async () => {
          await requireSettingsMenu();
          openModal((modalProps) => /* @__PURE__ */ __h(SetColorModal, { id: channel.id, modalProps }));
        }
      }
    );
    children.push(/* @__PURE__ */ __h(Menu.MenuSeparator, null), setCustomColorItem);
  };
  function getCustomColorString(id, withHash) {
    if (!id) return;
    if (!colors[id] || !Settings.plugins.CustomUserColors.enabled) return;
    if (withHash) return `#${colors[id]}`;
    return colors[id];
  }
  var settings2 = definePluginSettings({
    dmList: {
      type: OptionType.BOOLEAN,
      description: "Users with custom colors defined will have their name in the dm list colored",
      default: true
    },
    colorInServers: {
      type: OptionType.BOOLEAN,
      description: "If name colors should be changed within servers",
      default: true
    }
  });
  var customUserColors_default = utils_types_default({
    name: "CustomUserColors",
    description: "Lets you add a custom color to any user, anywhere! Highly recommend to use with typingTweaks and roleColorEverywhere",
    tags: ["Appearance", "Customisation", "Chat"],
    authors: [EquicordDevs.mochienya],
    contextMenus: {
      "user-context": userContextMenuPatch,
      "gdm-context": channelContextMenuPatch
    },
    settings: settings2,
    requireSettingsMenu,
    getCustomColorString,
    patches: [
      {
        // this also affects name headers in chats outside of servers
        find: '="SYSTEM_TAG"',
        replacement: {
          // Override colorString with our custom color and disable gradients if applying the custom color.
          match: /(?<=colorString:\i,colorStrings:\i,colorRoleName:\i.*?}=)(\i),/,
          replace: "$self.wrapMessageColorProps($1, arguments[0]),"
        },
        predicate: () => !Settings.plugins.IrcColors.enabled,
        noWarn: true
      },
      {
        find: "PrivateChannel.renderAvatar",
        replacement: {
          match: /(\i\]:\i\}\),children:\i\}\),)(?=.{0,100}isSystemDM\(\))/,
          replace: "$1style:{color:`${$self.colorDMList(arguments[0])}`},"
        },
        predicate: () => settings2.store.dmList
      },
      {
        find: '"AvatarWithText"',
        replacement: [
          {
            match: /(\}=\i)/,
            replace: ",style$1"
          },
          {
            match: /(?<="div",\{className:\i\.\i,)(?=children:\[)/,
            replace: "style:style||{},"
          }
        ],
        predicate: () => settings2.store.dmList
      },
      {
        find: '"Reply Chain Nudge")',
        replacement: {
          match: /(className:.{0,15},colorString:)(\i),/,
          replace: "$1$self.colorInReplyingTo(arguments[0]) ?? $2,"
        }
      }
    ],
    wrapMessageColorProps(colorProps, context) {
      try {
        const channelId = SelectedChannelStore.getChannelId();
        const channel = ChannelStore.getChannel(channelId);
        const isDM = channel.isDM() || channel.isMultiUserDM();
        const colorString = this.colorIfServer(context);
        if (colorString === colorProps.colorString) return colorProps;
        if (!settings2.store.colorInServers && !isDM) return colorProps;
        return {
          ...colorProps,
          colorString,
          colorStrings: colorProps.colorStrings && {
            primaryColor: colorString,
            secondaryColor: void 0,
            tertiaryColor: void 0
          }
        };
      } catch (e) {
        console.error("Failed to calculate message color strings:", e);
        return colorProps;
      }
    },
    colorDMList(context) {
      const id = context?.user?.id ?? context?.channel?.id;
      const colorString = getCustomColorString(id, true);
      return colorString ?? "inherit";
    },
    colorIfServer(context) {
      const userId = context?.message?.author?.id;
      const colorString = context?.author?.colorString;
      if (context?.message?.channel_id === "1337" && userId === "313337") return colorString;
      if (context?.channel?.guild_id && !settings2.store.colorInServers) return colorString;
      const color = getCustomColorString(userId, true);
      return color ?? colorString ?? void 0;
    },
    colorInReplyingTo(a) {
      const { id } = a.reply.message.author;
      return getCustomColorString(id, true);
    }
  });

  // bridge-stub:@intrnl/xxhash64::Equicord/src/plugins/ircColors/index.ts
  var ircColors_default = stub("@intrnl/xxhash64");
  var hash = stub("@intrnl/xxhash64.hash");

  // bridge-stub:@components/index::Equicord/src/plugins/editUsers/index.tsx
  var editUsers_default = stub("@components/index");
  var ErrorBoundary = stub("@components/index.ErrorBoundary");
  var PencilIcon = stub("@components/index.PencilIcon");

  // bridge-stub:@api/PluginManager::Equicord/src/plugins/editUsers/data.ts
  var data_default = stub("@api/PluginManager");
  var isPluginEnabled3 = stub("@api/PluginManager.isPluginEnabled");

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
  var settings3 = definePluginSettings({}).withPrivateSettings();
  function getUserOverride(userId) {
    return userId ? settings3.plain.users?.[userId] ?? emptyOverride : emptyOverride;
  }
  function useUserOverride(userId) {
    try {
      settings3.use(["users"]);
      return getUserOverride(userId);
    } catch (error) {
      logger.error("Could not read user override", error);
      return emptyOverride;
    }
  }
  function saveUserOverride(userId, override) {
    var _a;
    const users = (_a = settings3.store).users ?? (_a.users = {});
    if (Object.values(override).some(Boolean)) {
      users[userId] = override;
    } else {
      delete users[userId];
    }
  }
  var hasFlag = (field, flag) => Boolean((field ?? 0) & flag);
  function getNameColor(userId, roleColor) {
    if (!isPluginEnabled3("EditUsers")) {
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
    settings3.use(["users"]);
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
  var Heading3 = stub("@components/Heading.Heading");

  // bridge-stub:@components/index::Equicord/src/plugins/editUsers/modal.tsx
  var modal_default2 = stub("@components/index");
  var Button = stub("@components/index.Button");
  var Divider = stub("@components/index.Divider");
  var ErrorBoundary2 = stub("@components/index.ErrorBoundary");
  var Flex = stub("@components/index.Flex");
  var FormSwitch = stub("@components/index.FormSwitch");
  var Paragraph = stub("@components/index.Paragraph");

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

  // bridge-shim:@webpack/common::Equicord/src/plugins/editUsers/modal.tsx
  var ColorPicker2 = stub("@webpack/common.ColorPicker");
  var DisplayProfileUtils = stub("@webpack/common.DisplayProfileUtils");
  var Modal2 = stub("@webpack/common.Modal");
  var TabBar = stub("@webpack/common.TabBar");

  // bridge-stub:@components/Heading::Equicord/src/plugins/editUsers/cosmetics.tsx
  var cosmetics_default = stub("@components/Heading");
  var Heading4 = stub("@components/Heading.Heading");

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
  var cl3 = classNameFactory("vc-editUsers-");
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
    return /* @__PURE__ */ __h("div", { className: cl3("cosmeticRow") }, src && /* @__PURE__ */ __h("img", { src, className: cl3("decorationPreview"), alt: "" }), /* @__PURE__ */ __h("div", { className: cl3("cosmeticLabel") }, /* @__PURE__ */ __h(Span, { size: "sm", weight: "medium" }, title), /* @__PURE__ */ __h(Paragraph2, { size: "sm", className: cl3("description") }, name || sku || "Discord default"), name && /* @__PURE__ */ __h(Paragraph2, { size: "xs", className: cl3("description") }, "SKU ", sku)), value && /* @__PURE__ */ __h(Button2, { variant: "secondary", disabled: busy, onClick: onReset }, "Reset"));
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
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h("section", { className: cl3("section") }, /* @__PURE__ */ __h(Heading4, null, "Cosmetic Overrides"), /* @__PURE__ */ __h(Card, { className: cl3("cosmeticList"), defaultPadding: false }, cosmeticTypes.map(({ key, label }) => /* @__PURE__ */ __h(
      OverrideRow,
      {
        key,
        title: label,
        value: cosmetics[key],
        src: key === "decoration" ? src : void 0,
        busy,
        onReset: () => onSelect(key, "")
      }
    )))), /* @__PURE__ */ __h("section", { className: cl3("section") }, /* @__PURE__ */ __h(Heading4, null, "Add From the Shop"), /* @__PURE__ */ __h(Paragraph2, { size: "sm", className: cl3("description") }, "Use Share on a shop item to copy its link, or enter its SKU ID."), /* @__PURE__ */ __h("div", { className: cl3("inputRow") }, /* @__PURE__ */ __h(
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
        className: cl3("shopButton"),
        variant: "secondary",
        disabled: busy,
        onClick: onOpenShop
      },
      "Save and Open Shop"
    )), /* @__PURE__ */ __h("section", { className: cl3("section") }, /* @__PURE__ */ __h(Heading4, null, "Copy From a User"), /* @__PURE__ */ __h(Paragraph2, { size: "sm", className: cl3("description") }, "Copy someone's cosmetics. Will prefer decorations from the currently selected server's profile if available."), /* @__PURE__ */ __h("div", { className: cl3("inputRow") }, /* @__PURE__ */ __h(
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
  var cl4 = classNameFactory("vc-editUsers-");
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
    return /* @__PURE__ */ __h("section", { className: cl4("section") }, /* @__PURE__ */ __h(Heading3, null, label), /* @__PURE__ */ __h("div", { className: cl4("colourRow") }, /* @__PURE__ */ __h("div", { className: cl4("colourPicker", disabled && "disabled") }, /* @__PURE__ */ __h(ErrorBoundary2, { noop: false }, /* @__PURE__ */ __h(
      ColorPicker2,
      {
        color,
        showEyeDropper: true,
        onChange: (next2) => {
          if (!disabled && next2 != null) {
            onChange(next2.toString(16).padStart(6, "0"));
          }
        }
      }
    ))), /* @__PURE__ */ __h(Paragraph, { size: "sm", className: cl4("colourValue", !value && "description") }, value ? `#${value.toUpperCase()}` : "Default"), /* @__PURE__ */ __h(Button, { variant: "secondary", disabled: disabled || !value, onClick: () => onChange("") }, "Reset Colour")));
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
    return /* @__PURE__ */ __h("section", { className: cl4("section") }, /* @__PURE__ */ __h(Heading3, null, kind === "avatar" ? "Avatar Image" : "Banner Image"), kind === "avatar" ? /* @__PURE__ */ __h("div", { className: cl4("avatarRow") }, src && /* @__PURE__ */ __h("img", { key: src, src, className: cl4("preview", "avatar"), alt: "avatar preview" }), buttons) : /* @__PURE__ */ __h(__Frag, null, src ? /* @__PURE__ */ __h("img", { key: src, src, className: cl4("preview", "banner"), alt: "banner preview" }) : fallbackColor ? /* @__PURE__ */ __h("div", { className: cl4("preview", "banner"), style: { backgroundColor: `#${fallbackColor}` } }) : null, buttons), /* @__PURE__ */ __h(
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
          return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h("section", { className: cl4("section") }, /* @__PURE__ */ __h(Heading3, null, "Display Name"), /* @__PURE__ */ __h(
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
          return /* @__PURE__ */ __h(__Frag, null, useDefault ? /* @__PURE__ */ __h("section", { className: cl4("section") }, /* @__PURE__ */ __h(Heading3, null, "Avatar Image"), /* @__PURE__ */ __h("div", { className: cl4("avatarRow") }, /* @__PURE__ */ __h(
            "img",
            {
              className: cl4("preview", "avatar"),
              src: IconUtils.getDefaultAvatarURL(user.id, user.discriminator),
              alt: "Default avatar preview"
            }
          ), /* @__PURE__ */ __h(Paragraph, { size: "sm", className: cl4("description") }, "Using Discord's default avatar."))) : /* @__PURE__ */ __h(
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
          return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h("section", { className: cl4("section") }, /* @__PURE__ */ __h(Heading3, null, "Pronouns"), /* @__PURE__ */ __h(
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
          )), /* @__PURE__ */ __h(Divider, null), /* @__PURE__ */ __h("section", { className: cl4("section") }, /* @__PURE__ */ __h(Heading3, null, "Message Tag"), /* @__PURE__ */ __h(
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
      Modal2,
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
            className: cl4("tabBar"),
            selectedItem: tab,
            onItemSelect: setTab
          },
          tabs.map(({ id, label }) => /* @__PURE__ */ __h(TabBar.Item, { id, key: id, className: cl4("tab") }, label))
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
      /* @__PURE__ */ __h("div", { className: cl4("modal") }, renderTab(), guildOption && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Divider, null), /* @__PURE__ */ __h("div", { className: cl4("switches") }, /* @__PURE__ */ __h(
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
    return /* @__PURE__ */ __h("div", { className: cl4("backup") }, /* @__PURE__ */ __h(Paragraph, null, "Back up local avatars and banners. Import replaces matching images by user ID."), /* @__PURE__ */ __h(Flex, null, /* @__PURE__ */ __h(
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
    settings3.use(["users"]);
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
    settings: settings3,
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
        settings3.use(["users"]);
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

  // vendor/Equicord/src/plugins/ircColors/index.ts
  function calculateNameColorForUser(id) {
    const { lightness, saturation, seed } = settings4.use(["lightness", "saturation", "seed"]);
    const idHash = useMemo2(() => id ? hash(id + seed) : null, [id, seed]);
    return idHash && `hsl(${idHash % 360n}, ${saturation}%, ${lightness}%)`;
  }
  var settings4 = definePluginSettings({
    lightness: {
      description: "Lightness, in %. Change if the colors are too light or too dark",
      type: OptionType.NUMBER,
      default: 70,
      min: 0,
      max: 100
    },
    saturation: {
      description: "Saturation, in %. Change if the colors are too vibrant or dull",
      type: OptionType.NUMBER,
      default: 100,
      min: 0,
      max: 100
    },
    seed: {
      description: "Changing this will shuffle everyone's username color to a new color",
      type: OptionType.STRING,
      default: ""
    },
    memberListColors: {
      description: "Replace role colors in the member list",
      restartNeeded: true,
      type: OptionType.BOOLEAN,
      default: true
    },
    applyColorOnlyToUsersWithoutColor: {
      description: "Apply colors only to users who don't have a predefined color",
      restartNeeded: false,
      type: OptionType.BOOLEAN,
      default: false
    },
    applyColorOnlyInDms: {
      displayName: "Apply Color Only In DMs",
      description: "Apply colors only in direct messages; do not apply colors in servers.",
      restartNeeded: false,
      type: OptionType.BOOLEAN,
      default: false
    }
  });
  var ircColors_default2 = utils_types_default({
    name: "IrcColors",
    description: "Makes username colors in chat unique, like in IRC clients",
    tags: ["Appearance", "Customisation"],
    authors: [Devs.Grzesiek11, Devs.jamesbt365],
    settings: settings4,
    patches: [
      {
        find: '="SYSTEM_TAG"',
        replacement: {
          // Override colorString with our custom color and disable gradients if applying the custom color.
          match: /(?<=colorString:\i,colorStrings:\i,colorRoleName:\i.*?}=)(\i),/,
          replace: "$self.wrapMessageColorProps($1, arguments[0]),"
        }
      },
      {
        find: "#{intl::GUILD_OWNER}),children:",
        replacement: {
          match: /(?<=roleName:\i,)colorString:/,
          replace: "colorString:$self.calculateNameColorForListContext(arguments[0]),originalColor:"
        },
        predicate: () => settings4.store.memberListColors
      }
    ],
    wrapMessageColorProps(colorProps, context) {
      try {
        const colorString = this.calculateNameColorForMessageContext(context);
        if (colorString === colorProps.colorString || colorProps[customColorOverride]) {
          return colorProps;
        }
        return {
          ...colorProps,
          colorString,
          colorStrings: colorProps.colorStrings && {
            primaryColor: colorString,
            secondaryColor: void 0,
            tertiaryColor: void 0
          }
        };
      } catch (e) {
        console.error("Failed to calculate message color strings:", e);
        return colorProps;
      }
    },
    calculateNameColorForMessageContext(context) {
      const userId = context?.message?.author?.id;
      const colorString = context?.author?.colorString;
      const color = calculateNameColorForUser(userId);
      if (Settings.plugins.CustomUserColors.enabled) {
        const customColor = getCustomColorString(userId, true);
        if (customColor) return customColor;
      }
      if (context?.message?.channel_id === "1337" && userId === "313337")
        return colorString;
      if (settings4.store.applyColorOnlyInDms && !context?.channel?.isPrivate()) {
        return colorString;
      }
      const dmColor = !settings4.store.applyColorOnlyToUsersWithoutColor || !colorString ? color : colorString;
      if (context?.channel?.isPrivate?.() && dmColor && userId) {
        const currentUserId = UserStore.getCurrentUser()?.id;
        if (currentUserId && userId !== currentUserId) {
          const currentUserColor = Number(hash(currentUserId) % 360n);
          const otherUserColor = Number(hash(userId) % 360n);
          const colorDiff = Math.min(Math.abs(currentUserColor - otherUserColor), 360 - Math.abs(currentUserColor - otherUserColor));
          if (colorDiff < 70) {
            const newColor = (otherUserColor + 180) % 360;
            return `hsl(${newColor}, 100%, ${settings4.store.lightness}%)`;
          }
        }
      }
      return dmColor;
    },
    calculateNameColorForListContext(context) {
      try {
        const id = context?.user?.id;
        const colorString = context?.colorString;
        const color = calculateNameColorForUser(id);
        if (Settings.plugins.CustomUserColors.enabled) {
          const customColor = getCustomColorString(id, true);
          if (customColor) return customColor;
        }
        if (settings4.store.applyColorOnlyInDms && context?.guildId !== void 0) {
          return colorString;
        }
        return !settings4.store.applyColorOnlyToUsersWithoutColor || !colorString ? color : colorString;
      } catch (e) {
        console.error("Failed to calculate name color for list context:", e);
      }
    }
  });

  // bridge-stub:@api/PluginManager::Equicord/src/plugins/mentionAvatars/index.tsx
  var mentionAvatars_default = stub("@api/PluginManager");
  var isPluginEnabled4 = stub("@api/PluginManager.isPluginEnabled");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/mentionAvatars/index.tsx
  var mentionAvatars_default2 = stub("@components/ErrorBoundary");

  // vendor/Equicord/src/plugins/mentionAvatars/index.tsx
  var settings5 = definePluginSettings({
    showAtSymbol: {
      type: OptionType.BOOLEAN,
      displayName: "Show @ Symbol",
      description: "Whether the the @ symbol should be displayed on user mentions",
      default: true
    }
  });
  function DefaultRoleIcon() {
    return /* @__PURE__ */ __h(
      "svg",
      {
        className: "vc-mentionAvatars-icon vc-mentionAvatars-role-icon",
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor"
      },
      /* @__PURE__ */ __h(
        "path",
        {
          d: "M14 8.00598C14 10.211 12.206 12.006 10 12.006C7.795 12.006 6 10.211 6 8.00598C6 5.80098 7.794 4.00598 10 4.00598C12.206 4.00598 14 5.80098 14 8.00598ZM2 19.006C2 15.473 5.29 13.006 10 13.006C14.711 13.006 18 15.473 18 19.006V20.006H2V19.006Z"
        }
      ),
      /* @__PURE__ */ __h(
        "path",
        {
          d: "M20.0001 20.006H22.0001V19.006C22.0001 16.4433 20.2697 14.4415 17.5213 13.5352C19.0621 14.9127 20.0001 16.8059 20.0001 19.006V20.006Z"
        }
      ),
      /* @__PURE__ */ __h(
        "path",
        {
          d: "M14.8834 11.9077C16.6657 11.5044 18.0001 9.9077 18.0001 8.00598C18.0001 5.96916 16.4693 4.28218 14.4971 4.0367C15.4322 5.09511 16.0001 6.48524 16.0001 8.00598C16.0001 9.44888 15.4889 10.7742 14.6378 11.8102C14.7203 11.8418 14.8022 11.8743 14.8834 11.9077Z"
        }
      )
    );
  }
  var mentionAvatars_default3 = utils_types_default({
    name: "MentionAvatars",
    description: "Shows user avatars and role icons inside mentions",
    tags: ["Appearance", "Customisation"],
    authors: [Devs.Ven, Devs.SerStars],
    patches: [
      {
        // HEY THOR UPDATE SHOW ME YOUR NAME IF THIS SHIT CHANGES TY :)
        find: ".USER_MENTION)",
        replacement: {
          match: /children:`@\$\{(\i\?\?\i)\}`(?<=\.useName\((\i)\).+?)/,
          replace: "children:$self.renderUsername({username:$1,user:$2,showMeYourNameMention:typeof showMeYourNameMention!=='undefined'?showMeYourNameMention:undefined})"
        }
      },
      {
        find: ".ROLE_MENTION)",
        replacement: {
          match: /children:\[\i&&.{0,100}className:\i.\i,background:!1,.{0,50}?,\i(?=\])/,
          replace: "$&,$self.renderRoleIcon(arguments[0])"
        }
      },
      {
        // show avatar in the chat input box
        find: '"text":"locked"',
        replacement: {
          match: /(?<=null==\i\?`<@\$\{(\i)\}>`:)`@\$\{(\i)\}`/,
          replace: "$self.renderInputMention({username:$2,userId:$1})"
        }
      }
    ],
    settings: settings5,
    renderUsername: mentionAvatars_default2.wrap(({ user, username, showMeYourNameMention }) => {
      const [isHovering, setIsHovering] = useState2(false);
      const avatarUrl = useUserAvatarURL(user, SelectedGuildStore.getGuildId(), 16, isHovering);
      const nameContent = isPluginEnabled4(showMeYourName_default5.name) && showMeYourNameMention ? showMeYourNameMention : /* @__PURE__ */ __h(__Frag, null, getUsernameString(username));
      return /* @__PURE__ */ __h(
        "span",
        {
          onMouseEnter: () => setIsHovering(true),
          onMouseLeave: () => setIsHovering(false),
          className: "vc-mentionAvatars-container"
        },
        user && /* @__PURE__ */ __h(
          "img",
          {
            src: avatarUrl,
            className: "vc-mentionAvatars-icon",
            style: { borderRadius: "50%" }
          }
        ),
        nameContent
      );
    }, { noop: true }),
    renderInputMention: mentionAvatars_default2.wrap(({ username, userId }) => {
      const user = UserStore.getUser(userId);
      if (!user) return getUsernameString(username);
      return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(
        "img",
        {
          src: user.getAvatarURL(SelectedGuildStore.getGuildId(), 16),
          className: "vc-mentionAvatars-icon",
          style: { borderRadius: "50%" }
        }
      ), getUsernameString(username));
    }, { noop: true }),
    renderRoleIcon: mentionAvatars_default2.wrap(({ roleId, guildId }) => {
      if (!roleId) return null;
      const role = GuildRoleStore.getRole(guildId, roleId);
      if (!role?.icon) return /* @__PURE__ */ __h(DefaultRoleIcon, null);
      return /* @__PURE__ */ __h(
        "img",
        {
          className: "vc-mentionAvatars-icon vc-mentionAvatars-role-icon",
          src: `${location.protocol}//${window.GLOBAL_ENV.CDN_HOST}/role-icons/${roleId}/${role.icon}.webp?size=24&quality=lossless`
        }
      );
    }, { noop: true })
  });
  function getUsernameString(username) {
    return settings5.store.showAtSymbol ? `@${username}` : username;
  }

  // shims/utils-discord.js
  var getCurrentChannel = () => state.channelId ? channelObj(state.channelId) : null;
  var getCurrentGuild = () => {
    want("guilds");
    const id = state.guildId;
    return id ? state.guilds.get(id) ?? { id } : void 0;
  };

  // bridge-shim:@webpack/common::Equicord/src/plugins/showMeYourName/index.tsx
  var AccessibilityStore = stub("@webpack/common.AccessibilityStore");
  var Modal3 = stub("@webpack/common.Modal");
  var UsernameUtils = stub("@webpack/common.UsernameUtils");

  // vendor/Equicord/src/plugins/showMeYourName/index.tsx
  var SMYNC = classNameFactory();
  var wrapEmojis = findByCodeLazy("lastIndex;return");
  var AutocompleteUtils = findByPropsLazy(
    "queryUsers",
    "queryGuildUsers",
    "queryChannelUsers"
  );
  var UserNameWithEffects = findComponentByCodeLazy(
    "UserNameWithEffects",
    "--custom-display-name-styles-prism-cycle"
  );
  var DisplayNameEffectDisplayTypes = findByPropsLazy("PLAIN", "STATIC", "ANIMATED");
  var DisplayNameEffects = findByPropsLazy("SOLID", "GRADIENT", "NEON", "TOON", "POP", "GLOW", "PRISM", "GUMMY");
  var DisplayNameFonts = findByPropsLazy("DEFAULT", "CHERRY_BOMB", "CHICLE", "MUSEO_MODERNO");
  var roleColorPattern = /^role((?:\+|-)\d{0,4})?$/iu;
  var symbolPattern = /^[\p{S}\p{P}]{1,3}$/iu;
  var templatePattern = /(?:\{(?:custom|friend|nick|display|user)(?:,\s*(?:custom|friend|nick|display|user))*\})/iu;
  var customNicknames = {};
  var toCSSCache = null;
  var toCSSProbe = null;
  function toCSS(color) {
    if (color == null) return null;
    if (typeof color === "number") return `#${color.toString(16).padStart(6, "0")}`;
    if (!color) return null;
    const cached = toCSSCache?.get(color);
    if (cached !== void 0) return cached ?? null;
    if (!toCSSProbe) return null;
    toCSSProbe.style.color = "";
    toCSSProbe.style.color = color;
    const result = toCSSProbe.style.color !== "" ? color : null;
    toCSSCache?.set(color, result);
    return result;
  }
  var convertToRGBCanvas = null;
  var convertToRGBCtx = null;
  var convertToRGBCache = null;
  function convertToRGB(color) {
    const cached = convertToRGBCache?.get(color);
    if (cached !== void 0) return cached ?? null;
    if (!convertToRGBCanvas || !convertToRGBCtx) return null;
    convertToRGBCtx.fillStyle = "#000000";
    convertToRGBCtx.clearRect(0, 0, 1, 1);
    convertToRGBCtx.fillStyle = color;
    convertToRGBCtx.fillRect(0, 0, 1, 1);
    const [r, g2, b] = convertToRGBCtx.getImageData(0, 0, 1, 1).data;
    const result = [r, g2, b];
    convertToRGBCache?.set(color, result);
    return result;
  }
  function adjustBrightness(color, percent) {
    const rgb = convertToRGB(color);
    if (!rgb) return color;
    let [r, g2, b] = rgb;
    r = Math.max(0, Math.min(255, r + Math.round(r * (percent / 100))));
    g2 = Math.max(0, Math.min(255, g2 + Math.round(g2 * (percent / 100))));
    b = Math.max(0, Math.min(255, b + Math.round(b * (percent / 100))));
    const hex = `#${(r << 16 | g2 << 8 | b).toString(16).padStart(6, "0")}`;
    if (hex === "#ffffff" || hex === "#000000") return color;
    return hex;
  }
  function validColor(color) {
    const trimmedColor = color.trim();
    if (!color) return true;
    if (trimmedColor.length !== color.length) return false;
    if (trimmedColor.toLowerCase() === "role") return true;
    if (color.toLowerCase().includes("role")) {
      const percentage = parseInt(roleColorPattern.exec(color)?.[1] || "");
      return !isNaN(percentage) && percentage <= 100 && percentage >= -100;
    }
    return !!toCSS(color);
  }
  function resolveColor(colorStrings, displayNameStyles, savedColor, canUseGradient, inGuild, ircColorsEnabled, shouldShowEffects) {
    const defaultColor = getComputedStyle(document.documentElement).getPropertyValue("--text-strong").trim() || null;
    if (!defaultColor) {
      return null;
    }
    savedColor = savedColor.trim() || defaultColor;
    const isRoleColor = savedColor.toLowerCase().includes("role");
    const forceDefault = !inGuild && !ircColorsEnabled && !displayNameStyles && isRoleColor && !shouldShowEffects;
    let gradient = null;
    let primaryColor = null;
    let secondaryColor = null;
    let tertiaryColor = null;
    let primaryAdjusted = null;
    let secondaryAdjusted = null;
    let tertiaryAdjusted = null;
    if (isRoleColor) {
      const percentage = roleColorPattern.exec(savedColor)?.[1] || "";
      if (percentage && isNaN(parseInt(percentage))) return null;
      primaryColor = forceDefault ? defaultColor : toCSS(colorStrings?.primaryColor) || !inGuild && toCSS(displayNameStyles?.colors?.[0]) || defaultColor;
      secondaryColor = forceDefault ? null : toCSS(colorStrings?.secondaryColor) || !inGuild && toCSS(displayNameStyles?.colors?.[1]) || null;
      tertiaryColor = forceDefault ? null : toCSS(colorStrings?.tertiaryColor) || !inGuild && toCSS(displayNameStyles?.colors?.[2]) || null;
      primaryAdjusted = percentage ? adjustBrightness(primaryColor, parseInt(percentage)) : primaryColor;
      secondaryAdjusted = secondaryColor && percentage ? adjustBrightness(secondaryColor, parseInt(percentage)) : secondaryColor;
      tertiaryAdjusted = tertiaryColor && percentage ? adjustBrightness(tertiaryColor, parseInt(percentage)) : tertiaryColor;
    } else {
      primaryColor = forceDefault ? defaultColor : toCSS(savedColor);
      primaryAdjusted = primaryColor;
    }
    gradient = !canUseGradient || !secondaryColor || forceDefault ? null : tertiaryColor ? "linear-gradient(to right,var(--custom-gradient-color-1),var(--custom-gradient-color-2),var(--custom-gradient-color-3),var(--custom-gradient-color-1))" : "linear-gradient(to right,var(--custom-gradient-color-1),var(--custom-gradient-color-2),var(--custom-gradient-color-1))";
    const baseNormalStyle = {
      "isolation": "isolate"
    };
    const baseGradientStyle = {
      "background-clip": "text",
      "background-size": "100px auto",
      "-webkit-text-fill-color": "transparent",
      "-webkit-background-clip": "text",
      "isolation": "isolate"
    };
    return {
      normal: {
        original: { ...baseNormalStyle, "color": primaryColor, "text-decoration-color": primaryColor, "-webkit-text-fill-color": primaryColor },
        adjusted: { ...baseNormalStyle, "color": primaryAdjusted, "text-decoration-color": primaryAdjusted, "-webkit-text-fill-color": primaryAdjusted }
      },
      gradient: gradient ? {
        animated: {
          ...baseGradientStyle,
          "color": primaryColor,
          "text-decoration-color": primaryColor,
          "--custom-gradient-color-1": primaryColor,
          "--custom-gradient-color-2": secondaryColor || primaryColor,
          "--custom-gradient-color-3": tertiaryColor || primaryColor,
          "background-image": gradient,
          "animation": "smyn-animation var(--smyn-gradient-duration) linear infinite"
        },
        static: {
          original: {
            ...baseGradientStyle,
            "color": primaryColor,
            "text-decoration-color": primaryColor,
            "--custom-gradient-color-1": primaryColor,
            "--custom-gradient-color-2": secondaryColor || primaryColor,
            "--custom-gradient-color-3": tertiaryColor || primaryColor,
            "background-image": gradient
          },
          adjusted: {
            ...baseGradientStyle,
            "color": primaryAdjusted,
            "text-decoration-color": primaryAdjusted,
            "--custom-gradient-color-1": primaryAdjusted,
            "--custom-gradient-color-2": secondaryAdjusted || primaryAdjusted,
            "--custom-gradient-color-3": tertiaryAdjusted || primaryAdjusted,
            "background-image": gradient
          }
        }
      } : null
    };
  }
  function splitTemplate(template) {
    const items = template.trim().split(/(?<!,\s*)\s+/);
    return items;
  }
  function parseTemplateItem(entry) {
    const [prefix, suffix] = entry.split(templatePattern);
    const names = entry.replace(prefix, "").replace(suffix, "").trim().replaceAll(/{|}/g, "").split(/,\s*/);
    return {
      prefix: prefix ? prefix.trim() : "",
      suffix: suffix ? suffix.trim() : "",
      targetProcessedNames: names.map((name) => name.trim()).filter((name) => name.length > 0)
    };
  }
  function validTemplate(value) {
    const items = splitTemplate(value);
    if (items.length > 4 || !items.length) {
      return false;
    }
    const invalidOptions = items.some((item) => {
      const { prefix, suffix, targetProcessedNames } = parseTemplateItem(item);
      return prefix.length > 3 || suffix.length > 3 || !!prefix && !symbolPattern.test(prefix) || !!suffix && !symbolPattern.test(suffix) || targetProcessedNames.length > 5 || targetProcessedNames.some((name) => !["custom", "friend", "nick", "display", "user"].includes(name.trim()));
    });
    if (invalidOptions) {
      return false;
    }
    return true;
  }
  function getProcessedNames(author, truncateAllNamesWithStreamerMode, discriminators, inGuild, friendNameOnlyInDirectMessages, customNameOnlyInDirectMessages) {
    let discriminator = null;
    if (discriminators) {
      const userAuthor = author;
      if (userAuthor?.bot && !isNaN(userAuthor?.discriminator) && Number(userAuthor?.discriminator) !== 0) {
        discriminator = userAuthor.discriminator;
        if (!!userAuthor) {
          userAuthor.globalName = userAuthor.username;
        }
      }
    }
    const username = !author?.username ? null : StreamerModeStore.enabled ? author.username[0] + "..." : author.username + (discriminator ? `#${discriminator}` : "");
    const display = !author?.globalName ? null : StreamerModeStore.enabled && (truncateAllNamesWithStreamerMode || author.globalName.toLowerCase() === author.username.toLowerCase()) ? author.globalName[0] + "..." : author.globalName;
    const nick = !author?.nick ? null : StreamerModeStore.enabled && (truncateAllNamesWithStreamerMode || author.nick.toLowerCase() === author.username.toLowerCase()) ? author.nick[0] + "..." : author.nick;
    const friendName = author && !(inGuild && friendNameOnlyInDirectMessages) ? RelationshipStore.getNickname(author.id) || null : null;
    const friend = !friendName ? null : StreamerModeStore.enabled && (truncateAllNamesWithStreamerMode || friendName.toLowerCase() === author.username.toLowerCase()) ? friendName[0] + "..." : friendName;
    const customName = author && !(inGuild && customNameOnlyInDirectMessages) ? customNicknames[author.id] || null : null;
    const custom = !customName ? null : StreamerModeStore.enabled && (truncateAllNamesWithStreamerMode || customName.toLowerCase() === author.username.toLowerCase()) ? customName[0] + "..." : customName;
    return { username, display, nick, friend, custom };
  }
  function wrapFilterResults(options) {
    return options.map((item) => {
      const name = getTypingMemberListProfilesReactionsVoiceNameText({ user: UserStore.getUser(item.id), guildId: getCurrentGuild()?.id, type: "searchAutocompleteDropdown" });
      item.label = name ?? item.label;
      return item;
    });
  }
  function addCustomNameResults(results, { currentToken, maxResults = 10, searchContext }) {
    const query = currentToken?.getFullMatch()?.trim();
    if (!query) return results;
    const candidates = new Map(
      results.map(({ user }) => [user.id, user])
    );
    let hasCustomCandidates = false;
    for (const userId in customNicknames) {
      if (!matchableCustomName(userId)) continue;
      if (!GuildMemberStore.getMember(searchContext.guildId, userId)) continue;
      const user = UserStore.getUser(userId);
      if (!user || user.isNonUserBot()) continue;
      candidates.set(userId, user);
      hasCustomCandidates = true;
    }
    if (!hasCustomCandidates) return results;
    const ranked = AutocompleteUtils.queryUsers({
      query,
      users: [...candidates.values()],
      limit: maxResults
    });
    const rerankedResults = [];
    for (const { record: user } of ranked) {
      const text = UsernameUtils.getUserTag(user);
      if (text != null) rerankedResults.push({ text, user });
    }
    const rerankedIds = new Set(
      rerankedResults.map(({ user }) => user.id)
    );
    return [
      ...rerankedResults,
      ...results.filter(({ user }) => !rerankedIds.has(user.id))
    ].slice(0, maxResults);
  }
  function getTypingMemberListProfilesReactionsVoiceName(props) {
    const { user, type } = props;
    const guildId = props.guildId || props.tags?.props?.displayProfile?.guildId || null;
    const member = guildId && user ? GuildMemberStore.getMember(guildId, user.id) : null;
    const author = user && member ? { ...user, ...member } : user || member || null;
    const shouldHookless = ["typingIndicator", "reactionsTooltip", "profilesTooltip", "searchAutocompleteDropdown"].includes(type);
    return renderUsername(author, null, null, type, "", shouldHookless, !!guildId, void 0, void 0, props.isHovered);
  }
  function getTypingMemberListProfilesReactionsVoiceNameText(props) {
    return getTypingMemberListProfilesReactionsVoiceName(props)[2];
  }
  function getTypingMemberListProfilesReactionsVoiceNameElement(props) {
    return getTypingMemberListProfilesReactionsVoiceName(props)[1];
  }
  function matchableCustomName(userId) {
    const custom = customNicknames[userId];
    if (!custom || settings6.store.customNameOnlyInDirectMessages && getCurrentChannel()?.guild_id) return "";
    return custom.toLocaleLowerCase();
  }
  function getActiveNowNameElement({ user, guildId, isHovered }) {
    const name = getTypingMemberListProfilesReactionsVoiceNameText({ user, guildId, type: "membersList" });
    if (!name) return null;
    const displayNameStyles = AccessibilityStore.displayNameStylesEnabled && user?.displayNameStyles || null;
    return displayNameStyles ? /* @__PURE__ */ __h(
      DisplayNameEffectName,
      {
        name,
        styles: displayNameStyles,
        animate: shouldAnimateNameEffects(isHovered, settings6.store.styleActiveNow),
        showStaticEffect: settings6.store.styleActiveNow
      }
    ) : name;
  }
  function getMessageName(props) {
    const { hideDefaultAtSign, replies } = settings6.use(["hideDefaultAtSign", "replies"]);
    const { message, userOverride, isRepliedMessage, withMentionPrefix } = props;
    const isWebhook = !!message?.webhookId && !message?.interaction;
    const channel = message ? ChannelStore.getChannel(message.channel_id) || null : null;
    const target = userOverride || message?.author;
    const user = isWebhook ? target : target ? UserStore.getUser(target.id) : null;
    const member = isWebhook ? null : target && channel ? GuildMemberStore.getMember(channel.guild_id, target.id) : null;
    const author = user && member ? { ...user, ...member } : user || member || null;
    const mentionSymbol = hideDefaultAtSign && (!isRepliedMessage || replies) ? "" : withMentionPrefix ? "@" : "";
    return renderUsername(author, channel?.id || null, message?.id || null, isRepliedMessage ? "replies" : "messages", mentionSymbol, false, !!channel?.guild_id, props.colorString, props.colorStrings);
  }
  function getMessageNameElement(props) {
    return getMessageName(props)[1];
  }
  function getMessageNameText(props) {
    return getMessageName(props)[0];
  }
  function getMentionNameElement(props) {
    const { hideDefaultAtSign, mentions } = settings6.use(["hideDefaultAtSign", "mentions"]);
    const { channelId, userId, props: nestedProps } = props;
    const channel = channelId ? ChannelStore.getChannel(channelId) || null : null;
    const user = UserStore.getUser(userId);
    const member = channel ? GuildMemberStore.getMember(channel.guild_id, userId) : null;
    const author = user && member ? { ...user, ...member } : user || member || null;
    const mentionSymbol = hideDefaultAtSign && mentions ? "" : "@";
    let colorString = void 0;
    let colorStrings = void 0;
    if (isPluginEnabled2(ircColors_default2.name)) {
      const color = ircColors_default2.calculateNameColorForMessageContext({ message: { author }, author, channel });
      if (color) {
        colorString = color;
        colorStrings = { primaryColor: color, secondaryColor: null, tertiaryColor: null };
      }
    }
    return renderUsername(author, channelId || null, nestedProps?.messageId || null, "mentions", mentionSymbol, false, !!channel?.guild_id, colorString, colorStrings)[1];
  }
  function getDisplayNameStyles(styles, ignoreFont) {
    return ignoreFont ? { ...styles, fontId: DisplayNameFonts.DEFAULT } : styles;
  }
  function getDisplayNameEffectDisplayType(isHovered, showStaticEffect = true) {
    if (shouldAnimateNameEffects(isHovered, showStaticEffect)) return DisplayNameEffectDisplayTypes.ANIMATED;
    return showStaticEffect ? DisplayNameEffectDisplayTypes.STATIC : DisplayNameEffectDisplayTypes.PLAIN;
  }
  function shouldAnimateNameEffects(isHovered, isEffectVisible = true) {
    return isHovered || isEffectVisible && settings6.store.alwaysAnimateEffects;
  }
  function isNativeGradientGlowActive(styles, animate) {
    return AccessibilityStore.displayNameStylesEnabled && animate && styles?.effectId === DisplayNameEffects.GRADIENT && settings6.store.gradientGlow && !AccessibilityStore.useReducedMotion;
  }
  function getNativeGradientGlowOverflowClassName(styles, effectDisplayType, className) {
    return SMYNC(className, {
      "smyn-native-gradient-glow-overflow": isNativeGradientGlowActive(
        styles,
        effectDisplayType === DisplayNameEffectDisplayTypes.ANIMATED
      )
    });
  }
  function getDisplayNameEffectClassName(styles, effectDisplayType) {
    const useGradientAnimationOverride = needsGradientAnimationOverride(styles) && effectDisplayType === DisplayNameEffectDisplayTypes.ANIMATED && !AccessibilityStore.useReducedMotion;
    const nativeGradientGlowActive = isNativeGradientGlowActive(
      styles,
      effectDisplayType === DisplayNameEffectDisplayTypes.ANIMATED
    );
    return [
      "smyn-native-effect",
      useGradientAnimationOverride && "smyn-native-gradient-animated",
      styles?.effectId === DisplayNameEffects.GRADIENT && settings6.store.gradientGlow && "smyn-native-gradient-glow",
      nativeGradientGlowActive && "smyn-native-gradient-glow-active",
      styles?.effectId === DisplayNameEffects.POP && "smyn-native-pop",
      styles?.effectId === DisplayNameEffects.GUMMY && "smyn-native-gummy",
      styles?.effectId === DisplayNameEffects.GUMMY && effectDisplayType === DisplayNameEffectDisplayTypes.ANIMATED && !AccessibilityStore.useReducedMotion && "smyn-native-gummy-animated"
    ].filter(Boolean).join(" ");
  }
  var DisplayNameEffectName = showMeYourName_default3.wrap(function DisplayNameEffectName2({ name, styles, animate, ignoreFont = false, showStaticEffect = true, useMessageLayout = false }) {
    const effectDisplayType = animate ? DisplayNameEffectDisplayTypes.ANIMATED : showStaticEffect ? DisplayNameEffectDisplayTypes.STATIC : DisplayNameEffectDisplayTypes.PLAIN;
    return /* @__PURE__ */ __h(
      UserNameWithEffects,
      {
        userName: name,
        displayNameStyles: getDisplayNameStyles(styles, ignoreFont),
        effectDisplayType,
        textClassName: SMYNC(getDisplayNameEffectClassName(styles, effectDisplayType), {
          "smyn-native-message-effect": useMessageLayout
        }),
        loop: true
      }
    );
  }, { noop: true });
  function needsGradientAnimationOverride(styles) {
    return styles?.effectId === DisplayNameEffects.GRADIENT || styles?.effectId === DisplayNameEffects.GLOW;
  }
  function getSecondaryNameStyle(style, useNativeEffect, ignoreEffects, animateGradient, showGradientGlow) {
    if (!style) return {};
    if (useNativeEffect) {
      if (!showGradientGlow || !style.gradient) return {};
      return animateGradient ? style.gradient.animated : style.gradient.static.original;
    }
    if (ignoreEffects) return style.normal.adjusted;
    if (animateGradient && style.gradient) return style.gradient.animated;
    return style.gradient?.static.original ?? style.normal.adjusted;
  }
  function renderUsername(author, channelId, messageId, type, mentionSymbol, hookless, inGuild, colorString, colorStrings, isHoveredOverride) {
    const isMessage = type === "messages";
    const isReply = type === "replies";
    const isMention = type === "mentions";
    const isTyping = type === "typingIndicator";
    const isMember = type === "membersList";
    const isAutocomplete = ["searchAutocomplete", "searchAutocompleteDropdown"].includes(type);
    const isProfile = type === "profilesPopout";
    const isReactionsPopout = type === "reactionsPopout";
    const isReactionsTooltip = type === "reactionsTooltip";
    const isReaction = isReactionsTooltip || isReactionsPopout;
    const isVoice = type === "voiceChannel";
    const config = hookless ? settings6.store : settings6.use(["messages", "replies", "mentions", "typingIndicator", "memberList", "searchAutocomplete", "styleDirectMessagesList", "styleDirectMessagesMessages", "styleFriendsList", "styleActiveNow", "profilePopout", "reactions", "voiceChannels", "friendNameOnlyInDirectMessages", "customNameOnlyInDirectMessages", "discriminators", "hideDefaultAtSign", "truncateAllNamesWithStreamerMode", "removeDuplicates", "ignoreEffects", "ignoreFonts", "animateEffects", "alwaysAnimateEffects", "gradientGlow", "includedNames", "customNameColor", "friendNameColor", "nicknameColor", "displayNameColor", "usernameColor", "nameSeparator", "triggerNameRerender"]);
    const { messages, replies, mentions, typingIndicator, memberList, searchAutocomplete, styleDirectMessagesMessages, profilePopout, reactions, voiceChannels, friendNameOnlyInDirectMessages, customNameOnlyInDirectMessages, discriminators, truncateAllNamesWithStreamerMode, removeDuplicates, ignoreEffects, ignoreFonts, animateEffects, includedNames, customNameColor, friendNameColor, nicknameColor, displayNameColor, usernameColor, nameSeparator } = config;
    const channel = channelId ? ChannelStore.getChannel(channelId) || null : null;
    const message = channelId && messageId ? MessageStore.getMessage(channelId, messageId) : null;
    const groupId = message?.showMeYourNameGroupId || null;
    const showStaticDisplayNameEffect = !isMessage || !(channel?.isDM() || channel?.isGroupDM()) || styleDirectMessagesMessages;
    const isHovered = isHoveredOverride ?? (isMessage || isMention ? Boolean(messageId && hoveringMessageMap.has(messageId) || groupId && hoveringMessageMap.has(groupId)) : isReply ? Boolean(messageId && hoveringRepliesMap.has(messageId) || groupId && hoveringRepliesMap.has(groupId)) : false);
    const shouldShowHoverEffects = shouldAnimateNameEffects(isHovered, showStaticDisplayNameEffect);
    const shouldShowDisplayNameStyle = showStaticDisplayNameEffect || shouldShowHoverEffects;
    if (colorString && !colorStrings) {
      colorStrings = {
        primaryColor: colorString,
        secondaryColor: null,
        tertiaryColor: null
      };
    }
    const ircColorsEnabled = isPluginEnabled2(ircColors_default2.name);
    const authorColorStrings = colorStrings || author?.colorStrings || null;
    const authorDisplayNameStyles = !inGuild && !ircColorsEnabled && AccessibilityStore.displayNameStylesEnabled && author?.displayNameStyles || null;
    const shouldShowDisplayNameEffect = !!authorDisplayNameStyles;
    const usesGradientAnimationOverride = needsGradientAnimationOverride(authorDisplayNameStyles);
    const canUseGradient = author?.guildId ? (GuildStore.getGuild(author.guildId) ?? {}).premiumFeatures?.features.includes("ENHANCED_ROLE_COLORS") : !inGuild;
    const useTopRoleStyle = isMention || isReactionsPopout || channel?.isDM() || channel?.isGroupDM();
    const topRoleStyle = author ? resolveColor(authorColorStrings, authorDisplayNameStyles, "Role", canUseGradient, inGuild, ircColorsEnabled, shouldShowHoverEffects) : null;
    const hasGradient = !!topRoleStyle?.gradient && Object.keys(topRoleStyle.gradient).length > 0;
    const textMutedValue = getComputedStyle(document.documentElement)?.getPropertyValue("--text-muted")?.trim() || "#72767d";
    const options = splitTemplate(includedNames);
    const resolvedUsernameColor = author ? resolveColor(authorColorStrings, authorDisplayNameStyles, usernameColor.trim(), canUseGradient, inGuild, ircColorsEnabled, shouldShowHoverEffects) : null;
    const resolvedDisplayNameColor = author ? resolveColor(authorColorStrings, authorDisplayNameStyles, displayNameColor.trim(), canUseGradient, inGuild, ircColorsEnabled, shouldShowHoverEffects) : null;
    const resolvedNicknameColor = author ? resolveColor(authorColorStrings, authorDisplayNameStyles, nicknameColor.trim(), canUseGradient, inGuild, ircColorsEnabled, shouldShowHoverEffects) : null;
    const resolvedFriendNameColor = author ? resolveColor(authorColorStrings, authorDisplayNameStyles, friendNameColor.trim(), canUseGradient, inGuild, ircColorsEnabled, shouldShowHoverEffects) : null;
    const resolvedCustomNameColor = author ? resolveColor(authorColorStrings, authorDisplayNameStyles, customNameColor.trim(), canUseGradient, inGuild, ircColorsEnabled, shouldShowHoverEffects) : null;
    const affixColor = { color: textMutedValue, "-webkit-text-fill-color": textMutedValue, isolation: "isolate", "white-space": "pre", "font-family": "var(--font-primary)", "letter-spacing": "normal" };
    const { username, display, nick, friend, custom } = getProcessedNames(author, truncateAllNamesWithStreamerMode, discriminators, inGuild, friendNameOnlyInDirectMessages, customNameOnlyInDirectMessages);
    const names = {
      user: [username, resolvedUsernameColor],
      display: [display, resolvedDisplayNameColor],
      nick: [nick, resolvedNicknameColor],
      friend: [friend, resolvedFriendNameColor],
      custom: [custom, resolvedCustomNameColor]
    };
    const outputs = [];
    for (const option of options) {
      const { prefix, suffix, targetProcessedNames } = parseTemplateItem(option);
      let chosenName = null;
      let chosenStyle = null;
      let chosenType = "";
      for (const name of targetProcessedNames) {
        if (!names[name]) {
          continue;
        }
        chosenName = names[name][0];
        chosenStyle = names[name][1];
        chosenType = name;
        if (chosenName) {
          break;
        }
      }
      if (!chosenName) {
        continue;
      }
      outputs.push({
        prefix: prefix || "",
        name: chosenName,
        wrapped: chosenName,
        type: chosenType,
        suffix: suffix || "",
        style: chosenStyle
      });
    }
    if (!outputs.length) {
      outputs.push({
        prefix: "",
        name: username || "Unknown",
        wrapped: username || "Unknown",
        suffix: "",
        style: resolvedUsernameColor
      });
    }
    let first = outputs.shift();
    let second = outputs.shift();
    let third = outputs.shift();
    let fourth = outputs.shift();
    let fifth = outputs.shift();
    const firstValueWrapped = hookless ? first.name || "" : wrapEmojis(first.name || "");
    const secondValueWrapped = hookless ? (second ?? {}).name || "" : wrapEmojis((second ?? {}).name || "");
    const thirdValueWrapped = hookless ? (third ?? {}).name || "" : wrapEmojis((third ?? {}).name || "");
    const fourthValueWrapped = hookless ? (fourth ?? {}).name || "" : wrapEmojis((fourth ?? {}).name || "");
    const fifthValueWrapped = hookless ? (fifth ?? {}).name || "" : wrapEmojis((fifth ?? {}).name || "");
    first.wrapped = firstValueWrapped;
    second && (second.wrapped = secondValueWrapped);
    third && (third.wrapped = thirdValueWrapped);
    fourth && (fourth.wrapped = fourthValueWrapped);
    fifth && (fifth.wrapped = fifthValueWrapped);
    if (isMessage && !messages) {
      return [null, null, null];
    } else if (isReply && !replies) {
      return [null, null, null];
    } else if (isMention && !mentions) {
      return [null, null, null];
    } else if (isTyping && !typingIndicator) {
      return [null, null, null];
    } else if (isMember && !memberList) {
      return [null, null, null];
    } else if (isAutocomplete && !searchAutocomplete) {
      return [null, null, null];
    } else if (isProfile && !profilePopout) {
      return [null, null, null];
    } else if (isReaction && !reactions) {
      return [null, null, null];
    } else if (isVoice && !voiceChannels) {
      return [null, null, null];
    } else if (!author || !username) {
      return [null, null, null];
    }
    const prioritizeUsername = new Set([first, second, third, fourth, fifth].filter(Boolean).map((pos) => pos.name.toLowerCase())).size > 1;
    if (removeDuplicates) {
      fifth && fourth && fifth.name.toLowerCase() === fourth.name.toLowerCase() ? fifth.type === "user" && prioritizeUsername ? fourth = null : fifth = null : null;
      fifth && third && fifth.name.toLowerCase() === third.name.toLowerCase() ? fifth.type === "user" && prioritizeUsername ? third = null : fifth = null : null;
      fifth && second && fifth.name.toLowerCase() === second.name.toLowerCase() ? fifth.type === "user" && prioritizeUsername ? second = null : fifth = null : null;
      fifth && first && fifth.name.toLowerCase() === first.name.toLowerCase() ? fifth.type === "user" && prioritizeUsername ? first = null : fifth = null : null;
      fourth && third && fourth.name.toLowerCase() === third.name.toLowerCase() ? fourth.type === "user" && prioritizeUsername ? third = null : fourth = null : null;
      fourth && second && fourth.name.toLowerCase() === second.name.toLowerCase() ? fourth.type === "user" && prioritizeUsername ? second = null : fourth = null : null;
      fourth && first && fourth.name.toLowerCase() === first.name.toLowerCase() ? fourth.type === "user" && prioritizeUsername ? first = null : fourth = null : null;
      third && second && third.name.toLowerCase() === second.name.toLowerCase() ? third.type === "user" && prioritizeUsername ? second = null : third = null : null;
      third && first && third.name.toLowerCase() === first.name.toLowerCase() ? third.type === "user" && prioritizeUsername ? first = null : third = null : null;
      second && first && second.name.toLowerCase() === first.name.toLowerCase() ? second.type === "user" && prioritizeUsername ? first = null : second = null : null;
    }
    const remainingNames = [first, second, third, fourth, fifth].filter(Boolean);
    first = remainingNames.shift();
    second = remainingNames.shift();
    third = remainingNames.shift();
    fourth = remainingNames.shift();
    fifth = remainingNames.shift();
    const shouldShowGradientGlow = shouldShowHoverEffects && hasGradient && (!authorDisplayNameStyles || usesGradientAnimationOverride && authorDisplayNameStyles.effectId !== DisplayNameEffects.GRADIENT);
    const shouldAnimatePrimaryGradient = shouldShowGradientGlow && !AccessibilityStore.useReducedMotion;
    const shouldAnimateSecondaryEffects = shouldShowHoverEffects && animateEffects && !ignoreEffects;
    const shouldShowSecondaryDisplayNameEffect = shouldShowDisplayNameEffect && !ignoreEffects;
    const nativeGradientGlowActive = isNativeGradientGlowActive(authorDisplayNameStyles, shouldShowHoverEffects);
    const firstDataText = mentionSymbol + first.name;
    const secondDataText = second && shouldAnimateSecondaryEffects ? second.name : "";
    const thirdDataText = third && shouldAnimateSecondaryEffects ? third.name : "";
    const fourthDataText = fourth && shouldAnimateSecondaryEffects ? fourth.name : "";
    const fifthDataText = fifth && shouldAnimateSecondaryEffects ? fifth.name : "";
    const allDataText = [firstDataText, secondDataText, thirdDataText, fourthDataText, fifthDataText].filter(Boolean).join(nameSeparator).trim();
    const hoveringClass = shouldShowHoverEffects ? " smyn-gradient-hovered" : "";
    const gradientClasses = useTopRoleStyle ? "smyn-gradient smyn-gradient-inherit-bg" + hoveringClass : "smyn-gradient smyn-gradient-unset-bg" + hoveringClass;
    const firstGroupClasses = "smyn-name-group smyn-first-name-group";
    const secondGroupClasses = "smyn-name-group smyn-second-name-group";
    const thirdGroupClasses = "smyn-name-group smyn-third-name-group";
    const fourthGroupClasses = "smyn-name-group smyn-fourth-name-group";
    const fifthGroupClasses = "smyn-name-group smyn-fifth-name-group";
    const firstNameClasses = "smyn-name smyn-first-name";
    const secondNameClasses = "smyn-name smyn-second-name";
    const thirdNameClasses = "smyn-name smyn-third-name";
    const fourthNameClasses = "smyn-name smyn-fourth-name";
    const fifthNameClasses = "smyn-name smyn-fifth-name";
    const prefixClasses = "smyn-affix smyn-prefix";
    const suffixClasses = "smyn-affix smyn-suffix";
    const animationDuration = Math.max(1, 1.5 * (first.name.length / 12));
    const topLevelStyle = {
      // Allows names to wrap in reaction popouts.
      ...isReactionsPopout ? { display: "flex", flexWrap: "wrap", lineHeight: "1.1em", fontSize: "0.9em" } : {},
      "--smyn-gradient-duration": `${animationDuration}s`,
      "--smyn-underline-color": topRoleStyle?.normal.original?.["text-decoration-color"]
    };
    const nameElement = /* @__PURE__ */ __h(
      "span",
      {
        style: {
          ...topLevelStyle,
          ...shouldShowDisplayNameEffect ? {} : topRoleStyle?.normal.original || {}
        },
        className: SMYNC("smyn-container", { "smyn-native-gradient-glow-overflow": nativeGradientGlowActive })
      },
      mentionSymbol && /* @__PURE__ */ __h("span", null, mentionSymbol),
      /* @__PURE__ */ __h(
        "span",
        {
          className: SMYNC(firstGroupClasses, { [gradientClasses]: shouldShowGradientGlow }),
          "data-text": shouldShowGradientGlow ? firstDataText : void 0,
          style: shouldShowGradientGlow && useTopRoleStyle && topRoleStyle?.gradient ? shouldAnimatePrimaryGradient ? topRoleStyle.gradient.animated : topRoleStyle.gradient.static.original : void 0
        },
        /* @__PURE__ */ __h(
          "span",
          {
            className: SMYNC(firstNameClasses),
            style: shouldShowDisplayNameEffect ? void 0 : topRoleStyle ? shouldAnimatePrimaryGradient && topRoleStyle.gradient ? topRoleStyle.gradient.animated : topRoleStyle.gradient ? topRoleStyle.gradient.static.original : topRoleStyle.normal.original : void 0
          },
          shouldShowDisplayNameEffect && authorDisplayNameStyles ? /* @__PURE__ */ __h(
            DisplayNameEffectName,
            {
              name: first.name,
              styles: authorDisplayNameStyles,
              animate: shouldShowHoverEffects,
              showStaticEffect: showStaticDisplayNameEffect,
              useMessageLayout: isMessage
            }
          ) : first.wrapped
        )
      ),
      [
        { name: second, dataText: secondDataText, groupClass: secondGroupClasses, nameClass: secondNameClasses, position: "second" },
        { name: third, dataText: thirdDataText, groupClass: thirdGroupClasses, nameClass: thirdNameClasses, position: "third" },
        { name: fourth, dataText: fourthDataText, groupClass: fourthGroupClasses, nameClass: fourthNameClasses, position: "fourth" },
        { name: fifth, dataText: fifthDataText, groupClass: fifthGroupClasses, nameClass: fifthNameClasses, position: "fifth" }
      ].map(({ name, dataText, groupClass, nameClass, position }) => name && /* @__PURE__ */ __h(
        "span",
        {
          key: position,
          className: SMYNC(groupClass)
        },
        /* @__PURE__ */ __h("span", { style: affixColor, className: prefixClasses }, /* @__PURE__ */ __h("span", null, nameSeparator), name.prefix),
        /* @__PURE__ */ __h(
          "span",
          {
            className: SMYNC(nameClass, {
              [gradientClasses]: shouldShowGradientGlow && shouldAnimateSecondaryEffects
            }),
            "data-text": shouldShowGradientGlow && dataText ? dataText : void 0,
            style: {
              ...ignoreFonts ? { fontFamily: "var(--font-primary)", letterSpacing: "normal" } : {},
              ...getSecondaryNameStyle(
                shouldShowDisplayNameStyle ? name.style : null,
                shouldShowSecondaryDisplayNameEffect,
                ignoreEffects,
                shouldAnimatePrimaryGradient && shouldAnimateSecondaryEffects,
                shouldShowGradientGlow && shouldAnimateSecondaryEffects
              )
            }
          },
          shouldShowSecondaryDisplayNameEffect && authorDisplayNameStyles ? /* @__PURE__ */ __h(
            DisplayNameEffectName,
            {
              name: name.name,
              styles: authorDisplayNameStyles,
              animate: shouldAnimateSecondaryEffects,
              ignoreFont: ignoreFonts,
              showStaticEffect: showStaticDisplayNameEffect,
              useMessageLayout: isMessage
            }
          ) : name.wrapped
        ),
        /* @__PURE__ */ __h("span", { style: affixColor, className: suffixClasses }, name.suffix)
      ))
    );
    return [allDataText, nameElement, first.name];
  }
  var hoveringMessageMap = /* @__PURE__ */ new Map();
  var hoveringRepliesMap = /* @__PURE__ */ new Map();
  var hoverNameRerenderQueued = false;
  function handleHoveringMessage(message, isHovered) {
    const messageId = message?.id;
    const repliedId = message?.messageReference?.message_id;
    const groupId = message?.showMeYourNameGroupId ?? "";
    useEffect2(() => {
      if (!message || !isHovered) return;
      addHoveringMessage(messageId);
      addHoveringMessage(groupId);
      addHoveringReply(repliedId);
      return () => {
        removeHoveringMessage(messageId);
        removeHoveringMessage(groupId);
        removeHoveringReply(repliedId);
      };
    }, [messageId, repliedId, groupId, isHovered]);
  }
  function addHoveringMessage(id) {
    if (!id) return;
    const currentCount = hoveringMessageMap.get(id) || 0;
    hoveringMessageMap.set(id, currentCount + 1);
    if (currentCount === 0) {
      queueHoverNameRerender();
    }
  }
  function removeHoveringMessage(id) {
    if (!id) return;
    const currentCount = hoveringMessageMap.get(id) || 0;
    if (currentCount <= 1) {
      hoveringMessageMap.delete(id);
      queueHoverNameRerender();
    } else {
      hoveringMessageMap.set(id, currentCount - 1);
    }
  }
  function addHoveringReply(id) {
    if (!id) return;
    const currentCount = hoveringRepliesMap.get(id) || 0;
    hoveringRepliesMap.set(id, currentCount + 1);
    if (currentCount === 0) {
      queueHoverNameRerender();
    }
  }
  function removeHoveringReply(id) {
    if (!id) return;
    const currentCount = hoveringRepliesMap.get(id) || 0;
    if (currentCount <= 1) {
      hoveringRepliesMap.delete(id);
      queueHoverNameRerender();
    } else {
      hoveringRepliesMap.set(id, currentCount - 1);
    }
  }
  function useNameHoverState() {
    return useState2(false);
  }
  function queueHoverNameRerender() {
    if (hoverNameRerenderQueued) return;
    hoverNameRerenderQueued = true;
    queueMicrotask(() => {
      hoverNameRerenderQueued = false;
      triggerNameRerender();
    });
  }
  function triggerNameRerender() {
    settings6.store.triggerNameRerender = !settings6.store.triggerNameRerender;
  }
  function CustomNicknameModal({ modalProps, user }) {
    const [value, setValue] = useState2(customNicknames[user.id] ?? "");
    return /* @__PURE__ */ __h(
      Modal3,
      {
        ...modalProps,
        size: "sm",
        title: customNicknames[user.id] ? "Change SMYN Nickname" : "Add SMYN Nickname",
        actions: [
          {
            text: "Save",
            variant: "primary",
            onClick: async () => {
              const trimmed = value.trim().slice(0, 32).trim();
              if (trimmed) {
                customNicknames[user.id] = trimmed;
              } else {
                delete customNicknames[user.id];
              }
              await api_datastore_exports.set("SMYNCustomNicknames", customNicknames);
              triggerNameRerender();
              modalProps.onClose();
            }
          },
          {
            text: "Cancel",
            variant: "secondary",
            onClick: modalProps.onClose
          }
        ]
      },
      /* @__PURE__ */ __h(Heading, { tag: "h3", style: { marginBottom: 8, fontSize: "16px", fontWeight: "400", lineHeight: "1.25", color: "var(--text-subtle)" } }, "Set a custom SMYN nickname for this user. Make use of it by specifying {custom} in the SMYN template settings."),
      /* @__PURE__ */ __h("div", { style: { paddingTop: "10px", flexGrow: 0 } }),
      /* @__PURE__ */ __h(Heading, { tag: "h3", style: { marginBottom: 8, fontSize: "14px", fontWeight: 600 } }, "SMYN Nickname"),
      /* @__PURE__ */ __h(
        TextInput,
        {
          value,
          maxLength: 32,
          onChange: setValue,
          placeholder: user.globalName ?? user.username,
          style: { width: "100%" }
        }
      ),
      /* @__PURE__ */ __h(
        TextButton,
        {
          className: "smyn-reset-button",
          onClick: async () => {
            setValue("");
            delete customNicknames[user.id];
            await api_datastore_exports.set("SMYNCustomNicknames", customNicknames);
            triggerNameRerender();
          }
        },
        "Reset SMYN Nickname"
      ),
      /* @__PURE__ */ __h("div", { style: { paddingTop: "10px", flexGrow: 0 } })
    );
  }
  var userContextPatch = (children, { user }) => {
    if (!user) return;
    const currentUser = UserStore.getCurrentUser();
    if (!currentUser || user.id === currentUser.id) return;
    const group = findGroupChildrenByChildId("user-profile", children);
    !group && children.push(/* @__PURE__ */ __h(Menu.MenuSeparator, null));
    (group || children).push(
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "smyn-custom-nickname",
          label: customNicknames[user.id] ? "Change SMYN Nickname" : "Add SMYN Nickname",
          action: () => openModal((props) => /* @__PURE__ */ __h(showMeYourName_default3, null, /* @__PURE__ */ __h(CustomNicknameModal, { modalProps: props, user })))
        }
      )
    );
  };
  migratePluginSetting("ShowMeYourName", "ignoreEffects", "ignoreGradients");
  migratePluginSetting("ShowMeYourName", "animateEffects", "animateGradients");
  migratePluginSetting("ShowMeYourName", "alwaysAnimateEffects", "alwaysShowEffects");
  var settings6 = definePluginSettings({
    messages: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display custom name format in messages."
    },
    replies: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display custom name format in replies."
    },
    mentions: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display custom name format in mentions."
    },
    typingIndicator: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display the first available name listed in your custom name format in the typing indicator."
    },
    memberList: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display the first available name listed in your custom name format in the members list, DMs list, friends list, and Active Now."
    },
    searchAutocomplete: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display the first available name listed in your custom name format in mention and search autocomplete."
    },
    profilePopout: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display the first available name listed in your custom name format in profile popouts."
    },
    voiceChannels: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display the first available name listed in your custom name format in voice channels."
    },
    reactions: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Display the first available name listed in your custom name format in reaction tooltips, and the full name in reaction popouts."
    },
    styleDirectMessagesList: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Show display name effects on unselected entries without requiring hover. Selected and hovered entries are still styled when disabled."
    },
    styleDirectMessagesMessages: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Show display name effects on message authors without requiring hover. Hovered names are still styled when disabled."
    },
    styleFriendsList: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Show display name effects without requiring hover. Hovered entries are still styled when disabled."
    },
    styleActiveNow: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Show display name effects without requiring hover. Hovered entries are still styled when disabled."
    },
    discriminators: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Append discriminators to usernames for bots. Discriminators were deprecated for users, but are still used for bots. By default, a bot's username is equivalent to a user's global name, therefore multiple bots can have the same username. Appending discriminators makes them unique again."
    },
    hideDefaultAtSign: {
      type: OptionType.BOOLEAN,
      default: false,
      description: 'Hide the default "@" symbol before the name in mentions and replies. Only applied if either feature is enabled.'
    },
    truncateAllNamesWithStreamerMode: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Truncate all names, not just usernames, while in Streamer Mode."
    },
    removeDuplicates: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "If any of the names are equivalent, remove them, leaving only the unique names."
    },
    ignoreFonts: {
      type: OptionType.BOOLEAN,
      default: false,
      description: "For the non-primary names, use Discord's default fonts regardless of the user's custom nitro font."
    },
    ignoreEffects: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "For non-primary names, use only the primary role color and omit display name effects."
    },
    animateEffects: {
      type: OptionType.BOOLEAN,
      default: false,
      description: 'Animate role gradients and display name effects on non-primary names. This is disabled by "Ignore Effects" and reduced motion.'
    },
    alwaysAnimateEffects: {
      type: OptionType.BOOLEAN,
      default: false,
      displayName: "Always Animate Effects",
      description: "Force display name effects to animate when they would already be visible, even without hover."
    },
    gradientGlow: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Add a glow to animated user gradients the same way server role gradients glow."
    },
    nameSeparator: {
      type: OptionType.STRING,
      description: "The separator to use between names. The default is a single space.",
      default: " "
    },
    friendNameOnlyInDirectMessages: {
      type: OptionType.BOOLEAN,
      default: false,
      description: "Only display friend names when in DMs, and not in servers."
    },
    customNameOnlyInDirectMessages: {
      type: OptionType.BOOLEAN,
      default: false,
      description: "Only display custom names when in DMs, and not in servers."
    },
    includedNames: {
      type: OptionType.STRING,
      description: "The order to display usernames, display names, nicknames, friend names, and custom names. Use the following placeholders: {user}, {display}, {nick}, {friend}, {custom}. You can provide multiple name options to use as fallbacks if one is unavailable by separating them with commas as such: {custom, friend, nick}. You can have up to three prefixes and three suffixes per name.",
      default: "{custom, friend, nick} [{display}] (@{user})",
      isValid: validTemplate
    },
    customNameColor: {
      type: OptionType.STRING,
      description: `The color to use for the custom name you assigned a user if it's not the first displayed. Accepts any valid CSS input. Use "Role" to follow the user's top role colors, nitro effect colors, or IRCColors color if enabled. Use "Role+-#" to adjust the brightness by that percentage (ex: "Role+15")`,
      default: "Role-25",
      isValid: validColor
    },
    friendNameColor: {
      type: OptionType.STRING,
      description: `The color to use for a friend's nickname if it's not the first displayed. Accepts any valid CSS input. Use "Role" to follow the user's top role colors, nitro effect colors, or IRCColors color if enabled. Use "Role+-#" to adjust the brightness by that percentage (ex: "Role+15")`,
      default: "Role-25",
      isValid: validColor
    },
    nicknameColor: {
      type: OptionType.STRING,
      description: `The color to use for the nickname if it's not the first displayed. Accepts any valid CSS input. Use "Role" to follow the user's top role colors, nitro effect colors, or IRCColors color if enabled. Use "Role+-#" to adjust the brightness by that percentage (ex: "Role+15")`,
      default: "Role-25",
      isValid: validColor
    },
    displayNameColor: {
      type: OptionType.STRING,
      description: `The color to use for the display name if it's not the first displayed. Accepts any valid CSS input. Use "Role" to follow the user's top role colors, nitro effect colors, or IRCColors color if enabled. Use "Role+-#" to adjust the brightness by that percentage (ex: "Role+15")`,
      default: "Role-25",
      isValid: validColor
    },
    usernameColor: {
      type: OptionType.STRING,
      description: `The color to use for the username if it's not the first displayed. Accepts any valid CSS input. Use "Role" to follow the user's top role colors, nitro effect colors, or IRCColors color if enabled. Use "Role+-#" to adjust the brightness by that percentage (ex: "Role+15")`,
      default: "Role-25",
      isValid: validColor
    },
    triggerNameRerender: {
      type: OptionType.BOOLEAN,
      description: "Trigger a name rerender by toggling this setting.",
      default: false,
      hidden: true
    }
  });
  var showMeYourName_default5 = utils_types_default({
    name: "ShowMeYourName",
    description: "Display any permutation of custom nicknames, friend nicknames, server nicknames, display names, and usernames in chat.",
    authors: [EquicordDevs.Etorix, Devs.Rini, Devs.TheKodeToad, Devs.sadan, Devs.prism, EquicordDevs.penguinwokrs],
    tags: ["Appearance", "Customisation"],
    searchTerms: ["SMYN", "Nicknames", "Custom Nicknames"],
    isModified: true,
    settings: settings6,
    patches: [
      {
        // Replace message and reply names and expose their hover context.
        find: '="SYSTEM_TAG"',
        group: true,
        replacement: [
          {
            // Replace names in messages and replies.
            match: /(?<=colorString:(\i),colorStrings:(\i).{0,900}?)style:.{0,120}?,(onClick:\i,onContextMenu:\i,children:)(.{0,250}?),"data-text":(\i\+\i)/,
            replace: '$3$self.getMessageNameElement({...arguments[0],colorString:$1,colorStrings:$2})??($4),"data-text":$self.getMessageNameText(arguments[0])??($5)'
          },
          {
            // Expose the message object to SMYN's message-hover patch.
            match: /(\(\{)(shouldSubscribe)/,
            replace: "$1message:arguments[0].message,$2"
          }
        ]
      },
      {
        // Replace names in the typing indicator.
        find: "activityInviteEducationActivity:",
        replacement: {
          match: /(?=\i.\i.getName\((\i.guild_id),\i.id,(\i)\))/,
          replace: '$self.getTypingMemberListProfilesReactionsVoiceNameText({user:$2,type:"typingIndicator",guildId:$1})??'
        }
      },
      {
        // Replace names and preserve display name styles in the DMs list.
        find: "ImpressionNames.DM_LIST_RIGHT_CLICK_MENU_SHOWN",
        group: true,
        replacement: [
          {
            // Replace the displayed DM name.
            match: /(?<=getMentionCount\(\i.id\)>0\),\i=)/,
            replace: '$self.getTypingMemberListProfilesReactionsVoiceNameText({...arguments[0],type:"membersList"})??'
          },
          {
            // Keep fonts at rest and gate persistent effects behind the location setting.
            match: /(?<=userName:\i,)displayNameStyles:(\i)\?\.displayNameStyles,effectDisplayType:(\i\|\|\i\|\|\i)\?\i\.\i\.ANIMATED:\i\.\i\.PLAIN,loop:\i(?=,boldFontOpacity:)/,
            replace: "displayNameStyles:$1?.displayNameStyles,effectDisplayType:$self.getDisplayNameEffectDisplayType($2,$self.settings.store.styleDirectMessagesList),textClassName:$self.getDisplayNameEffectClassName($1?.displayNameStyles,$self.getDisplayNameEffectDisplayType($2,$self.settings.store.styleDirectMessagesList)),loop:$self.shouldAnimateNameEffects($2,$self.settings.store.styleDirectMessagesList)"
          }
        ]
      },
      {
        // Replace names in the friends list.
        find: "hasUniqueUsername()}),usernameClass",
        group: true,
        replacement: [
          {
            // Pass the row hover state to Discord's native display-name component.
            match: /(?<=\(0,\i\.jsx\)\(\i\.\i,\{user:\i,nick:\i,)(?=botClass:)/,
            replace: "displayNameStylesType:$self.getDisplayNameEffectDisplayType(arguments[0].hovered,$self.settings.store.styleFriendsList),"
          },
          {
            // Replace the displayed friend name.
            match: /(?<=nick:)(\i)/,
            replace: '$self.getTypingMemberListProfilesReactionsVoiceNameText({user:arguments[0].user,type:"membersList"})??$1'
          }
        ]
      },
      {
        // Set and expose Discord's existing friends-row hover state.
        find: "handleMouseEnter=()=>{let{isFocused:",
        group: true,
        replacement: [
          {
            // Treat pointer entry as hover even when the row does not have keyboard focus.
            match: /(?<=handleMouseEnter=\(\)=>\{let\{isFocused:\i,isActive:\i,onOtherHover:\i}=this.props,\{isContextMenuActive:\i}=this.state;this.setState\(\{hovered:)\i(?=}\),)/,
            replace: "!0"
          },
          {
            // Mark the active gradient row so its native glow can animate without :has().
            match: /(?<=let\{role:\i,\.\.\.\i\}=\i,)(\i)=(\i\(\)\(\i,\i\.\i,null!=\i\?\{\[\i\]:\i\|\|\i\}:null,\{\[\i\.\i\]:\i\|\|\i\}\))(?=;return null!=\i\?)/,
            replace: "$1=$self.getNativeGradientGlowOverflowClassName(this.props.user.displayNameStyles,$self.getDisplayNameEffectDisplayType(this.state.hovered||this.props.isActive||this.state.isContextMenuActive,$self.settings.store.styleFriendsList),$2)"
          }
        ]
      },
      {
        // Preserve display name styles when SMYN replaces the friends-list name.
        find: 'location:"DiscordTag"})',
        group: true,
        replacement: [
          {
            // Keep the user's display name styles when SMYN supplies the name.
            match: /(?<=showStreamerModeTooltip:\i&&\i\.\i\.isNameConcealed\(e\),displayNameStyles:)\i!==\i\?(\i\.displayNameStyles):null/,
            replace: "!arguments[0].forceUsername?$1:null"
          },
          {
            // Render native display name effects statically before hover.
            match: /(?<=displayNameStylesType:\i=\i\.\i\.)PLAIN(?=,\.\.\.\i}=e)/,
            replace: "STATIC"
          },
          {
            // Attach SMYN's effect-specific classes.
            match: /(?<=userName:\i,displayNameStyles:(\i),effectDisplayType:(\i))(?=}\):\i)/,
            replace: ",textClassName:$self.getDisplayNameEffectClassName($1,$2)"
          }
        ]
      },
      {
        find: ".NOW_PLAYING_ITEM_GAME_SECTION)",
        group: true,
        replacement: [
          {
            // Replace the card title and apply its propagated hover state.
            match: /(?<=\.Header,\{priorityUser:(\i),guildId:(\i)\?\.id,title:)(\i)(?=,subtitle:.{0,200}?displayNameFont:1===\i\.length)/,
            replace: "$self.getActiveNowNameElement({user:$1.user,guildId:$2?.id,isHovered:arguments[0].smynHovered})??$3"
          },
          {
            // Add local hover state to each Active Now card.
            match: /(hasStaffQuestActivityPanelOverride:\i}=\i,\i=(\i)\.useRef\(null\),\[\i,\i\]=\2\.useState\(null\))/,
            replace: "$1,[smynHovered,setSmynHovered]=$2.useState(!1)"
          },
          {
            // Pass the card hover state to its title renderer.
            match: /(?<=\(0,\i\.jsx\)\(\i,\{party:\i,onUserContextMenu:\i,quest:\i)(?=}\))/,
            replace: ",smynHovered"
          },
          {
            // Update local hover state while preserving Discord's handlers.
            match: /(?<=\{\.\.\.(\i),ref:\i,)onMouseEnter:(\i)(?=,"aria-haspopup":"menu",className:)/,
            replace: "onMouseEnter:smynEvent=>{$2(smynEvent);setSmynHovered(!0)},onMouseLeave:smynEvent=>{$1.onMouseLeave?.(smynEvent);setSmynHovered(!1)}"
          }
        ]
      },
      {
        // Replace name in solo DM title bar and tooltip.
        find: "channel.isSystemDM(),",
        replacement: {
          match: /(?<=(\i\.\i\.getUser).{650,750}length>0,\i=\i&&null!=\i&&!\i,)(\i=)(.{0,125}?"aria-label":)(\i.\i.getName\(\i\).{0,1700}?text:)(?=\i,position)/,
          replace: 'smynName=arguments[0].channel.recipients.length===1?$self.getTypingMemberListProfilesReactionsVoiceNameText({user:$1(arguments[0].channel.recipients[0]),type:"profilesPopout"})??null:null,$2smynName??$3smynName??$4smynName??'
        }
      },
      {
        // Track message hover to animate display name effects.
        // Attach the group ID so every name in a grouped message animates together.
        find: 'CUSTOM_GIFT?"":',
        group: true,
        replacement: [
          {
            match: /(handleMouseEnter:(\i),handleMouseLeave:(\i),hasHovered:\i,isHovered:(\i).{0,2000})(let \i=\i.id===\i,\i=)/,
            replace: "$1const smynMessageHoverProps={onMouseMove:$2,onMouseLeave:$3};arguments[0].message.showMeYourNameGroupId=!!arguments[0].groupId?`g-${arguments[0].groupId}`:null;$self.handleHoveringMessage(arguments[0].message,$4);$5"
          },
          {
            // Include fractional message boundaries in the shared animation hover state.
            match: /("li",\{id:\i,)/,
            replace: "$1...smynMessageHoverProps,"
          },
          {
            match: /onMouseMove:\i,onMouseLeave:\i,(?=hasThread:)/,
            replace: ""
          }
        ]
      },
      {
        // Replace names in mentions.
        find: ".USER_MENTION)",
        group: true,
        replacement: [
          {
            match: /(?=function \i\(\i\){return\(0)/,
            replace: "const showMeYourNameMention=$self.getMentionNameElement(arguments[0]);"
          },
          {
            match: /(?<=onContextMenu:\i,\.\.\.\i,children:)/,
            replace: "showMeYourNameMention??",
            predicate: () => !isPluginEnabled2(mentionAvatars_default3.name)
          }
        ]
      },
      {
        // Pass on the props to the mention renderer so that hovering second-level
        // message mentions can accurately be tracked based on props.messageId
        find: "noStyleAndInteraction},",
        replacement: {
          match: /(className:"mention",)/,
          replace: "$1props:arguments[2],"
        }
      },
      {
        // Replace names in the member list.
        find: "let{colorRoleName:",
        replacement: {
          match: /(let{colorRoleName:\i,colorString:\i,colorStrings:\i,)name:(\i)/,
          replace: '$1showMeYourNameName:$2=$self.getTypingMemberListProfilesReactionsVoiceNameText({...arguments[0],type:"membersList"})??(arguments[0].name)'
        }
      },
      {
        // Replace names in profile popouts.
        find: "shouldWrap:!0,loop:!0,inProfile:!0",
        replacement: {
          match: /displayName:(\i),(?=trailing:\i,|size:\i=|displayNameSize:\i)/g,
          replace: 'showMeYourNameNickname:$1=$self.getTypingMemberListProfilesReactionsVoiceNameText({...arguments[0],type:"profilesPopout"})??(arguments[0].nickname),'
        }
      },
      {
        // Replace names in the profile tooltip for switching between guild and global profiles.
        // You must open a profile modal before the code this is patching will be searchable.
        find: 'id:"view-server-profile",',
        group: true,
        replacement: [
          {
            match: /(displayName:)(\i.\i.getName\(void 0,void 0,\i\))/,
            replace: '$1$self.getTypingMemberListProfilesReactionsVoiceNameText({user:arguments[0].user,guildId:null,type:"profilesTooltip"})??($2)'
          },
          {
            match: /(displayName:)(\i.\i.getName\(\i,\i,\i\))/,
            replace: '$1$self.getTypingMemberListProfilesReactionsVoiceNameText({user:arguments[0].user,guildId:arguments[0].guildId,type:"profilesTooltip"})??($2)'
          }
        ]
      },
      {
        // Replace names in reaction tooltips.
        find: "reactionTooltip1,",
        replacement: {
          match: /(\i.\i.getName\((\i),\i\?\.id,(\i)\))/,
          replace: '$self.getTypingMemberListProfilesReactionsVoiceNameText({user:$3,guildId:$2,type:"reactionsTooltip"})??($1)'
        }
      },
      {
        // Replace reaction-popout names and track hover per reactor row.
        find: ".MESSAGE,userId:",
        group: true,
        replacement: [
          {
            // Add local hover state to each reactor row.
            match: /(function \i\(\i\)\{let\{emoji:\i,user:\i,message:\i,channel:\i,guildId:\i,reactionType:\i,onRemoveReactor:\i\}=\i,)/,
            replace: "$1[smynHovered,setSmynHovered]=$self.useNameHoverState(),"
          },
          {
            // Update hover state from the full reactor row.
            match: /(?<=\(0,\i.\i\)\(\i.\i,{className:\i.\i,)(?=(?:align:\i\.\i\.\i\.CENTER|onContextMenu:\i=>))/g,
            replace: "onMouseEnter:()=>setSmynHovered(!0),onMouseLeave:()=>setSmynHovered(!1),"
          },
          {
            // Replace names in reaction popouts.
            match: /(?<=Child,{className:\i.\i,children:)/g,
            replace: '($self.getTypingMemberListProfilesReactionsVoiceNameElement({user:arguments[0].user,guildId:arguments[0].guildId,type:"reactionsPopout",isHovered:smynHovered}))??'
          }
        ]
      },
      {
        // Replace names in voice channels.
        find: ",connectUserDragSource:",
        replacement: {
          match: /(serverDeaf:\i,)nick:(\i)/,
          replace: '$1showMeYourNameVoice:$2=$self.getTypingMemberListProfilesReactionsVoiceNameText({user:arguments[0].user,guildId:arguments[0].channel.guild_id,type:"voiceChannel"})??(arguments[0].nick)'
        }
      },
      {
        // Allow custom names to be considered in the mention auto complete.
        find: "queryGuildMentionResults(",
        group: true,
        replacement: [
          {
            // Rank a leading match the same as friend names, global names, nicknames, and usernames.
            match: /\i&&\i===(\i)\.id\|\|\i\.substring\(0,(\i)\.length\)===\2\|\|/,
            replace: "$&$self.matchableCustomName($1.id).startsWith($2)||"
          },
          {
            // Rank a looser match using the same matcher and tie breaker as friend names, global names, nicknames, and usernames.
            match: /\i<50&&\((\i)\(\)\((\i),\i\).{0,120}?(?=\)&&\(\i\.push\(\{type:\i\.\i\.\i,record:(\i),)/,
            replace: "$&||$1()($2,$self.matchableCustomName($3.id))"
          }
        ]
      },
      {
        // Allow custom names to be considered in the search autocomplete by
        // inserting custom names into the results and re-sorting them by rank.
        find: '="SearchAutocompleteStore"',
        replacement: {
          match: /(?<=&&!\i\)\i=)\i\(\i\)\.results/,
          replace: "$self.addCustomNameResults($&,arguments[0])"
        }
      },
      {
        // Replace names in the search filter suggestions.
        find: "hasOtherSearchFiltersVisible",
        replacement: {
          match: /(\i)=(\i\.\i\.useName\((\i),\i,(\i)\))/,
          replace: '$1=$self.getTypingMemberListProfilesReactionsVoiceNameText({user:$4,guildId:$3,type:"searchAutocomplete"})??$2'
        }
      },
      {
        // Replace names in the popup modal search filter suggestions.
        find: 'selectionMode:"single",formatOption',
        replacement: {
          match: /(?<=trailing:\i}},options:)(\i)(,placeholder)/,
          replace: "$self.wrapFilterResults($1)$2"
        }
      },
      {
        // Replace names in the mention autocomplete.
        find: "#{intl::COMMANDS_OPTIONAL_COUNT}",
        replacement: {
          match: /(\i\?\?\i\?\?\i\.\i\.getName\(\i\))/,
          replace: '$self.getTypingMemberListProfilesReactionsVoiceNameText({user:this.props.user,guildId:this.props.guildId,type:"searchAutocomplete"})??$1'
        }
      }
    ],
    async start() {
      toCSSCache = /* @__PURE__ */ new Map();
      toCSSProbe = document.createElement("div");
      convertToRGBCanvas = document.createElement("canvas");
      convertToRGBCanvas.width = convertToRGBCanvas.height = 1;
      convertToRGBCtx = convertToRGBCanvas.getContext("2d", { willReadFrequently: true });
      convertToRGBCache = /* @__PURE__ */ new Map();
      const data = await api_datastore_exports.get("SMYNCustomNicknames");
      customNicknames = data ?? {};
    },
    stop() {
      toCSSCache?.clear();
      toCSSCache = null;
      toCSSProbe = null;
      convertToRGBCache?.clear();
      convertToRGBCache = null;
      convertToRGBCanvas = null;
      convertToRGBCtx = null;
    },
    contextMenus: {
      "user-context": userContextPatch
    },
    flux: {
      RELATIONSHIP_UPDATE: triggerNameRerender,
      RUNNING_STREAMER_TOOLS_CHANGE: triggerNameRerender,
      ACCESSIBILITY_SET_DISPLAY_NAME_STYLES_ENABLED: triggerNameRerender,
      ACCESSIBILITY_SYSTEM_PREFERS_REDUCED_MOTION_CHANGED: triggerNameRerender,
      ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION: triggerNameRerender
    },
    addHoveringMessage,
    removeHoveringMessage,
    handleHoveringMessage,
    useNameHoverState,
    getMessageName,
    getMessageNameText,
    getMessageNameElement,
    getMentionNameElement,
    getActiveNowNameElement,
    getDisplayNameEffectClassName,
    getDisplayNameEffectDisplayType,
    getNativeGradientGlowOverflowClassName,
    shouldAnimateNameEffects,
    getTypingMemberListProfilesReactionsVoiceNameText,
    getTypingMemberListProfilesReactionsVoiceNameElement,
    matchableCustomName,
    addCustomNameResults,
    wrapFilterResults
  });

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
  function pluralise(amount, singular, plural = singular + "s") {
    return amount === 1 ? `${amount} ${singular}` : `${amount} ${plural}`;
  }
  var pluralize = pluralise;

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/messagePeek/index.tsx
  var ExperimentStore = stub("@webpack/common.ExperimentStore");
  var UserGuildSettingsStore = stub("@webpack/common.UserGuildSettingsStore");

  // vendor/Equicord/src/equicordplugins/messagePeek/index.tsx
  var cl5 = classNameFactory("vc-message-peek-");
  var PrivateChannelClasses = findCssClassesLazy("subtext", "channel", "interactive");
  var ActivityClasses = findCssClassesLazy("textWithIconContainer", "icon", "truncated", "container", "textXs");
  var MessageActions = findByPropsLazy("fetchMessages", "sendMessage");
  var hasRelevantActivity = findByCodeLazy(".OFFLINE||", ".INVISIBLE)return!1");
  var ActivityText = findComponentByCodeLazy('"ActivityStatus"');
  var ONE_HOUR_MS = 60 * 60 * 1e3;
  var settings7 = definePluginSettings({
    hideMuted: {
      type: OptionType.BOOLEAN,
      description: "Hide message previews and timestamps for muted DMs and group chats.",
      default: false
    }
  });
  var Icons = {
    image: ImageIcon,
    file: AttachmentIcon,
    voice: Microphone,
    sticker: StickerIcon,
    gif: GifIcon,
    video: VideoIcon
  };
  var ATTACHMENT_LABELS = {
    gif: "GIF",
    image: "image",
    video: "video",
    file: "file"
  };
  function getActivityIcons(activities, user) {
    if (!activities?.length) return null;
    if (!isPluginEnabled(betterActivities_default2.name)) return null;
    return betterActivities_default2.renderActivityList({
      activities,
      user,
      hideTooltip: false
    });
  }
  function getAttachmentType(contentType = "") {
    if (contentType === "image/gif") return "gif";
    if (contentType.startsWith("image/")) return "image";
    if (contentType.startsWith("video/")) return "video";
    return "file";
  }
  function formatRelativeTime(timestamp) {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 6e4);
    const hours = Math.floor(diff / 36e5);
    const days = Math.floor(diff / 864e5);
    if (days >= 365) return `${Math.floor(days / 365)}y`;
    if (days >= 30) return `${Math.floor(days / 30)}mo`;
    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    return `${Math.max(1, minutes)}m`;
  }
  function getMessageContent(message) {
    if (message.content) {
      if (/https?:\/\/(\S+\.gif|tenor\.com|giphy\.com|klipy\.com)/i.test(message.content)) {
        return { text: "sent a GIF", icon: "gif" };
      }
      return { text: Parser.parseInlineReply(message.content) };
    }
    if (message.flags & 8192 /* IS_VOICE_MESSAGE */) {
      return { text: "voice message", icon: "voice" };
    }
    if (message.attachments?.length) {
      const types = message.attachments.map((a) => getAttachmentType(a.content_type));
      const count = types.length;
      const firstType = types[0];
      const allSameType = types.every((t) => t === firstType);
      if (allSameType) {
        return { text: pluralize(count, ATTACHMENT_LABELS[firstType]), icon: firstType };
      }
      return { text: pluralize(count, "file"), icon: "file" };
    }
    if (message.stickerItems?.length) {
      return { text: message.stickerItems[0].name, icon: "sticker" };
    }
    return null;
  }
  function MessagePreviewContent({ channel, user }) {
    const lastMessage = useStateFromStores(
      [MessageStore],
      () => MessageStore.getLastMessage(channel.id)
    );
    if (channel.isSystemDM()) {
      return /* @__PURE__ */ __h(__Frag, null, "Official Discord Message");
    }
    const smynName = isPluginEnabled(showMeYourName_default5.name) ? showMeYourName_default5.getTypingMemberListProfilesReactionsVoiceNameText({ user: user ?? lastMessage?.author, type: "membersList" }) : null;
    if (!lastMessage) {
      if (channel.isMultiUserDM()) return /* @__PURE__ */ __h(__Frag, null, channel.recipients.length + 1, " Members");
      return null;
    }
    const content = getMessageContent(lastMessage);
    if (!content) return null;
    const currentUserId = UserStore.getCurrentUser()?.id;
    const isOwnMessage = lastMessage.author.id === currentUserId;
    const authorName = isOwnMessage ? "You" : smynName || RelationshipStore.getNickname(lastMessage.author.id) || lastMessage.author.globalName || lastMessage.author.username;
    const Icon = content.icon ? Icons[content.icon] : null;
    return /* @__PURE__ */ __h("div", { className: classes(ActivityClasses.container, ActivityClasses.textXs, cl5("preview")) }, /* @__PURE__ */ __h("span", { className: ActivityClasses.truncated }, authorName, ": ", content.text), Icon && /* @__PURE__ */ __h("span", { className: cl5("icon") }, /* @__PURE__ */ __h(Icon, { size: "xxs", className: ActivityClasses.icon })));
  }
  function SubText({ channel, user, activities, applicationStream, voiceChannel, showActivity }) {
    if (showActivity) {
      return /* @__PURE__ */ __h(
        ActivityText,
        {
          user,
          activities,
          voiceChannel,
          applicationStream
        }
      );
    }
    const activityIcons = getActivityIcons(activities, user);
    if (activityIcons) {
      return /* @__PURE__ */ __h("div", { className: PrivateChannelClasses.subtext }, /* @__PURE__ */ __h("div", { className: cl5("activity-row") }, /* @__PURE__ */ __h(MessagePreviewContent, { channel, user }), activityIcons));
    }
    return /* @__PURE__ */ __h("div", { className: PrivateChannelClasses.subtext }, /* @__PURE__ */ __h(MessagePreviewContent, { channel, user }));
  }
  function Timestamp({ channel }) {
    const lastMessage = useStateFromStores([MessageStore], () => MessageStore.getLastMessage(channel.id));
    if (!lastMessage) return null;
    const timestamp = SnowflakeUtils.extractTimestamp(lastMessage.id);
    const isChannelPinned = UserGuildSettingsStore.isMessagesFavorite(channel?.id);
    const isFavoritesEnabled = ExperimentStore.getUserExperimentBucket("2026-01-favorites-server") > 0;
    const className = isFavoritesEnabled || isChannelPinned ? cl5("timestamp-favorites") : cl5("timestamp");
    return /* @__PURE__ */ __h("span", { className }, formatRelativeTime(timestamp));
  }
  function shouldShowActivity(lastMessage, hasActivity) {
    if (!hasActivity) return false;
    if (!lastMessage) return true;
    const messageTimestamp = SnowflakeUtils.extractTimestamp(lastMessage.id);
    return Date.now() - messageTimestamp > ONE_HOUR_MS;
  }
  var messagePeek_default4 = utils_types_default({
    name: "MessagePeek",
    description: "Shows the last message preview and timestamp in the Direct Messages list.",
    dependencies: ["MemberListDecoratorsAPI"],
    tags: ["Appearance", "Chat"],
    authors: [Devs.prism, EquicordDevs.justjxke],
    settings: settings7,
    patches: [
      {
        find: "PrivateChannel.renderAvatar",
        replacement: {
          match: /,subText:\i\.isSystemDM\(\).{0,700}:null,(?=name:)/,
          replace: ",subText:$self.renderSubText(arguments[0]),"
        }
      }
    ],
    async start() {
      const channels = ChannelStore.getSortedPrivateChannels().slice(0, 25).filter((c) => !MessageStore.getLastMessage(c.id));
      for (let i = 0; i < channels.length; i += 5) {
        const batch2 = channels.slice(i, i + 5);
        await Promise.allSettled(
          batch2.map(
            (channel) => MessageActions.fetchMessages({
              channelId: channel.id,
              limit: 1
            })
          )
        );
        if (i + 5 < channels.length) {
          await new Promise((r) => setTimeout(r, 3e3));
        }
      }
    },
    renderMemberListDecorator({ channel }) {
      if (!channel) return null;
      if (settings7.store.hideMuted && UserGuildSettingsStore.isChannelMuted(null, channel.id)) return null;
      return /* @__PURE__ */ __h(Timestamp, { channel });
    },
    renderSubText(props) {
      const { channel, user, activities, status, applicationStream, voiceChannel } = props;
      if (settings7.store.hideMuted && UserGuildSettingsStore.isChannelMuted(null, channel.id)) {
        const hasActivity2 = hasRelevantActivity({ activities, status, applicationStream, voiceChannel });
        if (hasActivity2) {
          return /* @__PURE__ */ __h(messagePeek_default2, { noop: true }, /* @__PURE__ */ __h(
            ActivityText,
            {
              user,
              activities,
              voiceChannel,
              applicationStream
            }
          ));
        }
        return null;
      }
      const lastMessage = MessageStore.getLastMessage(channel.id);
      const hasActivity = hasRelevantActivity({ activities, status, applicationStream, voiceChannel });
      const showActivity = shouldShowActivity(lastMessage, hasActivity);
      return /* @__PURE__ */ __h(messagePeek_default2, { noop: true }, /* @__PURE__ */ __h(
        SubText,
        {
          channel,
          user,
          activities,
          status,
          applicationStream,
          voiceChannel,
          showActivity
        }
      ));
    }
  });

  // bridge-entry:entry
  startPlugin(messagePeek_default4, "".split(" "));
})();
