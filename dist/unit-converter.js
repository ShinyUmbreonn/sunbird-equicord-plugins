// @description Shows a conversion under messages that mention imperial or metric units, like "5 mi ≈ 8.05 km" (port of Equicord's UnitConverter)
// @version 1.1.0
// @author sunbird-equicord-ports

const settings = phoenix.settings.define({
  to: {
    type: "select",
    title: "Convert to",
    options: [{ value: "metric", label: "Metric" }, { value: "imperial", label: "Imperial" }],
    onChange: () => row.update?.(),
  },
});

// [pattern, source system, convert(n) -> [value, unit]]
const U = (re, from, fn) => ({ re: new RegExp(`(?<![\\w.])(-?\\d+(?:[.,]\\d+)?)\\s?(?:${re})(?![\\w])`, "gi"), from, fn });
const RULES = [
  U("miles?|mi", "imperial", (n) => [n * 1.609344, "km"]),
  U("feet|foot|ft", "imperial", (n) => [n * 0.3048, "m"]),
  U("inch(?:es)?", "imperial", (n) => [n * 2.54, "cm"]),
  U("yards?|yd", "imperial", (n) => [n * 0.9144, "m"]),
  U("pounds?|lbs?", "imperial", (n) => [n * 0.45359237, "kg"]),
  U("ounces?|oz", "imperial", (n) => [n * 28.349523, "g"]),
  U("gallons?|gal", "imperial", (n) => [n * 3.785412, "L"]),
  U("mph", "imperial", (n) => [n * 1.609344, "km/h"]),
  U("°\\s?F|degrees? fahrenheit", "imperial", (n) => [((n - 32) * 5) / 9, "°C"]),
  U("km|kilomet(?:er|re)s?", "metric", (n) => [n / 1.609344, "mi"]),
  U("cm|centimet(?:er|re)s?", "metric", (n) => [n / 2.54, "in"]),
  U("meters?|metres?", "metric", (n) => [n * 3.280839895, "ft"]),
  U("kg|kilograms?", "metric", (n) => [n / 0.45359237, "lb"]),
  U("grams?", "metric", (n) => [n / 28.349523, "oz"]),
  U("liters?|litres?", "metric", (n) => [n / 3.785412, "gal"]),
  U("km\\/h|kph", "metric", (n) => [n / 1.609344, "mph"]),
  U("°\\s?C|degrees? celsius", "metric", (n) => [(n * 9) / 5 + 32, "°F"]),
];

const fmt = (v) => (Math.abs(v) >= 100 ? v.toFixed(0) : Math.abs(v) >= 10 ? v.toFixed(1) : v.toFixed(2)).replace(/\.?0+$/, "");

const row = phoenix.ui.addMessageAccessory({
  placement: "content",
  render(ctx) {
    const content = ctx.message?.content;
    if (!content || content.length > 1000) return null;
    const out = [];
    for (const rule of RULES) {
      if (rule.from === settings.to) continue; // already in the system you asked for
      for (const m of content.matchAll(rule.re)) {
        const n = Number(m[1].replace(",", "."));
        if (!Number.isFinite(n)) continue;
        const [v, unit] = rule.fn(n);
        out.push(`${m[0].trim()} ≈ ${fmt(v)} ${unit}`);
        if (out.length >= 4) break;
      }
    }
    return out.length ? { text: out.join("  ·  ") } : null;
  },
});
