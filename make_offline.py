from pathlib import Path
import base64
import re
p=Path(__file__).parent
html=(p/'index.html').read_text(encoding='utf-8')
css=(p/'styles.css').read_text(encoding='utf-8')
files=['math-core.mjs','advanced-core.mjs','theory-content.mjs','advanced-labs.mjs','app.mjs']
js=[]
for name in files:
    code=(p/name).read_text(encoding='utf-8')
    code=re.sub(r"^import .*?;\s*$",'',code,flags=re.MULTILINE)
    code=code.replace('export const ','const ').replace('export function ','function ')
    js.append('// == '+name+' ==\n'+code)
art=base64.b64encode((p/'assets/retro-guide.jpg').read_bytes()).decode('ascii')
html=html.replace('<link rel="stylesheet" href="styles.css">','<style>\n'+css+'\n</style>')
html=html.replace('src="assets/retro-guide.svg"','src="data:image/jpeg;base64,'+art+'"')
html=html.replace('<script type="module" src="app.mjs"></script>','<script type="module">\n'+'\n'.join(js)+'\n</script>')
(p/'offline.html').write_text(html,encoding='utf-8')
print('Created offline.html',len(html),'characters')