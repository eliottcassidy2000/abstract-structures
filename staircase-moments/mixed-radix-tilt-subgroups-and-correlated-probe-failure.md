# Mixed-radix exact cutoffs, and what the branch marks can fake

Extend the [binary tilt classification](https://github.com/eliottcassidy2000/abstract-structures/blob/445e80beabfac063190e2b04ac1ab02f9f6c9749/staircase-moments/classify-optimal-dyadic-tilt-schedules.md). On the unit circle let independent stage i have m_i≥2 distinct arithmetic-progression positions (j−(m_i−1)/2)δ_i, 0≤j<m_i, modulo 1, with all masses positive. Put N=∏m_i. This is the circle before folding in the usual centered chart. The maximum initial band of Fourier modes that can vanish has length N−1. It vanishes exactly for uniform one-stage weights and the following **mixed-radix peeling rule**:

1. All steps are on the N-grid: δ_i=a_i/N mod 1.
2. Start at Q=N. Choose any unused stage i with Q/gcd(Q,a_i)=m_i; divide Q by m_i and repeat. There must be a choice at every step. If a complete peeling exists, every available first choice leads to a complete peeling.

Equivalently in some stage order π, set Q_0=N and Q_i=Q_(i−1)/m_(π(i)). For every stage a_(π(i)) is congruent to Q_i u_i modulo Q_(i−1), where u_i is a unit modulo m_(π(i)). Hence the unit part is free, while the successive subgroup sizes are forced up to allowable orderings. This theorem concerns progression stages, not arbitrary finite masks.

## Why a subgroup is forced

A circle measure with at most N atoms and first N−1 Fourier coefficients zero has the first N characters orthonormal. It must have exactly N atoms, and its weighted character evaluation matrix is square unitary. Column norms force mass 1/N at every atom. Column orthogonality gives a regular N-gon up to translation, by the finite geometric sum. N initial vanishing modes would force N+1 orthonormal functions on at most N points, so are impossible. In our product each distinct branch address gives a different atom; equality of product masses implies all single-stage weights are uniform. Comparing addresses that differ by one unit in a single stage gives the grid condition on each δ_i.

Remove the common translation, so the grid problem is a sum of digit sets {0,a_i,...,(m_i−1)a_i} in Z/N. At the primitive character of a current quotient Z/Q, the uniform law on the quotient has coefficient zero. Independence means one of the finite geometric sums vanishes. The ratio for that sum is a nontrivial root of unity of order dividing m_i. Injectivity of all addresses in this quotient implies the individual stage already has m_i distinct elements, so the order is at least m_i. It is therefore exactly m_i, and this stage's digit set is the unique subgroup of size m_i. Quotient by it: the remaining addresses now give an exact uniform grid and are injective there. Repeat. Conversely, quotient-injectivity lifts by filling the subgroup with its m_i elements. Any stage with the stated order is a subgroup stage, so no backtracking is needed. For m_i=2 throughout this is exactly the dyadic valuation classification. More generally when all m_i are powers of one prime the same statement uses successive contiguous valuation blocks of lengths log_p m_i.

The [pointwise H¹ optimum](https://github.com/eliottcassidy2000/abstract-structures/blob/0735c391713b16b076f969ea7069d35137221b56/staircase-moments/folded-tilt-optimal-pointwise-h1-mixing.md) has the same minimizers in this larger progression family: for symmetric centered shifts and the folded input norm ‖f'‖₂ the minimum is 1/(sqrt(3)N). Its primitive-gap argument only uses symmetry and the upper bound of N atoms; equality is the uniform N-gon, which the peeling rule characterizes.

## An exact false positive if only marginal tilts are kept

In the standard N=2^r grid for r≥3, label atoms by x=0,…,N−1 in ordinary binary address order. Up to a common half-turn, the centered grid is (x+1/2)/N. Replace the independent uniform law by the positive correlated law
    P(x) = [1 + η cos(2π·3(x+1/2)/N)]/N,    0<|η|<1.
Reflection x→N−1−x preserves this density but complements every bit, so each original tilt still has exactly its fair two-branch marginal. The geometric sum gives zero at every pure power-of-two mode 1,2,…,2^(r−1), just as before, but mode 3 has absolute coefficient |η|/2. It survives the symmetric fold. Thus the marginal registrations **and** the short dyadic probe bank can agree even though the global product differs. The short test requires independence, not just that the grid and the one-step marginals look right. This is a finite model of retained branch data; it is not arithmetic descent.

## Exact grid replay

```js
const text=console.log;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const exact=(m,a)=>{const N=m.reduce((a,b)=>a*b,1);let s=[0];for(let i=0;i<m.length;i++)s=s.flatMap(x=>Array.from({length:m[i]},(_,j)=>(x+j*a[i])%N));return new Set(s).size===N;};
const peel=(m,a)=>{let q=m.reduce((a,b)=>a*b,1),s=m.map((_,i)=>i);while(s.length){let i=s.findIndex(j=>q/gcd(q,a[j])===m[j]);if(i<0)return false;q/=m[s.splice(i,1)[0]];}return true;};
let checks=0;
for(const m of [[2,2,2],[3,3],[2,2,3],[2,2,4],[2,3,3],[2,3,4],[2,3,5]]){
 const N=m.reduce((a,b)=>a*b,1);
 for(let b=0;b<N**m.length;b++){const a=m.map((_,j)=>Math.floor(b/N**j)%N);if(exact(m,a)!==peel(m,a))throw Error("counterexample");checks++;}
}
text(checks);
```
