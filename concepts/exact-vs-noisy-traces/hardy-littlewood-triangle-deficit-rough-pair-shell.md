# The Hardy–Littlewood triangle deficit: a uniform rough-pair shell

## Target and unconditional transfer

Write S = 2∏_(p>2)(1−1/(p−1)²). Let A(X) count n in (X,2X] for which n and n+2 are prime, and R(X,z) count n in that interval for which every prime divisor of n(n+2) is greater than z. Write H=X/log²X. For X^(2/5) ≤ z ≤ √X and X sufficiently large, an absolute constant satisfies
```
0 ≤ R(X,z)−A(X) ≪ H [1 + log(√X/z)] / log X.
```
More locally, for X^(2/5) ≤ z ≤ w ≤ √(2X+2),
```
0 ≤ R(X,z)−R(X,w) ≪ H [1 + log(w/z)] / log X.
```
The second bound applies throughout the shell, not just when the upper cutoff is the primality endpoint.

**Proof.** A lost candidate has p | n or p | n+2 for some prime z<p≤w. In the first case write n=pq. Necessarily q and pq+2 avoid all primes ≤z. The second case uses n+2=pq and forms q,pq−2. In both cases the q interval has length Y=X/p, with Y ≫ √X and Y ≤ X^(3/5). Sieve the two forms only to Y^(1/20), which is below z and p. At 2 there is one excluded class and at every odd sieving prime there are exactly two: the roots are 0 and ∓2/p, distinct. The count in any squarefree intersection d is Yν(d)/d+O(ν(d)), where ν is multiplicative with ν(2)=1 and ν(ℓ)=2 at odd sieving primes. Apply the [standard dimension-two upper-bound sieve](https://terrytao.wordpress.com/wp-content/uploads/2013/11/expander-book.pdf#page=156) with level Y^(1/2) (the accumulated remainder is O(√Y log Y)); the local product is ≪ 1/log²Y. These constants are independent of p and the interval's endpoints. Sum O(X/(p log²X)) over p in (z,w]. Each dyadic bin contributes O(1/log X) to ∑1/p by Chebyshev's upper bound, and at most O(1+log(w/z)) bins are needed. At w=√(2X+2), no composite in either entry can survive. For z≤√X every prime pair in the dyadic block survives the lower sieve, proving the first bound. No claim of asymptotic equidistribution is used in this proof.

## An open pair-correlation input with an explicit error transfer

Let U(X,z) count single z-rough integers in the dyadic block. Put b(θ)=1+log((1−θ)/θ) for 2/5≤θ<1/2. For fixed θ,
```
U(X,X^θ) ~ b(θ) X/log X.
```
Indeed survivors are primes or semiprimes. For the semiprimes choose their *smaller* prime factor p. For X^θ<p≤√X, the second prime runs through (X/p,2X/p], so the prime number theorem gives X/[p log(X/p)] uniformly on this range, with relative o(1). The remaining p≤√(2X) contribute O(X/log²X) by the prime number theorem and Chebyshev. Prime partial summation turns the main reciprocal-prime sum into ∫_θ^(1/2) du/[u(1−u)]=log((1−θ)/θ), after extracting X/log X. This counts squares once.

Now consider the open, fixed-shift rough-pair independence prediction
```
R(X,X^θ) = S U(X,X^θ)^2 / X + o_θ(H).
```
It suffices on **any sequence of fixed** θ increasing to 1/2, without uniformity in θ of the conjectural little-o. For each θ first let X→∞. The proved shell bound sandwiches limsup and liminf of A/H within O(1/2−θ) of S b(θ)². Then let θ increase to 1/2. This yields A/H→S. Summing dyadic blocks gives the cumulative Hardy–Littlewood asymptotic (the tail contributes negligibly by the uniform upper sieve bound). This is a conditional reduction to a fixed-shift almost-prime correlation, not an application of a theorem on most shifts: such an average can discard shift 2, as in [Evans's almost-prime correlations](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/correlations-of-almost-primes/08F8E4E4C36F68ED6DDA373CCAF7A221). The displayed independence is a conjectural input, not asserted as known or weaker than Hardy–Littlewood.

One moving cutoff works too. For 0<η≤1, put z = √X exp(−(log X)^(1−η)). If R(X,z)=SH+O(H/log^η X), then so does A(X). For the cumulative reference floor(S∫₂^X dt/log²t), use ∫_X^(2X)dt/log²t = H + O(H/log X) and sum dyadic blocks. In the [unlabelled triangle-deficit tower](https://github.com/eliottcassidy2000/math/blob/1e2e3bf3b7b3b9ea83ad8c81896149a23b87e1da/research/dirichlet-grh-unlabelled-optimal-triangle-defect-tower.md), this gives Δ=O(N²/log^(2η)N) since Δ=|D|(|D|+1)/2 and N~4SX/log²X. In particular, stopping at √X divided by a fixed power of log X contaminates the pair count by O(H log log X/log X), without any prime-pair hypothesis. Arithmetically the missing estimate is now at the level of rough pairs, before deciding which survivors are composites.

## A structural cut, and three cross-archive reads

The four shelves are prime/prime, prime/semiprime, semiprime/prime, and semiprime/semiprime. On the last shelf the lift n=ab, n+2=cd, a≤b, c≤d is unique and gives the positive prime-entry determinant constraint det([[c,a],[b,d]])=2. This is a concrete place to bring in lattice methods. A small shell error for the *union* comes from selecting one offending factor and never needs a false independence assumption for the two semiprime hits.

- [Busch seam / quantitative Ferrers rigidity](https://github.com/eliottcassidy2000/math/blob/bd8d2f237d366d5ba1c156d0607363efeedac5d4/05-knowledge/results/chanpak_ferrers_seams_20261115/README.md): count exceptions after projecting to a monotone seam. Here the cutoff coordinate gives nested survivor sets, and each loss has an explicit prime divisor witness, though not necessarily a unique side.
- [Vieta–aliquot carrier](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/07-reflections/vieta-perfect-aliquot-carriers-s644.md): a triangular scalar has a recoverable absolute value and a separate arithmetic read. For the tournament here that scalar is the triangular number of |D|, while the sieve needs the factor witness, not determined by Δ.
- [Near-square Mondrian factor window](https://github.com/eliottcassidy2000/math/blob/5e133905d5e26b9a25f1b9c92bc2d2a1443170de/research/mondrian-unbalanced-factoring-via-fixed-near-square-aspect.md): positivity plus a shape window localizes factors of one area. On the double-semiprime shelf there are two near-balanced rectangles of areas n and n+2, coupled by the determinant, not two independent aspect tests.

## Replay (smallest-prime-factor scan, not asymptotic evidence)

For X=524288 the three cutoff columns X^(2/5), X^(.45), √X/2 give 3966, 2081, 2174 extra rough candidates over 3785 twin starts; 673, 211, 234 of those extras are double semiprimes. The scan checks both the two-factor cap on the chosen blocks and the upper factor-window endpoint for each composite.
```js
const N=2**20+2, s=new Uint32Array(N+1);
for(let p=2;p<=N;p++)if(!s[p])for(let i=p;i<=N;i+=p)if(!s[i])s[i]=p;
const out=[];
for(const k of [12,14,16,18,19]){
 const X=2**k, row={X,A:0,F:[0,0,0],both:[0,0,0]};
 const a=[X**0.4,X**0.45,Math.sqrt(X)/2]; 
 for(let n=X+1;n<=2*X;n++){
  const p=s[n],q=s[n+2],u=(p!==n),v=(q!==n+2);
  row.A+=+(!u&&!v);
  for(let j=0;j<a.length;j++)if(Math.min(p,q)>a[j]){
   row.F[j]+=+(u||v);row.both[j]+=+(u&&v);
   if(u&&p>Math.sqrt(2*X+2)||v&&q>Math.sqrt(2*X+2))throw Error("shell");
   for(const [m,f,isC] of [[n,p,u],[n+2,q,v]])if(isC&&s[m/f]!==m/f)throw Error("not semiprime");
  }
 }
 out.push(row);
}
console.log(out);
```
