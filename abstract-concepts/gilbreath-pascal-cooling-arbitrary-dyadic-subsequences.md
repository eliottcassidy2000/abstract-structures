# All subsequential packet laws for biased Gilbreath ceiling cooling

The [fixed negative deficits](https://github.com/eliottcassidy2000/math/blob/543bafe04b349aaeb44d88dce065bd6281776310/research/littlewood-gilbreath-biased-cooling-dyadic-deficits.md) and the [fixed nonnegative offsets](https://github.com/eliottcassidy2000/math/blob/a2278ce952958622a81780b503851c9461023079/research/cauchy-gilbreath-biased-ceiling-lacunary-depth-laws.md) fit a single finite formula. It applies to every depth and yields all possible subsequential limits in the [iid endpoint-run model](https://github.com/eliottcassidy2000/abstract-structures/blob/e89dccc8cd4bf71ee2dbe34d9f412c6646e1ca92/abstract-concepts/gilbreath-ceiling-cooling-geometric-endpoint-runs.md). No claim about actual consecutive primes, or about the nonlinear Rule 30 center, follows.

## Finite two-count identity

Let a length-J packet consist of adjacent depth-t Pascal outputs on iid Bernoulli-p endpoint labels, with 0<p<1, and set φ=1−2p. A binary test polynomial A of degree less than J has signed moment φ to the power W=wt((1+X)^t A), where wt counts terms over F₂. Read 0^0 as 1 for the empty test.

Choose any power of two B>J and write t=Bv+u, 0≤u<B. As deg A<B, write (1+X)^u A=L+X^B R with deg L,R<B. With Y=X^B, the high polynomial is H=(1+Y)^v. Write M=wt(H)=2^popcount(v), and C for the number of maximal consecutive runs of its nonzero coefficient positions. The discrete derivative (1+Y)H has precisely the two ends of each run, so C=2^(popcount(v+1)−1). Then

    W = C (wt L + wt R) + (M−C) wt(L+R).

Indeed a single L block starts each high run, a single R block ends it, and adjacent ones within a run superpose to give L+R. Distinct blocks do not overlap. This proves the formula including boundary-only tests and the exact parity bias for every packet Walsh character. For example t=7 and t=11 both have three ones in their binary expansion, but the adjacent-two-output test has weights 2 and 4 respectively. Total digit count alone does not determine a joint packet.

## Classification along arbitrary growing depths

From any t→∞ pass to a subsequence with t→α in the 2-adic integers (diagonal extraction of binary digits). A further subsequence stabilizes the relevant digit count or makes it tend to infinity. For k≥1 use h_k=(1−φ^(2^k))/2, with h_∞=1/2.

1. **α=d≥0 is an ordinary integer.** For any fixed J, choose B>d+J so eventually u=d, R=0, and W=2^popcount(t−d) wt((1+X)^d A). If popcount(t−d)→k the packet is the order-d Pascal transform of iid Bernoulli-h_k bits; if k=∞ it is fair and independent.
2. **α=−d, d≥1.** Choose B>max(d,J), so eventually u=B−d. Now L=R iff (1+X)^d divides A, and then L=R=A/(1+X)^d. On the divisible tests W=2^popcount(t+d) wt(A/(1+X)^d). On every other test W≥M, which diverges: the high quotient v converges 2-adically to −1, so its initial bits eventually contain arbitrarily many ones. If popcount(t+d)→k, the first min(d,J) outputs are fair and independent of the J−d order-d Pascal differences (when positive), which are iid Bernoulli-h_k. For a fixed J, once the low residue is B−d, this comparison with the effective law using the *current* k holds in total variation with error at most (2^J−1)|φ|^M/2, by Walsh inversion. If k=∞ the whole packet is fair and independent.
3. **α is not an ordinary integer of either sign.** Its binary expansion has infinitely many zeros and ones. Choose a fixed B=2^b whose top bit in the low block is zero and B/2≥J; then u+deg A<B eventually. So R=0 and every nonempty test has W≥M→∞ because the higher digits of α contain infinitely many ones. The limit is the fair iid packet.

The limiting packets follow uniquely from their Walsh moments. In the negative family, the first d coordinates (when available) and the order-d differences form an invertible triangular change of coordinates; its nonempty tests that mention an initial coordinate are not divisible by (1+X)^d. When p=1/2 all depths already have iid fair outputs because the leftmost term of each distinct nonempty test survives.

These types are all realizable: t=2^m(2^k−1)±d gives each finite k with the stated sign. A sequence need not have a cooling limit before extraction. For instance, t=2^m−1 and t=3·2^m−1 have the same 2-adic limit −1 but their adjacent-output Walsh moments tend to φ² and φ⁴. If p≠1/2, their no-ceiling exponents are strictly different: for J≥2 the conditional safe-run probabilities (1/2)(1−h_k)^(J−1) differ strictly.

## From a run to the row

If the endpoint probability is q in (0,1), let J be independent geometric with probabilities (1−q)q^(j−1) for j≥1. For the limiting packet family write S for the average probability that its J outputs are all zero. In particular the negative family gives E[2^(-min(J,d))(1−h_k)^max(J−d,0)]. Along n q^(t+1)→s>0, the probability of no ceiling tends to exp(−(1−q)s(1−S)). The geometric tail permits passing from fixed-J convergence to S. The iid renewal sandwich applies because the number of complete runs divided by n tends to 1−q, and the final truncated run has probability at most q^(t+1) of reaching the relevant length. This remains a random-tape control and supplies no prime-specific run estimate.

## Three historical transfers

- [May: Turán’s cycle conflict graph](https://github.com/eliottcassidy2000/math/blob/816c035b7e0a53f8e20eb2af1da7c0484ae10e6d/07-reflections/ulc-turan-unconditional-proof.md). Moving from a raw number of cycles to the disjointness graph preserves the incidences needed for a pair bound. The present analogue is that run components, not raw Hamming weight, retain the adjacency needed to price seam cancellations. The ordinary Turán bound suffices; the stronger intermediate n(n−1) expression in that note is not needed.
- [July: Gaussian diagonal moments](https://github.com/eliottcassidy2000/math/blob/c16e8efd21c2fe6b11af30cd520515b28a9b0fd0/04-paper/gmc2-nc2.tex). The elementary Wick formula kills off-diagonal monomials exactly. In the negative Pascal limit the surviving test subspace is instead a divisibility ideal, and off-subspace elimination is asymptotic at the explicit rate above, not a Gaussian assertion.
- [October: marked recursive hinges](https://github.com/eliottcassidy2000/math/blob/7a2b8a743a1e05c4b9256f712ed409bddc8475c5/05-knowledge/results/recursive_interfaces_20261016b.md). Keeping the ordered boundary, not just the scalar count, matters under marked composition. The two-block comparison remembers the precise overlap L+R; replacing it by wt(L)+wt(R) fails even at the two-output witness.

## Replay of the finite identity

```js
const wt = n => { let j=0;for(;n;n&=n-1n)j++;return j; };
function direct(t,A){let j=1;for(;t;t=Math.floor(t/2),j*=2)if(t%2)A^=A<<BigInt(j);return wt(A);}
function formula(t,A,B){
 const u=t%B,v=Math.floor(t/B),g=BigInt(B);
 let low=A;for(let z=u,j=1;z;z=Math.floor(z/2),j*=2)if(z%2)low^=low<<BigInt(j);
 const L=low&((1n<<g)-1n),R=low>>g;
 const m=2**wt(BigInt(v)),r=2**(wt(BigInt(v+1))-1);
 return r*(wt(L)+wt(R))+(m-r)*wt(L^R);
}
let checks=0;
for(const B of [8,16,32]){
 for(let t=0;t<=512;t++)for(let j=1;j<=7;j++)for(let a=2**(j-1);a<2**j;a++){
  const A=BigInt(a);if(direct(t,A)!==formula(t,A,B))throw Error(JSON.stringify({t,a,B}));
  checks++;
 }
}
const witness=[7,11].map(t=>[t,wt(BigInt(t)),direct(t,3n)]);
if(checks!==195453||JSON.stringify(witness)!=="[[7,3,2],[11,3,4]]")throw Error("unexpected census");
console.log({checks,witness});
```
