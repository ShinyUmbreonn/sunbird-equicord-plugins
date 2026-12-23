// @description Shows an indicator when a user is in a Voice Channel (Equicord UserVoiceShow, some features missing)
// @version 1.1.0
// @author Equicord (bridged)
// @permissions gateway discord messages http

(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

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
      btoa = (s2) => {
        s2 = String(s2);
        let out = "";
        for (let i = 0; i < s2.length; i += 3) {
          const a = s2.charCodeAt(i), b = s2.charCodeAt(i + 1), c = s2.charCodeAt(i + 2);
          out += A[a >> 2] + A[(a & 3) << 4 | (b || 0) >> 4] + (i + 1 < s2.length ? A[(b & 15) << 2 | (c || 0) >> 6] : "=") + (i + 2 < s2.length ? A[c & 63] : "=");
        }
        return out;
      };
      atob = (s2) => {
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
      utf8Encode = (s2) => {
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
        encode(s2 = "") {
          return utf8Encode(s2);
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
  function vcMember(m) {
    if (!m || "userId" in m) return m;
    const top = state.guilds.get(m.guildId)?.roleList?.filter((r) => m.roles?.includes(r.id)).sort((a, b) => b.position - a.position) ?? [];
    const color = top.find((r) => r.color)?.color;
    return { ...m, userId: m.user_id ?? m.user?.id, guildId: m.guildId, nick: m.nick ?? null, roles: m.roles ?? [], joinedAt: m.joined_at, premiumSince: m.premium_since ?? null, communicationDisabledUntil: m.communication_disabled_until ?? null, colorString: color ? `#${color.toString(16).padStart(6, "0")}` : void 0, highestRoleId: top[0]?.id, hoistRoleId: top.find((r) => r.hoist)?.id };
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
  async function openDm(user) {
    const id = String([].concat(user)[0]);
    const res = await P2.discord.post("/users/@me/channels", { recipients: [id] });
    if (res.ok) go(`/channels/@me/${res.json().id}`);
    return res.ok ? res.json().id : void 0;
  }
  var P2, quiet, parse, list, dry, lastChannel, here, setDry, state, noteChannel, setMe, setUser, setChannel, setMember, setVoice, setPresence, setRelationship, on, sql, J, pick, authors, LOAD, wanted, batch, marks, askUser, askMember, userOf, memberOf, askGuildMembers, membersOf, goToMessage;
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
      memberOf = (g2, id) => {
        want("members");
        const m = state.members.get(`${g2}:${id}`);
        if (!m) askMember(`${g2}:${id}`);
        return vcMember(m);
      };
      askGuildMembers = batch(async ([...guilds]) => {
        for (const g2 of guilds) for (const r of await sql(`SELECT ${J} AS v FROM members WHERE k LIKE ?`, `${g2}:%`) ?? []) setMember(g2, parse(r.v));
      });
      membersOf = (g2) => {
        want("members");
        askGuildMembers(g2);
        return [...state.members.values()].filter((m) => m.guildId === g2).map(vcMember);
      };
      goToMessage = (channel, message, guild = state.channels.get(channel)?.guild_id ?? (channel === state.channelId ? state.guildId : null)) => go(`/channels/${guild ?? "@me"}/${channel}${message ? `/${message}` : ""}`);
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
    const settings3 = { def, store: store3, plain: store3, use: () => store3, pluginName: "", onChange() {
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
  function fluxDispatch(e) {
    const m = e?.message;
    if (e?.type === "MESSAGE_DELETE" && P3.messages) P3.messages.deleteLocal(e.channelId, e.id);
    else if (e?.type === "MESSAGE_UPDATE" && m && P3.messages) P3.messages.updateLocal({ ...m, channel_id: m.channel_id ?? m.channelId });
    else warn(`FluxDispatcher.dispatch(${e?.type}) can't reach Phoenix`);
    return Promise.resolve();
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
  function fluxUnsubscribe(type, cb) {
    for (const e of subs.get(type) ?? []) if (e.cb === cb) e.alive = false;
  }
  function fluxAddInterceptor(fn) {
    report.interceptors++;
    for (const type of INTERCEPTED) {
      const info = FLUX[type];
      const sig = P3.gateway?.[info.sig];
      if (!sig) continue;
      try {
        P3.hook(sig, { before(p) {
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
  var P3, OptionType, report, skip, warn, cleanups, onCleanup, quietCopy, TYPE_NAME, safeName, said, isSub, optionsOf, subsOf, sendListeners, editListeners, sendHooked, editHooked, camelType, FLUX, relationship, channelEvent, memberEvent, voiceOf, fluxInfo, LOCAL, subs, INTERCEPTED, MENU_ITEM, rowKey, DRY_MESSAGE, GUARD;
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
      INTERCEPTED = ["MESSAGE_CREATE", "MESSAGE_UPDATE", "MESSAGE_DELETE"];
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
  var React, useState2, useEffect2, useLayoutEffect2, useMemo2, useCallback2, useRef2, useReducer2, useContext2, createContext2, Fragment2, memo2, forwardRef2, ReactDOM, createRoot, useStateFromStores, useStateFromStoresArray, useStateFromStoresObject, useForceUpdater, noop, NEEDS, store2, UserStore, ChannelStore, SelectedChannelStore, SelectedGuildStore, GuildStore, GuildRoleStore, GuildMemberStore, msgList, MessageStore, REL, RelationshipStore, VoiceStateStore, voiceState, PermissionStore, UserProfileStore, PresenceStore, MediaEngineStore, ThemeStore, EmojiStore, WindowStore, StreamerModeStore, AuthenticationStore, ApplicationStreamingStore, DraftStore, ReadStateStore, FluxDispatcher, Flux, withQuery, rest, RestAPI, E, Constants, PermissionsBits, CDN, defaultAvatar, IconUtils, SnowflakeUtils, showToast, Toasts, Alerts, Clipboard, visit, NavigationRouter, Parser, MessageActions, UserUtils, PrivateChannelsActions, openModal, openModalLazy, closeModal, closeAllModals, ModalRoot, ModalHeader, ModalContent, ModalFooter, ModalCloseButton, ModalSize, ContextMenuApi, part, mk2, MenuC, Menu, Tooltip, TextInput, TextArea, Select, SearchableSelect, Switch, Slider, Button, Clickable, Text, Forms, Avatar, Popout, Timestamp, lodash, moment, zustand, i18n, SettingsRouter, SettingsRouterAction, ExpressionPickerStore, ComponentDispatch, InviteActions, FluxHooks, FocusLock, Constants_, TextAreaRef, ChannelActionCreators, GuildActions, ColorUtils;
  var init_webpack_common = __esm({
    "shims/webpack-common.js"() {
      init_globals();
      init_jsx();
      init_intl();
      init_stub();
      init_react();
      init_core();
      init_state();
      React = react_default;
      ({ useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports);
      ReactDOM = /* @__PURE__ */ stub("ReactDOM");
      createRoot = /* @__PURE__ */ stub("createRoot");
      useStateFromStores = (_stores, fn) => fn();
      useStateFromStoresArray = (_s, fn) => fn();
      useStateFromStoresObject = (_s, fn) => fn();
      useForceUpdater = () => () => {
      };
      noop = () => {
      };
      NEEDS = { UserStore: "users", ChannelStore: "channels", GuildStore: "guilds", GuildRoleStore: "guilds", GuildMemberStore: "members", MessageStore: "messages", RelationshipStore: "relationships", VoiceStateStore: "voice", PresenceStore: "presences" };
      store2 = (name, impl) => new Proxy({ addChangeListener: noop, removeChangeListener: noop, addReactChangeListener: noop, removeReactChangeListener: noop, ...impl }, {
        get: (t, k) => (NEEDS[name] && want(NEEDS[name]), k in t ? t[k] : typeof k === "symbol" || k === "then" ? void 0 : stub(`${name}.${String(k)}`))
      });
      UserStore = /* @__PURE__ */ store2("UserStore", {
        getCurrentUser: () => state.me,
        getUser: userOf,
        getUsers: () => Object.fromEntries(state.users),
        getUserCount: () => state.users.size,
        findByTag: (name) => [...state.users.values()].find((u) => u.username === name),
        filter: (fn) => [...state.users.values()].filter(fn),
        forEach: (fn) => state.users.forEach(fn)
      });
      ChannelStore = /* @__PURE__ */ store2("ChannelStore", {
        getChannel: (id) => id ? channelObj(id) : void 0,
        getBasicChannel: (id) => id ? channelObj(id) : void 0,
        hasChannel: (id) => state.channels.has(id),
        getDMFromUserId: (u) => [...state.channels.values()].find((c) => c.type === 1 && c.recipient_ids?.includes(u))?.id,
        getMutableGuildChannelsForGuild: (g2) => Object.fromEntries([...state.channels].filter(([, c]) => c.guild_id === g2)),
        getChannelIds: (g2) => [...state.channels].filter(([, c]) => c.guild_id === g2).map(([id]) => id),
        getSortedPrivateChannels: () => [...state.channels.values()].filter((c) => c.type === 1 || c.type === 3).sort((a, b) => BigInt(b.last_message_id ?? 0) > BigInt(a.last_message_id ?? 0) ? 1 : -1).map((c) => channelObj(c.id))
      });
      SelectedChannelStore = /* @__PURE__ */ store2("SelectedChannelStore", {
        getChannelId: () => state.channelId,
        getCurrentlySelectedChannelId: () => state.channelId,
        getMostRecentSelectedTextChannelId: () => state.channelId,
        getVoiceChannelId: () => state.voice.get(state.me?.id)?.channel_id ?? null,
        getLastSelectedChannelId: () => state.channelId
      });
      SelectedGuildStore = /* @__PURE__ */ store2("SelectedGuildStore", {
        getGuildId: () => state.guildId,
        getLastSelectedGuildId: () => state.guildId
      });
      GuildStore = /* @__PURE__ */ store2("GuildStore", {
        getGuild: (id) => state.guilds.get(id),
        getGuilds: () => Object.fromEntries(state.guilds),
        getGuildsArray: () => [...state.guilds.values()],
        getGuildIds: () => [...state.guilds.keys()],
        getGuildCount: () => state.guilds.size,
        getRoles: (id) => state.guilds.get(id)?.roles ?? {},
        getRole: (g2, r) => state.guilds.get(g2)?.roles[r]
      });
      GuildRoleStore = /* @__PURE__ */ store2("GuildRoleStore", {
        getRole: (g2, r) => state.guilds.get(g2)?.roles[r],
        getSortedRoles: (g2) => [...state.guilds.get(g2)?.roleList ?? []].sort((a, b) => b.position - a.position),
        getRolesSnapshot: (g2) => state.guilds.get(g2)?.roles ?? {},
        getEveryoneRole: (g2) => state.guilds.get(g2)?.roles[g2]
      });
      GuildMemberStore = /* @__PURE__ */ store2("GuildMemberStore", {
        getMember: memberOf,
        getTrueMember: memberOf,
        getSelfMember: (g2) => memberOf(g2, state.me?.id),
        getNick: (g2, u) => memberOf(g2, u)?.nick ?? null,
        isMember: (g2, u) => !!memberOf(g2, u),
        getMembers: membersOf,
        getMemberIds: (g2) => membersOf(g2).map((m) => m.userId)
      });
      msgList = (id) => {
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
      MessageStore = /* @__PURE__ */ store2("MessageStore", {
        getMessage: (c, id) => vcMessage((state.messages.get(c) ?? []).find((m) => m.id === id)),
        getMessages: msgList,
        getLastMessage: (c) => vcMessage((state.messages.get(c) ?? []).at(-1)),
        getRawMessages: (c) => Object.fromEntries((state.messages.get(c) ?? []).map((m) => [m.id, m])),
        jumpedMessageId: () => void 0
      });
      REL = { friend: 1, blocked: 2, incoming: 3, outgoing: 4, implicit: 5 };
      RelationshipStore = /* @__PURE__ */ store2("RelationshipStore", {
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
      VoiceStateStore = /* @__PURE__ */ store2("VoiceStateStore", {
        getVoiceStateForUser: (id) => {
          const v = state.voice.get(id);
          return v && voiceState(v);
        },
        getVoiceStatesForChannel: (c) => Object.fromEntries([...state.voice.values()].filter((v) => v.channel_id === c).map((v) => [v.user_id, voiceState(v)])),
        getAllVoiceStates: () => {
          var _a;
          const out = {};
          for (const v of state.voice.values()) (out[_a = v.guild_id ?? "@me"] ?? (out[_a] = {}))[v.user_id] = voiceState(v);
          return out;
        },
        getVoiceChannelId: (id) => state.voice.get(id)?.channel_id,
        isInChannel: (c, id) => state.voice.get(id ?? state.me?.id)?.channel_id === c
      });
      voiceState = (v) => ({ userId: v.user_id, channelId: v.channel_id, guildId: v.guild_id, sessionId: v.session_id, mute: !!v.mute, deaf: !!v.deaf, selfMute: !!v.self_mute, selfDeaf: !!v.self_deaf, selfVideo: !!v.self_video, selfStream: !!v.self_stream });
      PermissionStore = /* @__PURE__ */ store2("PermissionStore", { can: () => true, canWithPartialContext: () => true, getChannelPermissions: () => 0n, getGuildPermissions: () => 0n });
      UserProfileStore = /* @__PURE__ */ store2("UserProfileStore", { getUserProfile: () => void 0, isFetchingProfile: () => false });
      PresenceStore = /* @__PURE__ */ store2("PresenceStore", {
        getStatus: (id) => state.presences.get(id)?.status ?? "offline",
        getActivities: (id) => state.presences.get(id)?.activities ?? [],
        getClientStatus: (id) => state.presences.get(id)?.client_status ?? {},
        getState: () => {
          const all = [...state.presences];
          return { statuses: Object.fromEntries(all.map(([k, p]) => [k, p.status])), activities: Object.fromEntries(all.map(([k, p]) => [k, p.activities ?? []])), clientStatuses: Object.fromEntries(all.map(([k, p]) => [k, p.client_status ?? {}])) };
        }
      });
      MediaEngineStore = /* @__PURE__ */ store2("MediaEngineStore", {});
      ThemeStore = /* @__PURE__ */ store2("ThemeStore", { theme: "dark", isDarkTheme: () => true });
      EmojiStore = /* @__PURE__ */ store2("EmojiStore", { getCustomEmojiById: () => void 0, getGuildEmoji: (g2) => state.guilds.get(g2)?.emojis ?? [], getUsableCustomEmojis: () => [], getDisambiguatedEmojiContext: () => ({}) });
      WindowStore = /* @__PURE__ */ store2("WindowStore", { isFocused: () => true });
      StreamerModeStore = /* @__PURE__ */ store2("StreamerModeStore", { enabled: false });
      AuthenticationStore = /* @__PURE__ */ store2("AuthenticationStore", { getId: () => state.me?.id, isAuthenticated: () => !!state.me });
      ApplicationStreamingStore = /* @__PURE__ */ store2("ApplicationStreamingStore", { getAllActiveStreams: () => [], getCurrentUserActiveStream: () => null });
      DraftStore = /* @__PURE__ */ store2("DraftStore", { getDraft: () => "" });
      ReadStateStore = /* @__PURE__ */ store2("ReadStateStore", { getUnreadCount: () => 0, hasUnread: () => false, getMentionCount: () => 0 });
      FluxDispatcher = {
        subscribe: fluxSubscribe,
        unsubscribe: fluxUnsubscribe,
        addInterceptor: fluxAddInterceptor,
        dispatch: fluxDispatch,
        _interceptors: [],
        isDispatching: () => false,
        waitForDispatch: () => Promise.resolve(),
        wait: (f) => f()
      };
      Flux = /* @__PURE__ */ stub("Flux");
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
      CDN = "https://cdn.discordapp.com";
      defaultAvatar = (id) => `${CDN}/embed/avatars/${Number((BigInt(id || 0) >> 22n) % 6n)}.png`;
      IconUtils = {
        getUserAvatarURL: (u, animated = false, size = 128) => u?.avatar ? `${CDN}/avatars/${u.id}/${u.avatar}.${animated && u.avatar.startsWith("a_") ? "gif" : "png"}?size=${size}` : defaultAvatar(u?.id),
        getDefaultAvatarURL: (id) => defaultAvatar(id),
        getGuildIconURL: (g2) => g2?.icon ? `${CDN}/icons/${g2.id}/${g2.icon}.png` : void 0,
        getUserBannerURL: ({ id, banner, canAnimate = false, size = 512 }) => banner ? `${CDN}/banners/${id}/${banner}.${canAnimate && banner.startsWith("a_") ? "gif" : "png"}?size=${size}` : void 0,
        getEmojiURL: ({ id, animated, size = 48 }) => `${CDN}/emojis/${id}.${animated ? "gif" : "png"}?size=${size}`,
        getGuildBannerURL: (g2) => g2?.banner ? `${CDN}/banners/${g2.id}/${g2.banner}.png` : void 0,
        getChannelIconURL: () => void 0
      };
      SnowflakeUtils = {
        extractTimestamp: (id) => Number((BigInt(id) >> 22n) + 1420070400000n),
        fromTimestamp: (ts) => String(BigInt(ts) - 1420070400000n << 22n),
        age: (id) => Date.now() - Number((BigInt(id) >> 22n) + 1420070400000n),
        compare: (a, b) => BigInt(a) < BigInt(b) ? -1 : BigInt(a) > BigInt(b) ? 1 : 0
      };
      showToast = (m) => P3.ui.toast(typeof m === "string" ? m : String(m?.text ?? m?.message ?? ""));
      Toasts = { show: (t) => showToast(t), pop: noop, create: (message, type, opts) => ({ message, type, id: opts?.id ?? "t", options: opts }), Type: { MESSAGE: 0, SUCCESS: 1, FAILURE: 2, CUSTOM: 3, CLIP: 4 }, Position: { TOP: 0, BOTTOM: 1 } };
      Alerts = {
        show: async ({ title, body, confirmText = "OK", cancelText, onConfirm, onCancel }) => {
          const text = typeof body === "string" ? body : textOf(body);
          const pick2 = await P3.ui.choose({ title: typeof title === "string" ? title : void 0, message: text || " ", options: cancelText ? [confirmText, cancelText] : [confirmText] });
          if (pick2 === 0) onConfirm?.();
          else onCancel?.();
        },
        close: noop,
        confirm: async () => false
      };
      Clipboard = { copy: (t) => P3.ui.copy(String(t)), SUPPORTS_COPY: true };
      visit = (path) => {
        if (!go(path)) warn(`can't open ${path}`);
      };
      NavigationRouter = { transitionTo: visit, transitionToGuild: (g2, c, m) => visit(`/channels/${g2 ?? "@me"}${c ? `/${c}` : ""}${m ? `/${m}` : ""}`), back: noop, forward: noop, getHistory: () => ({ location: { pathname: state.channelId ? `/channels/${state.guildId ?? "@me"}/${state.channelId}` : "/" } }) };
      Parser = { parse: (s2) => s2, parseTopic: (s2) => s2, defaultRules: {}, reactParserFor: () => (s2) => s2 };
      MessageActions = {
        sendMessage: async (c, m) => {
          const r = await P3.discord.post(`/channels/${c}/messages`, { content: m.content });
          return r.json();
        },
        editMessage: async (c, id, m) => (await P3.discord.patch(`/channels/${c}/messages/${id}`, m)).json(),
        deleteMessage: async (c, id) => {
          await P3.discord.delete(`/channels/${c}/messages/${id}`);
        },
        fetchMessages: async ({ channelId, limit = 50, before, after }) => {
          const r = await P3.discord.get(`/channels/${channelId}/messages?limit=${limit}${before ? `&before=${before}` : ""}${after ? `&after=${after}` : ""}`);
          return r.ok ? r.json() : [];
        },
        receiveMessage: noop,
        startEditMessage: noop,
        endEditMessage: noop,
        editMessageOptimistic: noop,
        jumpToMessage: ({ channelId, messageId }) => goToMessage(channelId, messageId)
      };
      UserUtils = { getUser: async (id) => {
        const r = await P3.discord.get(`/users/${id}`);
        if (!r.ok) return void 0;
        const u = vcUser(r.json());
        state.users.set(id, u);
        return u;
      } };
      PrivateChannelsActions = { openPrivateChannel: (r) => openDm(r?.recipientIds ?? r) };
      openModal = (render) => {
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
      openModalLazy = async (load) => openModal(await load());
      closeModal = noop;
      closeAllModals = noop;
      ModalRoot = /* @__PURE__ */ stub("ModalRoot");
      ModalHeader = /* @__PURE__ */ stub("ModalHeader");
      ModalContent = /* @__PURE__ */ stub("ModalContent");
      ModalFooter = /* @__PURE__ */ stub("ModalFooter");
      ModalCloseButton = /* @__PURE__ */ stub("ModalCloseButton");
      ModalSize = { SMALL: "small", MEDIUM: "medium", LARGE: "large", DYNAMIC: "dynamic" };
      ContextMenuApi = { openContextMenu: noop, closeContextMenu: noop, openContextMenuLazy: noop };
      part = (type) => (props) => createElement(type, props);
      mk2 = (type) => {
        const f = (props, ...c) => createElement(type, props, ...c);
        f.displayName = type;
        return f;
      };
      MenuC = {};
      for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
      Menu = MenuC;
      Tooltip = ({ children }) => typeof children === "function" ? children({}) : children;
      TextInput = /* @__PURE__ */ stub("TextInput");
      TextArea = /* @__PURE__ */ stub("TextArea");
      Select = /* @__PURE__ */ stub("Select");
      SearchableSelect = /* @__PURE__ */ stub("SearchableSelect");
      Switch = /* @__PURE__ */ stub("Switch");
      Slider = /* @__PURE__ */ stub("Slider");
      Button = /* @__PURE__ */ stub("Button");
      Clickable = /* @__PURE__ */ stub("Clickable");
      Text = /* @__PURE__ */ stub("Text");
      Forms = /* @__PURE__ */ stub("Forms");
      Avatar = /* @__PURE__ */ stub("Avatar");
      Popout = /* @__PURE__ */ stub("Popout");
      Timestamp = /* @__PURE__ */ stub("Timestamp");
      lodash = /* @__PURE__ */ stub("lodash");
      moment = /* @__PURE__ */ stub("moment");
      zustand = /* @__PURE__ */ stub("zustand");
      i18n = /* @__PURE__ */ stub("i18n");
      SettingsRouter = /* @__PURE__ */ stub("SettingsRouter");
      SettingsRouterAction = /* @__PURE__ */ stub("SettingsRouterAction");
      ExpressionPickerStore = /* @__PURE__ */ stub("ExpressionPickerStore");
      ComponentDispatch = /* @__PURE__ */ stub("ComponentDispatch");
      InviteActions = /* @__PURE__ */ stub("InviteActions");
      FluxHooks = /* @__PURE__ */ stub("FluxHooks");
      FocusLock = /* @__PURE__ */ stub("FocusLock");
      Constants_ = Constants;
      TextAreaRef = /* @__PURE__ */ stub("TextAreaRef");
      ChannelActionCreators = /* @__PURE__ */ stub("ChannelActionCreators");
      GuildActions = /* @__PURE__ */ stub("GuildActions");
      ColorUtils = { hexToRgb: (h) => {
        const m = /^#?([0-9a-f]{6})$/i.exec(h);
        return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : [0, 0, 0];
      } };
    }
  });

  // bridge-shim:@webpack/common::Equicord/src/utils/text.ts
  var text_exports = {};
  __export(text_exports, {
    Alerts: () => Alerts,
    ApplicationStreamingStore: () => ApplicationStreamingStore,
    AuthenticationStore: () => AuthenticationStore,
    Avatar: () => Avatar,
    Button: () => Button,
    ChannelActionCreators: () => ChannelActionCreators,
    ChannelStore: () => ChannelStore,
    Clickable: () => Clickable,
    Clipboard: () => Clipboard,
    ColorUtils: () => ColorUtils,
    ComponentDispatch: () => ComponentDispatch,
    Constants: () => Constants,
    Constants_: () => Constants_,
    ContextMenuApi: () => ContextMenuApi,
    DraftStore: () => DraftStore,
    EmojiStore: () => EmojiStore,
    ExpressionPickerStore: () => ExpressionPickerStore,
    Flux: () => Flux,
    FluxDispatcher: () => FluxDispatcher,
    FluxHooks: () => FluxHooks,
    FocusLock: () => FocusLock,
    Forms: () => Forms,
    Fragment: () => Fragment2,
    GuildActions: () => GuildActions,
    GuildMemberStore: () => GuildMemberStore,
    GuildRoleStore: () => GuildRoleStore,
    GuildStore: () => GuildStore,
    IconUtils: () => IconUtils,
    InviteActions: () => InviteActions,
    MediaEngineStore: () => MediaEngineStore,
    Menu: () => Menu,
    MessageActions: () => MessageActions,
    MessageStore: () => MessageStore,
    ModalCloseButton: () => ModalCloseButton,
    ModalContent: () => ModalContent,
    ModalFooter: () => ModalFooter,
    ModalHeader: () => ModalHeader,
    ModalRoot: () => ModalRoot,
    ModalSize: () => ModalSize,
    NavigationRouter: () => NavigationRouter,
    Parser: () => Parser,
    PermissionStore: () => PermissionStore,
    PermissionsBits: () => PermissionsBits,
    Popout: () => Popout,
    PresenceStore: () => PresenceStore,
    PrivateChannelsActions: () => PrivateChannelsActions,
    React: () => React,
    ReactDOM: () => ReactDOM,
    ReadStateStore: () => ReadStateStore,
    RelationshipStore: () => RelationshipStore,
    RestAPI: () => RestAPI,
    SearchableSelect: () => SearchableSelect,
    Select: () => Select,
    SelectedChannelStore: () => SelectedChannelStore,
    SelectedGuildStore: () => SelectedGuildStore,
    SettingsRouter: () => SettingsRouter,
    SettingsRouterAction: () => SettingsRouterAction,
    Slider: () => Slider,
    SnowflakeUtils: () => SnowflakeUtils,
    StreamerModeStore: () => StreamerModeStore,
    Switch: () => Switch,
    Text: () => Text,
    TextArea: () => TextArea,
    TextAreaRef: () => TextAreaRef,
    TextInput: () => TextInput,
    ThemeStore: () => ThemeStore,
    Timestamp: () => Timestamp,
    Toasts: () => Toasts,
    Tooltip: () => Tooltip,
    UserProfileStore: () => UserProfileStore,
    UserStore: () => UserStore,
    UserUtils: () => UserUtils,
    VoiceStateStore: () => VoiceStateStore,
    WindowStore: () => WindowStore,
    _mk: () => mk2,
    _part: () => part,
    closeAllModals: () => closeAllModals,
    closeModal: () => closeModal,
    createContext: () => createContext2,
    createRoot: () => createRoot,
    forwardRef: () => forwardRef2,
    i18n: () => i18n,
    lodash: () => lodash,
    memo: () => memo2,
    moment: () => moment,
    openModal: () => openModal,
    openModalLazy: () => openModalLazy,
    showToast: () => showToast,
    useCallback: () => useCallback2,
    useContext: () => useContext2,
    useEffect: () => useEffect2,
    useForceUpdater: () => useForceUpdater,
    useLayoutEffect: () => useLayoutEffect2,
    useMemo: () => useMemo2,
    useReducer: () => useReducer2,
    useRef: () => useRef2,
    useState: () => useState2,
    useStateFromStores: () => useStateFromStores,
    useStateFromStoresArray: () => useStateFromStoresArray,
    useStateFromStoresObject: () => useStateFromStoresObject,
    zustand: () => zustand
  });
  var init_text = __esm({
    "bridge-shim:@webpack/common::Equicord/src/utils/text.ts"() {
      init_globals();
      init_jsx();
      init_intl();
      init_webpack_common();
      init_stub();
      init_webpack_common();
    }
  });

  // bridge-entry:entry
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/src/plugins/userVoiceShow/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-empty:./style.css::Equicord/src/plugins/userVoiceShow/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-shim:@api/Settings::Equicord/src/plugins/userVoiceShow/index.tsx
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
  var SettingsStore = stub("SettingsStore");

  // bridge-shim:@api/Settings::Equicord/src/plugins/userVoiceShow/index.tsx
  init_stub();

  // bridge-shim:@utils/constants::Equicord/src/plugins/userVoiceShow/index.tsx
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
  var EquicordDevs = Devs;
  var utils_constants_default = stub("constants");

  // bridge-shim:@utils/constants::Equicord/src/plugins/userVoiceShow/index.tsx
  init_stub();

  // bridge-shim:@utils/types::Equicord/src/plugins/userVoiceShow/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/utils-types.js
  init_globals();
  init_jsx();
  init_intl();
  init_core();
  var utils_types_default = definePlugin;

  // bridge-shim:@utils/types::Equicord/src/plugins/userVoiceShow/index.tsx
  init_stub();

  // vendor/Equicord/src/plugins/userVoiceShow/components.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-stub:@api/PluginManager::Equicord/src/plugins/userVoiceShow/components.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var components_default = stub("@api/PluginManager");
  var isPluginEnabled = stub("@api/PluginManager.isPluginEnabled");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/userVoiceShow/components.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var components_default2 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/userVoiceShow/components.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var components_default3 = stub("@components/Paragraph");
  var Paragraph = stub("@components/Paragraph.Paragraph");

  // vendor/Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-empty:./style.css::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-shim:@api/Settings::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-stub:@components/Card::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var showHiddenChannels_default = stub("@components/Card");
  var Card = stub("@components/Card.Card");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var showHiddenChannels_default2 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Flex::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var showHiddenChannels_default3 = stub("@components/Flex");
  var Flex = stub("@components/Flex.Flex");

  // bridge-stub:@components/Heading::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var showHiddenChannels_default4 = stub("@components/Heading");
  var Heading = stub("@components/Heading.Heading");

  // bridge-stub:@components/Link::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var showHiddenChannels_default5 = stub("@components/Link");
  var Link = stub("@components/Link.Link");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var showHiddenChannels_default6 = stub("@components/Paragraph");
  var Paragraph2 = stub("@components/Paragraph.Paragraph");

  // bridge-shim:@utils/constants::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-shim:@utils/css::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/utils-css.js
  init_globals();
  init_jsx();
  init_intl();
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

  // bridge-shim:@utils/css::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_stub();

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

  // bridge-shim:@utils/types::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-shim:@webpack/common::Equicord/src/plugins/showHiddenChannels/index.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();

  // vendor/Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-stub:@components/Heading::Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var HiddenChannelLockScreen_default = stub("@components/Heading");
  var Heading2 = stub("@components/Heading.Heading");

  // bridge-stub:@components/Paragraph::Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var HiddenChannelLockScreen_default2 = stub("@components/Paragraph");
  var Paragraph3 = stub("@components/Paragraph.Paragraph");

  // bridge-stub:@components/Span::Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var HiddenChannelLockScreen_default3 = stub("@components/Span");
  var Span = stub("@components/Span.Span");

  // vendor/Equicord/src/utils/lazyReact.tsx
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/src/utils/lazy.ts
  init_globals();
  init_jsx();
  init_intl();
  function makeLazy(factory, attempts = 5) {
    let tries = 0;
    let cache;
    return () => {
      if (cache === void 0 && attempts > tries++) {
        cache = factory();
        if (cache === void 0 && attempts === tries)
          console.error("Lazy factory failed:", factory);
      }
      return cache;
    };
  }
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

  // vendor/Equicord/src/utils/lazyReact.tsx
  var NoopComponent = () => null;
  function LazyComponent(factory, attempts = 5) {
    const get = makeLazy(factory, attempts);
    const LazyComponent2 = (props) => {
      const Component2 = get() ?? NoopComponent;
      return /* @__PURE__ */ __h(Component2, { ...props });
    };
    LazyComponent2.$$vencordGetWrappedComponent = get;
    return LazyComponent2;
  }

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

  // vendor/Equicord/src/utils/react.tsx
  function areStatesTheSame(prev, next2) {
    if (prev === next2) {
      return true;
    }
    const keys = Object.keys(prev);
    if (keys.length !== Object.keys(next2).length) {
      return false;
    }
    return keys.every((key) => Object.hasOwn(next2, key) && Object.is(prev[key], next2[key]));
  }
  function areArraysTheSame(prev, next2) {
    if (prev === next2) {
      return true;
    }
    if (prev.length !== next2.length) {
      return false;
    }
    for (let i = 0; i < prev.length; i++) {
      if (!Object.is(prev[i], next2[i])) {
        return false;
      }
    }
    return true;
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
  var units = ["years", "months", "weeks", "days", "hours", "minutes", "seconds"];
  function getUnitStr(unit, isOne, short) {
    if (short === false) return isOne ? unit.slice(0, -1) : unit;
    return unit[0];
  }
  function formatDurationVerbose(time, unit, short = false) {
    const { moment: moment2 } = (init_text(), __toCommonJS(text_exports));
    const dur = moment2.duration(time, unit);
    let unitsAmounts = units.map((unit2) => ({ amount: dur[unit2](), unit: unit2 }));
    let amountsToBeRemoved = 0;
    outer:
      for (let i = 0; i < unitsAmounts.length; i++) {
        if (unitsAmounts[i].amount === 0 || !(i + 1 < unitsAmounts.length)) continue;
        for (let v = i + 1; v < unitsAmounts.length; v++) {
          if (unitsAmounts[v].amount !== 0) continue outer;
        }
        amountsToBeRemoved = unitsAmounts.length - (i + 1);
      }
    unitsAmounts = amountsToBeRemoved === 0 ? unitsAmounts : unitsAmounts.slice(0, -amountsToBeRemoved);
    const daysAmountIndex = unitsAmounts.findIndex(({ unit: unit2 }) => unit2 === "days");
    if (daysAmountIndex !== -1) {
      const daysAmount = unitsAmounts[daysAmountIndex];
      const daysMod = daysAmount.amount % 7;
      if (daysMod === 0) unitsAmounts.splice(daysAmountIndex, 1);
      else daysAmount.amount = daysMod;
    }
    let res = "";
    while (unitsAmounts.length) {
      const { amount, unit: unit2 } = unitsAmounts.shift();
      if (res.length) res += unitsAmounts.length ? ", " : " and ";
      if (amount > 0 || res.length) {
        res += `${amount} ${getUnitStr(unit2, amount === 1, short)}`;
      }
    }
    return res.length ? res : `0 ${getUnitStr(unit, false, short)}`;
  }

  // vendor/Equicord/packages/discord-types/enums/index.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/activity.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/application.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/channel.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/commands.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/guild.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/messages.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/misc.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/quests.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/settings.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/user.ts
  init_globals();
  init_jsx();
  init_intl();

  // vendor/Equicord/packages/discord-types/enums/voice.ts
  init_globals();
  init_jsx();
  init_intl();

  // bridge-shim:@webpack::Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  init_globals();
  init_jsx();
  init_intl();

  // shims/webpack.js
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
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

  // bridge-shim:@webpack::Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  init_stub();

  // bridge-shim:@webpack/common::Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();

  // vendor/Equicord/src/plugins/showHiddenChannels/components/PaidChannel.tsx
  init_globals();
  init_jsx();
  init_intl();

  // bridge-stub:@components/ExpandableCard::Equicord/src/plugins/showHiddenChannels/components/PaidChannel.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var PaidChannel_default = stub("@components/ExpandableCard");
  var ExpandableSection = stub("@components/ExpandableCard.ExpandableSection");

  // bridge-stub:@components/Heading::Equicord/src/plugins/showHiddenChannels/components/PaidChannel.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var PaidChannel_default2 = stub("@components/Heading");
  var Heading3 = stub("@components/Heading.Heading");

  // bridge-stub:@components/Span::Equicord/src/plugins/showHiddenChannels/components/PaidChannel.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();
  var PaidChannel_default3 = stub("@components/Span");
  var Span2 = stub("@components/Span.Span");

  // bridge-shim:@webpack::Equicord/src/plugins/showHiddenChannels/components/PaidChannel.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-shim:@webpack/common::Equicord/src/plugins/showHiddenChannels/components/PaidChannel.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();

  // vendor/Equicord/src/plugins/showHiddenChannels/components/PaidChannel.tsx
  var GatedChannelStore = findStoreLazy("GatedChannelStore");
  var GuildRoleSubscriptionsStore = findStoreLazy("GuildRoleSubscriptionsStore");
  var useListingsUnlockingChannel = findByCodeLazy(".isViewingServerShop(", ".permissionOverwrites[");
  var ListingsFetchProvider = findComponentByCodeLazy("getSubscriptionGroupListingsForGuildFetchState", "fetchGroupListingsForGuild:");
  var TierCard = findComponentByCodeLazy("isCheckingTrialEligibility", "groupListingId:");
  function useIsPaidChannel(channel) {
    return useStateFromStores(
      [GatedChannelStore],
      () => channel.isRoleSubscriptionTemplatePreviewChannel() || GatedChannelStore.isChannelGated(channel.guild_id, channel.id),
      [channel.id]
    );
  }
  function PaidChannelBadge({ channel }) {
    const isPaid = useIsPaidChannel(channel);
    if (!isPaid) {
      return null;
    }
    return /* @__PURE__ */ __h(Span2, { size: "xs", weight: "semibold", defaultColor: false, className: classes(cl("tag"), cl("paid-tag")) }, "Unlockable with a paid server subscription");
  }
  function useTiers(channel) {
    const listings = useListingsUnlockingChannel({ guildId: channel.guild_id, channelId: channel.id });
    const groupListings = useStateFromStores(
      [GuildRoleSubscriptionsStore],
      () => GuildRoleSubscriptionsStore.getSubscriptionGroupListingsForGuild(channel.guild_id),
      [channel.guild_id]
    );
    return listings.flatMap((listing) => {
      const groupListing = groupListings.find((group) => group.subscription_listings_ids.includes(listing.id));
      if (groupListing == null) {
        return [];
      }
      return [{ listingId: listing.id, groupListingId: groupListing.id }];
    });
  }
  function TierCards({ channel }) {
    const tiers = useTiers(channel);
    return /* @__PURE__ */ __h("div", { className: cl("tiers") }, tiers.map(({ listingId, groupListingId }) => /* @__PURE__ */ __h("div", { key: listingId, className: cl("tier") }, /* @__PURE__ */ __h(
      TierCard,
      {
        guildId: channel.guild_id,
        listingId,
        groupListingId,
        analyticsLocation: "Role Subscription Gated Channel"
      }
    ))));
  }
  function CollapsibleTiers({ channel }) {
    const tiers = useTiers(channel);
    const renderTierCards = useCallback2(() => /* @__PURE__ */ __h(TierCards, { channel }), [channel]);
    if (tiers.length === 0) {
      return null;
    }
    return /* @__PURE__ */ __h(ExpandableSection, { key: channel.id, className: cl("subscription"), renderContent: renderTierCards }, /* @__PURE__ */ __h(Heading3, { tag: "h2", size: "md", weight: "semibold", className: cl("section-title") }, "Subscription tiers"));
  }
  function SubscriptionTiers({ channel }) {
    const isPaid = useIsPaidChannel(channel);
    if (!isPaid || channel.isRoleSubscriptionTemplatePreviewChannel()) {
      return null;
    }
    return /* @__PURE__ */ __h(ListingsFetchProvider, { guildId: channel.guild_id }, /* @__PURE__ */ __h(CollapsibleTiers, { channel }));
  }

  // vendor/Equicord/src/plugins/showHiddenChannels/components/HiddenChannelLockScreen.tsx
  var ChatScrollClasses = findCssClassesLazy("auto", "managedReactiveScroller", "customTheme");
  var UserPopoutModule = mapMangledModuleLazy('type:"popout",withMutualGuilds:', {
    UserPopoutWrapper: filters.componentByCode(".getCurrentUser()")
  });
  var UserPopoutWrapper = LazyComponent(() => UserPopoutModule.UserPopoutWrapper);
  var HiddenChannelLogo = "/assets/433e3ec4319a9d11b0cbe39342614982.svg";
  var ChannelTypeNames = {
    [0 /* GUILD_TEXT */]: "Text",
    [5 /* GUILD_ANNOUNCEMENT */]: "Announcement",
    [15 /* GUILD_FORUM */]: "Forum",
    [16 /* GUILD_MEDIA */]: "Media",
    [2 /* GUILD_VOICE */]: "Voice",
    [13 /* GUILD_STAGE_VOICE */]: "Stage"
  };
  var ForumLayoutNames = {
    [0 /* DEFAULT */]: "Not set",
    [1 /* LIST */]: "List",
    [2 /* GRID */]: "Gallery"
  };
  var ForumSortOrderNames = {
    0: "Latest activity",
    1: "Creation date"
  };
  var VideoQualityModeNames = {
    [1 /* AUTO */]: "Auto",
    [2 /* FULL */]: "720p"
  };
  function hasThreads(channel) {
    return channel.type === 0 /* GUILD_TEXT */ || channel.type === 5 /* GUILD_ANNOUNCEMENT */ || channel.isForumLikeChannel();
  }
  function formatSlowmode(seconds) {
    if (!seconds) {
      return "Off";
    }
    return formatDurationVerbose(seconds, "seconds");
  }
  function getCategoryName(channel) {
    if (channel.parent_id == null) {
      return "None";
    }
    const category = ChannelStore.getChannel(channel.parent_id);
    if (category == null || category.hasFlag(131072 /* OBFUSCATED */)) {
      return "Hidden Category Name";
    }
    return category.name;
  }
  function DateWithTooltip({ date }) {
    const fullDate = date.toLocaleString(void 0, { dateStyle: "full", timeStyle: "short" });
    return /* @__PURE__ */ __h(Tooltip, { text: fullDate }, (tooltipProps) => /* @__PURE__ */ __h("time", { ...tooltipProps, dateTime: date.toISOString() }, date.toLocaleDateString(void 0, { dateStyle: "long" })));
  }
  function getChannelDetails(channel) {
    const details = [];
    const threadName = channel.isForumLikeChannel() ? "post" : "thread";
    details.push({ label: "Category", value: getCategoryName(channel) });
    const createdAt = new Date(SnowflakeUtils.extractTimestamp(channel.id));
    details.push({ label: "Created", value: /* @__PURE__ */ __h(DateWithTooltip, { date: createdAt }) });
    if (channel.hasFlag(131072 /* OBFUSCATED */)) {
      return details;
    }
    if (channel.type !== 5 /* GUILD_ANNOUNCEMENT */) {
      const slowmodeLabel = channel.isForumLikeChannel() ? "Post slowmode" : "Slowmode";
      details.push({ label: slowmodeLabel, value: formatSlowmode(channel.rateLimitPerUser) });
    }
    if (channel.isForumLikeChannel()) {
      details.push({ label: "Slowmode in posts", value: formatSlowmode(channel.defaultThreadRateLimitPerUser) });
    }
    if (hasThreads(channel)) {
      const autoArchiveMinutes = channel.defaultAutoArchiveDuration ?? 4320;
      details.push({
        label: `Hides inactive ${threadName}s after`,
        value: formatDurationVerbose(autoArchiveMinutes, "minutes")
      });
    }
    if (channel.isForumChannel()) {
      details.push({ label: "Default layout", value: ForumLayoutNames[channel.getDefaultLayout()] });
    }
    if (channel.isForumLikeChannel()) {
      details.push({ label: "Default sort order", value: ForumSortOrderNames[channel.getDefaultSortOrder()] });
    }
    if (channel.isGuildVocal()) {
      const bitrate = channel.isGuildStageVoice() ? Math.min(channel.bitrate, 64e3) : channel.bitrate;
      details.push({ label: "Bitrate", value: `${Math.round(bitrate / 1e3)} kbps` });
      const userLimit = channel.userLimit > 0 ? `${channel.userLimit} users` : "Unlimited";
      details.push({ label: "User limit", value: userLimit });
      const videoQualityMode = channel.videoQualityMode ?? 1 /* AUTO */;
      details.push({ label: "Video quality", value: VideoQualityModeNames[videoQualityMode] });
      if (channel.isGuildVoice() && channel.rtcRegion !== void 0) {
        details.push({ label: "Region", value: channel.rtcRegion ?? "Automatic" });
      }
    }
    return details;
  }
  function getChannelTags(channel) {
    const tags = [];
    if (channel.nsfw) {
      tags.push("Age-restricted");
    }
    if (channel.hasFlag(2097152 /* IS_SPOILER_CHANNEL */)) {
      tags.push("Spoiler");
    }
    if (channel.hasFlag(16 /* REQUIRE_TAG */)) {
      tags.push("Posts require a tag");
    }
    return tags;
  }
  function ChannelHeader({ channel, isHidden }) {
    const typeName = (ChannelTypeNames[channel.type] ?? "Unknown").toLowerCase();
    const isObfuscated = channel.hasFlag(131072 /* OBFUSCATED */);
    const tags = getChannelTags(channel);
    let title = `${isHidden ? "Hidden" : "Locked"} ${typeName} channel`;
    let description = "You don't have access, so Discord hides its name and contents.";
    if (!isObfuscated) {
      title = channel.name;
      description = isHidden ? `You don't have access to this ${typeName} channel.` : `You don't have permission to connect to this ${typeName} channel.`;
    } else if (!isHidden) {
      description = "You don't have permission to connect to this channel.";
    }
    return /* @__PURE__ */ __h("div", { className: cl("header") }, /* @__PURE__ */ __h("img", { className: cl("logo"), src: HiddenChannelLogo, alt: "" }), /* @__PURE__ */ __h(Heading2, { tag: "h1", className: cl("title") }, title), /* @__PURE__ */ __h(PaidChannelBadge, { channel }), !isObfuscated && channel.topic && /* @__PURE__ */ __h(Paragraph3, { className: cl("topic") }, Parser.parseTopic(channel.topic, true, { channelId: channel.id })), /* @__PURE__ */ __h(Paragraph3, { size: "md", className: cl("description") }, description), !isObfuscated && tags.length > 0 && /* @__PURE__ */ __h("div", { className: cl("tags") }, tags.map((tag) => /* @__PURE__ */ __h(Span, { key: tag, size: "xs", weight: "semibold", defaultColor: false, className: cl("tag") }, tag))));
  }
  function ConnectedUser({ userId, guildId }) {
    const user = useStateFromStores([UserStore], () => UserStore.getUser(userId));
    const nick = useStateFromStores([GuildMemberStore], () => GuildMemberStore.getNick(guildId, userId));
    const rowRef = useRef2(null);
    const name = nick ?? user?.globalName ?? user?.username ?? "Unknown user";
    const avatarUrl = user?.getAvatarURL(guildId, 40);
    return /* @__PURE__ */ __h(UserPopoutWrapper, { targetElementRef: rowRef, userId, guildId, position: "right", clickTrap: true }, (popoutProps) => /* @__PURE__ */ __h(Clickable, { ...popoutProps, innerRef: rowRef, className: cl("user") }, avatarUrl != null && /* @__PURE__ */ __h("img", { className: cl("user-avatar"), src: avatarUrl, alt: "" }), /* @__PURE__ */ __h(Span, { size: "md", weight: "medium", className: cl("user-name") }, name)));
  }
  function ConnectedUsers({ channel }) {
    const userIds = useStateFromStores(
      [VoiceStateStore],
      () => Object.keys(VoiceStateStore.getVoiceStatesForChannel(channel.id) ?? {}),
      [channel.id],
      areArraysTheSame
    );
    return /* @__PURE__ */ __h("section", { className: cl("section") }, /* @__PURE__ */ __h(Heading2, { tag: "h2", size: "md", weight: "semibold", className: cl("section-title") }, "Connected", userIds.length > 0 && ` - ${userIds.length}`), userIds.length === 0 ? /* @__PURE__ */ __h(Paragraph3, { size: "sm", className: cl("empty") }, "Nobody is connected right now.") : /* @__PURE__ */ __h("div", { className: cl("users") }, userIds.map((userId) => /* @__PURE__ */ __h(ConnectedUser, { key: userId, userId, guildId: channel.guild_id }))));
  }
  function ChannelDetails({ channel }) {
    const details = getChannelDetails(channel);
    return /* @__PURE__ */ __h("section", { className: cl("section") }, /* @__PURE__ */ __h(Heading2, { tag: "h2", size: "md", weight: "semibold", className: cl("section-title") }, "Details"), /* @__PURE__ */ __h("dl", { className: cl("details") }, details.map(({ label, value }) => /* @__PURE__ */ __h("div", { key: label, className: cl("detail") }, /* @__PURE__ */ __h("dt", { className: cl("detail-label") }, /* @__PURE__ */ __h(Span, { size: "xs", weight: "medium", defaultColor: false }, label)), /* @__PURE__ */ __h("dd", { className: cl("detail-value") }, /* @__PURE__ */ __h(Span, { weight: "medium" }, value))))));
  }
  function HiddenChannelLockScreen({ channel }) {
    const isHidden = !PermissionStore.can(PermissionsBits.VIEW_CHANNEL, channel);
    const scrollerClasses = classes(
      ChatScrollClasses.auto,
      ChatScrollClasses.customTheme,
      ChatScrollClasses.managedReactiveScroller
    );
    return /* @__PURE__ */ __h("div", { className: scrollerClasses }, /* @__PURE__ */ __h("div", { className: cl("container") }, /* @__PURE__ */ __h(ChannelHeader, { channel, isHidden }), channel.isGuildVocal() && /* @__PURE__ */ __h(ConnectedUsers, { channel }), /* @__PURE__ */ __h(ChannelDetails, { channel }), /* @__PURE__ */ __h(SubscriptionTiers, { channel })));
  }

  // vendor/Equicord/src/plugins/showHiddenChannels/index.tsx
  var cl = classNameFactory("vc-shc-");
  var settings = definePluginSettings({
    channelFilter: {
      description: "Which hidden channels to show. Other hidden channels only show their name and topic if Discord didn't hide them, but in voice channels you can still see who's connected.",
      type: OptionType.SELECT,
      options: [
        { label: "All hidden channels", value: 0 /* All */, default: true },
        { label: "Only voice and stage channels", value: 1 /* VoiceChannels */ },
        { label: "Only voice and stage channels with users connected", value: 2 /* VoiceChannelsWithUsers */ }
      ],
      restartNeeded: true
    },
    channelStyle: {
      description: "The style used to display hidden channels.",
      type: OptionType.SELECT,
      options: [
        { label: "Classic", value: 0 /* Classic */, default: true },
        { label: "Muted", value: 1 /* Muted */ }
      ],
      restartNeeded: true
    },
    showMode: {
      description: "The mode used to display hidden channels.",
      type: OptionType.SELECT,
      options: [
        { label: "Lock Icon replacing channel icon", value: 0 /* LockIcon */, default: true },
        { label: "Eye icon on the right", value: 2 /* EyeIconRight */ },
        { label: "Lock icon on the right", value: 1 /* LockIconRight */ }
      ],
      restartNeeded: true
    }
  });
  function isUncategorizedPlaceholder(entry) {
    return entry.channel.id === "null" && entry.channel.name === "Uncategorized" && entry.comparator === -1;
  }
  var StaticRouteChannelIds = /* @__PURE__ */ new Set(["browse", "customize", "guide"]);
  function resolveChannel(target) {
    if (target == null || !("channelId" in target)) {
      return target;
    }
    if (target.channelId == null) {
      return void 0;
    }
    return ChannelStore.getChannel(target.channelId);
  }
  function hasConnectedUsers(channel) {
    const voiceStates = VoiceStateStore.getVoiceStatesForChannel(channel.id);
    return voiceStates != null && Object.keys(voiceStates).length > 0;
  }
  function matchesChannelFilter(channel) {
    switch (settings.store.channelFilter) {
      case 1 /* VoiceChannels */:
        return channel.isGuildVocal();
      case 2 /* VoiceChannelsWithUsers */:
        return channel.isGuildVocal() && hasConnectedUsers(channel);
      default:
        return true;
    }
  }
  var showHiddenChannels_default7 = utils_types_default({
    name: "ShowHiddenChannels",
    description: "Shows hidden channels. Discord heavily limited this functionality. More info in the plugin settings.",
    tags: ["Servers", "Utility"],
    authors: [Devs.BigDuck, Devs.AverageReactEnjoyer, Devs.D3SOX, Devs.Ven, Devs.Nuckyz, Devs.Nickyux, Devs.Rini, EquicordDevs.Oggetto],
    isModified: true,
    settings,
    settingsAboutComponent() {
      return /* @__PURE__ */ __h(Card, { variant: "danger" }, /* @__PURE__ */ __h(Flex, { flexDirection: "column", gap: "0.5em" }, /* @__PURE__ */ __h(Heading, { tag: "h3" }, "Limited Functionality"), /* @__PURE__ */ __h(Paragraph2, null, "Discord patched most of this plugin's functionality (", /* @__PURE__ */ __h(Link, { href: "https://docs.discord.com/developers/change-log#channel-obfuscation-for-users-and-bots" }, "read their announcement"), '). Hidden channels now show up as "No Access" instead, and seeing things like the name, topic, or people with access is no longer possible.'), /* @__PURE__ */ __h(Paragraph2, null, "There is nothing we can do to fix this. However, you can still know that channels exist and see who's connected to private voice channels.")));
    },
    patches: [
      {
        // RenderLevel defines if a channel is hidden, collapsed in category, visible, etc
        // Render hidden channels like normal ones by replacing the permission checks that hide them
        find: '"placeholder-channel-id"',
        replacement: [
          {
            match: /(?<=if\(!)\i\.\i\.can\(\i\.\i\.VIEW_CHANNEL,this\.record\)(?=\){if\(this\.id===)/,
            replace: "$self.canShowInChannelList(this?.record)"
          },
          {
            match: /(?<=return )\i\.\i\.can\(\i\.\i\.VIEW_CHANNEL,this\.record\)(?=\?{renderLevel:)/,
            replace: "$self.canShowInChannelList(this?.record)"
          },
          {
            match: /(getRenderLevel\(\i\){.{0,50}?return!)\i\.\i\.can\(\i\.\i\.VIEW_CHANNEL,this\.record\)/,
            replace: "$1$self.canShowInChannelList(this?.record)"
          }
        ]
      },
      {
        find: "VoiceChannel, transitionTo: Channel does not have a guildId",
        replacement: [
          {
            // Do not show confirmation to join a voice channel when already connected to another if clicking on a hidden voice channel
            match: /(?<=getIgnoredUsersForVoiceChannel\((\i)\.id\)[^;]{0,300}?;return\()/,
            replace: (_, channel) => `!$self.isHiddenChannel(${channel})&&`
          },
          {
            // Prevent Discord from trying to connect to hidden voice channels
            match: /(?=\|\|\i\.\i\.selectVoiceChannel\((\i)\.id\))/,
            replace: (_, channel) => `||$self.isHiddenChannel(${channel})`
          },
          {
            // Make Discord show inside the channel if clicking on a hidden or locked channel
            match: /!__OVERLAY__&&\((?<=selectVoiceChannel\((\i)\.id\).+?)/,
            replace: (m, channel) => `${m}$self.isHiddenChannel(${channel},true)||`
          }
        ]
      },
      {
        find: ".AUDIENCE),{isSubscriptionGated",
        replacement: {
          // Prevent Discord from trying to connect to hidden stage channels
          match: /(\i)\.isRoleSubscriptionTemplatePreviewChannel\(\)/,
          replace: (m, channel) => `${m}||$self.isHiddenChannel(${channel})`
        }
      },
      {
        find: 'tutorialId:"instant-invite"',
        replacement: [
          // Render null instead of the buttons if the channel is hidden
          ...[
            "renderEditButton",
            "renderInviteButton"
          ].map((func) => ({
            match: new RegExp(`(?<=${func}\\(\\){)`, "g"),
            // Global because Discord has multiple declarations of the same functions
            replace: "if($self.isHiddenChannel(this?.props?.channel))return null;"
          }))
        ]
      },
      {
        find: "VoiceChannel.renderPopout: There must always be something to render",
        replacement: {
          // Render null instead of the open chat button if the channel is hidden
          match: /(?<=renderOpenChatButton=\(\)=>{)/g,
          // Global because both voice and stage channel items declare it
          replace: "if($self.isHiddenChannel(this?.props?.channel))return null;"
        }
      },
      {
        find: "#{intl::CHANNEL_TOOLTIP_DIRECTORY}",
        predicate: () => settings.store.showMode === 0 /* LockIcon */,
        replacement: {
          // Lock Icon
          match: /(?<=(\i)\.isNSFW\(\);)switch\(\i\.type\).{0,15}\.GUILD_ANNOUNCEMENT/,
          replace: (m, channel) => `if($self.isHiddenChannel(${channel}))return $self.LockIcon;${m}`
        }
      },
      {
        find: "UNREAD_IMPORTANT:",
        predicate: () => settings.store.showMode !== 0 /* LockIcon */,
        replacement: [
          // Add the hidden eye icon if the channel is hidden
          {
            predicate: () => settings.store.showMode === 2 /* EyeIconRight */,
            match: /\.Children\.count.+?:null(?<=,channel:(\i).+?)/,
            replace: (m, channel) => `${m},$self.isHiddenChannel(${channel})?$self.EyeRightIcon():null`
          },
          // Add the hidden lock icon if the channel is hidden
          {
            predicate: () => settings.store.showMode === 1 /* LockIconRight */,
            match: /\.Children\.count.+?:null(?<=,channel:(\i).+?)/,
            replace: (m, channel) => `${m},$self.isHiddenChannel(${channel})?$self.LockRightIcon():null`
          }
        ]
      },
      {
        find: "UNREAD_IMPORTANT:",
        predicate: () => settings.store.channelStyle === 1 /* Muted */,
        replacement: [
          // Make the channel appear as muted if it's hidden
          {
            match: /Children\.count.+?;(?=return\(0,\i\.jsxs?\)\(\i\.\i,{focusTarget:)(?<={channel:(\i),name:\i,muted:(\i).+?;)/,
            replace: (m, channel, muted) => `${m}${muted}=$self.isHiddenChannel(${channel})?true:${muted};`
          },
          // Make voice channels also appear as muted if they are muted
          {
            match: /(?<=\?\i\.\i:\i\.\i,)(.{0,150}?)if\((\i)(?:\)return |\?)(\i\.MUTED)/,
            replace: (_, otherClasses, isMuted, mutedClassExpression) => `${isMuted}?${mutedClassExpression}:"",${otherClasses}if(${isMuted})return ""`
          }
        ]
      },
      {
        // Hide the unreads box for hidden channels. The new and old versions of it are in the same module
        find: '"ChannelListUnreadsStore"',
        replacement: [
          {
            // Make the state of both versions not include hidden channels
            match: /(?<=\.id\)\))(?=&&\(0,\i\.\i\)\((\i)\))/g,
            replace: (_, channel) => `&&!$self.isHiddenChannel(${channel})`
          },
          {
            // Make the old version not visible for hidden channels
            match: /(?<=!0\))(?=&&\(0,\i\.\i\)\((\i\.record)\))/,
            replace: (_, channel) => `&&!$self.isHiddenChannel(${channel})`
          }
        ]
      },
      {
        // Render the same lock screen and bare header for every type of hidden channel
        find: "Missing channel in Channel.renderHeaderToolbar",
        replacement: [
          {
            // Render the chat view instead of the voice or stage call
            match: /(?<=shouldRenderCall\(\){)/,
            replace: "if($self.shouldShowLockScreen(this?.props?.channel))return false;"
          },
          {
            // Hide the announcement follow button
            match: /(?<=renderFollowButton=\(\)=>{)/,
            replace: "if($self.shouldShowLockScreen(this?.props?.channel))return null;"
          },
          {
            // Remove all header toolbar buttons, both desktop and mobile
            match: /(?<="Missing channel in Channel\.renderHeaderToolbar"\);let (\i)=\[\];)/g,
            replace: (_, toolbar) => `if($self.shouldShowLockScreen(this?.props?.channel))return ${toolbar};`
          },
          {
            match: /(?<=hideSearch:(\i)\.isDirectory\(\))/,
            replace: (_, channel) => `||$self.shouldShowLockScreen(${channel})`
          },
          {
            match: /(?<=renderSidebar\(\){)/,
            replace: "if($self.shouldShowLockScreen(this?.props?.channel))return null;"
          },
          {
            match: /(?<=renderChat\(\){)/,
            replace: "if($self.shouldShowLockScreen(this?.props?.channel))return $self.HiddenChannelLockScreen({channel:this?.props?.channel});"
          }
        ]
      },
      {
        find: '"MessageManager"',
        replacement: {
          // Avoid trying to fetch messages from hidden channels
          match: /forceFetch:\i,isPreload:.+?}=\i;(?=.+?getChannel\((\i)\))/,
          replace: (m, channelId) => `${m}if($self.isHiddenChannel({channelId:${channelId}}))return;`
        }
      },
      {
        find: "loadThreadsBulk:",
        replacement: {
          // On startup Discord tries to fetch the selected channel as a thread before guild channels are loaded.
          // The fetch fails for hidden channels, so don't delete them, otherwise Discord redirects away from them
          match: /(?<=\i\[(\i)\]={type:"NOT_FOUND"}),(?=\i\.\i\.dispatch\({type:"CHANNEL_DELETE")/,
          replace: (_, channelId) => `,$self.isHiddenChannel({channelId:${channelId}})||`
        }
      },
      {
        find: '"alt+shift+down"',
        replacement: {
          // Patch keybind handlers so you can't accidentally jump to hidden channels
          match: /(?<=getChannel\(\i\);return null!=(\i))(?=.{0,200}?>0\)&&\(0,\i\.\i\)\(\i\))/,
          replace: (_, channel) => `&&!$self.isHiddenChannel(${channel})`
        }
      },
      {
        find: ".APPLICATION_STORE&&null!=",
        replacement: {
          // Patch keybind handlers so you can't accidentally jump to hidden channels
          match: /getState\(\)\.channelId.+?(?=\.map\(\i=>\i\.id)/,
          replace: "$&.filter(e=>!$self.isHiddenChannel(e))"
        }
      },
      {
        // Make the chat input bar channel autocomplete contain hidden channels
        find: ",queryStaticRouteChannels(",
        replacement: [
          {
            // Make the getChannels call to GuildChannelStore return hidden channels
            match: /getChannels\(\i(?=\)\[\i\]\)\.map\()/,
            replace: "$&,true"
          },
          {
            // Skip the permission check for hidden channels allowed by the channel filter
            match: /(?<=\)\((\i)\.type\))(?=&&!\i\.\i\.can\()/,
            replace: (_, channel) => `&&!$self.canMentionHiddenChannel(${channel})`
          }
        ]
      },
      {
        find: '"^/guild-stages/(\\\\d+)(?:/)?(\\\\d+)?"',
        replacement: {
          // Make mentions of hidden channels work
          match: /\i\.\i\.can\(\i\.\i\.VIEW_CHANNEL,\i\)/,
          replace: "true"
        }
      },
      {
        find: ",openChatWithoutConnecting:",
        replacement: {
          // Show inside voice channel instead of trying to join them when clicking on a channel mention
          match: /(?<=getChannel\(\i\);if\(null!=(\i))(?=&&.{0,100}?selectVoiceChannel)/,
          replace: (_, channel) => `&&!$self.isHiddenChannel(${channel})`
        }
      },
      {
        find: '"GuildChannelStore"',
        replacement: [
          {
            // Make GuildChannelStore contain hidden channels
            match: /isChannelGated\(.+?\)(?=&&)/,
            replace: (m) => `${m}&&false`
          },
          {
            // Filter hidden channels from GuildChannelStore.getChannels unless told otherwise
            match: /(?<=getChannels\(\i)(\){.*?)return (.+?)}/,
            replace: (_, rest2, channels) => `,shouldIncludeHidden${rest2}return $self.resolveGuildChannels(${channels},shouldIncludeHidden??arguments[0]==="@favorites");}`
          }
        ]
      },
      {
        find: "GuildTooltip - ",
        replacement: {
          // Make GuildChannelStore.getChannels return hidden channels
          match: /(?<=getChannels\(\i)(?=\))/,
          replace: ",true"
        }
      },
      {
        find: '"NowPlayingViewStore"',
        replacement: {
          // Make active now voice states on hidden channels
          match: /(getVoiceStateForUser.{0,150}?)&&\i\.\i\.canWithPartialContext.{0,20}VIEW_CHANNEL.+?}\)(?=\?)/,
          replace: "$1"
        }
      }
    ],
    isHiddenChannel(target, checkConnect = false) {
      try {
        const channel = resolveChannel(target);
        if (channel == null || channel.isPrivate() || StaticRouteChannelIds.has(channel.id)) {
          return false;
        }
        if (!PermissionStore.can(PermissionsBits.VIEW_CHANNEL, channel)) {
          return true;
        }
        return checkConnect && channel.isGuildVocal() && !PermissionStore.can(PermissionsBits.CONNECT, channel);
      } catch (e) {
        return false;
      }
    },
    canShowInChannelList(channel) {
      try {
        if (channel == null) {
          return false;
        }
        return !this.isHiddenChannel(channel) || matchesChannelFilter(channel);
      } catch (e) {
        return true;
      }
    },
    canMentionHiddenChannel(channel) {
      try {
        if (channel == null) {
          return false;
        }
        return this.isHiddenChannel(channel) && matchesChannelFilter(channel);
      } catch (e) {
        return false;
      }
    },
    shouldShowLockScreen(channel) {
      try {
        if (channel?.id === SelectedChannelStore.getVoiceChannelId()) {
          return false;
        }
        return this.isHiddenChannel(channel, true);
      } catch (e) {
        return false;
      }
    },
    resolveGuildChannels(channelGroups, shouldIncludeHidden) {
      try {
        if (shouldIncludeHidden) {
          return channelGroups;
        }
        const isVisibleEntry = (entry) => {
          if (isUncategorizedPlaceholder(entry) || entry.channel.id === null) {
            return true;
          }
          return !this.isHiddenChannel(entry.channel);
        };
        const visibleChannelGroups = {};
        for (const [groupKey, groupValue] of Object.entries(channelGroups)) {
          if (Array.isArray(groupValue)) {
            visibleChannelGroups[groupKey] = groupValue.filter(isVisibleEntry);
          } else {
            visibleChannelGroups[groupKey] = groupValue;
          }
        }
        return visibleChannelGroups;
      } catch (e) {
        return channelGroups;
      }
    },
    HiddenChannelLockScreen: showHiddenChannels_default2.wrap(HiddenChannelLockScreen),
    LockIcon: showHiddenChannels_default2.wrap(() => /* @__PURE__ */ __h(
      "svg",
      {
        className: cl("channel-list-icon"),
        height: "18",
        width: "20",
        viewBox: "0 0 24 24",
        "aria-hidden": true,
        role: "img"
      },
      /* @__PURE__ */ __h("path", { fillRule: "evenodd", d: "M17 11V7C17 4.243 14.756 2 12 2C9.242 2 7 4.243 7 7V11C5.897 11 5 11.896 5 13V20C5 21.103 5.897 22 7 22H17C18.103 22 19 21.103 19 20V13C19 11.896 18.103 11 17 11ZM12 18C11.172 18 10.5 17.328 10.5 16.5C10.5 15.672 11.172 15 12 15C12.828 15 13.5 15.672 13.5 16.5C13.5 17.328 12.828 18 12 18ZM15 11H9V7C9 5.346 10.346 4 12 4C13.654 4 15 5.346 15 7V11Z" })
    ), { noop: true }),
    EyeRightIcon: showHiddenChannels_default2.wrap(() => /* @__PURE__ */ __h(Tooltip, { text: "Hidden Channel" }, ({ onMouseLeave, onMouseEnter }) => /* @__PURE__ */ __h(
      "svg",
      {
        onMouseLeave,
        onMouseEnter,
        className: classes(cl("channel-list-icon"), cl("hidden-channel-icon")),
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        "aria-hidden": true,
        role: "img"
      },
      /* @__PURE__ */ __h("path", { fillRule: "evenodd", d: "m19.8 22.6-4.2-4.15q-.875.275-1.762.413Q12.95 19 12 19q-3.775 0-6.725-2.087Q2.325 14.825 1 11.5q.525-1.325 1.325-2.463Q3.125 7.9 4.15 7L1.4 4.2l1.4-1.4 18.4 18.4ZM12 16q.275 0 .512-.025.238-.025.513-.1l-5.4-5.4q-.075.275-.1.513-.025.237-.025.512 0 1.875 1.312 3.188Q10.125 16 12 16Zm7.3.45-3.175-3.15q.175-.425.275-.862.1-.438.1-.938 0-1.875-1.312-3.188Q13.875 7 12 7q-.5 0-.938.1-.437.1-.862.3L7.65 4.85q1.025-.425 2.1-.638Q10.825 4 12 4q3.775 0 6.725 2.087Q21.675 8.175 23 11.5q-.575 1.475-1.512 2.738Q20.55 15.5 19.3 16.45Zm-4.625-4.6-3-3q.7-.125 1.288.112.587.238 1.012.688.425.45.613 1.038.187.587.087 1.162Z" })
    )), { noop: true }),
    LockRightIcon: showHiddenChannels_default2.wrap(() => /* @__PURE__ */ __h(Tooltip, { text: "Hidden Channel" }, ({ onMouseLeave, onMouseEnter }) => /* @__PURE__ */ __h(
      "svg",
      {
        onMouseLeave,
        onMouseEnter,
        className: cl("channel-list-icon") + " shc-hidden-channel-icon",
        width: "24",
        height: "24",
        viewBox: "0 0 24 24",
        "aria-hidden": true,
        role: "img"
      },
      /* @__PURE__ */ __h("path", { className: "shc-evenodd-fill-current-color", d: "M17 11V7C17 4.243 14.756 2 12 2C9.242 2 7 4.243 7 7V11C5.897 11 5 11.896 5 13V20C5 21.103 5.897 22 7 22H17C18.103 22 19 21.103 19 20V13C19 11.896 18.103 11 17 11ZM12 18C11.172 18 10.5 17.328 10.5 16.5C10.5 15.672 11.172 15 12 15C12.828 15 13.5 15.672 13.5 16.5C13.5 17.328 12.828 18 12 18ZM15 11H9V7C9 5.346 10.346 4 12 4C13.654 4 15 5.346 15 7V11Z" })
    )), { noop: true })
  });

  // bridge-shim:@utils/css::Equicord/src/plugins/userVoiceShow/components.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-shim:@webpack::Equicord/src/plugins/userVoiceShow/components.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_stub();

  // bridge-shim:@webpack/common::Equicord/src/plugins/userVoiceShow/components.tsx
  init_globals();
  init_jsx();
  init_intl();
  init_webpack_common();
  init_stub();
  init_webpack_common();
  var ChannelRouter = stub("@webpack/common.ChannelRouter");
  var UserSummaryItem = stub("@webpack/common.UserSummaryItem");

  // vendor/Equicord/src/plugins/userVoiceShow/components.tsx
  var cl2 = classNameFactory("vc-uvs-");
  var { selectVoiceChannel } = findByPropsLazy("selectVoiceChannel", "selectChannel");
  var ActionButtonClasses = findCssClassesLazy("actionButton", "highlight");
  function Icon(props) {
    const {
      size = 16,
      className,
      ...restProps
    } = props;
    return /* @__PURE__ */ __h(
      "div",
      {
        ...restProps,
        className: classes(cl2("speaker"), className)
      },
      /* @__PURE__ */ __h(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 24 24",
          fill: "currentColor"
        },
        props.children
      )
    );
  }
  function SpeakerIcon(props) {
    return /* @__PURE__ */ __h(Icon, { ...props }, /* @__PURE__ */ __h("path", { d: "M12 3a1 1 0 0 0-1-1h-.06a1 1 0 0 0-.74.32L5.92 7H3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.92l4.28 4.68a1 1 0 0 0 .74.32H11a1 1 0 0 0 1-1V3ZM15.1 20.75c-.58.14-1.1-.33-1.1-.92v-.03c0-.5.37-.92.85-1.05a7 7 0 0 0 0-13.5A1.11 1.11 0 0 1 14 4.2v-.03c0-.6.52-1.06 1.1-.92a9 9 0 0 1 0 17.5Z" }), /* @__PURE__ */ __h("path", { d: "M15.16 16.51c-.57.28-1.16-.2-1.16-.83v-.14c0-.43.28-.8.63-1.02a3 3 0 0 0 0-5.04c-.35-.23-.63-.6-.63-1.02v-.14c0-.63.59-1.1 1.16-.83a5 5 0 0 1 0 9.02Z" }));
  }
  function LockedSpeakerIcon(props) {
    return /* @__PURE__ */ __h(Icon, { ...props }, /* @__PURE__ */ __h("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M16 4h.5v-.5a2.5 2.5 0 0 1 5 0V4h.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm4-.5V4h-2v-.5a1 1 0 1 1 2 0Z" }), /* @__PURE__ */ __h("path", { d: "M11 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1h-.06a1 1 0 0 1-.74-.32L5.92 17H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h2.92l4.28-4.68a1 1 0 0 1 .74-.32H11ZM20.5 12c-.28 0-.5.22-.52.5a7 7 0 0 1-5.13 6.25c-.48.13-.85.55-.85 1.05v.03c0 .6.52 1.06 1.1.92a9 9 0 0 0 6.89-8.25.48.48 0 0 0-.49-.5h-1ZM16.5 12c-.28 0-.5.23-.54.5a3 3 0 0 1-1.33 2.02c-.35.23-.63.6-.63 1.02v.14c0 .63.59 1.1 1.16.83a5 5 0 0 0 2.82-4.01c.02-.28-.2-.5-.48-.5h-1Z" }));
  }
  function MutedIcon(props) {
    return /* @__PURE__ */ __h(Icon, { ...props }, /* @__PURE__ */ __h("path", { d: "m2.7 22.7 20-20a1 1 0 0 0-1.4-1.4l-20 20a1 1 0 1 0 1.4 1.4ZM10.8 17.32c-.21.21-.1.58.2.62V20H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-2.06A8 8 0 0 0 20 10a1 1 0 0 0-2 0c0 1.45-.52 2.79-1.38 3.83l-.02.02A5.99 5.99 0 0 1 12.32 16a.52.52 0 0 0-.34.15l-1.18 1.18ZM15.36 4.52c.15-.15.19-.38.08-.56A4 4 0 0 0 8 6v4c0 .3.03.58.1.86.07.34.49.43.74.18l6.52-6.52ZM5.06 13.98c.16.28.53.31.75.09l.75-.75c.16-.16.19-.4.08-.61A5.97 5.97 0 0 1 6 10a1 1 0 0 0-2 0c0 1.45.39 2.81 1.06 3.98Z" }));
  }
  function DeafIcon(props) {
    return /* @__PURE__ */ __h(Icon, { ...props }, /* @__PURE__ */ __h("path", { d: "M22.7 2.7a1 1 0 0 0-1.4-1.4l-20 20a1 1 0 1 0 1.4 1.4l20-20ZM17.06 2.94a.48.48 0 0 0-.11-.77A11 11 0 0 0 2.18 16.94c.14.3.53.35.76.12l3.2-3.2c.25-.25.15-.68-.2-.76a5 5 0 0 0-1.02-.1H3.05a9 9 0 0 1 12.66-9.2c.2.09.44.05.59-.1l.76-.76ZM20.2 8.28a.52.52 0 0 1 .1-.58l.76-.76a.48.48 0 0 1 .77.11 11 11 0 0 1-4.5 14.57c-1.27.71-2.73.23-3.55-.74a3.1 3.1 0 0 1-.17-3.78l1.38-1.97a5 5 0 0 1 4.1-2.13h1.86a9.1 9.1 0 0 0-.75-4.72ZM10.1 17.9c.25-.25.65-.18.74.14a3.1 3.1 0 0 1-.62 2.84 2.85 2.85 0 0 1-3.55.74.16.16 0 0 1-.04-.25l3.48-3.48Z" }));
  }
  function VoiceChannelTooltip({ channel, isLocked }) {
    const users = useStateFromStores(
      [VoiceStateStore, UserStore],
      () => Object.values(VoiceStateStore.getVoiceStatesForChannel(channel.id)).map((voiceState2) => UserStore.getUser(voiceState2.userId)).filter((user) => user != null),
      [channel.id],
      areArraysTheSame
    );
    const Icon2 = isLocked ? LockedSpeakerIcon : SpeakerIcon;
    const isHidden = channel.guild_id != null && !PermissionStore.can(PermissionsBits.VIEW_CHANNEL, channel);
    let heading = "In Voice Chat";
    if (isHidden) {
      const typeName = channel.isGuildStageVoice() ? "stage" : "voice";
      heading = `In a hidden ${typeName} channel`;
    }
    return /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Paragraph, { weight: "bold" }, heading), /* @__PURE__ */ __h(Paragraph, { weight: "bold" }, Parser.parse(`<#${channel.id}>`)), /* @__PURE__ */ __h("div", { className: cl2("vc-members") }, /* @__PURE__ */ __h(Icon2, { size: 18 }), /* @__PURE__ */ __h(
      UserSummaryItem,
      {
        users,
        renderIcon: false,
        max: 13,
        size: 18
      }
    )));
  }
  var clickTimers = /* @__PURE__ */ new Map();
  var VoiceChannelIndicator = components_default2.wrap(({ userId, isProfile, isMessage, isActionButton, shouldHighlight }) => {
    const { channelId, isMuted, isDeaf } = useStateFromStores(
      [VoiceStateStore],
      () => {
        const voiceState2 = VoiceStateStore.getVoiceStateForUser(userId);
        return {
          channelId: voiceState2?.channelId,
          isMuted: voiceState2?.mute || voiceState2?.selfMute || false,
          isDeaf: voiceState2?.deaf || voiceState2?.selfDeaf || false
        };
      },
      [userId],
      areStatesTheSame
    );
    const channel = channelId == null ? void 0 : ChannelStore.getChannel(channelId);
    if (channel == null) return null;
    const isDM = channel.isDM() || channel.isMultiUserDM();
    if (!isDM && !PermissionStore.can(PermissionsBits.VIEW_CHANNEL, channel) && !isPluginEnabled(showHiddenChannels_default7.name)) return null;
    const isLocked = !isDM && (!PermissionStore.can(PermissionsBits.VIEW_CHANNEL, channel) || !PermissionStore.can(PermissionsBits.CONNECT, channel));
    function onClick(e) {
      e.preventDefault();
      e.stopPropagation();
      if (channel == null || channelId == null) return;
      clearTimeout(clickTimers.get(channelId));
      clickTimers.delete(channelId);
      if (e.detail > 1) {
        if (!isDM && !PermissionStore.can(PermissionsBits.CONNECT, channel)) {
          showToast({ text: "You cannot join the user's Voice Channel", variant: "critical" });
          return;
        }
        selectVoiceChannel(channelId);
      } else {
        const timeoutId = setTimeout(() => {
          ChannelRouter.transitionToChannel(channelId);
          clickTimers.delete(channelId);
        }, 250);
        clickTimers.set(channelId, timeoutId);
      }
    }
    const IconComponent = isLocked ? LockedSpeakerIcon : isDeaf ? DeafIcon : isMuted ? MutedIcon : SpeakerIcon;
    return /* @__PURE__ */ __h(
      Tooltip,
      {
        text: /* @__PURE__ */ __h(VoiceChannelTooltip, { channel, isLocked }),
        tooltipClassName: cl2("tooltip-container"),
        tooltipContentClassName: cl2("tooltip-content")
      },
      (props) => /* @__PURE__ */ __h(
        IconComponent,
        {
          ...props,
          role: "button",
          onClick,
          className: classes(
            cl2("clickable"),
            isActionButton && ActionButtonClasses.actionButton,
            isActionButton && shouldHighlight && ActionButtonClasses.highlight,
            cl2(isProfile && "profile-speaker")
          ),
          size: isActionButton || isMessage ? 20 : 16
        }
      )
    );
  }, { noop: true });

  // vendor/Equicord/src/plugins/userVoiceShow/index.tsx
  var settings2 = definePluginSettings({
    showInUserProfileModal: {
      type: OptionType.BOOLEAN,
      description: "Show a user's Voice Channel indicator in their profile next to the name",
      default: true,
      restartNeeded: true
    },
    showInMemberList: {
      type: OptionType.BOOLEAN,
      description: "Show a user's Voice Channel indicator in the member and DMs list",
      default: true,
      restartNeeded: true
    },
    showInMessages: {
      type: OptionType.BOOLEAN,
      description: "Show a user's Voice Channel indicator in messages",
      default: true,
      restartNeeded: true
    }
  });
  var userVoiceShow_default = utils_types_default({
    name: "UserVoiceShow",
    description: "Shows an indicator when a user is in a Voice Channel",
    tags: ["Voice", "Appearance", "Friends"],
    dependencies: ["MemberListDecoratorsAPI", "MessageDecorationsAPI", "NicknameIconsAPI"],
    authors: [Devs.Nuckyz, Devs.LordElias, EquicordDevs.omaw],
    settings: settings2,
    renderNicknameIcon({ userId }) {
      if (!settings2.store.showInUserProfileModal) return null;
      return /* @__PURE__ */ __h(VoiceChannelIndicator, { userId, isProfile: true });
    },
    renderMemberListDecorator({ user }) {
      if (!settings2.store.showInMemberList) return null;
      return user == null ? null : /* @__PURE__ */ __h(VoiceChannelIndicator, { userId: user.id });
    },
    renderMessageDecoration({ message }) {
      if (!settings2.store.showInMessages) return null;
      return message?.author == null ? null : /* @__PURE__ */ __h(VoiceChannelIndicator, { userId: message.author.id, isMessageIndicator: true });
    },
    patches: [
      // Friends List
      {
        find: "null!=this.peopleListItemRef.current",
        replacement: {
          match: /\.isProvisional.{0,50}?className:\i\.\i,children:\[(?<=isFocused:(\i).+?)/,
          replace: "$&$self.VoiceChannelIndicator({userId:this?.props?.user?.id,isActionButton:true,shouldHighlight:$1}),"
        },
        predicate: () => settings2.store.showInMemberList
      }
    ],
    VoiceChannelIndicator
  });

  // bridge-entry:entry
  init_core();
  startPlugin(userVoiceShow_default, "".split(" "));
})();
