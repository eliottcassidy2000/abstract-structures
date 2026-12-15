# One degree sum must pay both the projected spectrum and pentagon occupancy

Combine the [marked two-set spectrum and integer residual](https://github.com/eliottcassidy2000/abstract-structures/blob/5af99fa8e2e893bb1b46e0a272d41d874b31ce50/abstract-concepts/moore-independent-mover-schur-complement.md), [Hadamard's pentagon-occupancy bound](https://github.com/eliottcassidy2000/math/blob/87166b479c96505316047a2dd455b1ae567df10f/research/moore-ferrers-pentagon-occupancy-integer-degree-screen.md), and [Heraclitus's integral path entropy](https://github.com/eliottcassidy2000/math/blob/f5f3e092f2a4899d5a142c8f6f2802ef77c82f81/research/heraclitus_moore57_51_pin_integer_path_entropy_20261215.md). A conditional degree-57 Moore repair at the first budget 51 would leave **716–773 sites**. The argument allows pentagons. It does not show that budget 51 can be achieved or that a degree-57 Moore graph exists.

## The spectral grid has a prescribed total on the survivors

Use r for the number of survivors, m=51 for movers, E for the sum of internal degrees, j=floor(E/r), e=E−rj, and h=349. In the projected residual, each surviving coordinate has form d_v+8−8r/h. The exact best squared sum over integral survivor degrees with this same E is

    (r−e)(j+8−8r/h)² + e(j+9−8r/h)².

This replaces the weaker term that rounds each survivor independently to the nearest degree without preserving E. For the deleted sites the two-block-size relaxation is unchanged. In replay, the exact same candidate E must meet that spectral budget, the integral entropy count, and the pentagon-occupancy budget. This rules out the final case r=774 that survives simply intersecting the previous cutoffs.

| Max block | surviving orders allowed by the screen |
|---:|---:|
| 6 | 717–773 |
| 7 | 716–773 |
| 8 | 716–773 |
| 9 | 716–773 |
| 10 | 716–773 |
| 11 | 742–772 |
| 12 | 771–772 |

## A short real-variable proof of the edge inequality

The [uniform proof by Hardy](https://github.com/eliottcassidy2000/math/blob/a97cd349e9ea36495dbeb9ca3b71642ff90972a0/research/moore-pentagon-occupancy-uniform-degree-certificate.md) also removes the finite degree-range check. Here is an independent optimization proof. Put S=3j²−j and M=j(2j−1)(j+1)>0. Subtract 2S−M/d−M/e from the per-edge quantity 2(d−1)(e−1)+[d≤j<e](e−d). For d,e≤j the resulting function is decreasing in both variables (each partial derivative is at most 2(j−1)−M/j²<0), so its minimum is the equality point (j,j). For d,e≥j+1 it increases in both variables, since each partial derivative is at least 2j−M/(j+1)²>0, and (j+1,j+1) is an equality point.

For a crossing edge, the function in e≥j+1 is minimized at e_* = max(j+1, sqrt(M/(2d−1))). Along the minimized curve the derivative in d is 2e_*−3−M/d². If e_*=j+1 this is negative since d≤j. At the interior optimum substitute M=(2d−1)e_*²: its negative is (2d−1)u²−2du+3 with u=e_*/d≥1. This is at least its value 2 at u=1 because its derivative in u is nonnegative for d≥1. Thus the minimum is the third equality point (j,j+1). This permits a continuous optimization on the two regions separated by the integer threshold gap; no interpolation through degrees strictly between j and j+1 is needed.

## Exact replay

The tested windows are the weaker integer projection windows; start there instead of scanning 3250 orders. The spectral objective for deleted sites is minimized over at most two occupied multiplicities after reserving a block of maximum size. The number of ordered length-three paths uses exact integer powers. If a given E exceeds the pentagon cap then all larger E also fail: the fixed-j edge inequality already gives an increasing linear obstruction.

```js
const h=349n,m=51n;
const abs=x=>x<0n?-x:x;
const max=(a,b)=>a>b?a:b;
function screen(r,t){
 const D=r-292n,K=2550n,d=D-(t-1n),k=K-t*(t-1n);
 if(d<=0n)return false;
 function err(c,l){const x=r*(8n-c);const j=max(l,x/h);return [abs(j*h-x),abs((j+1n)*h-x)].sort((a,b)=>a<b?-1:a>b?1:0)[0]**2n;}
 const e1=err(1n,6n), base=r*err(0n,14n)+m*57n*e1+err(t,6n)-t*e1;
 const w=c=>err(c,6n)-c*e1;
 let bestN=null,bestQ=1n;
 for(let i=2n;i<=t;i++) for(let j=i;j<=t;j++){
  if(i*d>k||j*d<k)continue;
  const q=i===j?i-1n:(j-i)*(i-1n)*(j-1n);
  const n=i===j?base*q+d*w(i):base*q+(j*d-k)*w(i)*(j-1n)+(k-i*d)*w(j)*(i-1n);
  if(bestN===null||n*bestQ<bestN*q){bestN=n;bestQ=q;}
 }
 if(bestN===null)return false;
 const den=15n*r*h*h*bestQ,a=(8n*r-8n*h)*(den/h)+bestN;
 const degreeLB=max(12n*r-1752n,(a*r+den-1n)/den);for(let E=degreeLB+(degreeLB&1n);E<57n*r;E+=2n){const j=E/r,S=3n*j*j-j,I=-2n*j*j*j-j*j+j,u=E-r*j;if((S+1n)*E+(I+1n)*r>r*r)return false;const x=h*(j+8n)-8n*r;const exact=(r-u)*x*x+u*(x+h)**2n;if(E*den<r*(a+(exact-r*err(0n,14n))*bestQ))continue;if(E**E*(j-1n)**(2n*j*(r-u))*j**(2n*(j+1n)*u)<=(r*(r-1n)-E)**E)return true;}return false;
}
let tab=[];for(const [t,lo,hi] of [[6,717,777],[7,676,777],[8,673,777],[9,678,777],[10,711,777],[11,742,777],[12,771,777]]){
const r=[];for(let n=lo;n<=hi;n++)if(screen(BigInt(n),BigInt(t)))r.push(n);
tab.push([t,r[0],r.at(-1),r.length]);}console.log(tab);
```
