from PIL import Image, ImageOps, ImageDraw, ImageFilter
import numpy as np, os, math

SRC = "/mnt/user-data/uploads"
OUT = "/home/claude/chak-and-go/assets/images"
os.makedirs(OUT, exist_ok=True)

def alpha_bbox(im):
    a = np.array(im)[:,:,3]
    ys, xs = np.where(a > 12)
    return (xs.min(), ys.min(), xs.max()+1, ys.max()+1)

products = {
 "coconut-crunch-energy-bar":"1000274449.png",
 "holy-fudge-energy-bar":"1000274450.png",
 "holy-fudge-date-bites":"1000274490.png",
 "coconut-crunch-date-bites":"1000274500.png",
}

# --- 1) Trim each pouch tight ---
trimmed = {}
for slug, f in products.items():
    im = Image.open(os.path.join(SRC, f)).convert("RGBA")
    im = im.crop(alpha_bbox(im))
    trimmed[slug] = im

# --- 2) Normalise: same pouch HEIGHT, identical canvas so all render same size ---
POUCH_H = 1280
PAD_Y = 70
scaled = {}
maxw = 0
for slug, im in trimmed.items():
    r = POUCH_H / im.height
    nw = round(im.width * r)
    s = im.resize((nw, POUCH_H), Image.LANCZOS)
    scaled[slug] = s
    maxw = max(maxw, nw)
CANVAS_W = maxw + 90
CANVAS_H = POUCH_H + PAD_Y*2
print("normalised canvas:", CANVAS_W, "x", CANVAS_H)

for slug, s in scaled.items():
    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0,0,0,0))
    ox = (CANVAS_W - s.width)//2
    canvas.paste(s, (ox, PAD_Y), s)
    canvas.save(os.path.join(OUT, f"product-{slug}.png"))

# --- 3) Sample brand body colour + build zoomed card thumbnails ---
def body_colour(im, y0=0.42, y1=0.62):
    a = np.array(im)
    h = a.shape[0]
    band = a[int(h*y0):int(h*y1)]
    rgb = band[:,:,:3]; al = band[:,:,3]
    # opaque, reasonably saturated (skip white text + cream)
    mn = rgb.min(axis=2); mx = rgb.max(axis=2)
    sat = (mx.astype(int)-mn.astype(int))
    m = (al>200) & (sat>40) & (mx<230)
    if m.sum() < 50:
        m = (al>200)
    return tuple(np.median(rgb[m], axis=0).astype(int))

brand_hex = {}
for slug, im in trimmed.items():
    c = body_colour(im)
    brand_hex[slug] = '#%02X%02X%02X' % tuple(c)
    # thumbnail: zoom into the coloured label band with the big name
    w, h = im.size
    crop = im.crop((0, int(h*0.30), w, int(h*0.885)))
    bg = Image.new("RGBA", crop.size, c + (255,))
    bg.alpha_composite(crop)
    thumb = ImageOps.fit(bg.convert("RGB"), (1000, 1150), Image.LANCZOS, centering=(0.5, 0.46))
    thumb.save(os.path.join(OUT, f"thumb-{slug}.jpg"), quality=90)
print("brand colours:", brand_hex)

# --- 4) Logo: transparent letter variants from white-on-orange jpg ---
lg = Image.open(os.path.join(SRC, "1000274495.jpg")).convert("RGB")
la = np.array(lg).astype(float)
mn = la.min(axis=2)  # white letters -> high min channel; orange bg -> low (blue) channel
alpha = np.clip((mn - 120) / (205 - 120), 0, 1)
alpha = (alpha*255).astype(np.uint8)
# trim to letters
ys, xs = np.where(alpha > 30)
x0,x1,y0,y1 = xs.min(), xs.max()+1, ys.min(), ys.max()+1
alpha_c = alpha[y0:y1, x0:x1]
def tinted(color):
    h, w = alpha_c.shape
    out = np.zeros((h, w, 4), dtype=np.uint8)
    out[:,:,0]=color[0]; out[:,:,1]=color[1]; out[:,:,2]=color[2]; out[:,:,3]=alpha_c
    return Image.fromarray(out, "RGBA")
tinted((246,238,221)).save(os.path.join(OUT, "logo-cream.png"))   # dark mode / accent bands
tinted((36,26,20)).save(os.path.join(OUT, "logo-ink.png"))        # light mode
tinted((255,255,255)).save(os.path.join(OUT, "logo-white.png"))   # on colour
Image.open(os.path.join(SRC, "1000274495.jpg")).convert("RGB").save(os.path.join(OUT, "logo-orange.jpg"), quality=92)
print("logo letters box:", x1-x0, "x", y1-y0)

# --- 5) Founders + lifestyle (friendly names, recompressed) ---
copy_map = {
 "1000274492.jpg":"founders.jpg",
 "1000274458.jpg":"life-flatlay-phone.jpg",
 "1000274460.jpg":"life-desk-holyfudge.jpg",
 "1000274464.jpg":"life-gym-coconut.jpg",
 "1000274466.jpg":"life-hand-callouts.jpg",
 "1000274477.jpg":"life-desk-both.jpg",
}
for src, dst in copy_map.items():
    im = Image.open(os.path.join(SRC, src)).convert("RGB")
    im.thumbnail((1600,1600), Image.LANCZOS)
    im.save(os.path.join(OUT, dst), quality=88)

# founders square crop (for about circle/portrait)
fim = Image.open(os.path.join(SRC, "1000274492.jpg")).convert("RGB")
sq = ImageOps.fit(fim, (1100,1100), Image.LANCZOS, centering=(0.5,0.34))
sq.save(os.path.join(OUT, "founders-square.jpg"), quality=90)

# --- 6) Subtle grain overlay (tileable) ---
rng = np.random.default_rng(7)
g = rng.integers(0,255,(200,200),dtype=np.uint8)
gi = Image.fromarray(g,"L").convert("RGBA")
ga = np.array(gi); ga[:,:,3]=18; ga[:,:,0]=ga[:,:,1]=ga[:,:,2]=0
Image.fromarray(ga,"RGBA").save(os.path.join(OUT,"grain.png"))

# --- 7) Favicon: kraft-orange tile + cream heart (brand 💚 in orange) ---
def heart_icon(size, bg, fg):
    im = Image.new("RGBA",(size,size),bg)
    d = ImageDraw.Draw(im)
    s = size
    # heart via two circles + triangle
    cx=s*0.5
    r=s*0.19
    d.ellipse([s*0.28-r, s*0.34-r, s*0.28+r, s*0.34+r], fill=fg)
    d.ellipse([s*0.72-r, s*0.34-r, s*0.72+r, s*0.34+r], fill=fg)
    d.polygon([(s*0.11,s*0.40),(s*0.89,s*0.40),(s*0.5,s*0.82)], fill=fg)
    return im
heart_icon(180,(207,80,51,255),(240,235,220,255)).save(os.path.join(OUT,"favicon.png"))
heart_icon(512,(207,80,51,255),(240,235,220,255)).save(os.path.join(OUT,"apple-touch-icon.png"))

print("DONE. Files:")
for fn in sorted(os.listdir(OUT)):
    print("  ", fn, os.path.getsize(os.path.join(OUT,fn))//1024, "KB")
