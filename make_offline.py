from pathlib import Path
import base64
p=Path(__file__).parent
html=(p/'index.html').read_text(encoding='utf-8')
css=(p/'styles.css').read_text(encoding='utf-8')
core=(p/'math-core.mjs').read_text(encoding='utf-8')
app=(p/'app.mjs').read_text(encoding='utf-8')
theory=(p/'theory-content.mjs').read_text(encoding='utf-8')
app=app.replace("import {fields,scalars,fmt,magnitude,add,dot,cross2,fieldAt,divergence,curl,angularVelocity,gradient,scalarAt,laplacian,squareFlux,squareCirculation,rk4} from './math-core.mjs';",'')
core=core.replace('export const ','const ').replace('export function ','function ')
theory=theory.replace('export const theoryLessons =','const theoryLessons =')
app=app.replace("import {theoryLessons} from './theory-content.mjs';",'')
art=base64.b64encode((p/'assets/retro-guide.jpg').read_bytes()).decode('ascii')
html=html.replace('<link rel="stylesheet" href="styles.css">','<style>\n'+css+'\n</style>')
html=html.replace('src="assets/retro-guide.svg"','src="data:image/jpeg;base64,'+art+'"')
html=html.replace('<script type="module" src="app.mjs"></script>','<script type="module">\n'+core+'\n'+theory+'\n'+app+'\n</script>')
(p/'offline.html').write_text(html,encoding='utf-8')
print('Created offline.html',len(html),'characters')