# Farey denominator integral: a 0.34481 many-short wheel coefficient

Start with [Weil's fixed-k circular-arc sieve](https://github.com/eliottcassidy2000/math/blob/705ee4ee37e015936e504228a1f590e0b7d99aae/research/weil-gilbreath-many-short-gaps-circle-arc-sieve.md). Keeping k=1024 equal short gaps fixed and sending dyadic depth D to infinity gives **limsup log B_min/D ≤ 0.34481**; k=256 already gives 0.345. These estimates concern the specified nearly equal-run admissibility model, not occurrence on consecutive primes. They do not require k to grow with D.

Let G_k(u) be the largest circular gap between the orbit starts 0,u,…,(k−1)u. Put W=kG_k(u). Choosing the alignment cutoff α=ak in the existing sieve and writing its integral by layers gives the coefficient
     
    C_k(a) = a/2 + ∫₀¹ (1/W(u)−a)_+ du.
     
Thus the best split is a median of the reciprocal largest normalized gap. The useful observation is that this integral is a short sum over **Farey denominator pairs**, with no explicit sorting of the k starts and no phase quadrature.

## Exact Farey-cell formulas

Take adjacent a₀/b<c₀/d of order k−1, and write P=bu−a₀ and Q=c₀−du. Then P,Q>0 and dP+bQ=1. In the cyclic successor permutation of orbit indices i, move to i+b if i+b<k; otherwise to i−d if i≥d; otherwise to i+b−d. The three index ranges are disjoint because b+d≥k. Their image ranges [b,k−1], [0,k−1−d], and [k−d,b−1] partition all indices. The assigned arcs have positive lengths P,Q,P+Q, and all those lengths sum to (k−b)P+(k−d)Q+(b+d−k)(P+Q)=1. Each cycle of the permutation consumes a positive integral number of turns, so there is one cycle and the arcs are the true circular gaps.

If b+d>k, the largest gap is P+Q throughout the cell. Thus W is affine between k/b and k/d across a cell of width 1/(bd). If b+d=k, the third type disappears and W=max(kP,kQ); split at the mediant, with widths 1/(bk) and 1/(dk), and W runs from k/b down to 1 then up to k/d. That exceptional split is essential; substituting a straight chord there changes the computed integral.

In particular there is also an analytic large-k limit, with θ running uniformly from 0 to 1:
     
    C_∞(a) = a/2 + (6/π²) ∫_{0<x,y<1, x+y>1} dx dy/(xy)
                    ∫₀¹ ([(1−θ)/x+θ/y]^(−1)−a)_+ dθ.
     
Indeed the adjacent denominators run exactly through the ordered coprime pairs b,d≤k−1 with b+d≥k. Remove the exceptional line b+d=k at total mass O(log k/k) and the strips min(b,d)≤δk at mass O(δ), since for each small b at most b possible d satisfy the sum condition. On the remaining compact set the coprime Riemann sum has density 6/π² by inclusion–exclusion with the Möbius function: truncate divisor sizes then bound the tail by Σ_{h>H}1/h². Let δ tend to zero. This gives a reusable limit without asserting that choosing an unbounded k inside the original prime sieve is justified.

## Exact coefficient certificate

For a=53/100, the integrand (1/W−a)_+ is convex as a function of W. On each affine segment use 128 trapezoids, rounding each endpoint value and each weighted cell sum upwards in units of 10^(−12). The integer bounds are 344910393904/10^12 at k=256 and 344804244186/10^12 at k=1024. Both are strictly below the announced coefficient for their k; the fixed-k sieve needs b/k<α/k and the two rational bounds are below a=0.53.

```js

function certify(n,N=32) {
 let A=0,B=1,C=1,D=n-1;
 const a=53n,denA=100n,scale=10n**12n, nn=BigInt(n), NN=BigInt(N);
 const ceil=(x,y)=>(x+y-1n)/y;let sum=0n, cells=0;
 function arc(b,d,wn,wd) {
   b=BigInt(b); d=BigInt(d);let z=0n;
   for(let i=0n;i<=NN;i++){
     const top=b*d*NN, bot=nn*((NN-i)*d+i*b);
     const v=top*denA-a*bot;
     if(v>0n)z+=(i===0n||i===NN?1n:2n)*ceil(scale*v,bot*denA);
   }
   sum+=ceil(wn*z,wd*2n*NN);
 }
 while(true){
   const b=BigInt(B),d=BigInt(D);cells++;
   if(B+D===n) {arc(B,n,1n,b*nn);arc(n,D,1n,d*nn);}
   else arc(B,D,1n,b*d);
   if(C===1&&D===1)break;
   const Q=Math.floor((n-1+B)/D);[A,B,C,D]=[C,D,Q*C-A,Q*D-B];
 }
 return {n,N,cells,upper:String(sum+scale*53n/200n),scale:String(scale)};
}
if(certify(256,128).upper!=="344910393904" ||
   certify(1024,128).upper!=="344804244186") throw Error("Farey certificate");
```

## Three archival connections

- [Farey roofs for Lonely Runner](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/01-canon/theorems/THM-637-farey-roof-and-anchored-tail-finitization.md): first-return denominators expose the right observer; one must still handle the line b+d=k where the long arc disappears.
- [Vitali tournament geometry](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/04-computation/vitali_geometric_structure.py): a scalar does not by itself reveal its actual fibre. Here the Farey cell widths 1/(bd), rather than a uniform average of denominator pairs, carry the missing geometric weighting.
- [Pollock's rational-circle digit bank](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/research/pollock-rational-circle-four-slot-banks-sublogarithmic-coverage.md): the relevant budget is the largest uncovered gap, not just the number of positions. The layer-cake formula prices the reciprocal gap over every phase, rather than substituting a gap at one favorable phase.
