"""icon-font.py icon.svg out.ttf: a font of one glyph, the SVG's paths at U+263E, its viewBox scaled to 1em.

Element rules draw no images, but `content` draws text in a font the theme brings. Needs fontTools."""
import re
import sys

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path

NAME = "Midnight Icons"
with open(sys.argv[1], encoding="utf-8") as f:
    svg = f.read()
paths = re.findall(r'<path[^>]*?\sd="([^"]+)"', svg)
box = re.search(r'viewBox="([^"]+)"', svg)
if not paths or not box or "transform=" in svg:
    sys.exit("the icon is not an SVG of plain paths with a viewBox")
x, y, w, h = map(float, re.split(r"[\s,]+", box[1].strip()))
k = 1000 / max(w, h)

glyph = TTGlyphPen(None)
# an SVG's y runs down and a font's up
pen = TransformPen(Cu2QuPen(glyph, 1), (k, 0, 0, -k, 500 - k * (x + w / 2), 500 + k * (y + h / 2)))
for d in paths:
    parse_path(d, pen)

fb = FontBuilder(1000, isTTF=True)
fb.setupGlyphOrder([".notdef", "icon"])
fb.setupCharacterMap({0x263E: "icon"})
fb.setupGlyf({".notdef": TTGlyphPen(None).glyph(), "icon": glyph.glyph()})
glyf = fb.font["glyf"]
fb.setupHorizontalMetrics({n: (1000, getattr(glyf[n], "xMin", 0)) for n in fb.font.getGlyphOrder()})
fb.setupHorizontalHeader(ascent=1000, descent=0)
fb.setupNameTable({
    "copyright": "Icon: Font Awesome Free 5 by @fontawesome, CC BY 4.0 (fontawesome.com/license)" if "fontawesome" in svg.lower() else "",
    "familyName": NAME, "styleName": "Regular", "uniqueFontIdentifier": NAME, "fullName": NAME,
    "psName": "MidnightIcons-Regular", "version": "Version 1.000",
})
fb.setupOS2(sTypoAscender=1000, sTypoDescender=0, sTypoLineGap=0, usWinAscent=1000, usWinDescent=0, usWeightClass=400, fsSelection=0x40)
fb.setupPost()
# the same icon always gives the same file
fb.font.recalcTimestamp = False
fb.font["head"].created = fb.font["head"].modified = 0
fb.save(sys.argv[2])
