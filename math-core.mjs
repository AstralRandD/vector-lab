/** Astral R&D TB #34 — small, dependency-free mathematical engine. */
export const EPS = 1e-9;
export const fmt = (v, digits = 2) => Math.abs(v) < 0.5 * 10 ** (-digits) ? (0).toFixed(digits) : Number(v).toFixed(digits);
export const magnitude = ({x,y}) => Math.hypot(x,y);
export const add = (a,b) => ({x:a.x+b.x,y:a.y+b.y});
export const dot = (a,b) => a.x*b.x+a.y*b.y;
export const cross2 = (a,b) => a.x*b.y-a.y*b.x;

export const fields = {
  vortex: {label:'Circular flow (vortex)', formula:'v(x, y) = (−ky, kx)',
    eval:(x,y,k)=>({x:-k*y,y:k*x}), jac:(x,y,k)=>[[0,-k],[k,0]],
    description:'Rigid-body rotation: every paddle wheel spins at the same rate.'},
  source: {label:'Outward flow (source)', formula:'v(x, y) = (kx, ky)',
    eval:(x,y,k)=>({x:k*x,y:k*y}), jac:(x,y,k)=>[[k,0],[0,k]],
    description:'Positive divergence, but zero curl.'},
  saddle: {label:'Saddle flow', formula:'v(x, y) = (kx, −ky)',
    eval:(x,y,k)=>({x:k*x,y:-k*y}), jac:(x,y,k)=>[[k,0],[0,-k]],
    description:'Stretching in one direction and compression in the other.'},
  shear: {label:'Simple shear', formula:'v(x, y) = (ky, 0)',
    eval:(x,y,k)=>({x:k*y,y:0}), jac:(x,y,k)=>[[0,k],[0,0]],
    description:'Straight streamlines, yet nonzero curl: closed loops are not required.'},
  variable: {label:'Varying rotation', formula:'v = (−ky(1+x/4), kx(1+y/4))',
    eval:(x,y,k)=>({x:-k*y*(1+x/4),y:k*x*(1+y/4)}),
    jac:(x,y,k)=>[[-k*y/4,-k*(1+x/4)],[k*(1+y/4),k*x/4]],
    description:'Both curl and divergence vary with position.'},
  uniform: {label:'Uniform flow', formula:'v(x, y) = (k, k/2)',
    eval:(x,y,k)=>({x:k,y:k/2}), jac:()=>[[0,0],[0,0]],
    description:'Neither local rotation nor local expansion.'}
};
export const scalars = {
  bowl: {label:'Parabolic bowl', formula:'f(x, y) = x² + y²',
    value:(x,y)=>x*x+y*y, grad:(x,y)=>({x:2*x,y:2*y}),laplacian:()=>4,
    description:'Gradient points uphill; contours are concentric circles.'},
  plane: {label:'Tilted plane', formula:'f(x, y) = x + y/2',
    value:(x,y)=>x+y/2, grad:()=>({x:1,y:.5}),laplacian:()=>0,
    description:'A constant gradient, normal to parallel contours.'},
  hill: {label:'Gaussian hill', formula:'f(x, y) = exp(−(x²+y²)/2)',
    value:(x,y)=>Math.exp(-(x*x+y*y)/2),
    grad:(x,y)=>({x:-x*Math.exp(-(x*x+y*y)/2),y:-y*Math.exp(-(x*x+y*y)/2)}),
    laplacian:(x,y)=>(x*x+y*y-2)*Math.exp(-(x*x+y*y)/2),
    description:'The gradient points toward the summit, then becomes zero at its peak.'},
  ripple: {label:'Wave pattern', formula:'f(x, y) = sin(x) cos(y)',
    value:(x,y)=>Math.sin(x)*Math.cos(y),
    grad:(x,y)=>({x:Math.cos(x)*Math.cos(y),y:-Math.sin(x)*Math.sin(y)}),
    laplacian:(x,y)=>-2*Math.sin(x)*Math.cos(y),
    description:'Changing gradient directions across a periodic surface.'}
};
export function fieldAt(type,x,y,k=1){return fields[type].eval(x,y,k)}
export function jacobian(type,x,y,k=1){return fields[type].jac(x,y,k)}
export function divergence(type,x,y,k=1){const j=jacobian(type,x,y,k);return j[0][0]+j[1][1]}
export function curl(type,x,y,k=1){const j=jacobian(type,x,y,k);return j[1][0]-j[0][1]}
export function angularVelocity(type,x,y,k=1){return curl(type,x,y,k)/2}
export function gradient(type,x,y){return scalars[type].grad(x,y)}
export function scalarAt(type,x,y){return scalars[type].value(x,y)}
export function laplacian(type,x,y){return scalars[type].laplacian(x,y)}
/** Midpoint-rule outward flux through an axis-aligned square centered at (x,y). */
export function squareFlux(type,x,y,k=1,side=0.65,n=80){
  const h=side/2,step=side/n;let flux=0;
  for(let i=0;i<n;i++){
    const t=-h+(i+.5)*step;
    flux += (fieldAt(type,x+h,y+t,k).x - fieldAt(type,x-h,y+t,k).x
      + fieldAt(type,x+t,y+h,k).y - fieldAt(type,x+t,y-h,k).y)*step;
  }
  return flux;
}
/** Numerical line integral of v·dr, counterclockwise around a square. */
export function squareCirculation(type,x,y,k=1,side=0.65,n=80){
  const h=side/2,step=side/n;let circulation=0;
  for(let i=0;i<n;i++){
    const t=-h+(i+.5)*step;
    circulation+= (fieldAt(type,x+t,y-h,k).x
      +fieldAt(type,x+h,y+t,k).y
      -fieldAt(type,x+t,y+h,k).x
      -fieldAt(type,x-h,y+t,k).y)*step;
  }
  return circulation;
}
/** 2D fourth-order Runge–Kutta step for streamline plotting. */
export function rk4(type,p,h,k=1){
  const a=fieldAt(type,p.x,p.y,k);
  const b=fieldAt(type,p.x+a.x*h/2,p.y+a.y*h/2,k);
  const c=fieldAt(type,p.x+b.x*h/2,p.y+b.y*h/2,k);
  const d=fieldAt(type,p.x+c.x*h,p.y+c.y*h,k);
  return {x:p.x+h*(a.x+2*b.x+2*c.x+d.x)/6,
          y:p.y+h*(a.y+2*b.y+2*c.y+d.y)/6};
}
export function approximately(a,b,tol=1e-5){return Math.abs(a-b)<=tol}