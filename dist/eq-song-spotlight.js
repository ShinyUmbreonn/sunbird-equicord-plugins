// @description Show off songs on your profile (Equicord SongSpotlight, some features missing)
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

  // runtime/tz.js
  var ZONES = {
    "<+00>0": "Africa/Casablanca Africa/El_Aaiun",
    "<+00>0<+02>-2,M3.5.0/1,M10.5.0/3": "Antarctica/Troll",
    "<+0330>-3:30": "Asia/Tehran",
    "<+03>-3": "Antarctica/Syowa Asia/Aden Asia/Amman Asia/Baghdad Asia/Bahrain Asia/Damascus Asia/Istanbul Asia/Kuwait Asia/Qatar Asia/Riyadh Europe/Istanbul Europe/Minsk",
    "<+0430>-4:30": "Asia/Kabul",
    "<+04>-4": "Asia/Baku Asia/Dubai Asia/Muscat Asia/Tbilisi Asia/Yerevan Europe/Astrakhan Europe/Samara Europe/Saratov Europe/Ulyanovsk Indian/Mahe Indian/Mauritius Indian/Reunion",
    "<+0530>-5:30": "Asia/Colombo",
    "<+0545>-5:45": "Asia/Kathmandu Asia/Katmandu",
    "<+05>-5": "Antarctica/Mawson Antarctica/Vostok Asia/Almaty Asia/Aqtau Asia/Aqtobe Asia/Ashgabat Asia/Ashkhabad Asia/Atyrau Asia/Dushanbe Asia/Oral Asia/Qostanay Asia/Qyzylorda Asia/Samarkand Asia/Tashkent Asia/Yekaterinburg Indian/Kerguelen Indian/Maldives",
    "<+0630>-6:30": "Asia/Rangoon Asia/Yangon Indian/Cocos",
    "<+06>-6": "Asia/Bishkek Asia/Dacca Asia/Dhaka Asia/Kashgar Asia/Omsk Asia/Thimbu Asia/Thimphu Asia/Urumqi Indian/Chagos",
    "<+07>-7": "Antarctica/Davis Asia/Bangkok Asia/Barnaul Asia/Ho_Chi_Minh Asia/Hovd Asia/Krasnoyarsk Asia/Novokuznetsk Asia/Novosibirsk Asia/Phnom_Penh Asia/Saigon Asia/Tomsk Asia/Vientiane Indian/Christmas",
    "<+0845>-8:45": "Australia/Eucla",
    "<+08>-8": "Antarctica/Casey Asia/Brunei Asia/Choibalsan Asia/Irkutsk Asia/Kuala_Lumpur Asia/Kuching Asia/Singapore Asia/Ulaanbaatar Asia/Ulan_Bator",
    "<+09>-9": "Asia/Chita Asia/Dili Asia/Khandyga Asia/Yakutsk Pacific/Palau",
    "<+1030>-10:30<+11>-11,M10.1.0,M4.1.0": "Australia/LHI Australia/Lord_Howe",
    "<+10>-10": "Antarctica/DumontDUrville Asia/Ust-Nera Asia/Vladivostok Pacific/Chuuk Pacific/Port_Moresby Pacific/Truk Pacific/Yap",
    "<+11>-11": "Asia/Magadan Asia/Sakhalin Asia/Srednekolymsk Pacific/Bougainville Pacific/Efate Pacific/Guadalcanal Pacific/Kosrae Pacific/Noumea Pacific/Pohnpei Pacific/Ponape",
    "<+11>-11<+12>,M10.1.0,M4.1.0/3": "Pacific/Norfolk",
    "<+1245>-12:45<+1345>,M9.5.0/2:45,M4.1.0/3:45": "Pacific/Chatham",
    "<+12>-12": "Asia/Anadyr Asia/Kamchatka Pacific/Fiji Pacific/Funafuti Pacific/Kwajalein Pacific/Majuro Pacific/Nauru Pacific/Tarawa Pacific/Wake Pacific/Wallis",
    "<+13>-13": "Pacific/Apia Pacific/Enderbury Pacific/Fakaofo Pacific/Kanton Pacific/Tongatapu",
    "<+14>-14": "Pacific/Kiritimati",
    "<-01>1": "Atlantic/Cape_Verde",
    "<-01>1<+00>,M3.5.0/0,M10.5.0/1": "Atlantic/Azores",
    "<-02>2": "America/Noronha Atlantic/South_Georgia",
    "<-02>2<-01>,M3.5.0/-1,M10.5.0/0": "America/Godthab America/Nuuk America/Scoresbysund",
    "<-03>3": "America/Araguaina America/Argentina/Buenos_Aires America/Argentina/Catamarca America/Argentina/ComodRivadavia America/Argentina/Cordoba America/Argentina/Jujuy America/Argentina/La_Rioja America/Argentina/Mendoza America/Argentina/Rio_Gallegos America/Argentina/Salta America/Argentina/San_Juan America/Argentina/San_Luis America/Argentina/Tucuman America/Argentina/Ushuaia America/Asuncion America/Bahia America/Belem America/Buenos_Aires America/Catamarca America/Cayenne America/Cordoba America/Coyhaique America/Fortaleza America/Jujuy America/Maceio America/Mendoza America/Montevideo America/Paramaribo America/Punta_Arenas America/Recife America/Rosario America/Santarem America/Sao_Paulo Antarctica/Palmer Antarctica/Rothera Atlantic/Stanley",
    "<-03>3<-02>,M3.2.0,M11.1.0": "America/Miquelon",
    "<-04>4": "America/Boa_Vista America/Campo_Grande America/Caracas America/Cuiaba America/Guyana America/La_Paz America/Manaus America/Porto_Velho",
    "<-04>4<-03>,M9.1.6/24,M4.1.6/24": "America/Santiago",
    "<-05>5": "America/Bogota America/Eirunepe America/Guayaquil America/Lima America/Porto_Acre America/Rio_Branco",
    "<-06>6": "Pacific/Galapagos",
    "<-06>6<-05>,M9.1.6/22,M4.1.6/22": "Pacific/Easter",
    "<-08>8": "Pacific/Pitcairn",
    "<-0930>9:30": "Pacific/Marquesas",
    "<-09>9": "Pacific/Gambier",
    "<-10>10": "Pacific/Rarotonga Pacific/Tahiti",
    "<-11>11": "Pacific/Niue",
    "ACST-9:30": "Australia/Darwin Australia/North",
    "ACST-9:30ACDT,M10.1.0,M4.1.0/3": "Australia/Adelaide Australia/Broken_Hill Australia/South Australia/Yancowinna",
    "AEST-10": "Australia/Brisbane Australia/Lindeman Australia/Queensland",
    "AEST-10AEDT,M10.1.0,M4.1.0/3": "Antarctica/Macquarie Australia/ACT Australia/Canberra Australia/Currie Australia/Hobart Australia/Melbourne Australia/NSW Australia/Sydney Australia/Tasmania Australia/Victoria",
    "AKST9AKDT,M3.2.0,M11.1.0": "America/Anchorage America/Juneau America/Metlakatla America/Nome America/Sitka America/Yakutat",
    "AST4": "America/Anguilla America/Antigua America/Aruba America/Barbados America/Blanc-Sablon America/Curacao America/Dominica America/Grenada America/Guadeloupe America/Kralendijk America/Lower_Princes America/Marigot America/Martinique America/Montserrat America/Port_of_Spain America/Puerto_Rico America/Santo_Domingo America/St_Barthelemy America/St_Kitts America/St_Lucia America/St_Thomas America/St_Vincent America/Tortola America/Virgin",
    "AST4ADT,M3.2.0,M11.1.0": "America/Glace_Bay America/Goose_Bay America/Halifax America/Moncton America/Thule Atlantic/Bermuda",
    "AWST-8": "Australia/Perth Australia/West",
    "CAT-2": "Africa/Blantyre Africa/Bujumbura Africa/Gaborone Africa/Harare Africa/Juba Africa/Khartoum Africa/Kigali Africa/Lubumbashi Africa/Lusaka Africa/Maputo Africa/Windhoek",
    "CET-1": "Africa/Algiers Africa/Tunis",
    "CET-1CEST,M3.5.0,M10.5.0/3": "Africa/Ceuta Arctic/Longyearbyen Atlantic/Jan_Mayen Europe/Amsterdam Europe/Andorra Europe/Belgrade Europe/Berlin Europe/Bratislava Europe/Brussels Europe/Budapest Europe/Busingen Europe/Copenhagen Europe/Gibraltar Europe/Ljubljana Europe/Luxembourg Europe/Madrid Europe/Malta Europe/Monaco Europe/Oslo Europe/Paris Europe/Podgorica Europe/Prague Europe/Rome Europe/San_Marino Europe/Sarajevo Europe/Skopje Europe/Stockholm Europe/Tirane Europe/Vaduz Europe/Vatican Europe/Vienna Europe/Warsaw Europe/Zagreb Europe/Zurich",
    "CST-8": "Asia/Chongqing Asia/Chungking Asia/Harbin Asia/Macao Asia/Macau Asia/Shanghai Asia/Taipei",
    "CST5CDT,M3.2.0/0,M11.1.0/1": "America/Havana",
    "CST6": "America/Bahia_Banderas America/Belize America/Chihuahua America/Costa_Rica America/Edmonton America/El_Salvador America/Guatemala America/Inuvik America/Managua America/Merida America/Mexico_City America/Monterrey America/Regina America/Swift_Current America/Tegucigalpa America/Yellowknife",
    "CST6CDT,M3.2.0,M11.1.0": "America/Chicago America/Indiana/Knox America/Indiana/Tell_City America/Knox_IN America/Matamoros America/Menominee America/North_Dakota/Beulah America/North_Dakota/Center America/North_Dakota/New_Salem America/Ojinaga America/Rankin_Inlet America/Resolute",
    "ChST-10": "Pacific/Guam Pacific/Saipan",
    "EAT-3": "Africa/Addis_Ababa Africa/Asmara Africa/Asmera Africa/Dar_es_Salaam Africa/Djibouti Africa/Kampala Africa/Mogadishu Africa/Nairobi Indian/Antananarivo Indian/Comoro Indian/Mayotte",
    "EET-2": "Africa/Tripoli Europe/Kaliningrad",
    "EET-2EEST,M3.4.4/50,M10.4.4/50": "Asia/Gaza Asia/Hebron",
    "EET-2EEST,M3.5.0/0,M10.5.0/0": "Asia/Beirut",
    "EET-2EEST,M3.5.0/3,M10.5.0/4": "Asia/Famagusta Asia/Nicosia Europe/Athens Europe/Bucharest Europe/Chisinau Europe/Helsinki Europe/Kiev Europe/Kyiv Europe/Mariehamn Europe/Nicosia Europe/Riga Europe/Sofia Europe/Tallinn Europe/Tiraspol Europe/Uzhgorod Europe/Vilnius Europe/Zaporozhye",
    "EET-2EEST,M4.5.5/0,M10.5.4/24": "Africa/Cairo",
    "EST5": "America/Atikokan America/Cancun America/Cayman America/Coral_Harbour America/Jamaica America/Panama America/Rainy_River America/Winnipeg",
    "EST5EDT,M3.2.0,M11.1.0": "America/Detroit America/Fort_Wayne America/Grand_Turk America/Indiana/Indianapolis America/Indiana/Marengo America/Indiana/Petersburg America/Indiana/Vevay America/Indiana/Vincennes America/Indiana/Winamac America/Indianapolis America/Iqaluit America/Kentucky/Louisville America/Kentucky/Monticello America/Louisville America/Montreal America/Nassau America/New_York America/Nipigon America/Pangnirtung America/Port-au-Prince America/Thunder_Bay America/Toronto",
    "GMT0": "Africa/Abidjan Africa/Accra Africa/Bamako Africa/Banjul Africa/Bissau Africa/Conakry Africa/Dakar Africa/Freetown Africa/Lome Africa/Monrovia Africa/Nouakchott Africa/Ouagadougou Africa/Sao_Tome Africa/Timbuktu America/Danmarkshavn Atlantic/Reykjavik Atlantic/St_Helena GMT",
    "GMT0BST,M3.5.0/1,M10.5.0": "Europe/Belfast Europe/Guernsey Europe/Isle_of_Man Europe/Jersey Europe/London",
    "HKT-8": "Asia/Hong_Kong",
    "HST10": "Pacific/Honolulu Pacific/Johnston",
    "HST10HDT,M3.2.0,M11.1.0": "America/Adak America/Atka",
    "IST-1GMT0,M10.5.0,M3.5.0/1": "Europe/Dublin",
    "IST-2IDT,M3.4.4/26,M10.5.0": "Asia/Jerusalem Asia/Tel_Aviv",
    "IST-5:30": "Asia/Calcutta Asia/Kolkata",
    "JST-9": "Asia/Tokyo",
    "KST-9": "Asia/Pyongyang Asia/Seoul",
    "MSK-3": "Europe/Kirov Europe/Moscow Europe/Simferopol Europe/Volgograd",
    "MST7": "America/Creston America/Dawson America/Dawson_Creek America/Fort_Nelson America/Hermosillo America/Mazatlan America/Phoenix America/Vancouver America/Whitehorse",
    "MST7MDT,M3.2.0,M11.1.0": "America/Boise America/Cambridge_Bay America/Ciudad_Juarez America/Denver America/Shiprock",
    "NST3:30NDT,M3.2.0,M11.1.0": "America/St_Johns",
    "NZST-12NZDT,M9.5.0,M4.1.0/3": "Antarctica/McMurdo Antarctica/South_Pole Pacific/Auckland",
    "PKT-5": "Asia/Karachi",
    "PST-8": "Asia/Manila",
    "PST8PDT,M3.2.0,M11.1.0": "America/Ensenada America/Los_Angeles America/Santa_Isabel America/Tijuana",
    "SAST-2": "Africa/Johannesburg Africa/Maseru Africa/Mbabane",
    "SST11": "Pacific/Midway Pacific/Pago_Pago Pacific/Samoa",
    "UTC0": "UTC",
    "WAT-1": "Africa/Bangui Africa/Brazzaville Africa/Douala Africa/Kinshasa Africa/Lagos Africa/Libreville Africa/Luanda Africa/Malabo Africa/Ndjamena Africa/Niamey Africa/Porto-Novo",
    "WET0WEST,M3.5.0/1,M10.5.0": "Atlantic/Canary Atlantic/Faeroe Atlantic/Faroe Atlantic/Madeira Europe/Lisbon",
    "WIB-7": "Asia/Jakarta Asia/Pontianak",
    "WIT-9": "Asia/Jayapura",
    "WITA-8": "Asia/Makassar Asia/Ujung_Pandang"
  };

  // runtime/intl.js
  var num = (s2) => {
    const m = /^([+-]?)(\d+)(?::(\d+))?(?::(\d+))?$/.exec(s2);
    return (m[1] === "-" ? -1 : 1) * (m[2] * 3600 + (m[3] ?? 0) * 60 + +(m[4] ?? 0));
  };
  var POSIX = /^(<[^>]+>|[A-Za-z]+)([+-]?[\d:]+)(?:(<[^>]+>|[A-Za-z]+)([+-]?[\d:]+)?,M(\d+)\.(\d)\.(\d)(?:\/([+-]?[\d:]+))?,M(\d+)\.(\d)\.(\d)(?:\/([+-]?[\d:]+))?)?$/;
  var index = null;
  var zones = () => {
    if (!index) {
      index = /* @__PURE__ */ new Map();
      for (const [rule, names] of Object.entries(ZONES)) for (const n of names.split(" ")) index.set(n.toLowerCase(), [n, rule]);
    }
    return index;
  };
  var parsed = /* @__PURE__ */ new Map();
  function ruleOf(zone) {
    const z = zones().get(String(zone).toLowerCase());
    if (!z) throw new RangeError(`Invalid time zone specified: ${zone}`);
    if (!parsed.has(z[1])) {
      const m = POSIX.exec(z[1]);
      if (!m) throw new RangeError(`Unreadable time zone rule: ${z[1]}`);
      const std = -num(m[2]);
      parsed.set(z[1], {
        stdName: m[1].replace(/[<>]/g, ""),
        std,
        dstName: m[3]?.replace(/[<>]/g, ""),
        dst: m[3] ? m[4] ? -num(m[4]) : std + 3600 : std,
        on: m[3] && [+m[5], +m[6], +m[7], num(m[8] ?? "2")],
        off: m[3] && [+m[9], +m[10], +m[11], num(m[12] ?? "2")]
      });
    }
    return parsed.get(z[1]);
  }
  function change([month, week, day, time], year) {
    const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
    let date = 1 + (day - first + 7) % 7 + (week - 1) * 7;
    const last = new Date(Date.UTC(year, month, 0)).getUTCDate();
    while (date > last) date -= 7;
    return Date.UTC(year, month - 1, date) / 1e3 + time;
  }
  function zoneAt(zone, ms) {
    const r = ruleOf(zone);
    if (!r.on) return { offset: r.std, name: r.stdName };
    const s2 = ms / 1e3, year = new Date(ms + r.std * 1e3).getUTCFullYear();
    const on2 = change(r.on, year) - r.std, off = change(r.off, year) - r.dst;
    const dst = on2 < off ? s2 >= on2 && s2 < off : s2 >= on2 || s2 < off;
    return dst ? { offset: r.dst, name: r.dstName } : { offset: r.std, name: r.stdName };
  }
  var zoneNames = () => [...zones().values()].map((z) => z[0]).sort();
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var STYLE = {
    date: { full: { weekday: "long", month: "long", day: "numeric", year: "numeric" }, long: { month: "long", day: "numeric", year: "numeric" }, medium: { month: "short", day: "numeric", year: "numeric" }, short: { month: "numeric", day: "numeric", year: "2-digit" } },
    time: { full: { hour: "numeric", minute: "2-digit", second: "2-digit", timeZoneName: "short" }, long: { hour: "numeric", minute: "2-digit", second: "2-digit", timeZoneName: "short" }, medium: { hour: "numeric", minute: "2-digit", second: "2-digit" }, short: { hour: "numeric", minute: "2-digit" } }
  };
  var two = (n) => String(n).padStart(2, "0");
  var gmt = (o, long) => {
    const a = Math.abs(o), h = Math.floor(a / 3600), m = Math.floor(a % 3600 / 60);
    return !o && !long ? "GMT" : `GMT${o < 0 ? "-" : "+"}${long ? two(h) : h}${m || long ? `:${two(m)}` : ""}`;
  };
  var DateTimeFormat = class {
    constructor(_locale, options) {
      const o = { ...options ?? {} };
      if (o.timeZone) this.zone = zones().get(String(o.timeZone).toLowerCase())?.[0] ?? (ruleOf(o.timeZone), o.timeZone);
      if (o.dateStyle) Object.assign(o, STYLE.date[o.dateStyle]);
      if (o.timeStyle) Object.assign(o, STYLE.time[o.timeStyle]);
      if (!["weekday", "year", "month", "day", "hour", "minute", "second", "timeZoneName"].some((k2) => o[k2])) Object.assign(o, { month: "numeric", day: "numeric", year: "numeric" });
      this.o = o;
    }
    formatToParts(when) {
      const o = this.o, ms = when === void 0 ? Date.now() : +new Date(when);
      if (Number.isNaN(ms)) throw new RangeError("Invalid time value");
      const z = this.zone ? zoneAt(this.zone, ms) : { offset: -new Date(ms).getTimezoneOffset() * 60, name: "" };
      const d = new Date(ms + z.offset * 1e3), parts = [];
      const put = (type, value) => parts.push({ type, value: String(value) }), lit = (v) => put("literal", v);
      const pad = (v, how) => how === "2-digit" ? two(v % 100) : v;
      const wordy = o.month === "long" || o.month === "short" || o.month === "narrow";
      const month = () => {
        const n = MONTHS[d.getUTCMonth()];
        put("month", o.month === "long" ? n : o.month === "short" ? n.slice(0, 3) : wordy ? n[0] : pad(d.getUTCMonth() + 1, o.month));
      };
      if (o.weekday) {
        const n = DAYS[d.getUTCDay()];
        put("weekday", o.weekday === "long" ? n : n.slice(0, o.weekday === "short" ? 3 : 1));
      }
      const date = [o.month && month, o.day && (() => put("day", pad(d.getUTCDate(), o.day))), o.year && (() => put("year", pad(d.getUTCFullYear(), o.year)))].filter(Boolean);
      if (date.length && parts.length) lit(", ");
      date.forEach((f, i) => {
        if (i) lit(!wordy ? "/" : i === date.length - 1 && o.year && o.day ? ", " : " ");
        f();
      });
      if (o.hour || o.minute || o.second) {
        if (parts.length) lit(", ");
        const h12 = o.hour12 ?? (o.hourCycle ? /^h1/.test(o.hourCycle) : true), h = d.getUTCHours();
        const time = [];
        if (o.hour) time.push(["hour", h12 ? pad(h % 12 || 12, o.hour) : two(h)]);
        if (o.minute) time.push(["minute", two(d.getUTCMinutes())]);
        if (o.second) time.push(["second", two(d.getUTCSeconds())]);
        time.forEach(([t, v], i) => {
          if (i) lit(":");
          put(t, v);
        });
        if (o.hour && h12) {
          lit(" ");
          put("dayPeriod", h < 12 ? "AM" : "PM");
        }
      }
      if (o.timeZoneName) {
        if (parts.length) lit(" ");
        put("timeZoneName", /Offset$/.test(o.timeZoneName) || !/^[A-Z]/.test(z.name) ? gmt(z.offset, o.timeZoneName === "longOffset") : z.name);
      }
      return parts;
    }
    format(when) {
      return this.formatToParts(when).map((p) => p.value).join("");
    }
    resolvedOptions() {
      return { locale: "en-US", calendar: "gregory", numberingSystem: "latn", timeZone: this.zone ?? "UTC", ...this.o };
    }
  };
  var group = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  var NumberFormat = class {
    constructor(_l, o) {
      this.o = o ?? {};
    }
    format(n) {
      const o = this.o;
      n = Number(n);
      if (o.notation === "compact") {
        for (const [v, s2] of [[1e9, "B"], [1e6, "M"], [1e3, "K"]]) if (Math.abs(n) >= v) return `${+(n / v).toFixed(1)}${s2}`;
      }
      if (o.style === "percent") n *= 100;
      const max = o.maximumFractionDigits ?? Math.max(o.minimumFractionDigits ?? 0, o.style === "percent" ? 0 : 3), min = o.minimumFractionDigits ?? 0;
      let [i, f = ""] = Math.abs(n).toFixed(max).split(".");
      while (f.length > min && f.endsWith("0")) f = f.slice(0, -1);
      return `${n < 0 ? "-" : ""}${o.useGrouping === false ? i : group(i)}${f ? `.${f}` : ""}${o.style === "percent" ? "%" : ""}`;
    }
  };
  var RelativeTimeFormat = class {
    constructor(_l, o) {
      this.o = o ?? {};
    }
    format(v, unit) {
      const u = String(unit).replace(/s$/, ""), a = Math.abs(v);
      if (this.o.numeric === "auto" && u === "day" && a < 2) return ["yesterday", "today", "tomorrow"][v + 1];
      const t = `${group(a)} ${u}${a === 1 ? "" : "s"}`;
      return v < 0 ? `${t} ago` : `in ${t}`;
    }
  };
  var make = () => {
    const I = {
      DateTimeFormat,
      NumberFormat,
      RelativeTimeFormat,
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
      supportedValuesOf: (k2) => k2 === "timeZone" ? zoneNames() : []
    };
    for (const k2 of Object.keys(I)) if (/^[A-Z]/.test(k2)) I[k2] = new Proxy(I[k2], { apply: (t, _, a) => new t(...a) });
    return I;
  };
  var Intl = /* @__PURE__ */ (() => globalThis.Intl ?? make())();

  // runtime/react.js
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

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/songSpotlight.desktop/index.tsx
  var songSpotlight_default = stub("@components/ErrorBoundary");

  // shims/utils-constants.js
  var dev = (name) => ({ name, id: 0n });
  var Devs = new Proxy({}, { get: (_, k2) => dev(String(k2)) });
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
    const settings = { def, store: store3, plain: store3, use: () => store3, pluginName: "", onChange() {
    }, withPrivateSettings: () => settings, get: (k2) => read(k2), set: (k2, v) => write(k2, v) };
    state.settings = settings;
    return settings;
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
  function fluxDispatch(e) {
    const m = e?.message;
    if (e?.type === "MESSAGE_DELETE" && P3.messages) P3.messages.deleteLocal(e.channelId, e.id);
    else if (e?.type === "MESSAGE_UPDATE" && m && P3.messages) P3.messages.updateLocal({ ...m, channel_id: m.channel_id ?? m.channelId });
    else warn(`FluxDispatcher.dispatch(${e?.type}) can't reach Phoenix`);
    return Promise.resolve();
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
  function fluxUnsubscribe(type, cb) {
    for (const e of subs.get(type) ?? []) if (e.cb === cb) e.alive = false;
  }
  var INTERCEPTED = ["MESSAGE_CREATE", "MESSAGE_UPDATE", "MESSAGE_DELETE"];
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

  // shims/utils-types.js
  var utils_types_default = definePlugin;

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

  // shims/api-settings.js
  var store = new Proxy({}, { get: (_, k2) => state.settings?.store?.[k2], set: (_, k2, v) => {
    if (state.settings) state.settings.store[k2] = v;
    return true;
  } });
  var Settings = new Proxy({}, {
    get: (_, k2) => k2 === "plugins" ? new Proxy({}, { get: () => store }) : k2 === "store" ? store : store[k2]
  });
  var SettingsStore = stub("SettingsStore");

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

  // vendor/Equicord/src/utils/lazy.ts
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
    const keys2 = Reflect.ownKeys(v);
    for (const key of unconfigurable) {
      if (!keys2.includes(key)) keys2.push(key);
    }
    return keys2;
  };
  handler.getOwnPropertyDescriptor = (target, p) => {
    if (typeof p === "string" && unconfigurable.includes(p))
      return Reflect.getOwnPropertyDescriptor(target, p);
    const descriptor = Reflect.getOwnPropertyDescriptor(target[SYM_LAZY_GET](), p);
    if (descriptor) Object.defineProperty(target, p, descriptor);
    return descriptor;
  };
  function proxyLazy(factory, attempts = 5, isChild = false) {
    let isSameTick = true;
    if (!isChild)
      setTimeout(() => isSameTick = false, 0);
    let tries = 0;
    const proxyDummy = Object.assign(function() {
    }, {
      [SYM_LAZY_CACHED]: void 0,
      [SYM_LAZY_GET]() {
        if (!proxyDummy[SYM_LAZY_CACHED] && attempts > tries++) {
          proxyDummy[SYM_LAZY_CACHED] = factory();
          if (!proxyDummy[SYM_LAZY_CACHED] && attempts === tries)
            console.error("Lazy factory failed:", factory);
        }
        return proxyDummy[SYM_LAZY_CACHED];
      }
    });
    return new Proxy(proxyDummy, {
      ...handler,
      get(target, p, receiver) {
        if (p === SYM_LAZY_CACHED || p === SYM_LAZY_GET)
          return Reflect.get(target, p, receiver);
        if (!isChild && isSameTick)
          return proxyLazy(
            () => Reflect.get(target[SYM_LAZY_GET](), p, receiver),
            attempts,
            true
          );
        const lazyTarget = target[SYM_LAZY_GET]();
        if (typeof lazyTarget === "object" || typeof lazyTarget === "function") {
          return Reflect.get(lazyTarget, p, receiver);
        }
        throw new Error("proxyLazy called on a primitive value");
      }
    });
  }

  // shims/webpack-common.js
  var { useState: useState2, useEffect: useEffect2, useLayoutEffect: useLayoutEffect2, useMemo: useMemo2, useCallback: useCallback2, useRef: useRef2, useReducer: useReducer2, useContext: useContext2, createContext: createContext2, Fragment: Fragment2, memo: memo2, forwardRef: forwardRef2 } = react_exports;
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
  var FluxDispatcher = {
    subscribe: fluxSubscribe,
    unsubscribe: fluxUnsubscribe,
    addInterceptor: fluxAddInterceptor,
    dispatch: fluxDispatch,
    _interceptors: [],
    isDispatching: () => false,
    waitForDispatch: () => Promise.resolve(),
    wait: (f) => f()
  };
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
  var showToast = (m) => P3.ui.toast(typeof m === "string" ? m : String(m?.text ?? m?.message ?? ""));
  var Alerts = {
    show: async ({ title, body, confirmText = "OK", cancelText, onConfirm, onCancel }) => {
      const text = typeof body === "string" ? body : textOf(body);
      const pick2 = await P3.ui.choose({ title: typeof title === "string" ? title : void 0, message: text || " ", options: cancelText ? [confirmText, cancelText] : [confirmText] });
      if (pick2 === 0) onConfirm?.();
      else onCancel?.();
    },
    close: noop,
    confirm: async () => false
  };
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
  var closeModal = noop;
  var ContextMenuApi = { openContextMenu: noop, closeContextMenu: noop, openContextMenuLazy: noop };
  var MenuC = {};
  for (const t of ["Menu", "MenuItem", "MenuGroup", "MenuSeparator", "MenuCheckboxItem", "MenuRadioItem", "MenuControlItem", "MenuSliderControl", "MenuSearchControl"]) MenuC[t] = t;
  var Menu = MenuC;
  var Tooltip = ({ children }) => typeof children === "function" ? children({}) : children;
  var TextInput = /* @__PURE__ */ stub("TextInput");
  var Clickable = /* @__PURE__ */ stub("Clickable");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/lib/stores/AuthorizationStore.ts
  var zustandCreate = stub("@webpack/common.zustandCreate");
  var zustandPersist = stub("@webpack/common.zustandPersist");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/lib/stores/AuthorizationStore.ts
  var useAuthorizationStore = proxyLazy(
    () => zustandCreate(
      zustandPersist(
        ((set2, get2) => ({
          tokens: {},
          getToken() {
            return get2().tokens[UserStore.getCurrentUser()?.id];
          },
          setToken(access, refresh) {
            const userId = UserStore.getCurrentUser()?.id;
            if (userId) {
              set2({
                tokens: {
                  ...get2().tokens,
                  [userId]: { access, refresh }
                }
              });
            }
          },
          deleteTokens() {
            set2({ tokens: {} });
          },
          isAuthorized() {
            return !!get2().getToken();
          }
        })),
        {
          name: "songspotlight-auth",
          version: 1,
          migrate(persisted, version) {
            if (version === 0) {
              persisted.tokens = Object.fromEntries(
                Object.entries(persisted.tokens).map(([userId, access]) => [userId, {
                  access,
                  refresh: ""
                }])
              );
            }
            return persisted;
          },
          storage: {
            async getItem(name) {
              return await api_datastore_exports.get(name) ?? null;
            },
            async setItem(name, value) {
              return await api_datastore_exports.set(name, value);
            },
            async removeItem(name) {
              return await api_datastore_exports.del(name);
            }
          },
          partialize: ({ tokens }) => ({ tokens })
        }
      )
    )
  );

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/lib/stores/SongStore.ts
  var zustandCreate2 = stub("@webpack/common.zustandCreate");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/lib/stores/SongStore.ts
  var useSongStore = proxyLazy(
    () => zustandCreate2(
      ((set2, get2) => ({
        users: {},
        update({ userId, data, at }) {
          userId ?? (userId = UserStore.getCurrentUser()?.id);
          if (userId) {
            set2({
              users: {
                ...get2().users,
                [userId]: { data, at }
              }
            });
          }
          get2().$refresh();
        },
        delete(userId) {
          userId ?? (userId = UserStore.getCurrentUser()?.id);
          if (userId) {
            const { [userId]: _, ...users } = get2().users;
            set2({ users });
          }
          get2().$refresh();
        },
        $refresh() {
          set2({
            self: get2().users[UserStore.getCurrentUser()?.id]
          });
        }
      }))
    )
  );

  // bridge-shim:@utils/types::Equicord/src/equicordplugins/songSpotlight.desktop/settings.tsx
  var makeRange = stub("@utils/types.makeRange");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/lib/api.ts
  var api = "https://dc.songspotlight.nexpid.xyz/";
  var apiConstants = {
    api,
    oauth2: {
      clientId: "1157745434140344321",
      redirectURL: `${api}api/auth/authorize`
    },
    songLimit: 6
  };
  var refreshPromise;
  async function refreshAccessToken() {
    const token = useAuthorizationStore.getState().getToken();
    if (!token) return false;
    return refreshPromise ?? (refreshPromise = fetch(new URL("api/auth/refresh", apiConstants.api), {
      method: "POST",
      headers: {
        "X-Refresh-Token": token.refresh
      },
      body: token.access
    }).then(async (res) => {
      if (!res.ok) return false;
      const access = await res.text();
      useAuthorizationStore.getState().setToken(access, token.refresh);
      return true;
    }).finally(() => refreshPromise = void 0));
  }
  async function authFetch(url, options, retried = false) {
    url = new URL(url);
    try {
      const token = useAuthorizationStore.getState().getToken();
      const res = await fetch(url, {
        ...options,
        headers: {
          ...options?.headers,
          Authorization: token?.access
        }
      });
      if (res.ok) return res;
      if (res.status === 304) return null;
      const text = await res.text();
      if (res.status === 401) {
        const retry = !retried && await refreshAccessToken();
        if (retry) return await authFetch(url, options, true);
        else {
          useAuthorizationStore.getState().deleteTokens();
          showToast({ text: "You have been signed out from Song Spotlight. Please sign in again.", variant: "critical" });
        }
      } else {
        showToast({
          text: !text.includes("<body>") && res.status >= 400 && res.status <= 599 ? `Song Spotlight: ${text}` : `Song Spotlight fetch error at ${url.pathname}`,
          variant: "critical"
        });
      }
      throw new Error(text);
    } catch (error) {
      showToast({ text: `Song Spotlight: ${error}`, variant: "critical" });
      throw error;
    }
  }
  async function getData() {
    return await authFetch(new URL("api/data", apiConstants.api), {
      headers: {
        "If-Modified-Since": useSongStore.getState().self?.at
      }
    }).then(async (res) => {
      if (!res) return useSongStore.getState().self?.data;
      const data = await res.json();
      useSongStore.getState().update({
        data,
        at: res.headers.get("Last-Modified") || void 0
      });
      return data;
    });
  }
  async function listData(userId) {
    if (userId === UserStore.getCurrentUser()?.id) return await getData();
    return await authFetch(new URL(`api/data/${userId}`, apiConstants.api), {
      headers: {
        "If-Modified-Since": useSongStore.getState().users[userId]?.at
      }
    }).then(async (res) => {
      if (!res) return useSongStore.getState().users[userId]?.data;
      const data = await res.json();
      useSongStore.getState().update({
        userId,
        data,
        at: res.headers.get("Last-Modified") || void 0
      });
      return data;
    });
  }
  async function saveData(data) {
    return await authFetch(new URL("api/data", apiConstants.api), {
      method: "PUT",
      body: JSON.stringify(data),
      headers: {
        "Content-Type": "application/json"
      }
    }).then((res) => res?.json()).then((json) => {
      useSongStore.getState().update({
        data,
        at: (/* @__PURE__ */ new Date()).toUTCString()
      });
      return json;
    });
  }
  async function deleteData() {
    return await authFetch(new URL("api/data", apiConstants.api), {
      method: "DELETE"
    }).then((res) => res?.json()).then((json) => {
      useSongStore.getState().delete();
      return json;
    });
  }

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var settings_default = stub("@components/Button");
  var Button = stub("@components/Button.Button");

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var settings_default2 = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Flex::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var settings_default3 = stub("@components/Flex");
  var Flex = stub("@components/Flex.Flex");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var settings_default4 = stub("@components/Text");
  var Text = stub("@components/Text.Text");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/lib/oauth2.tsx
  var OAuth2AuthorizeModal = stub("@webpack/common.OAuth2AuthorizeModal");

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

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/lib/utils.ts
  var logger = new Logger("SongSpotlight");
  var cl = classNameFactory("vc-songspotlight-");
  function formatDurationMs(duration) {
    const seconds = Math.floor(duration / 1e3);
    return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;
  }
  function formatCoverTooltip(song, render) {
    if (["user", "artist"].includes(song.type)) {
      return `${render.label}'s ${render.sublabel}`;
    } else {
      return `${render.label} by ${render.sublabel}`;
    }
  }

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/lib/oauth2.tsx
  function presentOAuth2Modal() {
    openModal((props) => /* @__PURE__ */ __h(
      OAuth2AuthorizeModal,
      {
        ...props,
        clientId: apiConstants.oauth2.clientId,
        scopes: ["applications.commands", "identify"],
        integrationType: 1 /* USER_INSTALL */,
        permissions: 0n,
        responseType: "code",
        redirectUri: apiConstants.oauth2.redirectURL,
        cancelCompletesFlow: false,
        callback: async ({ location: location2 }) => {
          if (!location2) return;
          try {
            const url = new URL(location2);
            url.searchParams.append("whois", "equicord");
            const res = await authFetch(url);
            if (!res) throw "Response wasn't ok";
            const access = await res.text();
            if (!access) throw "Access token is missing";
            const refresh = res.headers.get("X-Refresh-Token");
            if (!refresh) throw "Refresh token is missing";
            useAuthorizationStore.getState().setToken(access, refresh);
            getData();
            showToast({ text: "Successfully authorized!", variant: "success" });
          } catch (error) {
            logger.error("Got an error during OAuth2", error);
            if (typeof error === "string") showToast({ text: error, variant: "critical" });
          }
        }
      }
    ));
  }

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/service.ts
  var service_default = stub("@song-spotlight/api/util");
  var sid = stub("@song-spotlight/api/util.sid");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/service.ts
  function useRender(song) {
    const [failed, setFailed] = useState2(false);
    const [render, setRender] = useState2(null);
    useEffect2(() => {
      setFailed(false);
      setRender(null);
      Native.renderSong(song).catch(() => null).then((info) => info ? setRender(info) : setFailed(true));
    }, [sid(song)]);
    return { failed, render };
  }
  var Native = VencordNative.pluginHelpers.SongSpotlight;

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/common.tsx
  var common_default = stub("@components/Text");
  var Text2 = stub("@components/Text.Text");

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

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/common.tsx
  var OverlayClasses = findCssClassesLazy("overlay", "inner", "outer");
  var ProfileCardContainerClasses = findCssClassesLazy(
    "breadcrumb",
    "innerContainer",
    "icons",
    "icon",
    "displayCount",
    "displayCountText",
    "displayCountTextColor"
  );
  var CardClasses = findCssClassesLazy("card", "headerText", "headerContextMenu");
  var WidgetClasses = findCssClassesLazy("tabPanelScroller", "tabListScroller");
  var ProfileCardClasses = findCssClassesLazy("cardsList", "firstCardContainer", "card", "container");
  var Spinner = findByCodeLazy('"pulsingEllipsis"');
  function ExplicitTag({ className }) {
    return /* @__PURE__ */ __h(Tooltip, { text: "Explicit" }, (tooltipProps) => /* @__PURE__ */ __h(
      Text2,
      {
        ...tooltipProps,
        size: "xs",
        weight: "medium",
        className: classes(cl("explicit-tag"), className)
      },
      "E"
    ));
  }
  function PlayButton({ state: state2, disabled, ...props }) {
    const Icon = state2 ? PauseIcon : PlayIcon;
    return /* @__PURE__ */ __h(
      "button",
      {
        ...props,
        disabled,
        "data-toggled": state2,
        className: classes(cl("icon-button"), props.className)
      },
      disabled ? /* @__PURE__ */ __h(Spinner, { type: Spinner.Type.PULSING_ELLIPSIS, className: cl("icon-spinner") }) : /* @__PURE__ */ __h(Icon, { width: 16, height: 16, className: cl("icon") })
    );
  }
  function AppleMusicIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M19.7 1C21.5 1 23 2.5 23 4.3v15.4c0 1.8-1.5 3.3-3.3 3.3H4.3A3.3 3.3 0 0 1 1 19.7V4.3C1 2.5 2.5 1 4.3 1h15.4Zm-2.4 3.8s0-.9-.7-.7L9.3 5.6s-.6.1-.6.8v8.7c0 .5-.7.8-2 .9-2.4.4-2 4.5 1.3 3.4 1.3-.5 1.6-1.7 1.6-3V9.6c0-.3 0-.5.4-.5l6-1.2c.2 0 .4 0 .4.4v5.2c0 .5-.6.8-2 1-2.4.3-2 4.4 1.4 3.3 1.3-.5 1.5-1.7 1.5-3v-10Z"
        }
      )
    );
  }
  function ImageBrokenIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M5 2a3 3 0 0 0-3 3v4.7l3.33 3.33 3.39-3.38a1.5 1.5 0 0 1 2.12 0l3.38 3.38 3.39-3.38a1.5 1.5 0 0 1 2.12 0L22 11.92V5a3 3 0 0 0-3-3H5Z"
        }
      ),
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "m22 14.75-3.33-3.34-3.39 3.39a1.5 1.5 0 0 1-2.12 0L9.78 11.4 6.39 14.8a1.5 1.5 0 0 1-2.12 0L2 12.53V19a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-4.25Z"
        }
      )
    );
  }
  function MoreHorizontalIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M4 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm8 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"
        }
      )
    );
  }
  function PauseIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M6 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H6ZM15 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3Z"
        }
      )
    );
  }
  function PlayIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M9.25 3.35C7.87 2.45 6 3.38 6 4.96v14.08c0 1.58 1.87 2.5 3.25 1.61l10.85-7.04a1.9 1.9 0 0 0 0-3.22L9.25 3.35Z"
        }
      )
    );
  }
  function PuzzlePieceIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M16 4a3 3 0 1 1-5.98-.31c.03-.35-.21-.69-.56-.69H7a3 3 0 0 0-3 3v2.5c0 .28-.23.5-.5.54a3 3 0 0 0 0 5.92c.27.04.5.26.5.54V18a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3h-2.46c-.35 0-.6.34-.56.69L16 4Z"
        }
      )
    );
  }
  function SoundcloudIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M1 15.8q0 .4.3.7t.6.1q.3 0 .5-.2l.1-.6V13a.7.7 0 0 0-.2-.5.7.7 0 0 0-.6-.2.7.7 0 0 0-.5.2.7.7 0 0 0-.2.5zm2.4 1.3q0 .3.2.4a1 1 0 0 0 .5.2l.6-.2q.2-.1.2-.4v-6.8a.7.7 0 0 0-.3-.5.7.7 0 0 0-.5-.2.7.7 0 0 0-.5.2.7.7 0 0 0-.2.5zm2.3.3q0 .3.2.5a1 1 0 0 0 .6.1 1 1 0 0 0 .5-.1q.2-.2.2-.5v-6.2a.7.7 0 0 0-.2-.5.7.7 0 0 0-.5-.2.8.8 0 0 0-.6.2.7.7 0 0 0-.2.5zm2.4 0q0 .6.7.6.8 0 .8-.6v-10q0-.9-.6-1l-.6.2Q8 7 8 7.4zm2.3.3v-11q0-.4.4-.5a6 6 0 0 1 4.2.5q1.4.7 2.2 2t1 2.8q.6-.3 1.3-.3a3.4 3.4 0 0 1 2.5 1q1 1 1 2.4T22 17a3.4 3.4 0 0 1-2.5 1h-8.9a.2.2 0 0 1-.1-.1.3.3 0 0 1 0-.2"
        }
      )
    );
  }
  function SpotifyIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm4.8 15.8a.7.7 0 0 1-1 .2c-2.5-1.6-5.8-2-9.6-1a.7.7 0 1 1-.3-1.4A14 14 0 0 1 16.6 16c.3.2.4.6.2.9Zm1.3-3a.9.9 0 0 1-1.1.3c-3-1.8-7.5-2.3-11-1.3a.9.9 0 0 1-.5-1.6c4-1.2 9-.6 12.4 1.4.4.3.5.8.2 1.2Zm1.5-3.5a1 1 0 0 1-1.4.4A18.1 18.1 0 0 0 5.6 9.4a1 1 0 0 1-.6-2C8.8 6.4 15.2 6.6 19.3 9c.5.3.6 1 .4 1.4Z"
        }
      )
    );
  }
  function TidalIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h("path", { fill: props.fill || "currentColor", d: "M15.5003 8.49936L12.0006 11.9997L8.5001 8.49936L12.0006 5.00047L15.5003 8.49936Z" }),
      /* @__PURE__ */ __h("path", { fill: props.fill || "currentColor", d: "M15.5003 15.4996L12.0006 19L8.5001 15.4996L12.0006 11.9997L15.5003 15.4996Z" }),
      /* @__PURE__ */ __h("path", { fill: props.fill || "currentColor", d: "M8.5001 8.49936L4.99973 12L1.5 8.49963L4.99973 5L8.5001 8.49936Z" }),
      /* @__PURE__ */ __h("path", { fill: props.fill || "currentColor", d: "M22.5 8.49963L19.0003 12L15.4998 8.49963L19.0003 5L22.5 8.49963Z" })
    );
  }
  function TrashIcon(props) {
    return /* @__PURE__ */ __h(
      "svg",
      {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        ...props
      },
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M14.25 1c.41 0 .75.34.75.75V3h5.25c.41 0 .75.34.75.75v.5c0 .41-.34.75-.75.75H3.75A.75.75 0 0 1 3 4.25v-.5c0-.41.34-.75.75-.75H9V1.75c0-.41.34-.75.75-.75h4.5Z"
        }
      ),
      /* @__PURE__ */ __h(
        "path",
        {
          fill: props.fill || "currentColor",
          d: "M5.06 7a1 1 0 0 0-1 1.06l.76 12.13a3 3 0 0 0 3 2.81h8.36a3 3 0 0 0 3-2.81l.75-12.13a1 1 0 0 0-1-1.06H5.07ZM11 12a1 1 0 1 0-2 0v6a1 1 0 1 0 2 0v-6Zm3-1a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0v-6a1 1 0 0 1 1-1Z",
          clipRule: "evenodd",
          fillRule: "evenodd"
        }
      )
    );
  }

  // bridge-stub:@components/Flex::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/SongList.tsx
  var SongList_default = stub("@components/Flex");
  var Flex2 = stub("@components/Flex.Flex");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/SongList.tsx
  var SongList_default2 = stub("@components/Icons");
  var LinkIcon = stub("@components/Icons.LinkIcon");

  // bridge-stub:@components/Link::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/SongList.tsx
  var SongList_default3 = stub("@components/Link");
  var Link = stub("@components/Link.Link");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/SongList.tsx
  var SongList_default4 = stub("@components/Text");
  var Text3 = stub("@components/Text.Text");

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/ui/components/ServiceIcon.tsx
  var ServiceIcon_default = stub("@song-spotlight/api/util");
  var getServiceLabel = stub("@song-spotlight/api/util.getServiceLabel");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/components/ServiceIcon.tsx
  var serviceIcons = {
    applemusic: AppleMusicIcon,
    soundcloud: SoundcloudIcon,
    spotify: SpotifyIcon,
    tidal: TidalIcon
  };
  function ServiceIcon({ service, width, height, ...props }) {
    const Icon = useMemo2(() => serviceIcons[service], [service]);
    const label = useMemo2(() => getServiceLabel(service), [service]);
    return Icon && label && /* @__PURE__ */ __h(Tooltip, { text: label }, (tooltipProps) => /* @__PURE__ */ __h(
      Icon,
      {
        ...tooltipProps,
        ...props,
        className: cl("icon"),
        width: width ?? 20,
        height: height ?? 20
      }
    ));
  }

  // bridge-stub:@components/ErrorBoundary::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/AddSong.tsx
  var AddSong_default = stub("@components/ErrorBoundary");

  // bridge-stub:@components/Flex::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/AddSong.tsx
  var AddSong_default2 = stub("@components/Flex");
  var Flex3 = stub("@components/Flex.Flex");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/AddSong.tsx
  var AddSong_default3 = stub("@components/Icons");
  var PlusIcon = stub("@components/Icons.PlusIcon");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/AddSong.tsx
  var AddSong_default4 = stub("@components/Text");
  var Text4 = stub("@components/Text.Text");

  // bridge-stub:@song-spotlight/api/handlers::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/AddSong.tsx
  var AddSong_default5 = stub("@song-spotlight/api/handlers");
  var parsers = stub("@song-spotlight/api/handlers.parsers");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/AddSong.tsx
  var Modal = stub("@webpack/common.Modal");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/AddSong.tsx
  function AddSongModal({ modalProps, close, onAdd }) {
    const [url, setURL] = useState2("");
    const [error, setError] = useState2();
    const [pending, setPending] = useState2(false);
    return /* @__PURE__ */ __h(AddSong_default, null, /* @__PURE__ */ __h(
      Modal,
      {
        ...modalProps,
        size: "md",
        title: "Add a new song",
        actions: [
          {
            text: "Add song",
            variant: "primary",
            disabled: !url || !!error || pending,
            onClick: async () => {
              setPending(true);
              try {
                const parsed2 = await Native.parseLink(url);
                if (!parsed2) {
                  setError("Invalid link");
                  return setPending(false);
                }
                const result = onAdd(parsed2);
                if (result) {
                  setError(result);
                  return setPending(false);
                }
                close();
              } catch (error2) {
                logger.error("parseLink error", error2);
                setError("Failed to parse link");
                setPending(false);
              }
            }
          }
        ]
      },
      /* @__PURE__ */ __h(Flex3, { flexDirection: "column", gap: "10px" }, /* @__PURE__ */ __h(Text4, { size: "md", weight: "normal", className: cl("sub") }, "Song Spotlight supports these services: ", /* @__PURE__ */ __h("b", null, parsers.map((x) => x.label).join(", "))), /* @__PURE__ */ __h(
        TextInput,
        {
          placeholder: "https://open.spotify.com/...",
          error,
          onChange: (value) => {
            setURL(value);
            try {
              if (value) new URL(value);
              setError(void 0);
            } catch {
              setError("Invalid URL");
            }
          }
        }
      ))
    ));
  }
  function AddSong({ onAdd }) {
    return /* @__PURE__ */ __h(
      Clickable,
      {
        onClick: () => {
          const key = openModal((modalProps) => /* @__PURE__ */ __h(
            AddSongModal,
            {
              modalProps,
              close: () => closeModal(key),
              onAdd
            }
          ));
        }
      },
      /* @__PURE__ */ __h(Flex3, { alignItems: "center", gap: "12px", className: cl("editable-song", "add-song") }, /* @__PURE__ */ __h(PlusIcon, { width: 28, height: 28, className: cl("icon") }), /* @__PURE__ */ __h(Flex3, { flexDirection: "column", justifyContent: "center", gap: 0 }, /* @__PURE__ */ __h(Text4, { size: "md", weight: "medium" }, "Add song")))
    );
  }

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/SongList.tsx
  var SongList_default5 = stub("@song-spotlight/api/util");
  var sid2 = stub("@song-spotlight/api/util.sid");

  // bridge-shim:@utils/discord::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/SongList.tsx
  var copyWithToast = stub("@utils/discord.copyWithToast");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/SongList.tsx
  function EditableSong({ index: index2, song, insert, setSongRef, onDrag, onDrop, onRemove }) {
    const { render, failed } = useRender(song);
    const [dragging, setDragging] = useState2(false);
    const refCallback = useCallback2((div) => setSongRef(index2, div), [index2, setSongRef]);
    const dragCallback = useCallback2((event) => {
      setDragging(true);
      onDrag(index2, event);
    }, [index2, onDrag]);
    const dragEndCallback = useCallback2(() => {
      setDragging(false);
      onDrop(song);
    }, [song, onDrop]);
    return /* @__PURE__ */ __h(
      Link,
      {
        href: render?.link,
        onContextMenu: (e) => ContextMenuApi.openContextMenu(e, () => /* @__PURE__ */ __h(
          Menu.Menu,
          {
            navId: "vc-songspotlight-editable-song",
            onClose: () => FluxDispatcher.dispatch({ type: "CONTEXT_MENU_CLOSE" }),
            "aria-label": render?.label
          },
          /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "copy-link",
              label: "Copy link",
              icon: LinkIcon,
              leadingAccessory: { type: "icon", icon: LinkIcon },
              action: () => render && copyWithToast(render.link),
              disabled: !render
            }
          ),
          /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "remove-song",
              color: "danger",
              label: "Remove song",
              icon: TrashIcon,
              leadingAccessory: { type: "icon", icon: TrashIcon },
              action: () => onRemove(song)
            }
          )
        )),
        draggable: "true",
        "data-dragging": dragging,
        "data-insert": insert,
        onDragStart: dragCallback,
        onDrag: dragCallback,
        onDragEnd: dragEndCallback,
        ref: refCallback,
        className: cl("editable-song-container")
      },
      /* @__PURE__ */ __h(Flex2, { alignItems: "center", gap: "12px", className: cl("editable-song") }, /* @__PURE__ */ __h(ServiceIcon, { width: 28, height: 28, service: song.service }), failed ? /* @__PURE__ */ __h(Text3, { size: "md", weight: "normal", className: cl("errored") }, "Failed to load!") : /* @__PURE__ */ __h(Flex2, { flexDirection: "column", justifyContent: "center", gap: 0 }, /* @__PURE__ */ __h(Text3, { size: "md", weight: "medium", className: cl("clamped") }, render ? render.label : "..."), /* @__PURE__ */ __h(Text3, { size: "sm", weight: "normal", className: cl("clamped", "sub") }, render ? render.sublabel : "...")))
    );
  }
  function SongList({ localData, setLocalData }) {
    const editable = useMemo2(
      () => {
        if (!localData) return [];
        return new Array(apiConstants.songLimit).fill(null).map((_, i) => {
          if (localData[i]) {
            return {
              slot: "song",
              song: localData[i],
              last: !localData[i + 1]
            };
          } else if (localData[i - 1] || i === 0) return { slot: "add" };
          else return { slot: "empty" };
        });
      },
      [localData]
    );
    const songs = useRef2(/* @__PURE__ */ new Map());
    const [insert, setInsert] = useState2();
    const handleRef = useCallback2((index2, element) => {
      if (element) songs.current.set(index2, element);
      else songs.current.delete(index2);
    }, []);
    const handleDrag = useCallback2((index2, event) => {
      const mapped = songs.current.entries().map(([index3, element]) => {
        const rect = element.getBoundingClientRect();
        return {
          index: index3,
          top: rect.top,
          bottom: rect.bottom,
          size: rect.height
        };
      }).toArray().sort((a, b) => a.index - b.index);
      const last = mapped[mapped.length - 1];
      const spots = [
        ...mapped.map(({ index: index3, top, size }) => ({ spot: index3, position: top, size })),
        { spot: last.index + 1, position: last.bottom, size: last.size }
      ].filter(({ spot }) => spot !== index2 && spot !== index2 + 1);
      let closest, closestDist = Infinity;
      for (const { spot, position, size } of spots) {
        const dist = Math.abs(event.clientY - position);
        if (dist < closestDist && dist < size) {
          closestDist = dist;
          closest = spot;
        }
      }
      setInsert(closest);
    }, []);
    const handleDrop = useCallback2((song) => {
      if (insert === void 0) return;
      setInsert(void 0);
      const i = localData.indexOf(song);
      if (i === -1) return;
      const adjusted = insert > i ? insert - 1 : insert;
      setLocalData(localData.toSpliced(i, 1).toSpliced(adjusted, 0, song));
    }, [localData, insert]);
    const handleAdd = useCallback2((song) => {
      if (localData.length >= apiConstants.songLimit) return "Not enough space";
      if (localData.some((x) => sid2(x) === sid2(song))) return "You've already added this song";
      showToast({ text: "Added song!" });
      setLocalData([
        ...localData,
        song
      ]);
    }, [localData]);
    const handleRemove = useCallback2((song) => {
      const i = localData.indexOf(song);
      if (i === -1) return;
      showToast({ text: "Removed song!" });
      setLocalData(localData.toSpliced(i, 1));
    }, [localData]);
    return /* @__PURE__ */ __h(Flex2, { flexDirection: "column", gap: "6px" }, editable.map(({ slot, song, last }, i) => {
      if (slot === "song") {
        return /* @__PURE__ */ __h(
          EditableSong,
          {
            index: i,
            song,
            insert: last && insert === i + 1 ? "bottom" : insert === i ? "top" : void 0,
            setSongRef: handleRef,
            onDrag: handleDrag,
            onDrop: handleDrop,
            onRemove: handleRemove,
            key: sid2(song)
          }
        );
      } else if (slot === "add") {
        return /* @__PURE__ */ __h(AddSong, { onAdd: handleAdd, key: slot });
      } else return /* @__PURE__ */ __h("div", { className: cl("empty-song"), key: `${slot}-${i}` });
    }));
  }

  // bridge-stub:@song-spotlight/api/structs::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var settings_default5 = stub("@song-spotlight/api/structs");
  var UserData = stub("@song-spotlight/api/structs.UserData");
  var UserDataSchema = stub("@song-spotlight/api/structs.UserDataSchema");

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var settings_default6 = stub("@song-spotlight/api/util");
  var sid3 = stub("@song-spotlight/api/util.sid");

  // bridge-shim:@utils/clipboard::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var readClipboard = stub("@utils/clipboard.readClipboard");

  // bridge-shim:@utils/discord::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var copyWithToast2 = stub("@utils/discord.copyWithToast");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  var Modal2 = stub("@webpack/common.Modal");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/settings/index.tsx
  function ImportButton({ overwrite, pending, setPending, onImport }) {
    const checkClipboard = useCallback2(async () => {
      setPending(true);
      let json;
      try {
        json = JSON.parse(await readClipboard());
      } catch {
        setPending(false);
        return showToast({ text: "No JSON in clipboard!", variant: "critical" });
      }
      const { error, data } = UserDataSchema.max(apiConstants.songLimit).safeParse(json);
      if (error) {
        setPending(false);
        return showToast({ text: "Invalid Song Spotlight data in clipboard!", variant: "critical" });
      }
      const validated = await Promise.allSettled(data.map((song) => Native.validateSong(song)));
      if (!validated.every((x) => x.status === "fulfilled" && x.value)) {
        setPending(false);
        return showToast({ text: "One or more imported songs were invalid.", variant: "critical" });
      }
      onImport(data);
      setPending(false);
      showToast({ text: "Imported songs from clipboard!", variant: "success" });
    }, [pending]);
    return /* @__PURE__ */ __h(
      Button,
      {
        variant: "secondary",
        onClick: async () => {
          if (overwrite) {
            Alerts.show({
              title: "Are you sure?",
              body: "This will overwrite your current songs.",
              onConfirm: checkClipboard,
              confirmText: "Continue",
              cancelText: "Nevermind"
            });
          } else checkClipboard();
        },
        disabled: pending
      },
      "Import from clipboard"
    );
  }
  function Settings2({ templateData }) {
    const { isAuthorized, deleteTokens } = useAuthorizationStore();
    const { self: self2 } = useSongStore();
    const ticked = useRef2(false);
    const [localData, setLocalData] = useState2(templateData ?? self2?.data);
    useEffect2(() => {
      if (ticked.current) setLocalData(self2?.data);
      else ticked.current = true;
    }, [self2?.data]);
    const [pending, setPending] = useState2(!localData);
    const isSame = useMemo2(() => self2?.data && localData ? self2.data.length === localData.length && self2.data.map(sid3).join(",") === localData.map(sid3).join(",") : true, [self2?.data, localData]);
    useEffect2(() => {
      if (isAuthorized() && !localData) getData().then(() => setPending(false));
    }, [isAuthorized()]);
    if (!isAuthorized()) return /* @__PURE__ */ __h(Button, { onClick: () => presentOAuth2Modal() }, "Sign in to Song Spotlight");
    return /* @__PURE__ */ __h(Flex, { flexDirection: "column", gap: "20px" }, /* @__PURE__ */ __h(Text, { size: "md", weight: "normal" }, "You can also view your songs via the ", Parser.parse("</songspotlight:1468320979938971802>"), " command!"), localData ? /* @__PURE__ */ __h(Flex, { flexDirection: "column", gap: "12px" }, /* @__PURE__ */ __h(Flex, { flexDirection: "column", gap: 0 }, /* @__PURE__ */ __h(Text, { size: "lg", weight: "semibold" }, "Songs"), self2?.at && /* @__PURE__ */ __h(Text, { size: "xs", weight: "normal", className: cl("sub") }, "Last updated ", /* @__PURE__ */ __h("b", null, Intl.DateTimeFormat().format(new Date(self2.at))))), /* @__PURE__ */ __h(Flex, { flexDirection: "column", gap: "6px" }, /* @__PURE__ */ __h(
      SongList,
      {
        localData,
        setLocalData
      }
    )), /* @__PURE__ */ __h(Flex, { flexDirection: "column", gap: "8px" }, /* @__PURE__ */ __h("div", { className: cl("twin-buttons") }, /* @__PURE__ */ __h(
      Button,
      {
        variant: "secondary",
        onClick: () => copyWithToast2(JSON.stringify(localData)),
        disabled: pending
      },
      "Copy to clipboard"
    ), /* @__PURE__ */ __h(
      ImportButton,
      {
        overwrite: !!localData[0],
        pending,
        setPending,
        onImport: setLocalData
      }
    )), /* @__PURE__ */ __h(
      Button,
      {
        variant: "primary",
        onClick: async () => {
          setPending(true);
          try {
            await saveData(localData);
            showToast({ text: "Successfully saved songs!", variant: "success" });
          } finally {
            setPending(false);
          }
        },
        disabled: isSame || pending
      },
      "Save"
    ))) : /* @__PURE__ */ __h(Spinner, { type: Spinner.Type.WANDERING_CUBES }), /* @__PURE__ */ __h(Flex, { flexDirection: "column", gap: "12px" }, /* @__PURE__ */ __h(Text, { size: "lg", weight: "semibold" }, "Authorization"), /* @__PURE__ */ __h("div", { className: cl("twin-buttons") }, /* @__PURE__ */ __h(
      Button,
      {
        variant: "dangerPrimary",
        onClick: () => {
          deleteTokens();
          showToast({ text: "Successfully signed out!", variant: "success" });
        },
        disabled: pending
      },
      "Sign out"
    ), /* @__PURE__ */ __h(
      Button,
      {
        variant: "dangerSecondary",
        onClick: () => Alerts.show({
          title: "Are you sure?",
          body: "This will permanently delete all of your songs.",
          onConfirm: async () => {
            setPending(true);
            try {
              await deleteData();
              deleteTokens();
              showToast({ text: "Successfully deleted songs!", variant: "success" });
            } finally {
              setPending(false);
            }
          },
          confirmColor: "danger",
          confirmText: "Delete",
          cancelText: "Nevermind"
        }),
        disabled: !self2?.data[0] || pending
      },
      "Delete songs"
    ))));
  }
  function SettingsModal({ modalProps, ...props }) {
    return /* @__PURE__ */ __h(settings_default2, null, /* @__PURE__ */ __h(Modal2, { ...modalProps, size: "lg", title: "Song Spotlight" }, /* @__PURE__ */ __h("div", { style: { marginBottom: "20px" } }, /* @__PURE__ */ __h(Settings2, { ...props }))));
  }
  function openSettingsModal(templateData) {
    openModal((modalProps) => /* @__PURE__ */ __h(SettingsModal, { modalProps, templateData }));
  }

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/settings.tsx
  var settings_default7 = definePluginSettings({
    collapseSongList: {
      type: OptionType.BOOLEAN,
      description: "Collapses the song list on user profiles to a button which opens a separate menu",
      default: false
    },
    profileSongsLimit: {
      type: OptionType.SLIDER,
      description: "How many songs are shown when initially clicking on a user",
      default: apiConstants.songLimit,
      markers: makeRange(1, 3)
    },
    previewVolume: {
      type: OptionType.SLIDER,
      description: "Volume of song previews when played",
      markers: [0, 25, 50, 100],
      default: 100,
      stickToMarkers: false
    },
    manager: {
      type: OptionType.COMPONENT,
      component: () => /* @__PURE__ */ __h(Settings2, null)
    }
  }, {
    profileSongsLimit: {
      disabled() {
        return this.store.collapseSongList;
      }
    }
  });

  // bridge-stub:@components/Flex::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/ProfileSongs.tsx
  var ProfileSongs_default = stub("@components/Flex");
  var Flex4 = stub("@components/Flex.Flex");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/ProfileSongs.tsx
  var ProfileSongs_default2 = stub("@components/Icons");
  var LinkIcon2 = stub("@components/Icons.LinkIcon");
  var PencilIcon = stub("@components/Icons.PencilIcon");

  // bridge-stub:@components/Link::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/ProfileSongs.tsx
  var ProfileSongs_default3 = stub("@components/Link");
  var Link2 = stub("@components/Link.Link");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/ProfileSongs.tsx
  var ProfileSongs_default4 = stub("@components/Text");
  var Text5 = stub("@components/Text.Text");

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/ProfileSongs.tsx
  var ProfileSongs_default5 = stub("@song-spotlight/api/util");
  var sid4 = stub("@song-spotlight/api/util.sid");

  // bridge-shim:@utils/discord::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/ProfileSongs.tsx
  var copyWithToast3 = stub("@utils/discord.copyWithToast");

  // bridge-stub:@components/Flex::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  var songs_default = stub("@components/Flex");
  var Flex5 = stub("@components/Flex.Flex");

  // bridge-stub:@components/Icons::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  var songs_default2 = stub("@components/Icons");
  var LinkIcon3 = stub("@components/Icons.LinkIcon");

  // bridge-stub:@components/Link::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  var songs_default3 = stub("@components/Link");
  var Link3 = stub("@components/Link.Link");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  var songs_default4 = stub("@components/Text");
  var Text6 = stub("@components/Text.Text");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/components/AudioPlayer.tsx
  function AudioItem({ audio, index: index2, handleRef, handleLoaded, handleStopped }) {
    const refCallback = useCallback2((node) => handleRef(index2, node), [index2, handleRef]);
    const loadedCallback = useCallback2(() => handleLoaded(index2, true), [index2, handleLoaded]);
    const erroredCallback = useCallback2(() => handleLoaded(index2, false), [index2, handleLoaded]);
    const pausedCallback = useCallback2(() => handleStopped(index2), [index2, handleStopped]);
    const endedCallback = useCallback2(() => handleStopped(index2, true), [index2, handleStopped]);
    return /* @__PURE__ */ __h(
      "audio",
      {
        src: audio.previewUrl,
        preload: "metadata",
        ref: refCallback,
        onLoadedData: loadedCallback,
        onError: erroredCallback,
        onPause: pausedCallback,
        onEnded: endedCallback
      }
    );
  }
  var BASE_VOLUME = 0.35;
  var globalPlaying = void 0;
  function AudioPlayer2({ audioRef, list: list2, playing, setPlaying, setLoadedAudio }) {
    const audios = useMemo2(() => list2.map((x) => x.audio), [list2]);
    const nodes = useRef2(/* @__PURE__ */ new Map());
    const loaded = useRef2(/* @__PURE__ */ new Set());
    const nodeEvents = useRef2(/* @__PURE__ */ new Map());
    const handleRef = useCallback2((index2, node) => {
      if (node) {
        let timeUpdated = function() {
          if (node && node.currentTime >= endTime) {
            node.volume = 0;
            handleStopped(index2, true);
          }
        };
        nodes.current.set(index2, node);
        const audio = audios[index2];
        if (audio?.previewStart === void 0 || !audio.previewSlice) return;
        const endTime = (audio.previewStart + audio.previewSlice) / 1e3;
        node.addEventListener("timeupdate", timeUpdated);
        nodeEvents.current.set(index2, () => node.removeEventListener("timeupdate", timeUpdated));
      } else {
        nodes.current.delete(index2);
        nodeEvents.current.get(index2)?.();
        nodeEvents.current.delete(index2);
      }
    }, [audios]);
    const handleLoaded = useCallback2((index2, state2) => {
      if (state2) loaded.current.add(index2);
      else loaded.current.delete(index2);
      setLoadedAudio(index2, state2);
    }, [setLoadedAudio]);
    const handleStopped = useCallback2((index2, ended) => {
      if (ended) {
        const nextIndex = loaded.current.values().toArray().sort().find((x) => x > index2);
        setPlaying(nextIndex !== -1 ? nextIndex : void 0);
      } else if (playing === index2) {
        setPlaying(void 0);
      }
    }, [playing, setPlaying]);
    useEffect2(() => {
      if (playing !== void 0) {
        const audio = audios[playing], node = nodes.current.get(playing);
        if (audio && node && loaded.current.has(playing)) {
          if (globalPlaying) globalPlaying.pause();
          node.currentTime = audio.previewStart ? audio.previewStart / 1e3 : 0;
          node.volume = BASE_VOLUME * (settings_default7.store.previewVolume / 100);
          node.play().catch((error) => {
            showToast({ text: "Failed to play song preview!", variant: "critical" });
            logger.error("Failed to play audio", error);
            setPlaying(void 0);
          });
          globalPlaying = node;
        } else {
          setPlaying(void 0);
        }
      }
      for (const [index2, node] of nodes.current) {
        if (playing !== index2 && !node.paused) {
          node.pause();
        } else if (globalPlaying === node && node.paused) {
          globalPlaying = void 0;
          audioRef.current = void 0;
        } else if (node === globalPlaying) {
          audioRef.current = node;
        }
      }
    }, [playing, audios]);
    return /* @__PURE__ */ __h("div", { style: { display: "none" }, "aria-hidden": "true" }, audios.map(
      (audio, index2) => audio && /* @__PURE__ */ __h(
        AudioItem,
        {
          key: audio.previewUrl,
          audio,
          index: index2,
          handleRef,
          handleLoaded,
          handleStopped
        }
      )
    ));
  }

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/components/ProgressCircle.tsx
  var SIZE = 50;
  function ProgressCircle({ border, audioRef, playingRef, ...props }) {
    const { radius, stroke, circumference } = useMemo2(() => {
      const radius2 = SIZE - border * 2;
      return {
        radius: radius2,
        stroke: border * 2,
        circumference: Math.PI * 2 * radius2
      };
    }, [border]);
    const [progress, setProgress] = useState2(0);
    useEffect2(() => {
      let handle = requestAnimationFrame(function update2() {
        const audio = audioRef.current, playing = playingRef.current?.audio;
        if (audio && playing && !Number.isNaN(audio.duration) && !audio.paused) {
          let start = 0, slice = audio.duration;
          if (playing.previewStart !== void 0 && playing.previewSlice) {
            start = playing.previewStart / 1e3;
            slice = playing.previewSlice / 1e3;
          }
          setProgress(Math.min(Math.max((audio.currentTime - start) / slice, 0), 1));
        } else {
          setProgress(0);
        }
        handle = requestAnimationFrame(update2);
      });
      return () => cancelAnimationFrame(handle);
    }, [audioRef]);
    return /* @__PURE__ */ __h(
      "svg",
      {
        ...props,
        viewBox: `0 0 ${SIZE * 2} ${SIZE * 2}`
      },
      /* @__PURE__ */ __h(
        "circle",
        {
          cx: SIZE,
          cy: SIZE,
          r: radius,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: stroke,
          strokeDasharray: circumference,
          strokeDashoffset: circumference * (1 - progress),
          strokeLinecap: "round",
          transform: `rotate(-90 ${SIZE} ${SIZE})`,
          "data-empty": progress === 0
        }
      )
    );
  }

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  var songs_default5 = stub("@song-spotlight/api/util");
  var isListLayout = stub("@song-spotlight/api/util.isListLayout");
  var sid5 = stub("@song-spotlight/api/util.sid");

  // bridge-shim:@utils/discord::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  var copyWithToast4 = stub("@utils/discord.copyWithToast");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  var ScrollerThin = stub("@webpack/common.ScrollerThin");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/index.tsx
  function SongEntry({ entry, number, isLoaded, isPlaying, big, onClick }) {
    const baseSize = big ? "md" : "sm";
    const subSize = big ? "sm" : "xs";
    return /* @__PURE__ */ __h(
      Clickable,
      {
        onContextMenu: (e) => ContextMenuApi.openContextMenu(e, () => /* @__PURE__ */ __h(
          Menu.Menu,
          {
            navId: "vc-songspotlight-song-entry",
            onClose: () => FluxDispatcher.dispatch({ type: "CONTEXT_MENU_CLOSE" }),
            "aria-label": entry.label
          },
          /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "copy-link",
              label: "Copy link",
              icon: LinkIcon3,
              leadingAccessory: { type: "icon", icon: LinkIcon3 },
              action: () => copyWithToast4(entry.link)
            }
          ),
          /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "steal-song",
              label: "Steal song",
              icon: PuzzlePieceIcon,
              leadingAccessory: { type: "icon", icon: PuzzlePieceIcon },
              action: async () => {
                const self2 = useSongStore.getState().self?.data ?? [];
                if (self2.length >= apiConstants.songLimit) {
                  return showToast({ text: "You don't have enough space!" });
                }
                const song = await Native.parseLink(entry.link);
                if (!song) {
                  return showToast({ text: "Uh oh, this song doesn't exist!", variant: "critical" });
                }
                if (self2.find((x) => sid5(x) === sid5(song))) {
                  return showToast({ text: "You already have this song added!" });
                }
                openSettingsModal([...self2, song]);
              }
            }
          )
        )),
        onClick
      },
      /* @__PURE__ */ __h(
        Flex5,
        {
          alignItems: "center",
          gap: "4px",
          className: cl("song-entry"),
          "aria-disabled": !isLoaded,
          "data-playing": isPlaying
        },
        /* @__PURE__ */ __h(Flex5, { alignItems: "center", justifyContent: "center", gap: 0, className: cl("song-entry-number") }, /* @__PURE__ */ __h(Text6, { size: baseSize, weight: "medium" }, number)),
        /* @__PURE__ */ __h(Flex5, { flexDirection: "column", justifyContent: "center", gap: 0 }, /* @__PURE__ */ __h(Flex5, { alignItems: "center", gap: "6px" }, /* @__PURE__ */ __h(Text6, { size: subSize, weight: "semibold", className: cl("clamped"), title: entry.label }, entry.label), entry.explicit && /* @__PURE__ */ __h(ExplicitTag, null)), /* @__PURE__ */ __h(Text6, { size: subSize, weight: "normal", className: cl("clamped", "sub"), title: entry.sublabel }, entry.sublabel))
      )
    );
  }
  function SongInfo({ owned, song, render, big }) {
    const [playing, setPlaying] = useState2(void 0);
    const [loaded, setLoaded] = useState2(/* @__PURE__ */ new Set());
    const setLoadedAudio = useCallback2((index2, state2) => {
      if (state2) loaded.add(index2);
      else loaded.delete(index2);
      setLoaded(new Set(loaded));
    }, [loaded]);
    const audios = useMemo2(() => render.form === "single" ? [render.single] : render.list, [render]);
    const audioRef = useRef2(void 0);
    const playingRef = useRef2(void 0);
    playingRef.current = playing !== void 0 ? audios[playing] : void 0;
    const duration = useMemo2(
      () => render.form === "single" ? render.single.audio?.duration : playing !== void 0 ? render.list[playing].audio?.duration : void 0,
      [playing, render]
    );
    const baseSize = big ? "md" : "sm";
    const subSize = big ? "sm" : "xs";
    return /* @__PURE__ */ __h(Flex5, { flexDirection: "column", gap: 0, className: cl("song") }, /* @__PURE__ */ __h(
      AudioPlayer2,
      {
        audioRef,
        list: audios,
        playing,
        setPlaying,
        setLoadedAudio
      }
    ), /* @__PURE__ */ __h("div", { className: cl("song-grid") }, /* @__PURE__ */ __h(Flex5, { gap: "8px", alignItems: "center", className: cl("song-core") }, /* @__PURE__ */ __h(Tooltip, { text: formatCoverTooltip(song, render) }, (props) => /* @__PURE__ */ __h(
      Flex5,
      {
        ...props,
        onContextMenu: (e) => ContextMenuApi.openContextMenu(e, () => /* @__PURE__ */ __h(
          Menu.Menu,
          {
            navId: "vc-songspotlight-song",
            onClose: () => FluxDispatcher.dispatch({ type: "CONTEXT_MENU_CLOSE" }),
            "aria-label": render.label
          },
          /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "copy-link",
              label: "Copy link",
              icon: LinkIcon3,
              leadingAccessory: { type: "icon", icon: LinkIcon3 },
              action: () => copyWithToast4(render.link)
            }
          ),
          !owned ? /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "steal-song",
              label: "Steal song",
              icon: PuzzlePieceIcon,
              leadingAccessory: { type: "icon", icon: PuzzlePieceIcon },
              action: () => {
                const self2 = useSongStore.getState().self?.data ?? [];
                if (self2.length >= apiConstants.songLimit) {
                  return showToast({ text: "You don't have enough space!" });
                }
                if (self2.find((x) => sid5(x) === sid5(song))) {
                  return showToast({ text: "You already have this song added!" });
                }
                openSettingsModal([...self2, song]);
              }
            }
          ) : /* @__PURE__ */ __h(
            Menu.MenuItem,
            {
              id: "remove-song",
              color: "danger",
              label: "Remove song",
              icon: TrashIcon,
              leadingAccessory: { type: "icon", icon: TrashIcon },
              action: () => {
                const self2 = useSongStore.getState().self?.data ?? [];
                const i = self2.findIndex((x) => sid5(x) === sid5(song));
                if (i === -1) {
                  return showToast({ text: "You... don't have this song added?" });
                }
                openSettingsModal(self2.toSpliced(i, 1));
              }
            }
          )
        )),
        justifyContent: "center",
        alignItems: "center",
        gap: 0,
        className: cl("song-cover")
      },
      /* @__PURE__ */ __h(Link3, { href: render.link, style: { display: "contents" } }, render.thumbnailUrl ? /* @__PURE__ */ __h("img", { src: render.thumbnailUrl, alt: render.label }) : /* @__PURE__ */ __h(
        ImageBrokenIcon,
        {
          className: cl("icon")
        }
      ))
    )), /* @__PURE__ */ __h(
      Flex5,
      {
        flexDirection: "column",
        justifyContent: "center",
        gap: 0,
        className: cl("clamped")
      },
      /* @__PURE__ */ __h(Flex5, { alignItems: "center", gap: "6px" }, /* @__PURE__ */ __h(Text6, { size: baseSize, weight: "semibold", className: cl("clamped"), title: render.label }, render.label), render.explicit && /* @__PURE__ */ __h(ExplicitTag, null)),
      /* @__PURE__ */ __h(
        Text6,
        {
          size: baseSize,
          weight: "normal",
          className: cl("clamped", "sub"),
          title: render.sublabel
        },
        render.sublabel
      )
    )), /* @__PURE__ */ __h(Flex5, { justifyContent: "flex-end", className: cl("song-service") }, /* @__PURE__ */ __h(ServiceIcon, { service: song.service })), /* @__PURE__ */ __h(
      Flex5,
      {
        justifyContent: "flex-end",
        alignItems: "flex-end",
        gap: "6px",
        className: cl("song-player"),
        "data-idle": playing === void 0 && !big
      },
      duration && /* @__PURE__ */ __h(Text6, { size: subSize, weight: "medium", className: cl("mono", "sub") }, formatDurationMs(duration)),
      /* @__PURE__ */ __h("div", { className: cl("song-progress-container") }, /* @__PURE__ */ __h(
        ProgressCircle,
        {
          border: 2.5,
          playingRef,
          audioRef,
          className: cl("song-progress")
        }
      ), /* @__PURE__ */ __h(
        PlayButton,
        {
          state: playing !== void 0,
          disabled: loaded.size < 1,
          onClick: () => {
            if (playing !== void 0) return setPlaying(void 0);
            const loadedIndex = loaded.values().toArray().sort()[0];
            if (loadedIndex !== void 0) setPlaying(loadedIndex);
          }
        }
      ))
    )), render.form === "list" && /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h("div", { className: cl("song-divider") }), /* @__PURE__ */ __h(ScrollerThin, { fade: true, className: cl("song-list") }, /* @__PURE__ */ __h(Flex5, { flexDirection: "column", gap: "3px" }, render.list.map((entry, i) => /* @__PURE__ */ __h(
      SongEntry,
      {
        entry,
        number: (i + 1).toString(),
        isLoaded: loaded.has(i),
        isPlaying: playing === i,
        onClick: () => {
          if (playing === i) setPlaying(void 0);
          else if (loaded.has(i)) setPlaying(i);
        },
        big,
        key: entry.link
      }
    ))))));
  }
  function Song({ owned, song, index: index2, big }) {
    const { failed, render } = useRender(song);
    if (failed) return null;
    return /* @__PURE__ */ __h(
      "div",
      {
        className: classes(
          OverlayClasses.overlay,
          CardClasses.card,
          cl("song-container", {
            "list-song-container": isListLayout(song, render || void 0)
          })
        ),
        style: {
          ["--index"]: index2.toString()
        }
      },
      render && /* @__PURE__ */ __h(SongInfo, { owned, song, render, big })
    );
  }

  // bridge-stub:@components/Span::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/CollapsedProfileSongs.tsx
  var CollapsedProfileSongs_default = stub("@components/Span");
  var Span = stub("@components/Span.Span");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/CollapsedProfileSongs.tsx
  var CollapsedProfileSongs_default2 = stub("@components/Text");
  var Text7 = stub("@components/Text.Text");

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/CollapsedProfileSongs.tsx
  var CollapsedProfileSongs_default3 = stub("@song-spotlight/api/util");
  var sid6 = stub("@song-spotlight/api/util.sid");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/CollapsedProfileSongs.tsx
  var openUserProfileModal = stub("@webpack/common.openUserProfileModal");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/CollapsedProfileSongs.tsx
  function CollapsedProfileSongs({ data, user, isSideBar }) {
    const [renders, setRenders] = useState2(/* @__PURE__ */ new Map());
    const previews = useMemo2(() => data?.slice(0, 4), [data]);
    const userId = user?.id;
    useEffect2(() => {
      setRenders(/* @__PURE__ */ new Map());
      if (!previews) return;
      for (const song of previews) {
        Native.renderSong(song).catch(() => null).then((info) => {
          if (!info) return;
          setRenders((renders2) => new Map(renders2).set(sid6(song), info));
        });
      }
    }, [previews]);
    return /* @__PURE__ */ __h("section", { className: ProfileCardClasses.container }, /* @__PURE__ */ __h("ul", { className: ProfileCardClasses.cardsList, tabIndex: -1 }, /* @__PURE__ */ __h("li", { className: ProfileCardClasses.firstCardContainer }, /* @__PURE__ */ __h(
      "div",
      {
        className: ProfileCardContainerClasses.breadcrumb,
        "aria-label": "Song Spotlight",
        role: "button",
        tabIndex: 0,
        onClick: () => {
          const user2 = UserStore.getUser(userId);
          if (!user2) return;
          const guildId = SelectedGuildStore.getGuildId();
          openUserProfileModal({
            userId,
            guildId,
            channelId: SelectedChannelStore.getChannelId(),
            sourceAnalyticsLocations: [
              "username",
              "user profile popout"
            ],
            tabSection: "SONG_SPOTLIGHT"
          });
        }
      },
      /* @__PURE__ */ __h("div", { className: classes(OverlayClasses.overlay, ProfileCardContainerClasses.innerContainer, ProfileCardClasses.card) }, /* @__PURE__ */ __h(Text7, { size: isSideBar ? "sm" : "xs", weight: "medium" }, "Song Spotlight"), /* @__PURE__ */ __h("div", { className: ProfileCardContainerClasses.icons }, previews && data ? previews.map((song, i) => {
        const render = renders.get(sid6(song));
        const showCount = i === 3 && data.length > 4;
        return /* @__PURE__ */ __h("div", { className: ProfileCardContainerClasses.icon, key: i }, render?.thumbnailUrl && /* @__PURE__ */ __h(
          "img",
          {
            src: render.thumbnailUrl,
            alt: render.label,
            className: classes(showCount && ProfileCardContainerClasses.displayCount)
          }
        ), showCount && /* @__PURE__ */ __h("div", { className: ProfileCardContainerClasses.displayCountText }, /* @__PURE__ */ __h(Span, { className: ProfileCardContainerClasses.displayCountTextColor, size: "xs", weight: "medium", defaultColor: false }, "+", data.length - 3)));
      }) : /* @__PURE__ */ __h(Spinner, { type: Spinner.Type.SPINNING_CIRCLE })))
    ))));
  }

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/ProfileSongs.tsx
  function ProfileSongs({ user, isSideBar }) {
    const [failed, setFailed] = useState2(false);
    const { isAuthorized } = useAuthorizationStore();
    const { users } = useSongStore();
    const { profileSongsLimit, collapseSongList } = settings_default7.use();
    const userId = user.id;
    const data = users[userId]?.data;
    useEffect2(() => {
      if (isAuthorized() && !data) listData(userId).catch(() => setFailed(true));
    }, [isAuthorized()]);
    const [clamped, setClamped] = useState2(true);
    const clampedData = useMemo2(() => data && (clamped ? data.slice(0, profileSongsLimit) : data), [
      data,
      clamped,
      profileSongsLimit
    ]);
    const owned = UserStore.getCurrentUser().id === userId;
    const pending = isAuthorized() && !clampedData && !data && !failed;
    if (!pending && !clampedData?.[0]) return null;
    if (collapseSongList) {
      return /* @__PURE__ */ __h(
        CollapsedProfileSongs,
        {
          data,
          user,
          isSideBar
        }
      );
    } else if (pending) {
      return /* @__PURE__ */ __h(Spinner, { type: Spinner.Type.WANDERING_CUBES });
    }
    return /* @__PURE__ */ __h(
      "div",
      {
        className: classes(
          isSideBar && OverlayClasses.overlay,
          isSideBar && CardClasses.card,
          cl("songs-container", isSideBar && "songs-container-sidebar")
        ),
        key: "song-spotlight-profile-songs"
      },
      /* @__PURE__ */ __h(Flex4, { justifyContent: "space-between" }, /* @__PURE__ */ __h(Text5, { size: "xs", weight: isSideBar ? "semibold" : "medium", className: cl("header") }, "Song Spotlight"), /* @__PURE__ */ __h(Tooltip, { text: "More" }, (props) => /* @__PURE__ */ __h(
        MoreHorizontalIcon,
        {
          ...props,
          width: 16,
          height: 16,
          onClick: (e) => ContextMenuApi.openContextMenu(e, () => /* @__PURE__ */ __h(
            Menu.Menu,
            {
              navId: "vc-songspotlight-profile-songs",
              onClose: () => FluxDispatcher.dispatch({ type: "CONTEXT_MENU_CLOSE" }),
              "aria-label": "Profile songs"
            },
            owned && /* @__PURE__ */ __h(
              Menu.MenuItem,
              {
                id: "edit-songs",
                label: "Edit songs",
                icon: PencilIcon,
                leadingAccessory: { type: "icon", icon: PencilIcon },
                action: () => openSettingsModal()
              }
            ),
            /* @__PURE__ */ __h(
              Menu.MenuItem,
              {
                id: "copy-link",
                label: "Copy JSON",
                icon: LinkIcon2,
                leadingAccessory: { type: "icon", icon: LinkIcon2 },
                action: () => copyWithToast3(JSON.stringify(data))
              }
            )
          )),
          className: cl("icon", "songs-more")
        }
      ))),
      /* @__PURE__ */ __h(Flex4, { flexDirection: "column", gap: "6px" }, clampedData.map((song, i) => /* @__PURE__ */ __h(Song, { owned, song, index: i, key: sid4(song) }))),
      clamped && data.length > profileSongsLimit && /* @__PURE__ */ __h(
        Link2,
        {
          onClick: () => setClamped(false)
        },
        /* @__PURE__ */ __h(Text5, { size: "sm", weight: "medium", className: cl("sub"), style: { textAlign: "center" } }, "Show ", data.length - profileSongsLimit, " more")
      )
    );
  }

  // bridge-stub:@components/Button::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/WidgetSongs.tsx
  var WidgetSongs_default = stub("@components/Button");
  var Button2 = stub("@components/Button.Button");

  // bridge-stub:@components/Flex::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/WidgetSongs.tsx
  var WidgetSongs_default2 = stub("@components/Flex");
  var Flex6 = stub("@components/Flex.Flex");

  // bridge-stub:@components/Text::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/WidgetSongs.tsx
  var WidgetSongs_default3 = stub("@components/Text");
  var Text8 = stub("@components/Text.Text");

  // bridge-stub:@song-spotlight/api/util::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/WidgetSongs.tsx
  var WidgetSongs_default4 = stub("@song-spotlight/api/util");
  var sid7 = stub("@song-spotlight/api/util.sid");

  // bridge-shim:@webpack/common::Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/WidgetSongs.tsx
  var ScrollerThin2 = stub("@webpack/common.ScrollerThin");

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/ui/songs/WidgetSongs.tsx
  function WidgetSongs({ user }) {
    const [failed, setFailed] = useState2(false);
    const { isAuthorized } = useAuthorizationStore();
    const { users } = useSongStore();
    const data = users[user.id]?.data;
    useEffect2(() => {
      if (isAuthorized() && !data) listData(user.id).catch(() => setFailed(true));
    }, [isAuthorized()]);
    const owned = UserStore.getCurrentUser().id === user.id;
    let full;
    if (failed) {
      full = /* @__PURE__ */ __h(Text8, { size: "md", weight: "semibold", className: cl("errored") }, "Uh oh! Song Spotlight failed to load. You can check the console for more details.");
    } else if (isAuthorized() && !data) {
      full = /* @__PURE__ */ __h(Spinner, { type: Spinner.Type.SPINNING_CIRCLE });
    } else if (!data?.[0]) {
      full = /* @__PURE__ */ __h(__Frag, null, /* @__PURE__ */ __h(Text8, { size: "lg", weight: "semibold" }, "Looks like there's nothing here!"), /* @__PURE__ */ __h(Text8, { size: "md", weight: "normal" }, owned ? "Well? What are you waiting for? Go add some songs to your Song Spotlight!" : `Tell ${user.globalName || user.username} to add some songs to their Song Spotlight!`), owned && /* @__PURE__ */ __h(
        Button2,
        {
          variant: "secondary",
          style: { marginTop: "14px", flexShrink: 1 },
          onClick: () => openSettingsModal()
        },
        "Edit songs"
      ));
    }
    return /* @__PURE__ */ __h(
      ScrollerThin2,
      {
        fade: true,
        className: classes(WidgetClasses.tabPanelScroller, cl("widget-container")),
        key: "song-spotlight-widget-songs"
      },
      /* @__PURE__ */ __h(
        Flex6,
        {
          flexDirection: "column",
          justifyContent: full && "center",
          alignItems: full && "center",
          gap: full ? "8px" : "10px",
          style: full && { flex: 1, textAlign: "center" }
        },
        full || data.map((song, i) => /* @__PURE__ */ __h(Song, { owned, song, index: i, big: true, key: sid7(song) }))
      )
    );
  }

  // vendor/Equicord/src/equicordplugins/songSpotlight.desktop/index.tsx
  var songSpotlight_default2 = utils_types_default({
    name: "SongSpotlight",
    description: "Show off songs on your profile",
    dependencies: ["ProfileCollectionsAPI"],
    tags: ["Appearance", "Media"],
    authors: [EquicordDevs.nexpid],
    settings: settings_default7,
    patches: [
      // Full profile modal sections (lazy loaded)
      {
        find: ".MUTUAL_GUILDS})),",
        replacement: {
          match: /(\i)\.push\(\{text.{0,50}\.WIDGETS\}\),\1\.push\(\{text.{0,50}\.ACTIVITY\}\),/,
          replace: '$&$1.push({text:"Song Spotlight",section:"SONG_SPOTLIGHT"}),'
        }
      },
      {
        find: ".hasUnsavedChanges()&&",
        replacement: {
          match: /return (\i===(?=\i\.\i\.ACTIVITY))/,
          replace: '$&"SONG_SPOTLIGHT"?$self.renderWidgetSongs({user:arguments[0].user}):$1'
        }
      }
    ],
    flux: {
      CONNECTION_OPEN: () => {
        useSongStore.getState().$refresh();
      }
    },
    start() {
      useSongStore.getState().$refresh();
      useAuthorizationStore.persist.rehydrate();
    },
    renderProfileCollection: {
      render: ProfileSongs,
      priority: 0
    },
    renderWidgetSongs: songSpotlight_default.wrap(WidgetSongs, { noop: true })
  });

  // bridge-entry:entry
  startPlugin(songSpotlight_default2, "".split(" "));
})();
