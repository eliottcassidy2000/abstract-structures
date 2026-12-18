# One scale glues a six-slot Pollock chart across composite moduli

The [three fixed chart theorem](https://github.com/eliottcassidy2000/math/blob/3906a87b6be565068ae9b112d83961557e7cea9f/research/weil-pollock-three-pinned-charts-sharp-local-menu.md) needs local switching: a finite menu can be defeated when one chart is required for a composite modulus. A one-parameter family avoids this obstruction while fixing the ratio of center gaps.

**For every positive modulus M with prime factors at least 11, and every prescribed first moment S, half-square moment W, and tetrahedral total N modulo M, there is a single common scale t, coprime to M, such that the six-slot chart with centers**
```
S/6 − 3t,  S/6 − 2t,  S/6 + 5t
```
**represents all three data modulo M.** The scale is chosen modulo the radical of M, not separately at every prime-power precision. It can be realized by a single integer t with 1≤t≤rad(M); every lift of the good scale classes works. The modular offsets are neither positive nor bounded in an archimedean window.

## Three bad cubics control the scale

Since 6 is invertible, translate by h=S/6. The original half-square moment becomes W−3h², and the tetrahedral total becomes N−h(W−3h²)−(h³−h). In zero-sum coordinates call the data W,N again. The square and tetrahedral equations for a chart with centers (−3t,−2t,5t) are
```
u²+v²+w² = W−38t²,
−3t u²−2t v²+5t w² = N−30t³.
```
At a nonzero scale the affine line of squared offsets has three distinct roots unless one of the [marked failure-line tests](https://github.com/eliottcassidy2000/math/blob/74ffa1d794691d9c907e1a71dc279880d7f07813/research/littlewood-pollock-six-slot-pinned-centres-squareclass-gluing.md) vanishes:
```
N+3tW−144t³,   N+2tW−106t³,   N−5tW+160t³.
```
The center differences 1,7,8 are units for every permitted p. Away from the three roots, the published single-chart character bound (p−15−2√p)/8 is positive for p≥29; it gives a solution with all three offsets nonzero. In particular the two moment equations have a unit 2×2 Jacobian minor, which lifts to any new precision at fixed scale.

For p≥29 except 53, each nonzero polynomial excludes at most three nonzero residues, hence at least p−10 scales modulo p are good. At p=53, and at p=11,13,17,19,23, the exact replay below proves regular coverage directly. The worst numbers of bad **nonzero** scales there, in that order, are 6 at p53 and 4,4,4,0,5 at the five smaller primes. The exception p53 matters: 106 vanishes there, so the middle polynomial is identically zero at W=N=0, and naive cubic root counting would be invalid.

## The actual gluing

For each prime select any good scale class mod p. Glue the scale by CRT modulo rad(M). For that one integer t, Hensel lifts the offset pair at each p to the desired exponent independently. Finally glue the three offsets, not three unrelated chart shapes. This also proves a lower bound on the number of viable scale classes: at least the product of (p−10) over the large primes other than 53, times the product of (p−1−b_p) over the listed exceptional primes dividing M, with b_p as above. The count is for classes mod rad(M). The earlier fixed finite menu obstruction is consistent with this: t is allowed to change when M grows.

The analogous graph bookkeeping is the distinction between gluing actual crossing charges and equating their summaries; see [the signed repair-cover obstruction](./petersen-crossing-repair-signed-integral-cover-obstruction.md). Here a single shared center scale really exists, but choosing it by CRT does not turn the resulting offsets into narrow integer summands. The next step is to bound the least feasible t in a common height window and simultaneously control the norm radii over the integers.

```js
function counts(T,p){
 const [a,b,c]=T,A=a*a+b*b+c*c,D=a*b*c,mod=x=>(x%p+p)%p,S=[...new Set(Array.from({length:p},(_,i)=>i*i%p))]; const F=new Uint8Array(p*p);
 if(new Set(T.map(x=>mod(x,p))).size!==3)return [p,0,0];
 for(const x of S)for(const y of S)for(const z of S)if((x!==0)+(y!==0)+(z!==0)>=2)F[mod(A+x+y+z,p)*p+mod(D+a*x+b*y+c*z,p)]=1;
 const H=new Uint8Array(p*p);for(let t=1;t<p;t++)for(let w=0;w<p;w++)for(let n=0;n<p;n++)if(F[w*p+n])H[mod(t*t*w,p)*p+mod(t*t*t*n,p)]++;
 const j=H.indexOf(0);return j<0?[p,-1,-1,p-1-Math.min(...H)]:[p,Math.floor(j/p),j%p];
}
const T=[-3,-2,5];
for(const [p,worst] of [[11,4],[13,4],[17,4],[19,0],[23,5],[53,6]]){
 const [_,W,N,b]=counts(T,p);
 if(W!==-1||N!==-1||b!==worst)throw Error([p,W,N,b]);
}
```
