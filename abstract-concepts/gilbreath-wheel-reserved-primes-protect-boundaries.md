# A linear modular desert can have two prescribed surviving boundary reads

The [linear empty-window construction](gilbreath-wheel-empty-windows-linear-in-cutoff.md) can retain two named surviving reads, one at each boundary. Their separation is chosen in a range comparable to z. This avoids the need to assume that a preassigned boundary distance is locally admissible at small primes.

Fix a finite palette of distinct integer offsets of an irreducible quadratic F over Q, use a wheel of primes up to z with fixed exclusions as in the empty-window theorem, and assume one fixed chosen offset e_* has a positive single-survivor constant. There exist T and H with az<=H<=2az for a fixed a>0 such that the two values F(T)+e_* and F(T+H)+e_* survive every tested prime, but no interior index T+i (0<i<H) survives with *any* offset.

## Choose both boundaries on the small wheel

Use the [uniform window rarity theorem](gilbreath-wheel-rarity-fundamental-lemma.md) at a first cutoff y=z^η for a small fixed η. For the stronger remainder of the argument we instead use a two-parameter average, which permits the first cutoff to remain z/2, as follows.

Choose an integer H comparable to a z that is divisible by the fixed product of tested primes p<=4. The two boundary forms admit a common surviving residue at every tested prime: for p<=4 they coincide and the chosen offset has a survivor, and for larger primes there are at most four forbidden residues. Choose T uniformly on the small wheel conditioned on these two boundary reads surviving.

For demand (i,e), let R_e(i,H) be the product of the two resultants (in T) of F(T+i)+e with F(T)+e_* and F(T+H)+e_*. Both are nonzero for 0<i<H: these irreducible quadratics have the same leading coefficient and different linear coefficients. They are polynomially bounded in z. At a prime p>8 not dividing R_e(i,H) (and not dividing the leading coefficient), neither boundary forbids any root of the demand. Conditioning on boundary survival only raises the rejection probability there. Hence the conditional probability of this demand surviving is bounded by a constant times (log z)^(-1) times
```
prod_(p | R_e(i,H), p>8) (1 + C/p).
```

The crucial saving is to average this factor over the interior names instead of bounding each independently. As a polynomial in i, each resultant has degree four and top coefficient a^4, where a is the leading coefficient of F: the two evaluations of the shifted quadratic at the two boundary roots each have top term a i², and the resultant carries the boundary leading factor a². Thus the product has degree eight and fixed nonzero top coefficient independent of H and the offsets. Exclude its finitely many prime divisors into the constant. Each remaining squarefree divisor D has at most 8^omega(D) roots by CRT. Expand the product and count those roots on the interval 0<i<H. Since |R_e(i,H)|<=O_F(z^8), this yields a total over i bounded by
```
H Σ_(D squarefree) (8C)^omega(D)/D²
 + Σ_(D<=O_F(z^8), squarefree) (8C)^omega(D)/D
 = O(H+(log z)^J),
```
for some fixed integer J, using an ordinary divisor-function upper bound for the second sum. This estimate is uniform in H in the stated range. Summing over the palette, some conditioned small-wheel start has O(H/log z) unresolved demands. Choosing a small enough makes that less than the reserve of splitting primes for each offset.

## Reserve primes without destroying the retained reads

For a remaining demand (i,e), assign a splitting prime p in (z/2,z] that divides neither of its boundary resultants. There are asymptotically z/(4 log z) splitting primes per offset by the fixed-discriminant prime theorem, and only O(1) of those divide its nonzero polynomially bounded resultants. Thus if c is small each unresolved demand can be assigned a distinct prime greedily. Prescribe T modulo that p by one root of the interior polynomial. The two retained boundary values survive automatically because neither resultant vanishes. At unused primes in the top half choose any residue preserving both boundaries; p>4 ensures one exists. CRT glues all these prescriptions and gives the claimed protected window.

The desert is linear even with the two named boundary reads preserved. The proof uses average resultant weights, not an independence assumption between the conditioned endpoint and interior tests. The construction is modular only.
