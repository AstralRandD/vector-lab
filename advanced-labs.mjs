/** Astral R&D Vector Calculus Lab — interactive instruments 6–11. */
import {fields,scalars,fieldAt,magnitude,curl} from './math-core.mjs';
import {fnum,pathPoints,lineIntegral,signedArea,patchFlux,cubeFields,cubeGauss,stokesCompare,heatField,maxwellCases,maxwellModel} from './advanced-core.mjs';

const descriptions={
 6:'Construct a path through a vector field. The numerical instrument adds the component of the field along each small piece of your journey.',
 7:'Tilt an actual three-dimensional square surface in a uniform field and measure signed flux through it.',
 8:'Inspect a three-dimensional cube, measuring the outward flux through all six faces and the divergence inside.',
 9:'Compare circulation around a closed curve with the curl integrated over the surface that it encloses.',
 10:'Explore temperature patterns which evolve according to the two-dimensional heat equation.',
 11:'Explore four simplified, mathematically consistent examples of Maxwell’s equations in dimensionless units.'
};
const states={
 6:{field:'vortex',strength:1,path:[{x:-1.5,y:-.7},{x:-.5,y:1},{x:.65,y:.75},{x:1.25,y:-.55}],closed:false,showVectors:true,cursor:{x:0,y:0}},
 7:{field:'diagonal',strength:1,tilt:35,side:1.7},
 8:{field:'source',strength:1,side:1.7,point:{x:.15,y:.1}},
 9:{field:'vortex',strength:1,shape:'circle',direction:'ccw',radius:1.1,point:{x:0,y:0},showVectors:true},
 10:{scalar:'hill',diffusivity:.3,time:0.8,point:{x:.7,y:.5},showVectors:true},
 11:{case:'faraday',strength:1,time:.8,point:{x:.8,y:.4},showVectors:true}
};
const FIELDS_3D={x:{label:'Along +x',vector:{x:1,y:0,z:0}},y:{label:'Along +y',vector:{x:0,y:1,z:0}},z:{label:'Along +z',vector:{x:0,y:0,z:1}},diagonal:{label:'Diagonal (1, ½, 1)',vector:{x:1,y:.5,z:1}}};
const options=(obj,selected)=>Object.entries(obj).map(([id,v])=>`<option value="${id}" ${id===selected?'selected':''}>${v.label}</option>`).join('');
const picker=(id,label,entries,value)=>`<label class="control-label" for="${id}">${label}</label><select id="${id}" data-property="${id}" aria-label="${label}">${options(entries,value)}</select>`;
const slider=(id,label,min,max,step,value,suffix='')=>`<label class="control-label" for="${id}">${label}</label><div class="control-row"><input id="${id}" data-property="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output class="number-box" for="${id}" id="out-${id}">${fnum(Number(value),2)}${suffix}</output></div>`;
const toggle=(id,label,v)=>`<label class="check-row"><input id="${id}" data-property="${id}" type="checkbox" ${v?'checked':''}> ${label}</label>`;
const advPanel=(title,html)=>`<section class="panel"><h3>${title}</h3><div class="panel-body">${html}</div></section>`;
const small=(id,label)=>`<button type="button" id="${id}" class="mini-button">${label}</button>`;
const LIMIT=2.18;
const clamp=x=>Math.max(-LIMIT,Math.min(LIMIT,x));
const fmtP=p=>`(${fnum(p.x,2)}, ${fnum(p.y,2)})`;
function instrumentControls(n,s){
 switch(n){
 case 6:return advPanel('Vector field',picker('field','Choose the vector field',fields,s.field)+`<div class="math-formula" id="advanced-formula">${fields[s.field].formula}</div>`)+advPanel('Draw your path',slider('strength','Field strength',.2,2.5,.1,s.strength)+toggle('showVectors','Show field arrows',s.showVectors)+`<p class="note">Click the plot to add successive path points. Use the buttons to alter the direction or close the loop.</p><div class="lab-buttons">${small('path-undo','Undo point')}${small('path-reverse','Reverse ↔')}${small('path-close',s.closed?'Open path':'Close loop')}${small('path-circle','Use circle')}${small('path-clear','Clear')}</div>`);
 case 7:return advPanel('Three-dimensional field',picker('field','Field direction',FIELDS_3D,s.field))+advPanel('Surface controls',slider('tilt','Tilt from +z',-90,90,1,s.tilt,'°')+slider('side','Side length',.5,2.5,.1,s.side)+slider('strength','Field magnitude scale',.2,2.5,.1,s.strength)+`<p class="note">The blue square is a flat patch in 3D. Its outward normal is the yellow arrow. Tilting the patch changes the flux.</p>`);
 case 8:return advPanel('Three-dimensional field',picker('field','Linear field',cubeFields,s.field))+advPanel('Cube controls',slider('side','Cube side',.6,2.4,.1,s.side)+slider('strength','Field strength',.2,2.5,.1,s.strength)+`<p class="note">Drag the plot to reposition the cube in x and y. Each face’s outward normal determines its signed contribution.</p>`);
 case 9:return advPanel('Vector field',picker('field','Field',fields,s.field)+`<div class="math-formula" id="advanced-formula">${fields[s.field].formula}</div>`)+advPanel('Closed boundary',picker('shape','Boundary shape',{circle:{label:'Circle'},square:{label:'Square'}},s.shape)+picker('direction','Travel direction',{ccw:{label:'Anticlockwise (+z normal)'},cw:{label:'Clockwise (−z normal)'}},s.direction)+slider('radius','Radius / half-side',.35,1.65,.05,s.radius)+slider('strength','Field strength',.2,2.5,.1,s.strength)+toggle('showVectors','Show field arrows',s.showVectors)+`<p class="note">Drag the centre. Reversing the boundary reverses both the circulation and the surface normal.</p>`);
 case 10:return advPanel('Temperature pattern',picker('scalar','Initial condition',scalars,s.scalar))+advPanel('Diffusion controls',slider('diffusivity','Diffusivity α',.05,1,.05,s.diffusivity)+slider('time','Elapsed model time t',0,3,.05,s.time)+toggle('showVectors','Show temperature gradient ∇T',s.showVectors)+`<p class="note">Drag the probe to measure temperature. Here the patterns are exact solutions of the heat equation on an unbounded plane.</p>${small('heat-reset','Return to t = 0')}`);
 case 11:return advPanel('Maxwell demonstration',picker('case','Select an equation',maxwellCases,s.case)+`<div class="math-formula" id="advanced-formula">${maxwellCases[s.case].formula}</div>`)+advPanel('Field controls',slider('strength','Source / change rate k',.2,2.5,.1,s.strength)+slider('time','Time t',0,3,.05,s.time)+toggle('showVectors','Show field arrows',s.showVectors)+`<p class="note">Drag the probe to measure the field. All four examples use 3D equations, displayed as a z = 0 slice. We set ε₀ = μ₀ = 1 to simplify the numerical values.</p>`);
 }
}
function bottomContent(n){const data={
6:[['Build a route with mouse clicks, or use the circular example.','Compare the line integral before and after reversing your route.','Close the path to compare circulation with a flux of curl.'],['The field acts tangentially along each segment.','Reversing direction changes the integral sign.','An open-path integral generally depends on its route.']],
7:[['Set the field direction, keeping the surface horizontal.','Rotate the patch until its normal is perpendicular to the field.','Reverse the patch orientation to see the sign change.'],['Flux is F·n multiplied by actual area for a uniform field.','The normal is a unit vector perpendicular to the surface.','The surface exists in 3D although the screen is 2D.']],
8:[['Select a radial source and change the cube size.','Compare flux through six faces with divergence × volume.','Try a field with zero divergence and examine individual face fluxes.'],['The 3D divergence theorem uses a closed surface.','Outward normals give positive or negative face flux.','A nonzero field need not produce net flux.']],
9:[['Compare boundary circulation with the surface integral of curl.','Switch from circular to square boundary.','Move the centre and reverse the travel direction.'],['The boundary must be closed and its orientation specified.','Reversing direction also reverses the surface normal.','Both sides are computed using independent quadrature.']],
10:[['Choose a temperature distribution and watch it at t = 0.','Increase time and see the hill spread, or a ripple decay.','Move the probe and compare the Laplacian with the local rate of change.'],['The heat equation is ∂T/∂t = α∇²T.','Positive Laplacian indicates local warming in this model.','These chosen patterns solve the PDE exactly on the infinite plane.']],
11:[['Explore each of Maxwell’s four differential equations.','Change source strength and observe the corresponding circulation or divergence.','Move the probe and compare the two sides of the selected equation.'],['Electric charges are sources of E; magnetic monopoles do not appear.','Time-varying B can create circulating E.','Time-varying E can contribute to circulating B, even without conduction current.']]
}[n];
 return `<div class="bottom-grid"><section class="feature-card"><h3>Experiment</h3><div class="card-body"><ol>${data[0].map(a=>`<li>${a}</li>`).join('')}</ol></div></section><section class="feature-card gold"><h3>Key points</h3><div class="card-body"><ul>${data[1].map(a=>`<li>${a}</li>`).join('')}</ul></div></section></div>`;
}
export function renderAdvanced(n,root){
 const s=states[n];
 const controlParts=instrumentControls(n,s).split('</section>');
 root.innerHTML=`<h1 class="experiment-heading">Experiment ${n}: ${['','','','','','', 'Line Integrals','Surface Integrals','Gauss’s Theorem','Stokes’ Theorem','Laplacian','Maxwell’s Equations'][n]}</h1><p class="intro-text">${descriptions[n]}</p>
 <div class="workspace advanced-workspace"><div class="canvas-wrap"><div class="plot-frame"><canvas id="advanced-canvas" width="640" height="600" tabindex="0" role="img" aria-label="Interactive experiment ${n}. ${n===6?'Click to add path points.':'Drag to reposition the measurement or experiment centre where supported.'}"></canvas></div><div class="plot-caption">${n===6?'Click to add points; Enter adds the keyboard cursor point. Arrow keys move the cursor.':n===7?'The three-dimensional surface is projected onto the screen; adjust the sliders to change its orientation.':n===8?'The cube has six faces; flux across them is summed with outward normals.':'Drag inside the plot or use arrow keys to move the probe or centre.'}</div></div>
 <div class="panel-col">${controlParts[0]}</section>${advPanel('Live mathematical analysis','<div class="math-main lab-math" id="advanced-analysis"></div><div class="result" id="advanced-note"></div><p class="note" id="advanced-description"></p>')}</div>
 <div class="panel-col">${controlParts.slice(1).join('</section>')}${advPanel('Instrument readings','<div id="advanced-details"></div>')}</div></div>${bottomContent(n)}
 <p class="lab-disclaimer">Educational apparatus V0.3 — simplified analytic models, not experimental measurements. Maxwell demonstrations use idealised three-dimensional fields and normalised constants. Independent academic review is still outstanding.</p>`;
 // The left and right control panels were separated for consistent V0.1 layout.
 root.querySelectorAll('[data-property]').forEach(el=>{
  const event=(el.tagName==='SELECT'||el.type==='checkbox')?'change':'input';
  el.addEventListener(event,()=>{
   const key=el.dataset.property, val=el.type==='checkbox'?el.checked:(el.type==='range'?Number(el.value):el.value);
   s[key]=val;
   const out=root.querySelector('#out-'+key);if(out)out.textContent=fnum(Number(val),2)+(key==='tilt'?'°':'');
   const formula=root.querySelector('#advanced-formula');if(formula)formula.textContent=n===6||n===9?fields[s.field].formula:n===11?maxwellCases[s.case].formula:'';
   update(n,root);
  });
 });
 const on=(id,fn)=>{const b=root.querySelector('#'+id);if(b)b.addEventListener('click',fn)};
 on('path-undo',()=>{s.path.pop();update(n,root)});
 on('path-reverse',()=>{s.path.reverse();update(n,root)});
 on('path-close',()=>{s.closed=!s.closed;root.querySelector('#path-close').textContent=s.closed?'Open path':'Close loop';update(n,root)});
 on('path-circle',()=>{s.path=pathPoints('circle',0,0,1.1,64);s.closed=true;root.querySelector('#path-close').textContent='Open path';update(n,root)});
 on('path-clear',()=>{s.path=[];s.closed=false;root.querySelector('#path-close').textContent='Close loop';update(n,root)});
 on('heat-reset',()=>{s.time=0;root.querySelector('#time').value=0;root.querySelector('#out-time').textContent='0.00';update(n,root)});
 const canvas=root.querySelector('#advanced-canvas');let dragging=false;
 const pointFromEvent=e=>{const rect=canvas.getBoundingClientRect();return {x:clamp(4.8*(e.clientX-rect.left)/rect.width-2.4),y:clamp(2.4-4.8*(e.clientY-rect.top)/rect.height)}};
 canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);dragging=true;const p=pointFromEvent(e);if(n===6){s.path.push(p);s.cursor=p}else if(n===9||n===10||n===11||n===8){s.point=p}update(n,root)});
 canvas.addEventListener('pointermove',e=>{if(!dragging||n===6)return;s.point=pointFromEvent(e);update(n,root)});
 canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
 canvas.addEventListener('keydown',e=>{const deltas={ArrowLeft:[-.1,0],ArrowRight:[.1,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};if(deltas[e.key]){e.preventDefault();const p=n===6?s.cursor:s.point;if(p){p.x=clamp(p.x+deltas[e.key][0]);p.y=clamp(p.y+deltas[e.key][1]);update(n,root)}}else if(n===6&&e.key==='Enter'){e.preventDefault();s.path.push({...s.cursor});update(n,root)}});
 update(n,root);
}
function measurement(label,value){return `<div class="value-row"><span>${label}</span><strong>${value}</strong></div>`;}
function update(n,root){const s=states[n],a=root.querySelector('#advanced-analysis'),note=root.querySelector('#advanced-note'),details=root.querySelector('#advanced-details'),desc=root.querySelector('#advanced-description');let html='',ntext='',read='',description='';
 switch(n){
 case 6:{const value=lineIntegral(s.field,s.path,s.strength,s.closed),orientation=s.closed&&s.path.length>2?signedArea(s.path):0;
 html=`<div>∫<sub>C</sub> v · dr = <strong>${fnum(value,5)}</strong></div><div>${s.closed?'Closed circulation':'Directed open-path integral'}</div><div>Segments = ${Math.max(0,s.path.length-(s.closed?0:1))}</div>`;
 ntext=`Each segment contributes approximately v(midpoint) · Δr. ${s.closed&&s.path.length>2?`Signed enclosed area = ${fnum(orientation)}.`:'The route is currently open.'}`;
 read=measurement('Vertices',s.path.length)+measurement('Integral',fnum(value,5))+measurement('Direction',s.closed?orientation>=0?'Anticlockwise':'Clockwise':'From first to last');description=fields[s.field].description;break;}
 case 7:{const m=patchFlux(FIELDS_3D[s.field].vector,s.side,s.tilt,s.strength);const v=m.field;
 html=`<div>Φ = ∬<sub>S</sub> F · n dS</div><div>= (F · n) × A</div><div>= <strong>${fnum(m.flux,4)}</strong></div>`;
 ntext=`Unit normal n = (${fnum(m.normal.x,2)}, 0, ${fnum(m.normal.z,2)}); the field is constant across the patch.`;
 read=measurement('Field F',`(${fnum(v.x,2)}, ${fnum(v.y,2)}, ${fnum(v.z,2)})`)+measurement('Actual area',fnum(m.area))+measurement('Signed flux',fnum(m.flux,4));description='A positive flux follows the chosen normal; a negative flux crosses the reverse way. The physical area does not shrink when the patch tilts.';break;}
 case 8:{const m=cubeGauss(s.field,s.side,s.strength,{x:s.point.x,y:s.point.y,z:0});
 html=`<div>∯<sub>∂V</sub> F · n dS = <strong>${fnum(m.flux,4)}</strong></div><div>∭<sub>V</sub> (∇ · F) dV = <strong>${fnum(m.volumeIntegral,4)}</strong></div><div>Difference = ${fnum(m.flux-m.volumeIntegral,8)}</div>`;
 ntext=`Six face fluxes: ${m.faces.map(v=>fnum(v,2)).join(', ')}. (Faces: +x, −x, +y, −y, +z, −z.)`;
 read=measurement('Divergence (3D)',fnum(m.divergence))+measurement('Cube volume',fnum(m.volume))+measurement('Net outward flux',fnum(m.flux));description=cubeFields[s.field].desc;break;}
 case 9:{const orientation=s.direction==='ccw'?1:-1,m=stokesCompare(s.field,s.shape,s.point.x,s.point.y,s.radius,s.strength,orientation);
 html=`<div>∮<sub>∂S</sub> v · dr = <strong>${fnum(m.circulation,5)}</strong></div><div>∬<sub>S</sub> (∇ × v) · n dA = <strong>${fnum(m.curlFlux,5)}</strong></div><div>Numerical difference = ${fnum(m.residual,7)}</div>`;
 ntext=`Both expressions change sign with orientation; finite quadrature gives a small residual. The field's local curl at centre is ${fnum(curl(s.field,s.point.x,s.point.y,s.strength))}.`;
 read=measurement('Centre',fmtP(s.point))+measurement('Enclosed area',fnum(m.area))+measurement('Path direction',s.direction==='ccw'?'Anticlockwise':'Clockwise');description='Stokes’ theorem in a planar case, with a true 3D curl vector pointing ±z. Boundary and area integration are performed separately.';break;}
 case 10:{const m=heatField(s.scalar,s.point.x,s.point.y,s.diffusivity,s.time);html=`<div>∂T/∂t = α ∇²T</div><div>∇²T = ${fnum(m.laplacian,5)}</div><div>α∇²T = <strong>${fnum(m.rate,5)}</strong></div>`;ntext=`At this point the temperature is ${fnum(m.temperature,4)}; ${m.rate>1e-6?'the local value rises':m.rate< -1e-6?'the local value falls':'the local value is stationary'} at rate ${fnum(m.rate,4)}.`;
 read=measurement('Probe',fmtP(s.point))+measurement('Temperature T',fnum(m.temperature,4))+measurement('Diffusivity α',fnum(s.diffusivity))+measurement('Model time',fnum(s.time));description='These four exact heat-equation solutions are for an infinite, boundary-free plane. The plot is not a thermal camera or measured temperature.';break;}
 case 11:{const m=maxwellModel(s.case,s.point.x,s.point.y,s.time,s.strength);html=`<div>${m.law}</div><div>Left-hand side = ${fnum(m.observed,4)}</div><div>Right-hand side = <strong>${fnum(m.expected,4)}</strong></div>`;ntext=m.explain;read=measurement('Probe',fmtP(s.point))+measurement('E (z component)',fnum(m.E.z,4))+measurement('B (z component)',fnum(m.B.z,4))+measurement('Equation residual',fnum(m.observed-m.expected,7));description=maxwellCases[s.case].description+' All four demonstrations use normalized constants: ε₀ = μ₀ = 1.';break;}
 }
 a.innerHTML=html;note.textContent=ntext;details.innerHTML=read;desc.textContent=description;
 draw(n,root.querySelector('#advanced-canvas'));
}
function draw(n,canvas){const ctx=canvas.getContext('2d'),s=states[n];if(!ctx)return;const W=canvas.width,H=canvas.height;ctx.clearRect(0,0,W,H);
 const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#062e4b');bg.addColorStop(.6,'#10294e');bg.addColorStop(1,'#173a5e');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 const sx=x=>(x+2.4)*W/4.8,sy=y=>(2.4-y)*H/4.8;
 const arrow=(x1,y1,x2,y2,color='#f8df9b',line=2,head=8)=>{ctx.save();ctx.strokeStyle=ctx.fillStyle=color;ctx.lineWidth=line;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();const angle=Math.atan2(y2-y1,x2-x1);ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-head*Math.cos(angle-.5),y2-head*Math.sin(angle-.5));ctx.lineTo(x2-head*Math.cos(angle+.5),y2-head*Math.sin(angle+.5));ctx.closePath();ctx.fill();ctx.restore();};
 const label=(text,x,y,color='#f1f6ff')=>{ctx.fillStyle=color;ctx.font='bold 15px Arial';ctx.fillText(text,x,y);};
 const axes=()=>{ctx.save();ctx.lineWidth=.8;ctx.strokeStyle='#9ac5e328';for(let i=-2;i<=2;i+=.5){ctx.beginPath();ctx.moveTo(sx(i),0);ctx.lineTo(sx(i),H);ctx.moveTo(0,sy(i));ctx.lineTo(W,sy(i));ctx.stroke()}arrow(sx(-2.3),sy(0),sx(2.3),sy(0),'#abcdeb',1.5,6);arrow(sx(0),sy(-2.3),sx(0),sy(2.3),'#abcdeb',1.5,6);for(let i=-2;i<=2;i++){label(String(i),sx(i)+3,sy(0)+19,'#b5dbeb');if(i)label(String(i),sx(0)+6,sy(i)-4,'#b5dbeb')}label('x',W-24,sy(0)-10);label('y',sx(0)+12,23);ctx.restore();};
 const vectors=(evalVector,density=9)=>{for(let i=-2;i<=2.01;i+=4/density)for(let j=-2;j<=2.01;j+=4/density){const v=evalVector(i,j),len=Math.hypot(v.x,v.y);if(len<1e-8)continue;const dl=Math.min(.27,.10*len+.07),dx=dl*v.x/len,dy=dl*v.y/len;const hue=195-175*Math.min(1,len/3.5);arrow(sx(i-dx/2),sy(j-dy/2),sx(i+dx/2),sy(j+dy/2),`hsl(${hue},94%,62%)`,2,6)}};
 const marker=(p,text='probe')=>{const x=sx(p.x),y=sy(p.y);ctx.save();ctx.fillStyle='#fff2a8';ctx.strokeStyle='#172e42';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();ctx.stroke();label(`${text} ${fmtP(p)}`,Math.min(W-158,x+12),Math.max(18,y-12));ctx.restore();};
 const line=(a,b,color='#ffe6b5',width=3)=>{ctx.beginPath();ctx.moveTo(sx(a.x),sy(a.y));ctx.lineTo(sx(b.x),sy(b.y));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();};
 const project=p=>({x:W/2+115*(p.x-.65*p.y),y:H/2+115*(.34*p.x+.34*p.y-p.z)});
 const arrow3=(a,b,color,width=3)=>{const x=project(a),y=project(b);arrow(x.x,x.y,y.x,y.y,color,width,10)};
 const axes3=()=>{arrow3({x:0,y:0,z:0},{x:1.7,y:0,z:0},'#7bd8f0',2);arrow3({x:0,y:0,z:0},{x:0,y:1.7,z:0},'#91e7bc',2);arrow3({x:0,y:0,z:0},{x:0,y:0,z:1.7},'#fce0a0',2);let x=project({x:1.7,y:0,z:0}),y=project({x:0,y:1.7,z:0}),z=project({x:0,y:0,z:1.7});label('x',x.x+7,x.y);label('y',y.x-12,y.y+15);label('z',z.x+5,z.y-4)};
 if(n===7||n===8){axes3();if(n===7){const theta=s.tilt*Math.PI/180,L=s.side/2,e1={x:Math.cos(theta),y:0,z:-Math.sin(theta)},e2={x:0,y:1,z:0},m=patchFlux(FIELDS_3D[s.field].vector,s.side,s.tilt,s.strength);const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>project({x:L*(a*e1.x+b*e2.x),y:L*(a*e1.y+b*e2.y),z:L*(a*e1.z+b*e2.z)}));ctx.beginPath();corners.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.closePath();ctx.fillStyle='#72d7f060';ctx.fill();ctx.strokeStyle='#a2f7fa';ctx.lineWidth=4;ctx.stroke();arrow3({x:0,y:0,z:0},{x:m.normal.x*1.15,y:0,z:m.normal.z*1.15},'#fff3a8',4);let F=m.field,mag=Math.hypot(F.x,F.y,F.z)||1;arrow3({x:0,y:0,z:0},{x:F.x/mag*1.6,y:F.y/mag*1.6,z:F.z/mag*1.6},'#fe977e',5);label('normal n',50,H-65,'#fff2ad');label('field F',50,H-38,'#ffb59d');}
 else{const L=s.side/2,c={x:s.point.x*.2,y:s.point.y*.2,z:0};const vertices=[];for(const a of [-1,1])for(const b of [-1,1])for(const d of [-1,1])vertices.push({x:c.x+a*L,y:c.y+b*L,z:c.z+d*L});for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const p=vertices[i],q=vertices[j];const differing=['x','y','z'].filter(v=>Math.abs(p[v]-q[v])>1e-9).length;if(differing===1){const P=project(p),Q=project(q);ctx.strokeStyle='#8ef4fa';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(P.x,P.y);ctx.lineTo(Q.x,Q.y);ctx.stroke()}}const cg=cubeGauss(s.field,s.side,s.strength);label('Flux across ±x, ±y, ±z faces',35,H-62);label('ΣΦ = '+fnum(cg.flux,3),35,H-37,'#fff2ad');}}
 else {if(n===10){const N=54,samples=[];let min=Infinity,max=-Infinity;for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=-2.4+(i+.5)*4.8/N,y=2.4-(j+.5)*4.8/N;const v=heatField(s.scalar,x,y,s.diffusivity,s.time).temperature,initial=heatField(s.scalar,x,y,s.diffusivity,0).temperature;samples.push(v);min=Math.min(min,initial);max=Math.max(max,initial)}for(let j=0;j<N;j++)for(let i=0;i<N;i++){const t=Math.max(0,Math.min(1,(samples[j*N+i]-min)/(max-min||1)));ctx.fillStyle=`hsl(${228-213*t} 91% ${19+19*t}%)`;ctx.fillRect(i*W/N,j*H/N,W/N+1,H/N+1)}}axes();
 if(n===6){if(s.showVectors)vectors((x,y)=>fieldAt(s.field,x,y,s.strength));for(let i=0;i<s.path.length-1;i++){line(s.path[i],s.path[i+1]);const a=s.path[i],b=s.path[i+1];arrow(sx((a.x+b.x)/2-.1*(b.x-a.x)),sy((a.y+b.y)/2-.1*(b.y-a.y)),sx((a.x+b.x)/2+.1*(b.x-a.x)),sy((a.y+b.y)/2+.1*(b.y-a.y)),'#fff3a4',3,7)}if(s.closed&&s.path.length>=3)line(s.path[s.path.length-1],s.path[0],'#ffe6b5',3);s.path.forEach((p,i)=>{ctx.beginPath();ctx.arc(sx(p.x),sy(p.y),6,0,2*Math.PI);ctx.fillStyle=i===0?'#aef67a':'#ffeeb2';ctx.fill();if(s.path.length<=15)label(String(i+1),sx(p.x)+8,sy(p.y)-9)});if(s.path.length===0)label('Click to place the first point',95,65,'#fff0b3');}
 if(n===9){if(s.showVectors)vectors((x,y)=>fieldAt(s.field,x,y,s.strength));const oriented=s.direction==='ccw'?1:-1;const pts=pathPoints(s.shape,s.point.x,s.point.y,s.radius,128);ctx.beginPath();pts.forEach((p,i)=>{if(i)ctx.lineTo(sx(p.x),sy(p.y));else ctx.moveTo(sx(p.x),sy(p.y))});ctx.closePath();ctx.fillStyle='#fce87b21';ctx.fill();ctx.strokeStyle='#ffe7a4';ctx.lineWidth=4;ctx.stroke();const ai=s.shape==='circle'?18:0,bi=s.shape==='circle'?21:1;const p1=oriented===1?pts[ai]:pts[bi],p2=oriented===1?pts[bi]:pts[ai];arrow(sx(p1.x),sy(p1.y),sx(p2.x),sy(p2.y),'#fff8ae',4,11);marker(s.point,'centre');}
 if(n===10){if(s.showVectors)vectors((x,y)=>heatField(s.scalar,x,y,s.diffusivity,s.time).gradient,8);marker(s.point);label('Blue = lower T    Red = higher T',25,H-18,'#f1f8ff');}
 if(n===11){const isE=s.case==='electric'||s.case==='faraday';if(s.showVectors)vectors((x,y)=>{const m=maxwellModel(s.case,x,y,s.time,s.strength);return isE?m.E:m.B},10);marker(s.point);label(isE?'Arrows: E field':'Arrows: B field',28,45,'#efffdc');label('z = 0 cross-section · ε₀ = μ₀ = 1',28,H-20,'#c7d8ed');}}
 }