# Sharp two-parity boundary for the Gilbreath reset range test

This extends the [affine slack collar](https://github.com/eliottcassidy2000/math/blob/7119484fa7b9ff49457097c3b7a37755bebf4969/research/gilbreath-terminal-reset-finite-collar-affine-slack.md) to a restricted range of candidate appends. It certifies the *next reset interval*, not a prime-gap bound or the infinite wall.

Keep the old half-drivers x_0,…,x_(m−1) in wall-outward order. Set A_i=1+Σ_(j<i)x_j and let the endpoint move down from S+1 in steps 2e. Given a deficit interval [L,E], let J be the first i with A_i≥E. For i≥J the new half-drivers are y_i(e)=A_i−e; go inward by y_j(e)=|y_(j+1)(e)−x_j|. The next slack is d_i(e)=1+Σ_(j<i)y_j(e)−y_i(e). This is a reset slack for every legal append if the old reset interval is complete.

**Frozen entries on the two parity classes.** Fix p=0 or 1, and let E_p and L_p be the largest and smallest e of parity p in [L,E], ignoring an empty class. The possible states at J are exactly the progression [A_J−E_p,A_J−L_p] of step two. At each inner fold, the same-parity progression [l,h] of step two maps to one such progression. Its upper endpoint is max(|l−x_j|,|h−x_j|); its lower endpoint is the distance from x_j to the progression, obtained from the nearest endpoint if outside or 0/1 by parity if inside. There are no missing states in this image: adjacent states at distance two map to states at distance zero or two, and output parity is fixed. In one backward scan, compute b_p, the number of j<J for which the resulting progression is a singleton. These are exactly the frozen entries for that parity, even if their values exceed one.

**Boundary theorem.** For every index i≥2J−b_p+1, the minimum slack on class p is attained at e=E_p. Thus on every i beyond both cutoffs only the last two consecutive deficits need checking, or one if the range has just one class. To see this, at i≥J the difference d_i(e+2)−d_i(e) is
```
sum_(j<J) [y_j(e+2)−y_j(e)] − 2(i−J−1).
```
The frozen terms vanish and each other term is at most 2 by the Lipschitz bound on absolute folds. This gives 2(2J−b_p+1−i). The bound itself only concerns the specified interval and parity; it need not be sharp for an individual edge. In particular, for a complete old edge, y_0(e)∈{0,1} throughout the legal range, so each parity freezes at least one entry when J>0. The universal two-boundary cutoff is then at most 2J. A tighter independent range [L,E] can only improve the fixed-entry count when J does not change.

**Sharp for every 1≤b≤J.** All unspecified drivers below are zero, with enough zeros outside to reach slack i=2J−b. If b<J set x_(b−1)=1, x_(J−1)=2, x_J=1 and take [L,E]=[0,4]. The first index with A_i≥4 is J; every old slack is nonnegative. On even deficits 0,2,4 the entries y_0,…,y_(b−1) are all 1, and entries y_b,…,y_(J−1) all move 2,0,2. Hence b_even=b and at index i=2J−b the slack rises by exactly 2 from e=2 to e=4. If b=J, set x_(J−1)=x_J=1 and [L,E]=[0,2]; all inner entries are frozen on the even class, yet the slack at i=J rises by 2 from e=0 to e=2. These are complete supplied edges, not genuine prime-prefix claims.

## Replay

The following checks all nonempty parity intervals (14,611 cases) for old complete half-driver words of length≤5 with digits 0,…,3, and the explicit sharp family for J≤24 (300 cases).

```js
const A=x=>{let a=[1];for(const v of x)a.push(a.at(-1)+v);return a;};
const Y=(x,e)=>{let y=[A(x).at(-1)-e];for(let j=x.length-1;j>=0;j--)y.push(Math.abs(y.at(-1)-x[j]));return y.reverse();};
const D=y=>{let s=1;return y.map(v=>{const d=s-v;s+=v;return d;});};
function cert(x,L,E,p){
 const a=A(x),J=a.findIndex(z=>z>=E),lo=L+((p-L)&1),hi=E-((E-p)&1);
 if(lo>hi)return null;
 let l=a[J]-hi,h=a[J]-lo,b=0;
 for(let j=J-1;j>=0;j--){
  const v=x[j];[l,h]=[v<l?l-v:v>h?v-h:(l-v)&1,Math.max(Math.abs(l-v),Math.abs(h-v))];
  if(l===h)b++;
 }
 return [J,b,2*J-b+1,lo,hi];
}
let checks=0;
for(let m=1;m<=5;m++)for(let n=0;n<4**m;n++){
 let z=n;
 const x=Array.from({length:m},()=>{const v=z%4;z>>=2;return v});
 if(D(x).some(t=>t<0))continue;
 for(let E=0;E<A(x).at(-1);E++)for(let L=0;L<=E;L++)for(let p=0;p<2;p++){
  const c=cert(x,L,E,p);if(!c)continue;
  const [J,b,F,lo,hi]=c,yy=[],dd=[];
  for(let e=lo;e<=hi;e+=2){
   yy.push(Y(x,e));dd.push(D(yy.at(-1)));
   if(dd.length>1&&dd.at(-1).slice(F).some((v,j)=>v>dd.at(-2)[F+j]))throw Error("monotonicity");
  }
  let bb=0;
  for(let j=0;j<J;j++)if(yy.every(y=>y[j]===yy[0][j]))bb++;
  if(b!==bb)throw Error("frozen");
  checks++;
 }
}
if(checks!==14611)throw Error("census");
for(let J=1;J<=24;J++)for(let b=1;b<=J;b++){
 const i=2*J-b,x=Array(Math.max(i,J+1)).fill(0);let E,k;
 if(b===J){x[J-1]=x[J]=1;E=2;k=0;}
 else{x[b-1]=x[J]=1;x[J-1]=2;E=4;k=2;}
 if(D(x).some(v=>v<0)||cert(x,0,E,0).slice(0,3).join()!==[J,b,i+1].join()||
  D(Y(x,E))[i]-D(Y(x,k))[i]!==2)throw Error("sharpness");
}
```

### Archive routes

- [Prime-link fibres and cyclic orders](https://github.com/eliottcassidy2000/math/blob/8dda9c4459a18777ad9e6c487c7ba9c1602c8660/05-knowledge/results/erdos50_prime_link_fibres_20261207/LINKS-AND-SPIKES.md): the unmarked projective line does not retain its link order; here the full entrance interval is likewise not the correct object for a marked constraint.
- [Lonely-runner tournament gauges](https://github.com/eliottcassidy2000/math/blob/8dda9c4459a18777ad9e6c487c7ba9c1602c8660/05-knowledge/hypotheses/HYP-1975-lrc-arc-gauge-bundle.md): keeping an edge-local owner alongside global statistics is the analogue of tracking the parity restriction at each specific inner address. The archive card is an open synthesis, not a runner theorem.
- [Collatz interval cone envelope](https://github.com/eliottcassidy2000/math/blob/8dda9c4459a18777ad9e6c487c7ba9c1602c8660/05-knowledge/results/collatz_interval_atlas_20261016e.md): charge slope only to degrees of freedom that still vary. The one-dimensional absolute-fold map makes the frozen-coordinate count exact here, not for the Collatz controllers.

**Open:** find structural control of the frozen fraction, widths or deficits along the actual next-prime intervals. An upper-endpoint model alone need not follow the primes.
