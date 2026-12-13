# The exact multi-wheel height threshold splits the two contrasts

Input: [the eighth-wedge color](https://github.com/eliottcassidy2000/math/commit/89d11ea3adf2f590a4b242b8934a68ac0c0694eb) and [four-color seam contacts](gilbreath-disjoint-cones-forced-merger.md). Consider a strip a,b,c in [0,H] and its two contrasts U=a−c, V=a+c−2b. The two-step apex is min(|U|,|V|). For each odd prime q, a sign-free modular read tests whether U(U−1)(U+1)V(V−1)(V+1) is zero mod q. Orange can alias as binary on all the wheels only by sending each prime to at least one of those two contrasts.

For a finite set P of odd primes, put
```
m_e(S) = smallest integer u≥2 of parity e
         such that u≡0,1,or −1 (mod q) for every q in S.
```
The smallest cap admitting an orange alias is **exactly**
```
min over e and S⊆P:
 max( m_e(S), (m_e(S)+m_e(P\S))/2 ).
```
This is a two-rail CRT partition, not a product-of-primes sufficient bound.

Proof: an orange alias gives u=|U|,v=|V|≥2 of the same parity. Assign each prime to a contrast it annihilates (ties may go either way). A pair (u,v) of that parity is physically realizable at cap H iff H≥max(u,(u+v)/2). Necessity follows from u≤H and u+v=|a−c|+|a+c−2b|≤2H. For sufficiency take c=0,a=u when v≤u, with b=(u−v)/2. When v≥u take b=0,c=(v−u)/2,a=(u+v)/2. Thus the least cap is monotone in both u,v, so the individual minimal CRT representatives minimize it once the partition and parity are fixed. The modulus product is odd, hence every admissible CRT class has representatives of either parity; the formula is finite and constructive.

For wheels {5,7,11}, the exact first alias is at cap 8: (u,v)=(6,10), realized by (a,b,c)=(8,0,2). For {5,7,11,13} it is at cap 9: (u,v)=(6,12), realized by (9,0,3). These minima can be checked over same-parity pairs with u≤H, u+v≤2H; bound H by the displayed witness before enumerating. Thus seemingly similar wheel banks differ by the legal split of annihilation across the contacts, not just the size of their combined modulus. This handles the local two-step certificate at bounded input height only.
