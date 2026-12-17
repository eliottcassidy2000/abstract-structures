# How rare are long locally admissible two-gap palettes?

The [full tuple-admissibility cap](https://github.com/eliottcassidy2000/math/blob/aaa8212290acd2a67c20e109059faae0dfab8c39/research/gilbreath-two-gap-palette-exact-global-admissibility-and-actual-witnesses.md) also gives an exact distribution as the hot half-gap b varies. For n≥5, let δ_n be the natural density, among all positive integers b, of odd multiples of three for which some {1,b} half-gap word of length n is admissible as a prime tuple. Then
```
δ_n = (1/2) ∏_(3≤p≤n+1, p prime) [1+max(0,min(p−1,2p−1−n)−1)]/p
    = exp(−n/2+o(n)).
```
This is a density of **palettes with admissible tuples**, not a density of actual prime runs. In particular, a palette at height n already contains every odd prime ≤floor((n+2)/2) in b, so any candidate b is at least exp(n/2+o(n)).

## Count admissible residues without placing the cold site

For an odd prime p≤n+1, the zero residue b≡0 is allowed by the local cap. If b≠0, let t=b⁻¹ mod p with least positive representative. The t=1 cap is p−2<n, so that residue never works. For t≥2 the cap is 2p−1−t, and hence the allowable representatives are exactly 2 through min(p−1,2p−1−n). These give distinct nonzero residues b. For p>n+1 the cap is automatically at least n. The admissibility theorem ensures the surviving primes can be satisfied by one common cold position: choose any position that keeps both hot runs within q−2, where q is the first odd prime not dividing b. There is room because the cap at q is at most 2q−3. The finite local events on b are independent in natural density by CRT. The factor at p=3 is 1/3 for n≥5, so the multiples-of-three restriction is already included. Oddness supplies 1/2.

## The logarithm comes from the forced primorial

Primes up to floor((n+2)/2) have only the zero residue, so their log contribution, including the factor at 2, is exactly −θ(floor((n+2)/2)), where θ(y)=∑_(p≤y) log p. This equals −n/2+o(n) by the prime number theorem.

The remaining primes change the logarithm by o(n). Fix small η>0. Above (1/2+η)n each local factor is bounded below by a positive constant depending on η, and there are O(n/log n) primes there. In the narrow interval just above (n+2)/2, use every integer as an upper bound on the number of charges: at the j-th subsequent integer the factor, if prime, is at least j/(2n) for sufficiently large n. Summing log(2n/j) up to ηn+O(1) costs O(ηn log(1/η))+O(log n), by a factorial or integral estimate. Send η to zero after n grows. Thus primes above the forced region contribute only a lower-order correction to the density exponent.

This is the palette-space counterpart of the length cutoff: rearranging the two runs cannot avoid the forced primorial. It predicts neither the frequency of a given tuple among consecutive primes nor the leading Gilbreath wall.
