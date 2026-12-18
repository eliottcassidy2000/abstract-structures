# Rational dark poles meeting every phase of a three-periodic clock

The [mixed-phase compression](https://github.com/eliottcassidy2000/math/blob/62e48b632317004453aa213d0bed2028979b681b/research/cauchy-tournament-clock-mixed-phase-dark-pole-compression.md) decides darkness for specified marks. The following classifies which **rational** poles can persist when all three phases carry zeros and at least one phase repeats. Include the two endpoints when discussing marked zeros.

Write x_(j+1)=c_j x_j−x_(j−1), where c_j=(d−λ m_j)/τ and the positive masses m_j are three-periodic. Assume d,τ,m_j and λ are rational, τ>0, d≥2τ and λ>0. Normalize x_0=0,x_1=1.

**Exact all-phase condition.** Up to rotating the three phases, the coefficients must be **(0,0,s) with s∈{0,1,−1}**. Conversely each of those profiles gives a periodically repeating nodal pattern containing every phase, with the left endpoint at phase zero. For a specified finite list, the marks still have to lie in that pattern. In particular three distinct masses preclude a rational hidden value under these mark hypotheses. Two equal masses m require λ=d/m and a third mass m(1∓τ/d) if distinct.

## General rational return bound, for any period p

Let M be the rational unimodular monodromy. Two zeros in the same phase give a return of the corresponding Dirichlet line after some positive power. After conjugating by the transfer to that phase this says the initial line has finite projective orbit. If M itself fixes the line, the return exponent is one. Otherwise, Cayley–Hamilton expresses every M^k as a linear combination of I and M, and a power preserving the line must therefore be scalar. The eigenvalues then have root-of-unity ratio and determinant one, so they are roots of unity. The rational trace is an algebraic integer in [−2,2], hence 0, ±1 or ±2. Trace ±2 allows no nontrivial finite projective order (a non-scalar Jordan part never disappears). Trace zero gives order two, and trace ±1 gives order three. The whole nodal set repeats modulo p, 2p or 3p respectively. In a least such nodal period there is at most one zero per phase: two would give a smaller return of the same line, conjugated back to the initial phase.

## Three phases

Adjacent zeros are impossible because they force the entire solution to vanish. Order one cannot fit three nonadjacent zeros in three sites. Order two requires three zeros in six sites, equally spaced by two. The coefficient at the middle of every length-two gap must vanish; the three midpoints visit every phase, so all c_j=0.

At order three there must be three zeros in nine sites. Their cyclic gaps are at least two, and none is a multiple of three because the endpoint phases are distinct. The only possible gap multiset is (2,2,5). The two length-two gap midpoints occupy different phases, forcing their coefficients to vanish. The trace for three steps is c_0 c_1 c_2−c_0−c_1−c_2, so the remaining c_j is ±1. For sufficiency, start at the first site of the two successive length-two gaps, so the zero coefficients are at the two gap midpoints. Then positions 0,2,4 are zeros, one in each phase, and the three-period transfer has projective order three. Any cyclic rotation gives the same conclusion: one of those repeating zeros lies in the physical phase zero, and shifting by a multiple of three aligns it with the boundary. For s=0 the recurrence alternates zeros every two sites.

Replay on all 2,197 triples from {−3,−5/2,…,3}, using integer numerators y_j=2^(j−1)x_j:
```js
for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)for(let c=-6;c<=6;c++){
 const C=[a,b,c].map(BigInt),count=[1,0,0];let x=0n,y=1n;
 for(let j=1;j<30;j++){[x,y]=[y,C[j%3]*y-4n*x];if(y===0n)count[(j+1)%3]++;}
 const ok=count.every(k=>k>0)&&count.some(k=>k>1),S=[a,b,c].sort((x,y)=>Math.abs(x)-Math.abs(y));
 if(ok!==(S[0]===0&&S[1]===0&&[0,2].includes(Math.abs(S[2]))))throw [a,b,c,count];
}
```

## Three archive translations

- [The signed 144 Pell rail](https://github.com/eliottcassidy2000/math/blob/3b4fb21f6583bc5e8b6de895555f10c8f6b79d0f/research/littlewood-collatz-pell-frieze-144-and-1440-signed-marks.md) uses a nontrivial cube root of unity to distinguish legitimate signed exits; here rational traces admit only the two nontrivial projective orders.
- [The Fermat/Bott square-offset test](https://github.com/eliottcassidy2000/abstract-structures/blob/9cbb277e899eed129622e8d6d13dd3e5af08b81d/concepts/fermat-bott-clock/offset-larger-sieve-marked-octal-rails.md) retains genuinely different sign and phase registers before gluing. The projective order is global but the location of the zero coefficients is a necessary local check.
- [The K4 boundary test for named Steiner reserves](https://github.com/eliottcassidy2000/abstract-structures/blob/0cffd1568f1cfec721bef6f4f74b26b2f47240aa/abstract-concepts/named-port-boundary-shared-displacement-and-k4.md) extracts a discrete pattern from shared small-boundary constraints. Here the analog is the forced (2,2,5) cyclic gap inventory, stronger than counting zeros alone.

This does not restrict irrational hidden poles, clocks without a repeated phase, or any arithmetic shtuka conjecture.
