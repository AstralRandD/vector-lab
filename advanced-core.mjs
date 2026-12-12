/** TB #34 V0.3 — independently testable mathematics for experiments 6–11.
 * All numerical experiments use explicitly declared toy/idealised fields.
 */
import {fieldAt,curl} from './math-core.mjs';
export const fnum=(x,n=3)=>Math.abs(x)<.5*10**(-n)?(0).toFixed(n):x.toFixed(n);
const sq=x=>x*x;
export const signedArea=points=>points.reduce((a,p,i)=>{const q=points[(i+1)%points.length];return a+(p.x*q.y-q.x*p.y)/2},0);
export function pathPoints(shape='circle',cx=0,cy=0,r=1,n=192){
 if(shape==='square')return [{x:cx-r,y:cy-r},{x:cx+r,y:cy-r},{x:cx+r,y:cy+r},{x:cx-r,y:cy+r}];
 return Array.from({length:n},(_,i)=>({x:cx+r*Math.cos(2*Math.PI*i/n),y:cy+r*Math.sin(2*Math.PI*i/n)}));
}
/** Piecewise-linear midpoint quadrature (subdivide each segment to improve nonlinear accuracy). */
export function lineIntegral(type,points,k=1,closed=false,subdivisions=12){
 if(points.length<2)return 0;
 let sum=0;const count=closed?points.length:points.length-1;
 for(let i=0;i<count;i++){
  const p=points[i],q=points[(i+1)%points.length],dx=(q.x-p.x)/subdivisions,dy=(q.y-p.y)/subdivisions;
  for(let j=0;j<subdivisions;j++){
   const v=fieldAt(type,p.x+(j+.5)*dx,p.y+(j+.5)*dy,k);
   sum+=v.x*dx+v.y*dy;
  }
 }
 return sum;
}
/** Flux through finite planar square in 3D, rotated about y by theta. */
export function patchFlux(field,side,thetaDeg,scale=1){
 const theta=thetaDeg*Math.PI/180,n={x:Math.sin(theta),y:0,z:Math.cos(theta)};
 const flux=(field.x*n.x+field.y*n.y+field.z*n.z)*side*side*scale;
 return {normal:n,area:side*side,flux,field:{x:field.x*scale,y:field.y*scale,z:field.z*scale}};
}
export const cubeFields={
 source:{label:'Radial source',coeff:[1,1,1],desc:'Positive divergence: net outward flux.'},
 sink:{label:'Radial sink',coeff:[-1,-1,-1],desc:'Negative divergence: net inward flux.'},
 saddle:{label:'Stretch / compression',coeff:[1,-1,0],desc:'Nonzero field, but zero total flux.'},
 solenoidal:{label:'Divergence-free stretch',coeff:[0,1,-1],desc:'Opposing directions cancel in the total.'}
};
/** True 3D divergence theorem for F=(ax,by,cz), integrated on all six cube faces. */
export function cubeGauss(kind='source',side=1,scale=1,center={x:0,y:0,z:0}){
 const [a,b,c]=cubeFields[kind].coeff.map(v=>v*scale),half=side/2,A=side*side;
 const xp=a*(center.x+half)*A,xm=-a*(center.x-half)*A;
 const yp=b*(center.y+half)*A,ym=-b*(center.y-half)*A;
 const zp=c*(center.z+half)*A,zm=-c*(center.z-half)*A;
 const faces=[xp,xm,yp,ym,zp,zm];
 return {faces,divergence:a+b+c,volume:side**3,flux:faces.reduce((x,y)=>x+y,0),volumeIntegral:(a+b+c)*side**3,coeff:[a,b,c]};
}
/** 2D Stokes case: S lies in xy plane, and boundary orientation defines normal. */
export function areaCurlIntegral(type,shape,cx,cy,r,k=1,orientation=1,steps=56){
 let sum=0;
 if(shape==='square'){
  const delta=2*r/steps,area=delta**2;
  for(let i=0;i<steps;i++)for(let j=0;j<steps;j++)sum+=curl(type,cx-r+(i+.5)*delta,cy-r+(j+.5)*delta,k)*area;
 }else{
  // Polar midpoint cells of equal area; u=rho^2/R^2 gives uniform area weighting.
  const angles=steps*2,R2=r*r,cellArea=Math.PI*R2/(steps*angles);
  for(let i=0;i<steps;i++)for(let j=0;j<angles;j++){
   const rho=r*Math.sqrt((i+.5)/steps),phi=2*Math.PI*(j+.5)/angles;
   sum+=curl(type,cx+rho*Math.cos(phi),cy+rho*Math.sin(phi),k)*cellArea;
  }
 }
 return sum*orientation;
}
export function stokesCompare(type,shape,cx,cy,r,k=1,orientation=1){
 const points=pathPoints(shape,cx,cy,r,shape==='square'?4:640);
 const oriented=orientation===1?points:points.slice().reverse();
 const circulation=lineIntegral(type,oriented,k,true,16);
 const curlFlux=areaCurlIntegral(type,shape,cx,cy,r,k,orientation);
 return {circulation,curlFlux,residual:circulation-curlFlux,area:shape==='square'?4*r*r:Math.PI*r*r,points:oriented};
}
/** Exact solutions of 2D heat equation dT/dt = alpha * Laplacian(T) on the infinite plane. */
export function heatField(type,x,y,alpha=.3,t=0){
 const r2=x*x+y*y;
 let temperature,laplacian,gradient;
 if(type==='bowl'){temperature=r2+4*alpha*t;laplacian=4;gradient={x:2*x,y:2*y};}
 else if(type==='plane'){temperature=x+y/2;laplacian=0;gradient={x:1,y:.5};}
 else if(type==='hill'){
  const w=1+2*alpha*t;temperature=Math.exp(-r2/(2*w))/w;
  laplacian=temperature*(r2/w**2-2/w);gradient={x:-x*temperature/w,y:-y*temperature/w};
 }else if(type==='ripple'){
  temperature=Math.exp(-2*alpha*t)*Math.sin(x)*Math.cos(y);
  laplacian=-2*temperature;
  gradient={x:Math.exp(-2*alpha*t)*Math.cos(x)*Math.cos(y),y:-Math.exp(-2*alpha*t)*Math.sin(x)*Math.sin(y)};
 }else throw Error('Unknown temperature pattern');
 return {temperature,laplacian,gradient,rate:alpha*laplacian};
}
export const maxwellCases={
 electric:{label:'Gauss — electric field',formula:'∇·E = ρ/ε₀',description:'An ideal uniform charge density. In three dimensions E = (k/3)(x,y,z). Its 3D divergence is k.'},
 magnetic:{label:'Gauss — magnetism',formula:'∇·B = 0',description:'A swirling magnetic field has no magnetic sources or sinks. Here B = (−ky/2,kx/2,0).'},
 faraday:{label:'Faraday’s induction',formula:'∇×E = −∂B/∂t',description:'A uniform Bz that increases at rate k induces a clockwise circulating electric field.'},
 ampere:{label:'Ampère–Maxwell',formula:'∇×B = μ₀J + μ₀ε₀ ∂E/∂t',description:'A changing uniform Ez creates circulating B. Here J=0 and μ₀=ε₀=1.'}
};
/** Dimensionless, exact 3D field solutions at the z=0 cross-section.
 * The parameter k is the source or time derivative; mu0=eps0=1 by convention. */
export function maxwellModel(kind='faraday',x=0,y=0,t=0,k=1){
 if(kind==='electric'){
  const E={x:k*x/3,y:k*y/3,z:0},B={x:0,y:0,z:0};
  return {E,B,observed:k,expected:k,law:'∇·E = ρ/ε₀',explain:`3D divergence = ${fnum(k)}; the omitted z derivative supplies one third of it.`};
 }
 if(kind==='magnetic'){
  return {E:{x:0,y:0,z:0},B:{x:-k*y/2,y:k*x/2,z:0},observed:0,expected:0,law:'∇·B = 0',explain:'Swirling field lines may have nonzero curl but no divergence.'};
 }
 if(kind==='faraday'){
  return {E:{x:k*y/2,y:-k*x/2,z:0},B:{x:0,y:0,z:k*t},observed:-k,expected:-k,law:'(∇×E)z = −∂Bz/∂t',explain:`The z curl of E is −${fnum(k)} and −∂Bz/∂t is also −${fnum(k)}.`};
 }
 if(kind==='ampere'){
  return {E:{x:0,y:0,z:k*t},B:{x:-k*y/2,y:k*x/2,z:0},observed:k,expected:k,law:'(∇×B)z = ∂Ez/∂t (Jz=0)',explain:`The z curl of B is ${fnum(k)} and ∂Ez/∂t is also ${fnum(k)}.`};
 }
 throw Error('Unknown Maxwell demonstration');
}