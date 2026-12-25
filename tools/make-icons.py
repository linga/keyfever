# Erzeugt alle App-Icons neu.  Aufruf aus dem Repo-Ordner:  python tools/make-icons.py
# Braucht: pip install cairocffi
import cairocffi as cairo, math, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(ROOT)
def hexpath(c, x, y, r):
    for i in range(6):
        a = math.pi/6 + i*math.pi/3
        px, py = x+math.cos(a)*r, y+math.sin(a)*r*0.9
        (c.line_to if i else c.move_to)(px, py)
    c.close_path()
def draw(size, path, mode='any'):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, size, size); c = cairo.Context(s)
    c.scale(size/512, size/512)
    full = mode == 'maskable'
    # background
    if full: c.rectangle(0,0,512,512)
    else:
        r=110; c.new_sub_path()
        c.arc(512-r-16, r+16, r, -math.pi/2, 0); c.arc(512-r-16, 512-r-16, r, 0, math.pi/2)
        c.arc(r+16, 512-r-16, r, math.pi/2, math.pi); c.arc(r+16, r+16, r, math.pi, 1.5*math.pi); c.close_path()
    g = cairo.LinearGradient(0,0,0,512); g.add_color_stop_rgb(0, .07,.02,.17); g.add_color_stop_rgb(.62, .22,.05,.42); g.add_color_stop_rgb(1, .95,.25,.62)
    c.set_source(g); c.fill_preserve(); c.save(); c.clip()
    # sun stripes
    c.set_source_rgba(1,.82,.25,.9)
    for i in range(5):
        y = 395 + i*22; h = 6+i*2.5
        c.rectangle(0, y, 512, h); c.set_source_rgba(1,.82,.25,.18+i*0.05); c.fill()
    c.restore()
    k = 0.78 if full else 1.0
    cx, cy, R = 256, 236, 150*k
    # glow
    for i in range(14, 0, -1):
        hexpath(c, cx, cy, R + i*5*k); c.set_source_rgba(1,.31,.85,0.018*(15-i)/1.2); c.fill()
    # gem body
    hexpath(c, cx, cy, R)
    gg = cairo.LinearGradient(0, cy-R, 0, cy+R); gg.add_color_stop_rgb(0,1,1,1); gg.add_color_stop_rgb(.32,1,.31,.85); gg.add_color_stop_rgb(1,.45,.12,.55)
    c.set_source(gg); c.fill_preserve(); c.set_source_rgb(1,1,1); c.set_line_width(10*k); c.stroke()
    # letter K
    c.select_font_face('DejaVu Sans', cairo.FONT_SLANT_ITALIC, cairo.FONT_WEIGHT_BOLD); c.set_font_size(205*k)
    xb, yb, w, h, xa, ya = c.text_extents('K')
    c.move_to(cx - w/2 - xb, cy - h/2 - yb + 4*k); c.set_source_rgb(.08,.01,.17); c.show_text('K')
    # lightning badge
    bx, by, br = cx + R*0.78, cy - R*0.70, 48*k
    c.arc(bx, by, br, 0, 2*math.pi); c.set_source_rgb(1,.82,.25); c.fill()
    pts = [(6,-30),(-16,4),(-2,4),(-8,30),(16,-6),(2,-6)]
    for i,(x,y) in enumerate(pts): (c.line_to if i else c.move_to)(bx+x*k*1.2, by+y*k*1.2)
    c.close_path(); c.set_source_rgb(.08,.01,.17); c.fill()
    s.write_to_png(path)
for sz in (512, 192, 144, 96, 48): draw(sz, f'icons/icon-{sz}.png')
draw(512, 'icons/maskable-512.png', 'maskable'); draw(192, 'icons/maskable-192.png', 'maskable')
draw(1024, 'store/icon-1024.png')
print('icons ok')
