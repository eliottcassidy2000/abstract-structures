# Full-width mod-sixteen Gilbreath pooling: the cyclotomic veto

For dyadic depth N≥4 and k≥N adjacent bulk apices, with known seed term, the sharp independent-row budget modulo 16 is
```
Nk+(N²−7)/3.
```
At k=N=64 this is **5,459** exact interval reports. The count concerns a residue read, not a height cap or an upper bound at the prime wall. It extends the [mod-eight sharp count](https://github.com/eliottcassidy2000/math/blob/7eb482b70bf2a797d57f3e3da2218e991cff45d1/research/gilbreath-joint-apex-mod-eight-exact-full-width-count.md) and the [mod-four count](https://github.com/eliottcassidy2000/math/blob/d08967c3930c93bc40c44dd971a0b4e528335de4/research/gilbreath-joint-apex-exact-dyadic-period-pooling-law.md).

## Cyclic reduction and the exact packet sizes

Let P be the least power of two at least n, and G_n(X)=(1−X)(1+X)^(n−1), the overlap prefix charge polynomial. Reduction modulo two gives period P for each Boolean component indicator. Since k≥P, its balance is then precisely cyclic annihilation by G_n modulo **8**; an apex modulo 16 needs overlap precision 8. One tree per balanced component gives the optimum, and any disconnected charged component is a shift witness on the all-zero transcript. This uses independent row oracle variables.

For n<P all balanced components have even weight: the mod-two equation implies the all-ones sum over the P cyclic residues is zero by multiplication by (1+X)^(P−1−n). Suppose a pair is balanced, with cyclic separation d. Then G_n(1+X^d) vanishes modulo (8,X^P−1). For d≠P/2 evaluate at a primitive P-th root ζ in a dyadic extension. With v₂(2)=1, the three factors 1−ζ, 1+ζ, and 1+ζ^d have valuations 2/P, 2/P, and 2·2^v₂(d)/P, respectively. Indeed the last root has order at least four; the norm of 1 minus a primitive dyadic root is 2, and its conjugate factors have equal valuations. Thus
```
v₂(G_n(ζ)(1+ζ^d)) = 2(n+2^v₂(d))/P < 3
```
since 2^v₂(d)≤P/4. Hence no non-antipodal pair is balanced.

For the antipode write q=P/2 and Y=1+X in the quotient X^q=1. Balance of (1+X^q)G_n is exactly G_n=0 in this smaller cycle, since multiplying by 1+X^q repeats the folded coefficient row. For q≥4, Y^q=2Y^(q/2) modulo four (binomial coefficients have 2-adic valuation one only at the middle, besides the endpoints). Squaring and using q-periodicity gives Y^(2q)=0 modulo eight. At n=2q−1,
```
G_(2q−1)=2Y^(2q−2)−Y^(2q−1)=−Y^(2q−1) mod 8,
```
since Y^(2q−2)=0 modulo four. Its constant coefficient is −(1+binom(2q−1,q)), nonzero modulo eight: in ∏_(i=1)^(q−1)(1+q/i), the only factors not congruent to 1 mod eight are 3 at i=q/2 and 5 at each of q/4 and 3q/4. The product is 3. It follows by multiplying by Y that every n<2q fails the antipodal test in this band. At n=2q, G_(2q)=2Y^(2q−1)−Y^(2q)=0 modulo eight, so antipodal pairs work exactly at the band endpoint.

For P/2<n<P with P≥8, a coset of period P/4 works: in that cycle Y^(P/2)=0 modulo eight by the same squaring identity. Thus every component needs ≥4 residues and equal four-site cosets attain it. At n=P≥8 the pair partition works, and no singleton works (it already fails at overlap modulus four). The initial four rows have component counts 1,2,2,2, directly. Therefore the dyadic band Q+1,…,2Q, Q≥4, contributes Q(Q+1)/2 components. Summing gives N²/6+N/2+7/3 components against Nk+N(N+1)/2 prefix sites. Exact cyclic coefficient replay checked the profile at every dyadic N from 4 through 512 (1,004 row checks).

## Archive and scope

- [Unit-norm rotations and the cyclotomic floor](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/the-unit-norm-group-the-rotation-rank-and-the-cyclotomic-floor-s699.md): a named primitive character can distinguish things an aggregate misses. Here its normalized dyadic valuation is the exact veto; the archive's rotation-rank conjecture is not used.
- [Tucker/Ky-Fan lonely-runner parity](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/kyfan-tucker-ham-sandwich-the-even-parity-of-LRC-opus-20260629.md): the archive pairs antipodal witnesses. Our even-cardinality condition permits such pairs but does not ensure they survive a higher digit; most Pascal rows force four-site components.
- [Corrected Platonic tournament archive](https://github.com/eliottcassidy2000/math/blob/4253f06c096e81ad5e33c0bc68868080498e4fc5/07-reflections/the-five-platonic-tournaments.md): its valid line-graph construction keeps tetrahedron edges marked rather than relying on cardinality. Likewise “four sites” here means one specifically arranged congruence coset, not every quartet.

A residue of 1 modulo 16 still does not prove the actual apex is 1. The missing prime-2 estimate remains an integer bound, or a direct argument excluding critical wall failure.
