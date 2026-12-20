# Gilbreath's endpoint-conditioned two-read test: three lags and a parity-cycle obstruction

## Exact reduction on every odd tape

For odd input list p, put s_i = +1 when p_i is 1 mod 4, and −1 otherwise. Write P_j = product of s_i for i<j. An n-gap window starting at index j, n a power of two, has apex parity given by s_j s_(j+n). With those endpoint signs known, the penultimate parity can be read as the single sign D_j = P_(j+1) P_(j+n), the product over the open interval: the order n−1 binomial mask on residue colors is all ones by Lucas, and known endpoints remove two terms. This builds on [the endpoint-conditioned target](https://github.com/eliottcassidy2000/math/blob/311bdb19ed2dde8e5cf9eb5f3530b14c8df18bd9/research/lagrange-gilbreath-terminal-prime-parity-endpoint-conditioned.md) and [the named pivot pools](https://github.com/eliottcassidy2000/math/blob/b6265dfa9c2c214e3c67f6908fc8819739f0731f/research/gilbreath-terminal-parity-pooling-with-endpoint-seam.md).

On a consecutive range of starts J, let C(d;J) = sum over j in J of P_j P_(j+d); write J+1 for the shifted range. For endpoint signs a,b in {−1,+1}, let N_ab be the number of starts with those signs. Then four times the (unnormalized) sum of D_j on that slice is exactly
```text
C(n−1; J+1) + a C(n; J) + b C(n; J+1) + ab C(n+1; J).
```
Expand the two endpoint indicators as (1+a s_j)(1+b s_(j+n))/4; each extra sign moves one product index by one. The two lag-n sums differ in at most two unit terms. Thus the two-read question reduces to **three** lags of a single cumulative sign process with a precise boundary adjustment. Divide the displayed expression by 8 N_ab and take absolute value for the conditional TV from the fair-bit target. Same statistic, now a two-point function of the cumulative signs, not a two-point function of the original prime colors.

On every window in the odd primes below 30 million, for dyadic n=8 through 524,288, both computations agree exactly. The largest observed TV across those lengths and four endpoint phases is about 0.002159 (n=64). At n=524,288 the four window counts, in phase order (++,+−,−+,−−), are (333709,332883,333033,333945), and their signed sums of D_j are (−91,339,339,−1171). These windows overlap; no independent sampling, rate, or prime asymptotic is claimed.

## An exact stationary obstruction

Take one uniformly random word of length M=n−1 with even parity and repeat it periodically. The law is stationary because the uniform even-parity word is invariant under cyclic shifts. Any collection of at most n−2 distinct sites modulo M has exactly the fair independent law: unseen sites admit equally many completions for every assignment. Yet every n-gap window's open interval uses a whole period, so D_j=+1 identically. Both endpoint signs together remain fair, since their separation is n≡1 modulo M. Even conditional on both endpoint signs, any n−4 remaining distinct, unfixed residue classes are exactly independent, but the two-read slice is still distance 1/2 from fair.

More generally for 2≤k≤n/2 and n≥8, the conditional k-bit bank is uniform on the slice with **two** fixed bits (apex and penultimate), hence is still TV 1/2 from the one-fixed-bit iid target. To see this, use the orientation taking residue index 0 as the right endpoint. Nonapex masks on indices 0,…,n−1 repeat with period B=the least power of two at least k, as follows from Lucas. After identifying positions modulo M and conditioning on endpoint classes 0 and 1, the unfixed classes are 2,…,n−2 and have only one parity relation. A linear combination annihilating their variations must be constant on this entire interval. Since it covers a full period B, the repeated mask is globally constant. The all-one mask is the penultimate read and the all-zero mask is the zero combination: the distinct masks have distinct highest-degree monomials. This proves that exactly one nonapex linear condition survives. This synthetic construction is a falsifier for low-order-marginal explanations, not a prime sequence, a counterexample to Gilbreath, or a substitute for an actual-prime estimate.

## Historical shelf

- [Tournament five-cycle incidences](https://github.com/eliottcassidy2000/math/blob/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81/05-knowledge/results/five_cycle_3design_s24e.out): at p=7 cyclic and transitive triples have the same 5-cycle load; at p=11 the two loads differ although the weighted incidence count still matches. Here the pooled count likewise does not replace the named endpoint slices.
- [LRC14 affine chords](https://github.com/eliottcassidy2000/math/blob/9cd39f5fca4b9b53888858298b33512ece540374/07-reflections/lrc14-marginal-spectra-affine-chords-and-simultaneous-geometry-codex-20260725.md): the independently optimized pair bounds fail to track a common multiplicative ladder. Here all three lags must be measured on one cumulative sign tape, not on separately paired phase marginals.
- [Leech Fricke point catalogue](https://github.com/eliottcassidy2000/math/blob/2376b884fe9eb4e8c6adb5f6b75451cc887ec0bd/05-knowledge/hypotheses/HYP-9368-genus-zero-inner-automorphisms-of-the-leech-voa-deep-holes-and-fricke-points.md): the archive distinguishes an order-four orbit invariant observed in a sample from full classification. Here a sampled TV bound tests the desired estimate but does not identify a general law.

## Replay

```javascript
console.log((function () {
const bound=30000000, sieve=new Uint8Array(bound), signs=[];
for(let i=2;i<bound;i++)if(!sieve[i]){if(i>2)signs.push(i%4===1?1:-1);if(i*i<bound)for(let j=i*i;j<bound;j+=i)sieve[j]=1;}
const P=new Int8Array(signs.length+1);P[0]=1;for(let i=0;i<signs.length;i++)P[i+1]=P[i]*signs[i];
const rows=[];
for(let n=8;n<=524288;n*=2){
 const N=signs.length-n, T=[0,0,0,0], counts=[0,0,0,0], ds=[0,0,0,0], shifted=[0,0,0,0]; 
 for(let j=0;j<N;j++){
  const a=signs[j], b=signs[j+n], D=P[j+1]*P[j+n], v=2*(a<0)+(b<0);
  counts[v]++;ds[v]+=D;T[0]+=D;T[1]+=a*D;T[2]+=b*D;T[3]+=a*b*D;
  shifted[0]+=P[j+1]*P[j+n];shifted[1]+=P[j]*P[j+n];shifted[2]+=P[j+1]*P[j+n+1];shifted[3]+=P[j]*P[j+n+1];
 }
 if(T.some((v,i)=>v!==shifted[i]))throw Error(n);
 for(let v=0;v<4;v++){const a=v&2?-1:1,b=v&1?-1:1;if(4*ds[v]!==T[0]+a*T[1]+b*T[2]+a*b*T[3])throw Error(n);}
 rows.push({n,N,T,counts,ds,tv:Math.max(...ds.map((d,i)=>Math.abs(d)/(2*counts[i])))});
}
return rows;
})());
```
