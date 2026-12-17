# Rate-weighted two-sided triangular minors and a sharp star threshold

The [same-order source/sink bound](https://github.com/eliottcassidy2000/math/blob/d681d8950ffb384895ee614be9e5550b458cf616/research/gilbreath-endpoint-rank-two-sided-acyclic-minor.md) extends to positive exponential priorities. For each marked label i give its priority an independent Exp(w_i) clock, and order by increasing clock. With closed outgoing and incoming supports O_i,I_i and w(S)=Σ_(j∈S)w_j, every matrix realizing the marked support has rank at least

    Σ_i w_i [1/w(O_i)+1/w(I_i)−1/w(O_i∪I_i)].

For each realized order use exactly the same incoming-only and outgoing winner partition as in the source, hence its triangular minor over any field. The minimum of independent exponential clocks in S is owned by i with probability w_i/w(S), giving the weighted expectation by inclusion-exclusion. Because rank is integral, any specified positive rational weights give an exact rounded certificate using only rational arithmetic.

**Sharp star threshold.** Take a marked bidirected star with m≥3 leaves and a diagonal on every vertex. The uniform source/sink score (they coincide on a symmetric support) is m/2+1/(m+1). The uniform adjacent-swap addition is (m−1)/(2(m+1)): only center-leaf swaps can change the count, and conditional on that pair being adjacent they change it exactly when the paired slot has some earlier leaf, probability (m−1)/m. Thus the combined uniform score is (m+1)/2.

If each rate can be any number in [1,R], the optimum on this star is obtained by giving the center rate 1 and every leaf rate R. To see this, divide each leaf weight by the center weight. In the resulting variables s_i the score is Σ s_i/(1+s_i)+1/(1+Σ s_i). It is increasing in each s_i (the derivative is (1+s_i)^(-2)−(1+Σ s_i)^(-2)), so all attain their allowed maximum R. The optimum is

    mR/(1+R)+1/(1+mR).

The least positive *integer upper rate* that certifies rank at least m is R=m−1. At m−1 the score exceeds m−1; at m−2 it is m−1−1/(m−1)+1/(m−1)², strictly below m−1. For 3 leaves, rates (1,2,2,2) give 15/7, rounding to rank three, whereas the best of the posted uniform/adjacent expressions is two. The four-by-four binary diagonal-one bidirected star has rank exactly three. This certificate does not suppose the primes realize such a support.

Archive links: the [parallel-class book cut](https://github.com/eliottcassidy2000/math/blob/557a155bfe8e79b1ea769caebf4ba947aba6a36b/05-knowledge/hypotheses/HYP-7097-circulant-maxcut-proof.md) separates circuit weights from the underlying graph; [Collatz interval controllers](https://github.com/eliottcassidy2000/math/blob/49a3cbe743912d6594bc3efaade406235a2d533b/05-knowledge/results/collatz_interval_atlas_20261016e.md) keep the observation tied to a physical address; the [six-colour exterior](https://github.com/eliottcassidy2000/math/blob/4971cf2b05dd4573c77d8db3798952e4b431c9c6/05-knowledge/results/six_colour_odd_carrier_twenty_vertices_20261016.md) is a separate rigidity test where the exceptional vertices' local degree constraints matter. None supplies a premise for this proof.

The following census finds 436 of the 4,096 labeled four-vertex diagonal-one supports where weights in {1,2} improve the ceiling of the unweighted, unswapped score.

```js
const pc=x=>x.toString(2).replaceAll("0","").length;let n=4;
function rank(A){let B=[];for(let x of A){while(x){let j=31-Math.clz32(x);if(B[j])x^=B[j];else {B[j]=x;break}}}return B.filter(Boolean).length}
function cols(A){return A.map((_,i)=>A.reduce((s,x,j)=>s|((x>>i&1)<<j),0))}
function bounded(A,B,w){const f=x=>w.reduce((s,v,i)=>s+v*(x>>i&1),0);return A.reduce((s,x,i)=>s+w[i]*(1/f(x)+1/f(B[i])-1/f(x|B[i])),0)}
let ex=[];for(let z=0;z<4096;z++){const A=[1,2,4,8];let c=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j)A[i]|=(z>>c++&1)<<j;const B=cols(A),b=bounded(A,B,[1,1,1,1]),r=rank(A);for(let w=0;w<16;w++){const rate=A.map((_,i)=>1+(w>>i&1)),s=bounded(A,B,rate);if(Math.ceil(s-1e-9)>Math.ceil(b-1e-9)){ex.push({A,b,r,rate,s});break}}}console.log({total:ex.length,ex:ex.slice(0,4)});
```
