# A conditional 52-pin Moore repair can have at most one unchanged pin

The [mixed variance screens](https://github.com/eliottcassidy2000/math/blob/09e19e8c3d0c7e10c55c417a074ffbbef210032e/research/heraclitus_moore57_52_pin_mixed_variance_profiles_20261215.md) narrowed the first surviving budget to 50–52 moved pins. For a hypothetical degree-57 Moore graph, the exact cut balance plus the [three-mark Gram method](https://github.com/eliottcassidy2000/math/blob/6e91ca72b75c966e4bb864d888b434ebb7f57348/research/moore57-overlap-adjacency-and-integer-projected-screen_20261215.md) exclude the entire 50-move, two-unchanged case. The other two cases survive this necessary check. The imposed budget remains **52–56**, conditional on graph existence.

## Keep the unchanged-site cut, not just its size

Let M be the moved sites, U the unchanged sites, and R the remainder, with sizes m,u,r. Discard redundant unchanged sites already excluded by moved stars; a redundant pin in a 52-budget witness would imply an at-most-51 witness, [already ruled out](https://github.com/eliottcassidy2000/math/blob/88975d68d109d5ec117169afe0d4ded6ec16ba9e/research/moore-57-52-pin-overlap-second-moment.md). Put x=1_M, y=1_R, c=Ax, w=(c−1)_+, and D=Σw=r−(3250−58m−u). Let E=yᵀAy, g=e(R,U), h=e(U), and p=57−m.

For each nonmover, counting moved stars separately charges exactly m deleted neighbors before merging duplicates. Counting the actual multiplicities gives the identities
```
yᵀAw = E − pr + g,
1_UᵀAw = g − pu + 2h,
yᵀAw = pD + wᵀAw − 1_UᵀAw.
```
The last identity sums the same surviving-neighbor formula over deleted repeat sites, weighted by w. Consequently

    wᵀAw = E − p(r+D+u) + 2g + 2h.

This quantity must be nonnegative and even; both g and h are integer. If the largest overlap size is t, every unchanged site has at least ceil(m/t) different neighbors in the moved open-star union: each mover is at distance two and shares one intermediate neighbor, and each such intermediate represents at most t movers. Hence

    max(0, pu−2h) ≤ g ≤ u(57−ceil(m/t))−2h.

The lower bound also follows directly from 1_UᵀAw≥0. Thus the Gram of x,y,w under A+8I−J/50 has entries determined by the same candidate E,g,h. In particular a relaxed upper bound on the unchanged cut cannot be plugged into one entry and a different cut into another.

## Certificate at the first budget

The exact replay keeps the old pair and largest-block overlap bounds, the rooted matching obstruction, the convex degree/three-path bound, and the variance-enhanced pentagon occupancy inequalities. The degree of each survivor is between 5 and floor((r−1)/17) since it starts at least 16d distinct three-paths. For each edge-degree pair in that interval, the replay computes the largest nonnegative coefficient multiplying (d−j)(d−j−1)/d + (e−j)(e−j−1)/e in the strengthened endpoint inequality. The summed penalty then comes from the squared overlap marks via the previous mixed-variance argument. All graph exclusions use integer comparisons. The spectral ceiling 913 is the [pentagon-safe observed cap](https://github.com/eliottcassidy2000/math/blob/87166b479c96505316047a2dd455b1ae567df10f/research/moore-ferrers-pentagon-occupancy-integer-degree-screen.md).

The earlier mixed-variance proof already excludes fewer than 50 moves. This scan eliminates 50; the surviving ranges here are 642–777 for 51 moves and 593–774 for 52. Other integer projection constraints can still tighten these ranges. None is an existence claim.

```js
const memo=new Map();function coeff(j,b){let key=j*100+b;if(memo.has(key))return memo.get(key);const S=3*j*j-j,I=-2*j**3-j*j+j,p=d=>(d-j)*(d-j-1);let N=0,F=0;for(let d=5;d<=b;d++)for(let e=d;e<=b;e++){let f=p(d)*e+p(e)*d;if(!f)continue;const C=2*(d-1)*(e-1)+(d<=j&&j<e?e-d:0),n=(C-2*S)*d*e-I*(d+e);if(!F||n*F<N*f){N=n;F=f;}}const v=[N,F];memo.set(key,v);return v;}
function gram(m,u,r,D,E,t){const [M,R,Q,T]=[m,r,D,E].map(BigInt);const xx=M*(400n-M),xy=-M*R,xw=50n*M*(M-1n)-M*Q,yy=50n*(T+8n*R)-R*R,pre=(57n-M);if(xx*yy<xy*xy)return false;
for(let e=0;e<=u*(u-1)/2;e++)for(let g=Math.max(0,u*(57-m)-2*e);g<=u*(57-Math.ceil(m/t))-2*e;g++){
 const G=BigInt(g),V=T-pre*(R+Q+BigInt(u))+2n*(G+BigInt(e));
 if(V<0n || V%2n)continue;
 const yw=50n*(T-pre*R+G)-R*Q,ww=50n*(V+8n*(M*(M-1n)-Q))-Q*Q;
 if(ww<0n||xx*ww<xw*xw||yy*ww<yw*yw)continue;
 if(xx*yy*ww+2n*xy*xw*yw-xx*yw*yw-yy*xw*xw-ww*xy*xy>=0n)return true;
}return false;
}
const K=52,d=57;let profiles=[];
for(let m=50;m<=K;m++){const u=K-m,L=3250-58*m-u;let out=[];
for(let r=Math.max(1,L+m-1);r<=913;r++){let D=r-L;
const Ts=[];for(let t=2;t<=Math.min(m,K-28);t++){if(56-2*(m-t)-u>=2||D<Math.max(t*(m-t)+t-1,Math.ceil(m*(m-1)/t)))continue;Ts.push(t);}if(!Ts.length)continue;
const low=Math.max(5*r,(57-m)*r-Math.min(57*u,u*r)+5*D,Math.floor((8*r*r+399-m)/(400-m))-8*r);const E0=low+(low%2);
if(E0*((E0-r)**2+r*r)>(r-1)*r**3)continue;
const eLimit=Math.floor((r-1)/17);
let feasible=[];
for(let E=E0;E*((E-r)**2+r*r)<=(r-1)*r**3;E+=2){
let yes=true;
for(let j=5;j<=20;j++){
let S=3*j*j-j,I=-2*j**3-j*j+j;if((S+1)*E+(I+1)*r>r*r){yes=false;break;}
const p=d=>(d-j)*(d-j-1);const [N,F]=coeff(j,eLimit);
const P=Math.max(0,5*(m*(m-1)-D)-(2*(j-5)+1)*(E-5*r)+(j-5)*(j-4)*r);
if(((S+1)*E+(I+1)*r-r*r)*F+N*P>0){yes=false;break;}
}
if(yes){const S=Ts.filter(t=>gram(m,u,r,D,E,t));if(S.length){feasible.push([E,S]);break;}}
}
if(feasible.length)out.push([r, ...feasible[0][1]]);}
if(out.length)profiles.push([m,out[0][0],out.at(-1)[0],Math.min(...out.flatMap(x=>x.slice(1))),Math.max(...out.flatMap(x=>x.slice(1))),out.length]);}
console.log(profiles);
```

This is an integer compatibility test on one missing block of a named graph, not a packing theorem for Weil's pair profiles or a result about the twelve-slot sextic.
