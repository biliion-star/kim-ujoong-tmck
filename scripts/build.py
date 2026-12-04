from pathlib import Path
from urllib.request import Request,urlopen
from concurrent.futures import ThreadPoolExecutor
import json,shutil,time
root=Path(__file__).resolve().parents[1];dest=root/'_site';dest.mkdir(exist_ok=True)
shutil.copy2(root/'index.html',dest/'index.html');shutil.copytree(root/'assets',dest/'assets',dirs_exist_ok=True)
manifest=json.loads((root/'assets-manifest.json').read_text())
def download(item):
 path,url=item
 if not path.startswith('assets/') or '..' in path:raise ValueError(path)
 for attempt in range(3):
  try:
   with urlopen(Request(url,headers={'User-Agent':'TMCK-Portfolio-Build'}),timeout=60) as r:data=r.read()
   if len(data)<100 or data.lstrip().startswith((b'<!DOCTYPE',b'<!doctype',b'<html')):raise ValueError('Invalid asset: '+path)
   out=dest/path;out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(data);return path
  except Exception:
   if attempt==2:raise
   time.sleep(2)
for result in ThreadPoolExecutor(max_workers=6).map(download,manifest.items()):print(result)
(dest/'.nojekyll').write_text('')
print('Ready:',dest)
