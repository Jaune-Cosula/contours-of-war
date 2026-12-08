"""Import MML GeoTIFF and GeoPackage into a compact north-up game grid."""
import argparse,json
from pathlib import Path
import numpy as np
import rasterio
from rasterio.features import rasterize
from rasterio.transform import from_origin
from rasterio.windows import from_bounds
import fiona
p=argparse.ArgumentParser();p.add_argument('dem');p.add_argument('gpkg');p.add_argument('output');p.add_argument('--bounds',nargs=4,type=int,default=[434000,6731000,438000,6735000]);a=p.parse_args();w,s,e,n=a.bounds
assert e-w==n-s and (e-w)%10==0
shape=((n-s)//10,(e-w)//10); transform=from_origin(w,n,10,10)
with rasterio.open(a.dem) as src:
 assert src.crs.to_epsg()==3067 and src.res==(10,10)
 z=src.read(1,window=from_bounds(w,s,e,n,src.transform),masked=True)
 assert z.shape==shape and not np.ma.getmaskarray(z).any() and np.isfinite(z).all()
# Forest is inferred for otherwise unclassified land, not directly measured.
classes=['Forest','Field','Marsh','Rock','Built','Road','Water']
grid=np.zeros(shape,dtype=np.uint8)
for name,code in [('maatalousmaa',1),('niitty',1),('muuavoinalue',1),('soistuma',2),('suo',2),('kallioalue',3),('rakennus',4),('taajaanrakennettualue',4),('tieviiva',5),('jarvi',6),('virtavesialue',6),('virtavesikapea',2),('meri',6)]:
 with fiona.open(a.gpkg,layer=name) as src:
  assert src.crs.to_epsg()==3067
  geoms=[f.geometry for f in src.filter(bbox=(w,s,e,n)) if f.geometry]
 if geoms:
  mask=rasterize(geoms,out_shape=shape,transform=transform,all_touched=code in (5,6),dtype='uint8');grid[mask>0]=code
 print(name,len(geoms))
result=dict(bounds=a.bounds,cellSize=10,width=shape[1],height=shape[0],classes=classes,elevation=np.round(z*10).astype(int).ravel().tolist(),types=grid.ravel().tolist(),source='National Land Survey of Finland, CC BY 4.0; supplied 2026-12-07')
Path(a.output).write_text(json.dumps(result,separators=(',',':')))
print('Elevation',z.min(),z.max(),'Classes',dict(zip(classes,np.bincount(grid.ravel(),minlength=len(classes)).tolist())))
