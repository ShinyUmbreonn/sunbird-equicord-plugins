// @description Export favorited GIF urls (Equicord SaveFavoriteGIFs, some features missing)
// @version 1.1.0
// @author Equicord (bridged)
// @permissions gateway discord messages http

(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // runtime/tz.js
  var init_tz = __esm({
    "runtime/tz.js"() {
      init_globals();
      init_jsx();
      init_intl();
    }
  });

  // runtime/intl.js
  var init_intl = __esm({
    "runtime/intl.js"() {
      init_tz();
    }
  });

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
  function createElement(type, props, ...children) {
    props = { ...props ?? {} };
    if (children.length) props.children = children.length === 1 ? children[0] : children;
    const key = props.key ?? null;
    delete props.key;
    return { $$typeof: "bridge.element", type, props, key };
  }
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
  var Fragment, isElement, hooks, useState, useReducer, useEffect, useLayoutEffect, useInsertionEffect, useMemo, useCallback, useRef, useContext, useId, useDebugValue, useImperativeHandle, useSyncExternalStore, useTransition, useDeferredValue, createContext, memo, forwardRef, lazy, Children, cloneElement, isValidElement, Component, PureComponent, StrictMode, Suspense, attr, markup, react_default;
  var init_react = __esm({
    "runtime/react.js"() {
      init_globals();
      init_jsx();
      init_intl();
      Fragment = Symbol.for("bridge.fragment");
      isElement = (x) => x && typeof x === "object" && x.$$typeof === "bridge.element";
      hooks = {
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
      ({ useState, useReducer, useEffect, useLayoutEffect, useInsertionEffect, useMemo, useCallback, useRef, useContext, useId, useDebugValue, useImperativeHandle, useSyncExternalStore, useTransition, useDeferredValue } = hooks);
      createContext = (d) => ({ _default: d, Provider: (p) => p.children, Consumer: (p) => p.children?.(d) });
      memo = (c) => c;
      forwardRef = (fn) => (props) => fn(props, null);
      lazy = (f) => f;
      Children = { map: (c, f) => [].concat(c ?? []).map(f), forEach: (c, f) => [].concat(c ?? []).forEach(f), toArray: (c) => [].concat(c ?? []), count: (c) => [].concat(c ?? []).length, only: (c) => c };
      cloneElement = (el, props, ...ch) => createElement(el.type, { ...el.props, ...props }, ...ch.length ? ch : [].concat(el.props.children ?? []));
      isValidElement = isElement;
      Component = class {
        constructor(props) {
          this.props = props;
          this.state = {};
        }
        setState() {
        }
        forceUpdate() {
        }
      };
      PureComponent = class extends Component {
      };
      StrictMode = Fragment;
      Suspense = Fragment;
      attr = (k) => k === "className" ? "class" : /^(viewBox|preserveAspectRatio|gradientUnits|gradientTransform|patternUnits|clipPathUnits|maskUnits)$/.test(k) ? k : k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
      markup = (n) => {
        if (!isElement(n)) return typeof n === "string" ? n.replace(/[<>&]/g, "") : "";
        if (typeof n.type !== "string") return n.props.children.map(markup).join("");
        const props = Object.entries(n.props).filter(([k, v]) => k !== "children" && k !== "style" && ["string", "number"].includes(typeof v)).map(([k, v]) => ` ${attr(k)}="${String(v).replace(/"/g, "&quot;")}"`).join("");
        return `<${n.type}${props}>${n.props.children.map(markup).join("")}</${n.type}>`;
      };
      react_default = { createElement, Fragment, Children, cloneElement, isValidElement, createContext, memo, forwardRef, lazy, Component, PureComponent, StrictMode, Suspense, ...hooks };
    }
  });

  // runtime/jsx.js
  var __h, __Frag;
  var init_jsx = __esm({
    "runtime/jsx.js"() {
      init_react();
      __h = createElement;
      __Frag = Fragment;
    }
  });

  // runtime/stub.js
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
  var seen, used;
  var init_stub = __esm({
    "runtime/stub.js"() {
      init_globals();
      init_jsx();
      init_intl();
      seen = /* @__PURE__ */ new Set();
      used = [];
    }
  });

  // runtime/globals.js
  var P, g, safe, mk, none, console, next, live, arm, setTimeout, setInterval, clearTimeout, clearInterval, requestAnimationFrame, cancelAnimationFrame, queueMicrotask, performance, A, btoa, atob, URLSearchParams, URL, navigator, location, document, localStorage, addEventListener, removeEventListener, Vencord, Equicord, fetch, VencordNative, AudioContext, Audio, Image, Blob, File, FileReader, MutationObserver, ResizeObserver, IntersectionObserver, WebSocket, XMLHttpRequest, Worker, Notification, indexedDB, matchMedia, getComputedStyle, win, window, utf8Encode, utf8Decode, TextEncoder, TextDecoder, crypto;
  var init_globals = __esm({
    "runtime/globals.js"() {
      init_stub();
      P = phoenix;
      g = globalThis;
      safe = (x) => {
        try {
          return typeof x === "object" ? JSON.stringify(x) : String(x);
        } catch {
          return String(x);
        }
      };
      mk = (level) => (...a) => P.log[level](...a.map((x) => typeof x === "string" ? x : safe(x)));
      none = () => {
      };
      console = {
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
      next = 1;
      live = /* @__PURE__ */ new Map();
      arm = (id, fn, ms, repeat, args) => {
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
      setTimeout = (fn, ms = 0, ...args) => {
        const id = next++;
        live.set(id, 1);
        arm(id, fn, ms, false, args);
        return id;
      };
      setInterval = (fn, ms = 0, ...args) => {
        const id = next++;
        live.set(id, 1);
        arm(id, fn, Math.max(ms, 1), true, args);
        return id;
      };
      clearTimeout = (id) => {
        live.delete(id);
      };
      clearInterval = (id) => {
        live.delete(id);
      };
      requestAnimationFrame = (fn) => setTimeout(() => fn(Date.now()), 16);
      cancelAnimationFrame = (id) => clearTimeout(id);
      queueMicrotask = (fn) => {
        Promise.resolve().then(fn);
      };
      P.onUnload(() => live.clear());
      performance = { now: () => Date.now(), mark() {
      }, measure() {
      } };
      A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      btoa = (s) => {
        s = String(s);
        let out = "";
        for (let i = 0; i < s.length; i += 3) {
          const a = s.charCodeAt(i), b = s.charCodeAt(i + 1), c = s.charCodeAt(i + 2);
          out += A[a >> 2] + A[(a & 3) << 4 | (b || 0) >> 4] + (i + 1 < s.length ? A[(b & 15) << 2 | (c || 0) >> 6] : "=") + (i + 2 < s.length ? A[c & 63] : "=");
        }
        return out;
      };
      atob = (s) => {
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
      URLSearchParams = class _URLSearchParams {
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
      URL = class _URL {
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
      navigator = { userAgent: "Mozilla/5.0 (Phoenix) Sunbird", language: "en-US", languages: ["en-US"], platform: String(P.platform), hardwareConcurrency: 4, onLine: true, clipboard: { writeText: async (t) => P.ui.copy(String(t)) } };
      location = { href: "https://discord.com/app", host: "discord.com", hostname: "discord.com", origin: "https://discord.com", pathname: "/app", search: "", hash: "", reload() {
      }, assign() {
      } };
      document = stub("document");
      localStorage = { getItem: (k) => P.storage.get(`ls:${k}`) ?? null, setItem: (k, v) => P.storage.set(`ls:${k}`, String(v)), removeItem: (k) => P.storage.delete(`ls:${k}`) };
      addEventListener = () => {
      };
      removeEventListener = () => {
      };
      Vencord = stub("Vencord");
      Equicord = stub("Equicord");
      fetch = async (url, init = {}) => {
        if (!P.fetch) throw new TypeError("fetch isn't available: the plugin has no http permission");
        const res = await P.fetch(String(url), { method: init.method, headers: init.headers && !(typeof init.headers.forEach === "function" && !Array.isArray(init.headers)) ? init.headers : void 0, body: init.body });
        return { ok: res.ok, status: res.status, statusText: "", headers: { get: () => null }, json: async () => res.json(), text: async () => res.text(), clone() {
          return this;
        }, url: String(url) };
      };
      VencordNative = new Proxy({}, {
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
      AudioContext = stub("AudioContext");
      Audio = stub("Audio");
      Image = stub("Image");
      Blob = stub("Blob");
      File = stub("File");
      FileReader = stub("FileReader");
      MutationObserver = stub("MutationObserver");
      ResizeObserver = stub("ResizeObserver");
      IntersectionObserver = stub("IntersectionObserver");
      WebSocket = stub("WebSocket");
      XMLHttpRequest = stub("XMLHttpRequest");
      Worker = stub("Worker");
      Notification = stub("Notification");
      indexedDB = stub("indexedDB");
      matchMedia = () => ({ matches: false, addEventListener() {
      }, removeEventListener() {
      }, addListener() {
      }, removeListener() {
      } });
      getComputedStyle = () => ({ getPropertyValue: () => "" });
      win = {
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
      window = new Proxy(win, { get: (t, k) => k in t ? t[k] : g[k], set: (t, k, v) => {
        t[k] = v;
        return true;
      }, has: () => true });
      utf8Encode = (s) => {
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
      utf8Decode = (bytes) => {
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
      TextEncoder = globalThis.TextEncoder ?? class {
        encode(s = "") {
          return utf8Encode(s);
        }
      };
      TextDecoder = globalThis.TextDecoder ?? class {
        decode(b = new Uint8Array()) {
          return utf8Decode(b instanceof Uint8Array ? b : new Uint8Array(b.buffer ?? b));
        }
      };
      crypto = globalThis.crypto ?? {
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
    }
  });

  // runtime/state.js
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
  function want(kind) {
    if (wanted.has(kind) || !LOAD[kind]) return;
    wanted.add(kind);
    try {
      LOAD[kind]()?.catch?.(() => {
      });
    } catch {
    }
  }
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
  var P2, quiet, parse, list, dry, lastChannel, here, setDry, state, noteChannel, setMe, setUser, setChannel, setMember, setVoice, setPresence, setRelationship, on, sql, J, pick, authors, LOAD, wanted, batch, marks, askUser, askMember, userOf, askGuildMembers;
  var init_state = __esm({
    "runtime/state.js"() {
      init_globals();
      init_jsx();
      init_intl();
      P2 = phoenix;
      quiet = (fn) => {
        try {
          return fn();
        } catch {
          return void 0;
        }
      };
      parse = (t) => quiet(() => JSON.parse(t)) ?? null;
      list = (v) => typeof v === "string" ? parse(v) ?? [] : v ?? [];
      dry = false;
      lastChannel = null;
      here = () => dry ? { channelId: "1", guildId: "1", userId: null } : quiet(() => P2.here?.()) ?? null;
      setDry = (on2) => {
        dry = on2;
      };
      state = {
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
      noteChannel = (id) => {
        if (id && !dry) lastChannel = id;
      };
      setMe = (u) => {
        if (u?.id) {
          state.me = vcUser(u);
          state.users.set(u.id, state.me);
        }
      };
      setUser = (u) => {
        if (u?.id) state.users.set(u.id, vcUser(u));
      };
      setChannel = (c, guild) => {
        if (c?.id) state.channels.set(c.id, { ...state.channels.get(c.id) ?? {}, ...c, guild_id: c.guild_id ?? guild ?? state.channels.get(c.id)?.guild_id ?? null });
      };
      setMember = (guild, m) => {
        const id = m?.user_id ?? m?.user?.id;
        if (guild && id) state.members.set(`${guild}:${id}`, { ...state.members.get(`${guild}:${id}`) ?? {}, ...m, user_id: id, guildId: guild });
      };
      setVoice = (v) => {
        if (v?.user_id) v.channel_id ? state.voice.set(v.user_id, v) : state.voice.delete(v.user_id);
      };
      setPresence = (p) => {
        const id = p?.user?.id ?? p?.user_id;
        if (id) state.presences.set(id, { ...p, userId: id });
      };
      setRelationship = (r) => {
        const id = r?.user_id ?? r?.id;
        if (id) state.relationships.set(id, { type: r.type, nickname: r.nickname ?? null, since: r.since, ignored: !!r.user_ignored });
      };
      on = (name, fn) => {
        const sig = P2.gateway?.[name];
        if (sig) P2.on(sig, (p) => {
          try {
            fn(p ?? {});
          } catch {
          }
        });
      };
      sql = async (query, ...args) => {
        try {
          return P2.stores?.sql ? await P2.stores.sql(query, ...args) : null;
        } catch (e) {
          P2.log.debug(`[bridge] cache: ${e?.message ?? e}`);
          return null;
        }
      };
      J = "CAST(v AS TEXT)";
      pick = (...keys) => keys.map((k) => `json_extract(${J}, '$.${k}') AS ${k}`).join(", ");
      authors = (m) => {
        setUser(m.author);
        for (const u of m.mentions ?? []) setUser(u);
        if (m.guild_id && m.member && m.author) setMember(m.guild_id, { ...m.member, user_id: m.author.id });
      };
      LOAD = {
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
      wanted = /* @__PURE__ */ new Set();
      batch = (load) => {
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
      marks = (a) => a.map(() => "?").join(",");
      askUser = batch(async (ids) => {
        for (const r of await sql(`SELECT ${J} AS v FROM users WHERE k IN (${marks(ids)})`, ...ids) ?? []) {
          const u = parse(r.v);
          if (u && !state.users.has(u.id)) setUser(u);
        }
      });
      askMember = batch(async (keys) => {
        for (const r of await sql(`SELECT k, ${J} AS v FROM members WHERE k IN (${marks(keys)})`, ...keys) ?? []) if (!state.members.has(r.k)) setMember(r.k.split(":")[0], parse(r.v));
      });
      userOf = (id) => {
        want("users");
        if (!id) return void 0;
        const u = state.users.get(id);
        if (!u) askUser(String(id));
        return u;
      };
      askGuildMembers = batch(async ([...guilds]) => {
        for (const g2 of guilds) for (const r of await sql(`SELECT ${J} AS v FROM members WHERE k LIKE ?`, `${g2}:%`) ?? []) setMember(g2, parse(r.v));
      });
    }
  });

  // runtime/core.js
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
    const store2 = new Proxy({}, {
      get: (_, k) => typeof k === "string" ? read(k) : void 0,
      set: (_, k, v) => {
        if (typeof k === "string") write(k, v);
        return true;
      },
      has: (_, k) => k in def,
      ownKeys: () => Object.keys(def),
      getOwnPropertyDescriptor: (_, k) => k in def ? { enumerable: true, configurable: true, value: read(k) } : void 0
    });
    const settings3 = { def, store: store2, plain: store2, use: () => store2, pluginName: "", onChange() {
    }, withPrivateSettings: () => settings3, get: (k) => read(k), set: (k, v) => write(k, v) };
    state.settings = settings3;
    return settings3;
  }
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
  function camelShallow(p) {
    if (!p || typeof p !== "object") return {};
    const o = {};
    for (const [k, v] of Object.entries(p)) o[k.replace(/_([a-z])/g, (_, c) => c.toUpperCase())] = v;
    return o;
  }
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
  var P3, OptionType, ApplicationCommandInputType, ApplicationCommandOptionType, report, skip, warn, cleanups, onCleanup, quietCopy, TYPE_NAME, safeName, said, isSub, optionsOf, subsOf, sendListeners, editListeners, sendHooked, editHooked, camelType, FLUX, relationship, channelEvent, memberEvent, voiceOf, fluxInfo, LOCAL, subs, MENU_ITEM, rowKey, DRY_MESSAGE, GUARD;
  var init_core = __esm({
    "runtime/core.js"() {
      init_globals();
      init_jsx();
      init_intl();
      init_stub();
      init_react();
      init_state();
      P3 = phoenix;
      OptionType = { STRING: 0, NUMBER: 1, BIGINT: 2, BOOLEAN: 3, SELECT: 4, SLIDER: 5, COMPONENT: 6, CUSTOM: 7 };
      ApplicationCommandInputType = { BUILT_IN: 0, BUILT_IN_TEXT: 1, BUILT_IN_INTEGRATION: 2, BOT: 3, PLACEHOLDER: 4 };
      ApplicationCommandOptionType = { SUB_COMMAND: 1, SUB_COMMAND_GROUP: 2, STRING: 3, INTEGER: 4, BOOLEAN: 5, USER: 6, CHANNEL: 7, ROLE: 8, MENTIONABLE: 9, NUMBER: 10, ATTACHMENT: 11 };
      report = { name: "", patches: 0, commands: [], flux: [], interceptors: 0, sendListeners: 0, editListeners: 0, menus: [], rendered: [], settings: [], skipped: [], errors: [], started: false };
      skip = (what) => {
        if (!report.skipped.includes(what)) report.skipped.push(what);
      };
      warn = (msg) => {
        try {
          P3.log.warn(`[bridge] ${msg}`);
        } catch {
        }
      };
      cleanups = [];
      onCleanup = (fn) => cleanups.push(fn);
      P3.onUnload(() => {
        for (const fn of cleanups.splice(0).reverse()) {
          try {
            fn();
          } catch {
          }
        }
      });
      quietCopy = (v) => {
        try {
          return JSON.parse(JSON.stringify(v));
        } catch {
          return v;
        }
      };
      TYPE_NAME = { 3: "text", 4: "integer", 5: "boolean", 6: "user", 7: "channel", 8: "role", 9: "mentionable", 10: "number", 11: "attachment" };
      safeName = (n) => String(n).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32) || "command";
      said = (x, fallback) => String(x || fallback).slice(0, 100);
      isSub = (o) => o.type === 1 || o.type === 2;
      optionsOf = (defs = []) => defs.filter((o) => !isSub(o)).sort((a, b) => !!b.required - !!a.required).slice(0, 25).map((o) => {
        const type = TYPE_NAME[o.type] ?? "text", choices = (o.choices ?? []).slice(0, 25).map((c) => ({ name: said(c.name ?? c.label, c.value), value: type === "text" ? String(c.value) : Number(c.value) }));
        return { name: safeName(o.name), description: said(o.description, o.name), type, required: !!o.required, ...choices.length && ["text", "integer", "number"].includes(type) ? { choices } : {} };
      });
      subsOf = (defs) => defs.filter(isSub).slice(0, 25).map((o) => ({ name: safeName(o.name), description: said(o.description, o.name), ...o.type === 2 ? { subcommands: subsOf(o.options ?? []) } : { options: optionsOf(o.options) } }));
      sendListeners = [];
      editListeners = [];
      sendHooked = false;
      editHooked = false;
      camelType = (t) => t.toLowerCase().replace(/_([a-z])/g, (_, c) => c.toUpperCase());
      FLUX = {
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
      relationship = (type) => ({ wrap: (r) => ({ type, relationship: { id: r.user_id ?? r.id, type: r.type, nickname: r.nickname ?? null, since: r.since, user: aliasUser(r.user) } }) });
      channelEvent = (type) => ({ wrap: (c) => ({ type, channel: { ...c, ...channelObj(c.id), name: c.name, guild_id: c.guild_id ?? null, type: c.type } }) });
      memberEvent = (type) => ({ wrap: (m) => ({ type, guildId: m.guild_id, user: aliasUser(m.user), nick: m.nick ?? null, roles: m.roles ?? [], joinedAt: m.joined_at }) });
      voiceOf = (v, guild) => ({ guildId: v.guild_id ?? guild, channelId: v.channel_id, userId: v.user_id, sessionId: v.session_id, mute: !!v.mute, deaf: !!v.deaf, selfMute: !!v.self_mute, selfDeaf: !!v.self_deaf, selfVideo: !!v.self_video, selfStream: !!v.self_stream, suppress: !!v.suppress });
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
      fluxInfo = (type) => ({ sig: camelType(type), wrap: (p) => ({ type, ...camelShallow(p) }), ...FLUX[type] });
      LOCAL = {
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
      subs = /* @__PURE__ */ new Map();
      MENU_ITEM = /* @__PURE__ */ new Set(["MenuItem", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem"]);
      rowKey = (r) => r.id ?? r.label;
      DRY_MESSAGE = { id: "1", channel_id: "1", guild_id: "1", content: "x", type: 0, flags: 0, pinned: false, author: { id: "2", username: "u", bot: false }, attachments: [{ id: "1", url: "https://cdn.discordapp.com/attachments/1/1/x.txt", proxy_url: "https://media.discordapp.net/x.txt", filename: "x.txt", content_type: "text/plain", size: 1 }], embeds: [{ type: "rich", url: "https://example.com", title: "t" }], reactions: [{ emoji: { id: null, name: "\u{1F44D}" }, count: 1 }], sticker_items: [{ id: "1", name: "s", format_type: 1 }], mentions: [], components: [], message_snapshots: [], messageSnapshots: [] };
      GUARD = (what, fn) => {
        try {
          return fn();
        } catch (e) {
          report.errors.push(`${what}: ${e?.message ?? e}`);
          warn(`${what}: ${e?.message ?? e}`);
        }
      };
    }
  });

  // shims/webpack-common.js
  var useState2, useEffect2, useLayoutEffect2, useMemo2, useCallback2, useRef2, useReducer2, useContext2, createContext2, Fragment2, memo2, forwardRef2, withQuery, rest, RestAPI, E, Constants, PermissionsBits, showToast, MenuC, Menu, Popout;
  var init_webpack_common = __esm({
    "shims/webpack-common.js"() {
      init_globals();
      init_jsx();
      init_intl();
      init_stub();
      init_react();
      init_core();
      init_state();
      ({ useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports);
      withQuery = (url, query) => {
        if (!query) return url;
        const q = typeof query === "string" ? query : new URLSearchParams(query).toString();
        return q ? `${url}${url.includes("?") ? "&" : "?"}${q}` : url;
      };
      rest = (method) => async (req) => {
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
      RestAPI = { get: rest("GET"), post: rest("POST"), put: rest("PUT"), patch: rest("PATCH"), del: rest("DELETE"), delete: rest("DELETE") };
      E = {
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
      Constants = { Endpoints: new Proxy(E, { get: (t, k) => t[k] ?? ((...a) => `/${String(k).toLowerCase()}/${a.join("/")}`) }), ChannelTypes: { GUILD_TEXT: 0, DM: 1, GUILD_VOICE: 2, GROUP_DM: 3, GUILD_CATEGORY: 4, GUILD_ANNOUNCEMENT: 5, ANNOUNCEMENT_THREAD: 10, PUBLIC_THREAD: 11, PRIVATE_THREAD: 12, GUILD_STAGE_VOICE: 13, GUILD_FORUM: 15 }, MessageFlags: { CROSSPOSTED: 1, IS_CROSSPOST: 2, SUPPRESS_EMBEDS: 4, EPHEMERAL: 64, LOADING: 128, URGENT: 16, SUPPRESS_NOTIFICATIONS: 4096, IS_VOICE_MESSAGE: 8192 }, RelationshipTypes: { NONE: 0, FRIEND: 1, BLOCKED: 2, INCOMING_REQUEST: 3, OUTGOING_REQUEST: 4, IMPLICIT: 5 } };
      PermissionsBits = {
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
      showToast = (m) => P3.ui.toast(typeof m === "string" ? m : String(m?.text ?? m?.message ?? ""));
      MenuC = {};
      for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
      Menu = MenuC;
      Popout = /* @__PURE__ */ stub("Popout");
    }
  });

  // bridge-entry:entry
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-shim:@api/Commands::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/api-commands.js
  init_globals();
  init_jsx();
  init_intl();
  init_core();
  var RequiredMessageOption = { name: "message", description: "The message", type: ApplicationCommandOptionType.STRING, required: true };
  var OptionalMessageOption = { ...RequiredMessageOption, required: false };

  // bridge-shim:@api/Commands::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_stub();

  // bridge-shim:@api/Notifications::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/api-notifications.js
  init_globals();
  init_jsx();
  init_intl();
  init_core();
  var showNotification = (n) => P3.ui.notify({ title: String(n.title ?? ""), body: n.body ? String(n.body) : void 0, image: n.icon, onPress: n.onClick, durationMs: n.noPersist ? 5e3 : 8e3 });

  // bridge-shim:@api/Notifications::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_stub();

  // bridge-stub:@api/PluginManager::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var saveFavoriteGIFs_default = stub("@api/PluginManager");
  var isPluginEnabled = stub("@api/PluginManager.isPluginEnabled");

  // bridge-shim:@api/Settings::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/api-settings.js
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  init_core();
  var store = new Proxy({}, { get: (_, k) => state.settings?.store?.[k], set: (_, k, v) => {
    if (state.settings) state.settings.store[k] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k) => k === "plugins" ? new Proxy({}, { get: () => store }) : k === "store" ? store : store[k]
  });
  var useSettings = () => Settings;
  var SettingsStore = stub("SettingsStore");
  var migratePluginSettings = () => {
  };

  // bridge-shim:@api/Settings::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_stub();

  // vendor/Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-empty:./styles.css::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-stub:@api/HeaderBar::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var equicordToolbox_default = stub("@api/HeaderBar");
  var HeaderBarButton = stub("@api/HeaderBar.HeaderBarButton");

  // bridge-shim:@api/Settings::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-shim:@utils/constants::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/utils-constants.js
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k) => dev(String(k)) });
  var utils_constants_default = stub("constants");

  // bridge-shim:@utils/constants::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_stub();

  // bridge-shim:@utils/types::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/utils-types.js
  init_globals();
  init_jsx();
  init_intl();
  init_core();
  var utils_types_default = definePlugin;

  // bridge-shim:@utils/types::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_stub();

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/equicordToolbox/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();

  // vendor/Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-stub:@api/Notifications/notificationLog::Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var menu_default = stub("@api/Notifications/notificationLog");
  var openNotificationLogModal = stub("@api/Notifications/notificationLog.openNotificationLogModal");

  // bridge-stub:@api/PluginManager::Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var menu_default2 = stub("@api/PluginManager");
  var isPluginEnabled2 = stub("@api/PluginManager.isPluginEnabled");
  var isSettingDisabled = stub("@api/PluginManager.isSettingDisabled");
  var isSettingHidden = stub("@api/PluginManager.isSettingHidden");
  var plugins = stub("@api/PluginManager.plugins");

  // bridge-shim:@api/Settings::Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-stub:@components/settings::Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var menu_default3 = stub("@components/settings");
  var openPluginModal = stub("@components/settings.openPluginModal");
  var openSettingsTabModal = stub("@components/settings.openSettingsTabModal");
  var PluginsTab = stub("@components/settings.PluginsTab");
  var ThemesTab = stub("@components/settings.ThemesTab");

  // vendor/Equicord/src/utils/react.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-shim:@webpack/common::Equicord/src/utils/react.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();

  // vendor/Equicord/src/utils/misc.ts
  init_globals();
  init_jsx();
  init_intl();

  // bridge-stub:@debug/loadLazyChunks::Equicord/src/utils/misc.ts
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var misc_default = stub("@debug/loadLazyChunks");
  var loadLazyChunks = stub("@debug/loadLazyChunks.loadLazyChunks");

  // bridge-shim:@webpack/common::Equicord/src/utils/misc.ts
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();

  // bridge-stub:~plugins::Equicord/src/utils/misc.ts
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var misc_default2 = stub("~plugins");
  var PluginMeta = stub("~plugins.PluginMeta");

  // vendor/Equicord/src/utils/constants.ts
  init_globals();
  init_jsx();
  init_intl();
  var platform = navigator.platform.toLowerCase();
  var IS_WINDOWS = platform.startsWith("win");
  var IS_MAC = platform.startsWith("mac");
  var IS_LINUX = platform.startsWith("linux");
  var IS_MOBILE = navigator.userAgent.includes("Mobi");
  var EquicordDevs = Object.freeze({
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

  // vendor/Equicord/src/utils/lazyReact.tsx
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/src/utils/lazy.ts
  init_globals();
  init_jsx();
  init_intl();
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
  function useAwaiter(factory, providedOpts) {
    const opts = Object.assign({
      fallbackValue: null,
      deps: [],
      onError: null
    }, providedOpts);
    const [state2, setState] = useState2({
      value: opts.fallbackValue,
      error: null,
      pending: true
    });
    useEffect2(() => {
      let isAlive = true;
      if (!state2.pending) setState({ ...state2, pending: true });
      factory().then((value) => {
        if (!isAlive) return;
        setState({ value, error: null, pending: false });
        opts.onSuccess?.(value);
      }).catch((error) => {
        if (!isAlive) return;
        setState({ value: opts.fallbackValue, error, pending: false });
        opts.onError?.(error);
      });
      return () => void (isAlive = false);
    }, opts.deps);
    return [state2.value, state2.error, state2.pending];
  }

  // vendor/Equicord/src/utils/text.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/src/utils/guards.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/src/utils/text.ts
  var wordsFromCamel = (text) => text.split(/(?=[A-Z][a-z])|(?<=[a-z])(?=[A-Z])/).map((w) => /^[A-Z]{2,}$/.test(w) ? w : w.toLowerCase());
  var wordsToTitle = (words) => words.map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");

  // bridge-shim:@utils/types::Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var Plugin = stub("@utils/types.Plugin");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();

  // vendor/Equicord/src/equicordplugins/equicordToolbox/menu.tsx
  function buildPluginMenu() {
    const { showPluginMenu } = settings.use(["showPluginMenu"]);
    const pluginEntries = buildPluginMenuEntries();
    if (!showPluginMenu) return null;
    return /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: "plugins",
        label: "Plugins",
        action: () => openSettingsTabModal(PluginsTab)
      },
      pluginEntries
    );
  }
  function buildPluginMenuEntries(includeEmpty = false) {
    const pluginSettings = useSettings().plugins;
    const [search, setSearch] = useState2("");
    const lowerSearch = search.toLowerCase();
    const sortedPlugins = useMemo2(
      () => Object.values(plugins).sort((a, b) => a.name.localeCompare(b.name)),
      []
    );
    const candidates = useMemo2(
      () => sortedPlugins.filter((p) => {
        if (!isPluginEnabled2(p.name)) return false;
        if (p.name.endsWith("API")) return false;
        const name = p.name.toLowerCase();
        return name.includes(lowerSearch);
      }),
      [lowerSearch]
    );
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(
      Menu.MenuControlItem,
      {
        id: "plugins-search",
        control: (props, ref) => /* @__PURE__ */ __h(
          Menu.MenuSearchControl,
          {
            ...props,
            query: search,
            onChange: setSearch,
            ref
          }
        )
      }
    ), /* @__PURE__ */ __h(Menu.MenuSeparator, null), candidates.map((p) => {
      const options = [];
      let hasAnyOption = false;
      if (p.settings) for (const [key, option] of Object.entries(p.settings.def)) {
        if (isSettingHidden(p.settings, option)) continue;
        hasAnyOption = true;
        const s = pluginSettings[p.name];
        const baseProps = {
          id: `${p.name}-${key}`,
          key,
          label: wordsToTitle(wordsFromCamel(key)),
          disabled: isSettingDisabled(p.settings, option)
        };
        switch (option.type) {
          case OptionType.BOOLEAN:
            options.push(
              /* @__PURE__ */ __h(
                Menu.MenuCheckboxItem,
                {
                  ...baseProps,
                  checked: s[key],
                  action: () => {
                    s[key] = !s[key];
                    if (option.restartNeeded) showToast({ text: "Restart to apply the change" });
                  }
                }
              )
            );
            break;
          case OptionType.SELECT:
            options.push(
              /* @__PURE__ */ __h(Menu.MenuItem, { ...baseProps }, option.options.map((opt) => /* @__PURE__ */ __h(
                Menu.MenuRadioItem,
                {
                  group: `${p.name}-${key}`,
                  id: `${p.name}-${key}-${opt.value}`,
                  key: opt.label,
                  label: opt.label,
                  checked: s[key] === opt.value,
                  action: () => {
                    s[key] = opt.value;
                    if (option.restartNeeded) showToast({ text: "Restart to apply the change" });
                  }
                }
              )))
            );
            break;
          case OptionType.SLIDER:
            if (option.stickToMarkers || option.componentProps) continue;
            options.push(
              /* @__PURE__ */ __h(
                Menu.MenuControlItem,
                {
                  ...baseProps,
                  control: (props, ref) => /* @__PURE__ */ __h(
                    Menu.MenuSliderControl,
                    {
                      ref,
                      ...props,
                      minValue: option.markers[0],
                      maxValue: option.markers.at(-1),
                      value: s[key],
                      onChange: (v) => s[key] = v
                    }
                  )
                }
              )
            );
            break;
        }
      }
      const hasVisibleOptions = options.length > 0;
      const shouldSkip = !hasVisibleOptions && !(includeEmpty && hasAnyOption);
      if (shouldSkip) return null;
      return /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: `${p.name}-menu`,
          key: p.name,
          label: p.name,
          action: () => openPluginModal(p)
        },
        hasVisibleOptions && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Menu.MenuGroup, { label: p.name }, options), /* @__PURE__ */ __h(Menu.MenuSeparator, null), /* @__PURE__ */ __h(
          Menu.MenuItem,
          {
            id: `${p.name}-open`,
            label: "Open Settings",
            action: () => openPluginModal(p)
          }
        ))
      );
    }));
  }
  function buildThemeMenu() {
    return /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: "themes",
        label: "Themes",
        action: () => openSettingsTabModal(ThemesTab)
      },
      buildThemeMenuEntries()
    );
  }
  function buildThemeMenuEntries() {
    const { useQuickCss, enabledThemes } = useSettings(["useQuickCss", "enabledThemes"]);
    const [themes] = useAwaiter(VencordNative.themes.getThemesList);
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(
      Menu.MenuCheckboxItem,
      {
        id: "toggle-quickcss",
        checked: useQuickCss,
        label: "Enable QuickCSS",
        action: () => {
          Settings.useQuickCss = !useQuickCss;
        }
      }
    ), /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: "edit-quickcss",
        label: "Edit QuickCSS",
        action: () => VencordNative.quickCss.openEditor()
      }
    ), /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: "manage-themes",
        label: "Manage Themes",
        action: () => openSettingsTabModal(ThemesTab)
      }
    ), !!themes?.length && /* @__PURE__ */ __h(Menu.MenuGroup, null, themes.map((theme) => /* @__PURE__ */ __h(
      Menu.MenuCheckboxItem,
      {
        id: `theme-${theme.fileName}`,
        key: theme.fileName,
        label: theme.fileName,
        checked: enabledThemes.includes(theme.fileName),
        action: () => {
          if (enabledThemes.includes(theme.fileName)) {
            Settings.enabledThemes = enabledThemes.filter((t) => t !== theme.fileName);
          } else {
            Settings.enabledThemes = [...enabledThemes, theme.fileName];
          }
        }
      }
    ))));
  }
  function buildCustomPluginEntries() {
    const pluginEntries = [];
    for (const plugin of Object.values(plugins)) {
      if (plugin.toolboxActions && isPluginEnabled2(plugin.name)) {
        const entries = typeof plugin.toolboxActions === "function" ? plugin.toolboxActions() : Object.entries(plugin.toolboxActions).map(([text, action]) => {
          const key = `${plugin.name}-${text}`;
          return /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: key,
              key,
              label: text,
              action
            }
          );
        });
        if (!entries || Array.isArray(entries) && entries.length === 0) continue;
        pluginEntries.push({
          plugin,
          node: /* @__PURE__ */ __h(Menu.MenuGroup, { label: plugin.name, key: `${plugin.name}-group` }, entries)
        });
      }
    }
    if (pluginEntries.length <= 5)
      return pluginEntries.map((e) => e.node);
    const submenuEntries = pluginEntries.map(({ node, plugin }) => /* @__PURE__ */ __h(
      Menu.MenuItem,
      {
        id: `${plugin.name}-menu`,
        key: `${plugin.name}-menu`,
        label: plugin.name,
        action: () => openPluginModal(plugin)
      },
      node
    ));
    return /* @__PURE__ */ __h(Menu.MenuGroup, null, submenuEntries);
  }
  function renderPopout(onClose) {
    return /* @__PURE__ */ __h(
      Menu.Menu,
      {
        navId: "vc-toolbox",
        onClose
      },
      /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "notifications",
          label: "Open Notification Log",
          action: openNotificationLogModal
        }
      ),
      buildThemeMenu(),
      buildPluginMenu(),
      buildCustomPluginEntries()
    );
  }

  // vendor/Equicord/src/equicordplugins/equicordToolbox/index.tsx
  var settings = definePluginSettings({
    showPluginMenu: {
      type: OptionType.BOOLEAN,
      default: true,
      description: "Show the plugins menu in the toolbox"
    }
  });
  function Icon(props) {
    return /* @__PURE__ */ __h("svg", { viewBox: "0 0 443 443", width: 20, height: 20, ...props }, /* @__PURE__ */ __h("path", { fill: "currentColor", d: "M221.5.6C99.2.6,0,99.7,0,222.1s99.2,221.5,221.5,221.5,221.5-99.2,221.5-221.5S343.8.6,221.5.6ZM221.5,363.3c-78.3,0-141.8-63.5-141.8-141.8s63.5-141.8,141.8-141.8,141.8,63.5,141.8,141.8-63.5,141.8-141.8,141.8Z" }), /* @__PURE__ */ __h("path", { fill: "currentColor", d: "M438.3,175C421,90.1,354.7,23.1,269.9,5.1,145-21.3,33.1,57.6,6.2,169.5c-3.4,14.1,4.6,28.5,18.4,33.1l2.7.9c24.7,8.2,51.8-4.7,60.4-29.3,19.4-55.6,72.5-95.4,134.9-95,44.3.3,84.1,21.2,109.9,53.7l-63.3,29.5c-7.9-7-17.5-12.5-28.5-15.7-35.6-10.3-73.8,7.7-88.5,41.7-17.2,39.8,3.3,85.4,43.9,99.4,37.9,13,79.7-6.9,93.5-44.5,2.6-7.2,4.1-14.5,4.4-21.8l66-30.8c1.8,8.2,2.9,16.6,3.2,25.2,1.2,34-9.6,65.5-28.5,90.5-17.8,23.6-10.5,57.4,15.7,71.1l1.3.7c10.4,5.5,23.3,3.4,31.4-5.2,46.8-49.9,70.8-121.4,55.2-198Z" }), /* @__PURE__ */ __h("path", { fill: "currentColor", transform: "translate(319.7 -16.5) rotate(65)", d: "M172.8,152.7h0c17.7,0,32,14.3,32,32v148h-64v-148c0-17.7,14.3-32,32-32Z" }));
  }
  function VencordPopoutButton() {
    const buttonRef = useRef2(null);
    const [show, setShow] = useState2(false);
    return /* @__PURE__ */ __h(
      Popout,
      {
        position: "bottom",
        align: "center",
        spacing: 0,
        animation: Popout.Animation.NONE,
        shouldShow: show,
        onRequestClose: () => setShow(false),
        targetElementRef: buttonRef,
        renderPopout: () => renderPopout(() => setShow(false))
      },
      (_, { isShown }) => /* @__PURE__ */ __h(
        HeaderBarButton,
        {
          ref: buttonRef,
          className: "vc-toolbox-btn",
          onClick: () => setShow((v) => !v),
          tooltip: isShown ? null : "Equicord Toolbox",
          icon: Icon,
          selected: isShown
        }
      )
    );
  }
  migratePluginSettings("EquicordToolbox", "VencordToolbox");
  var equicordToolbox_default2 = utils_types_default({
    name: "EquicordToolbox",
    description: "Adds a button next to the inbox button in the channel header that houses Equicord quick actions",
    tags: ["Voice", "Accessibility"],
    authors: [Devs.Ven, Devs.AutumnVN],
    dependencies: ["HeaderBarAPI"],
    settings,
    headerBarButton: {
      icon: Icon,
      render: VencordPopoutButton,
      priority: 1337
    }
  });

  // bridge-shim:@utils/constants::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-shim:@utils/types::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // vendor/Equicord/src/utils/web.ts
  init_globals();
  init_jsx();
  init_intl();

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();
  var UserSettingsActionCreators = stub("@webpack/common.UserSettingsActionCreators");

  // vendor/Equicord/src/equicordplugins/saveFavoriteGIFs/index.tsx
  async function saveContentToFile(content, filename) {
    try {
      if (true) {
        const data = new TextEncoder().encode(content);
        await DiscordNative.fileManager.saveWithDialog(data, filename);
      } else {
        const file = new File([content], filename, { type: "text/plain" });
        saveFile(file);
      }
      showNotification({
        title: "Save Favorite GIFs",
        body: `Saved GIFs successfully as ${filename}`,
        color: "var(--text-positive)"
      });
    } catch (error) {
      console.error(error);
      showNotification({
        title: "Save Favorite GIFs",
        body: "Failed to save GIFs",
        color: "var(--text-danger)"
      });
    }
  }
  function getGifUrls() {
    return Object.keys(UserSettingsActionCreators.FrecencyUserSettingsActionCreators.getCurrentValue().favoriteGifs.gifs);
  }
  async function saveAllGifs() {
    const filename = `favorite-gifs-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.txt`;
    const gifUrls = getGifUrls();
    if (gifUrls.length === 0) {
      showNotification({ title: "Save Favorite GIFs", body: "No favorite GIFs found..?" });
      return;
    }
    const content = gifUrls.join("\n");
    await saveContentToFile(content, filename);
  }
  async function saveWorkingGifs() {
    const gifUrls = getGifUrls();
    if (gifUrls.length === 0) {
      showNotification({ title: "Save Favorite GIFs", body: "No favorite GIFs found?" });
      return;
    }
    showNotification({
      title: "Save Favorite GIFs",
      body: `Testing ${gifUrls.length} GIFs.. This may take a moment...`
    });
    const workingUrls = [];
    await Promise.all(gifUrls.map(async (url) => {
      try {
        const response = await fetch(url, { method: "HEAD" });
        if (response.ok) workingUrls.push(url);
      } catch (e) {
        try {
          const response = await fetch(url);
          if (response.ok) workingUrls.push(url);
        } catch (err) {
        }
      }
    }));
    if (workingUrls.length === 0) {
      showNotification({ title: "Save Favorite GIFs", body: "None of your saved GIFs appear to be working." });
      return;
    }
    const filename = `working-gifs-${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.txt`;
    const content = workingUrls.join("\n");
    await saveContentToFile(content, filename);
    showNotification({
      title: "Save Favorite GIFs",
      body: `Filtered ${gifUrls.length - workingUrls.length} possibly broken GIFs. Saved ${workingUrls.length} working GIFs.`,
      color: "var(--text-positive)"
    });
  }
  var settings2 = definePluginSettings({
    showToolboxButton: {
      description: "Show 'Save Favorite GIFs' button in Equicord Toolbox (Requires Reload)",
      type: OptionType.BOOLEAN,
      default: true,
      restartNeeded: true,
      get hidden() {
        return !isPluginEnabled(equicordToolbox_default2.name);
      }
    }
  });
  var saveFavoriteGIFs_default2 = utils_types_default({
    name: "SaveFavoriteGIFs",
    description: "Export favorited GIF urls",
    dependencies: ["CommandsAPI"],
    tags: ["Emotes", "Utility"],
    authors: [Devs.thororen],
    settings: settings2,
    commands: [
      {
        name: "savegifs",
        description: "Save all favorite GIF urls to a text file",
        inputType: ApplicationCommandInputType.BUILT_IN,
        execute: saveAllGifs
      },
      {
        name: "saveworkinggifs",
        description: "Test all favorite GIFs and only save the ones that are still working",
        inputType: ApplicationCommandInputType.BUILT_IN,
        execute: saveWorkingGifs
      }
    ],
    toolboxActions() {
      const { showToolboxButton } = settings2.use(["showToolboxButton"]);
      if (!showToolboxButton) return null;
      return /* @__PURE__ */ __h(
        Menu.MenuItem,
        {
          id: "save-favorite-gifs-toolbox",
          label: "Save Favorite GIFs",
          action: saveAllGifs
        }
      );
    }
  });

  // bridge-entry:entry
  init_core();
  startPlugin(saveFavoriteGIFs_default2, "".split(" "));
})();
