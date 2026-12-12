import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldAt} from '../math-core.mjs';
import {pathPoints,lineIntegral,patchFlux,cubeGauss,stokesCompare,heatField,maxwellModel} from '../advanced-core.mjs';
const near=(actual,expected,tol=1e-5)=>assert.ok(Math.abs(actual-expected)<=tol,`${actual} != ${expected} ± ${tol}`);
test('Experiment 6: uniform field line integral depends on displacement only',()=>{
 const p=[{x:-1,y:0},{x:-.2,y:1},{x:1.2,y:.5}];
 near(lineIntegral('uniform',p,2),2*(2.2+.5*.5));
 near(lineIntegral('uniform',p.slice().reverse(),2),-lineIntegral('uniform',p,2));
 near(lineIntegral('uniform',p,2,true),0);
});
test('Experiment 6: vortex circular circulation tends to 2 pi r^2',()=>{
 const p=pathPoints('circle',0,0,1,512);near(lineIntegral('vortex',p,1,true),2*Math.PI,0.00017);
});
test('Experiment 7: tilted planar flux has correct sign and area',()=>{
 near(patchFlux({x:0,y:0,z:2},3,0).flux,18);
 near(patchFlux({x:0,y:0,z:2},3,90).flux,0);
 near(patchFlux({x:0,y:0,z:2},3,-90).flux,0);
 near(patchFlux({x:1,y:0,z:0},2,90).flux,4);
 near(patchFlux({x:1,y:0,z:0},2,-90).flux,-4);
});
test('Experiment 8: 3D Gauss cube flux = volume integral independent of position',()=>{
 for(const type of ['source','sink','saddle','solenoidal'])for(const L of [.6,1,2.3])for(const k of [.4,2]){
  const m=cubeGauss(type,L,k,{x:.6,y:-.8,z:1.3});near(m.flux,m.volumeIntegral,1e-10);
  if(type==='source')near(m.divergence,3*k);
  if(type==='saddle'||type==='solenoidal')near(m.divergence,0);
 }
});
test('Experiment 9: Stokes agrees for several fields and contours',()=>{
 for(const field of ['vortex','shear','source','saddle','variable','uniform'])for(const shape of ['circle','square'])for(const orientation of [-1,1]){
  const m=stokesCompare(field,shape,.3,-.7,1.12,1.4,orientation);
  near(m.circulation,m.curlFlux,1e-3);
 }
});
test('Experiment 9: reverse orientation reverses both integrals',()=>{
 const ccw=stokesCompare('vortex','circle',0,0,1,1,1),cw=stokesCompare('vortex','circle',0,0,1,1,-1);
 near(ccw.circulation,-cw.circulation);near(ccw.curlFlux,-cw.curlFlux);
});
test('Experiment 10: analytic heat equation solutions match numerical dt and spatial Laplacian',()=>{
 const h=1e-4;
 for(const type of ['bowl','plane','hill','ripple'])for(const [x,y,t,alpha] of [[.2,.5,.4,.25],[1.2,-.6,1.1,.7]]){
  const model=heatField(type,x,y,alpha,t),f=(px,py,tt)=>heatField(type,px,py,alpha,tt).temperature;
  const dt=(f(x,y,t+h)-f(x,y,t-h))/(2*h);
  const lap=(f(x+h,y,t)-2*f(x,y,t)+f(x-h,y,t))/h**2+(f(x,y+h,t)-2*f(x,y,t)+f(x,y-h,t))/h**2;
  near(dt,model.rate,1e-6);near(lap,model.laplacian,2e-5);near(dt,alpha*lap,2e-5);
 }
});
test('Experiment 11: all four Maxwell cases satisfy their showcased differential law',()=>{
 for(const kind of ['electric','magnetic','faraday','ampere'])for(const [x,y,t,k] of [[0,0,0,1],[1.3,-.4,.8,2.1]]){
  const m=maxwellModel(kind,x,y,t,k);near(m.observed,m.expected);assert.deepEqual(Object.keys(m.E),['x','y','z']);
 }
});
test('Experiment 11: Faraday electric field has the required curl',()=>{
 const h=1e-5,k=1.7,x=.6,y=-.9;
 const EyXp=maxwellModel('faraday',x+h,y,0,k).E.y,EyXm=maxwellModel('faraday',x-h,y,0,k).E.y;
 const ExYp=maxwellModel('faraday',x,y+h,0,k).E.x,ExYm=maxwellModel('faraday',x,y-h,0,k).E.x;
 const measured=(EyXp-EyXm-ExYp+ExYm)/(2*h);near(measured,-k);
 const dB=(maxwellModel('faraday',x,y,.8+h,k).B.z-maxwellModel('faraday',x,y,.8-h,k).B.z)/(2*h);near(measured,-dB);
});
test('Experiment 11: Ampere B field curl equals displacement current',()=>{
 const h=1e-5,k=1.25,x=.6,y=-.9;
 const ByXp=maxwellModel('ampere',x+h,y,0,k).B.y,ByXm=maxwellModel('ampere',x-h,y,0,k).B.y;
 const BxYp=maxwellModel('ampere',x,y+h,0,k).B.x,BxYm=maxwellModel('ampere',x,y-h,0,k).B.x;
 near((ByXp-ByXm-BxYp+BxYm)/(2*h),k);
});