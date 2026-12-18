# The two orders of the span-65 pair are negatively correlated in marked-site weight

[The mean by signed spacing class](https://github.com/eliottcassidy2000/math/blob/3d915a0889baa03ed8fec1a696fd973a9345d94f/research/ramanujan-gilbreath-span65-mean-singular-series-by-spacing-class.md) differs from [the ratio at the minimum spacing](https://github.com/eliottcassidy2000/abstract-structures/blob/f88d36bf7050e262e571c1a0f2dba47428c8ca46/abstract-concepts/gilbreath-span65-minimum-start-separation.md). A coupled second-moment calculation shows that even after removing the class means, the two physical orders are *negatively* correlated over growing spacings.

Use A=(0,2,15,18,29,32,54,65), B=(0,2,14,20,27,33,54,65). On any fixed class of d modulo 105 where both d and −d are locally admissible, normalize each of S(d) and S(−d) by its own class mean. (These are classes 0,30,75.) Denote the resulting two observables by X(d), Y(d). Then with uniform positive spacings tending to infinity,

    E X=E Y=1,
    E XY=R in (0.9239,0.9240),
    E X²=E Y²=V in (1.2272,1.2274),
    −0.336 < Corr(X,Y)=(R−1)/(V−1) < −0.334.

These are Euler-product statistics of simultaneous marked-site conditions, not empirical correlations of consecutive-prime realizations.

## Proof

At odd p let I(h)=|A mod p ∩ (B+h mod p)|, a=|A mod p| and b=|B mod p|. Its uniform local mean is ab/p. The normalized local factor is 1+(pI(h)−ab)/((p−a)(p−b)). Write K=Σ_h I(h)I(−h) and M=Σ_h I(h)^2. Expanding the two-factor products gives local second moments

    R_p=1+(pK−a²b²)/((p−a)^2(p−b)^2),
    V_p=1+(pM−a²b²)/((p−a)^2(p−b)^2).

Fixing the spacing class prices the primes 2,3,5,7 exactly in the class means. For all other primes use CRT on truncated products: R=∏_(p>7)R_p and V=∏_(p>7)V_p. The averaging and Euler-tail argument in the linked mean calculation applies to f_p(h)f_p(−h) as well as f_p(h)^2: its exceptional classes are the union of the two cross-difference sets (at most 128 classes); its absolute logarithmic estimate is the sum of the two one-order estimates. Thus the finite averages converge to these products, without making any prime-independence claim for actual primes.

Once p>130 no two distinct integer cross-differences in [−65,65] become identified and no new opposite pairing arises. Exact cross-difference enumeration then gives (K,M)=(62,98) for every such p. In particular the joint order statistic has a different eventual coefficient from the same-order variance. Most of the negative covariance is already visible at 11, where R_11=11/12 but V_11=11/10.

For either product at cutoff Y=1024 the remaining factors are ≥1 and their excesses are at most 2K/p³ or 2M/p³, since (p/(p−8))⁴≤2 in this range. Their product is therefore at most (1−K/Y²)^(-1) or (1−M/Y²)^(-1), using the integral sum bound and exp(u)≤(1−u)⁻¹. The following exact replay bounds the entire products by integer ratios.

~~~js
const A=[0,2,15,18,29,32,54,65],B=[0,2,14,20,27,33,54,65],Y=1024;
const isprime=n=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1;};
const dif=new Map;
for(const a of A)for(const b of B)dif.set(a-b,1+(dif.get(a-b)||0));
const K0=[...dif].reduce((s,[d,c])=>s+c*(dif.get(-d)||0),0);
const M0=[...dif.values()].reduce((s,c)=>s+c*c,0);
if(K0!==62||M0!==98)throw Error('integer cross table');
const out=[[1n,1n],[1n,1n]];
for(let p=11;p<=Y;p+=2)if(isprime(p)){
 const a=[...new Set(A.map(x=>x%p))],b=[...new Set(B.map(x=>x%p))];
 const c=Array(p).fill(0);
 for(const i of a)for(const j of b)c[(i-j+p)%p]++;
 const K=c.reduce((s,x,i)=>s+x*c[(p-i)%p],0),M=c.reduce((s,x)=>s+x*x,0);
 const D=(p-a.length)**2*(p-b.length)**2;
 [K,M].forEach((k,z)=>{out[z][0]*=BigInt(D+p*k-(a.length*b.length)**2);out[z][1]*=BigInt(D);});
}
for(const [z,lo,hi,k] of [[0,9239n,9240n,62n],[1,12272n,12274n,98n]]){
 const [x,y]=out[z],yy=BigInt(Y)**2n;
 if(10_000n*x<=lo*y || 10_000n*x*yy>=hi*y*(yy-k))throw Error('tail bounds');
}
~~~

The [Armstrong quadratic covariance](https://github.com/eliottcassidy2000/math/blob/fa50b80a208a840a1c7fa1a6e96ad93bedeeef68/research/narcissistic-quadratic-normalized-series-five-phase-covariance.md) supplies the centered-overlap proof move. The [Paley phase versus valuation averaging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/dirichlet-board-difference-cover-versus-positive-compression.md) is a separate warning that pair addresses can outlive single-sector statistics; and the [Gilbreath ideal-moment matching loss](https://github.com/eliottcassidy2000/abstract-structures/blob/3926be886a30ae1792bfda1a23f3bc727d70c895/abstract-concepts/gilbreath-ideal-moment-split-frontier-matching-loss.md) quantifies another way the joint read can differ from separate local summaries. The sign of the covariance concerns marks only; [conditional interloper weights](https://github.com/eliottcassidy2000/math/blob/55fbb25be5d38aef01c3ad305ca3a0e833167be0/research/heraclitus-gilbreath-span65-consecutive-interloper-penalty.md) price a different event.
