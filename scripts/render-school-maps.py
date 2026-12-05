"""Generate Think Freely map backgrounds from locally downloaded geodata.

Usage: python scripts/render-school-maps.py DATA_DIR
Dependencies: Pillow, pyproj, shapely. Input names and sources: THIRD_PARTY.md.
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from pyproj import Transformer
from shapely.geometry import box, shape
from shapely.ops import transform

ROOT = Path(sys.argv[1])
OUT = Path(__file__).resolve().parents[1] / 'assets' / 'realistic'
W, H, S = 960, 720, 3
SEA, LAND, BORDER = '#ecf5f8', '#fbf7ea', '#526575'
OLD_LAND, OLD_LINE, EMPIRE = '#f6edda', '#69584c', '#ebc78e'
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

def read(name):
    data = json.loads((ROOT / (name + '.json')).read_text())
    return [(f['properties'], shape(f['geometry'])) for f in data['features'] if f['geometry']]

def compile_shapes(features, proj, clip=None, tolerance=4000, viewport=None):
    for tags, g in features:
        if clip is not None:
            if not g.intersects(clip):
                continue
            g = g.intersection(clip)
        if g.is_empty:
            continue
        projected = transform(proj.transform, g)
        if viewport is not None:
            if not projected.is_valid:
                projected = projected.buffer(0)
            projected = projected.intersection(viewport)
        if not projected.is_empty:
            yield tags, projected.simplify(tolerance, preserve_topology=True)

def unpack(g, kind):
    if g.geom_type == kind:
        yield g
    elif hasattr(g, 'geoms'):
        for sub in g.geoms:
            yield from unpack(sub, kind)

def render(name, layers, frame, credit, mark=None):
    img = Image.new('RGB', (W*S,H*S), SEA)
    draw = ImageDraw.Draw(img)
    x0,y0,x1,y1=frame
    m=min(892/(x1-x0), 612/(y1-y0))
    def xy(x,y):
        return (round((W/2+(x-(x0+x1)/2)*m)*S), round((339-(y-(y0+y1)/2)*m)*S))
    def points(seq):
        return [xy(x,y) for x,y,*_ in seq]
    for layer, color, line, width in layers:
        for tags,g in layer:
            for poly in unpack(g, 'Polygon'):
                fill = color(tags) if callable(color) else color
                if poly.area*m*m < 0.4:
                    continue
                ext = points(poly.exterior.coords)
                draw.polygon(ext, fill=fill)
                if line:
                    draw.line(ext, fill=line, width=round(width*S), joint='curve')
                for ring in poly.interiors:
                    inn = points(ring.coords)
                    draw.polygon(inn, fill=SEA)
                    if line:
                        draw.line(inn, fill=line, width=round(width*S), joint='curve')
            for path in unpack(g, 'LineString'):
                draw.line(points(path.coords), fill=line, width=round(width*S), joint='curve')
    font = ImageFont.truetype(FONT, 14*S)
    draw.text((22*S,693*S),credit, font=font, fill='#365063',anchor='ls')
    if mark:
        draw.rounded_rectangle((24*S,23*S,84*S,52*S), radius=7*S, fill='#70462c')
        draw.text((54*S,38*S),mark, font=font, fill='#fffdf7', anchor='mm')
    img.resize((W,H),Image.Resampling.LANCZOS).save(OUT/(name+'.webp'), quality=86, method=6)

def frame(project, area):
    # Bound the full projected rectangle, including the curved edges.
    return transform(project.transform,area.segmentize(0.25)).bounds

def valid_at(tags):
    def date(which):
        return tuple(tags['gw'+which+k] or 0 for k in ('year','month','day'))
    return date('s') <= (1914,1,1) <= date('e')

euro = Transformer.from_crs(4326,3035,always_xy=True)
world = Transformer.from_crs(4326,'+proj=robin',always_xy=True)
at1914 = [(p,g.buffer(0) if not g.is_valid else g) for p,g in read('old') if valid_at(p)]
assert len(at1914)==150 and sum(p['gwcode']==300 for p,g in at1914)==1
# Shared geographic crop and projection in each comparison.
window = box(-48,20,68,85)
europe_view = box(2200000,1250000,6550000,5580000)
global_frame = frame(world,box(-180,-90,180,90))
euro_frame = europe_view.bounds
land = read('land')
now_source = 'Natural Earth 5.1.2 · Public domain'
old_source = 'Schvitz et al. · CShapes 2.0 · CC BY-NC-SA 4.0'
for name, proj, clip, bounds, modern, tol in (
    ('europe',euro,window,euro_frame,'euro',2200),
    ('world',world,None,global_frame,'world',5500),
):
    viewport = europe_view if name == "europe" else None
    current = list(compile_shapes(read(modern),proj,clip,tol,viewport))
    historic = list(compile_shapes(at1914,proj,clip,tol,viewport))
    baseland = list(compile_shapes(land,proj,clip,tol,viewport))
    render('map-'+name+'-now', [(current, LAND, BORDER, 1.15)], bounds, now_source)
    render('map-'+name+'-1914', [
        (baseland, OLD_LAND, None, 0),
        (historic, lambda p: EMPIRE if p['gwcode']==300 else OLD_LAND, OLD_LINE, 1.2),
    ], bounds, old_source, '1914')
render('map-world-outline', [(list(compile_shapes(land,world)),LAND,BORDER,1.3)], global_frame, now_source)

czech = next(g for p,g in read('cz') if p['ADM0_A3']=='CZE')
rivers=[(p,g.intersection(czech)) for p,g in read('rivers') if p['name'] in {'Elbe','Vltava','Oder','Morava'} and g.intersects(czech)]
assert {p['name'] for p,g in rivers}=={'Elbe','Vltava','Oder','Morava'}
render('map-czechia', [
    (list(compile_shapes([({},czech)],euro,tolerance=500)), LAND, BORDER, 1.6),
    (list(compile_shapes(rivers,euro,tolerance=350)), None, '#236683', 2.5),
], transform(euro.transform,czech).bounds, now_source)
