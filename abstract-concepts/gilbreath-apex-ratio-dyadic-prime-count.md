# A single valuation of the palette ratio gives a prime count

The [near-dyadic ratio](https://github.com/eliottcassidy2000/math/blob/b90648492bdadb3802987f1ec709a1aaf0d872a9/research/gilbreath-apex-density-ratios-read-fermat-and-prime-mask.md) can be decoded without dividing out earlier prime contributions or factoring the large ratio. A 2-adic valuation directly gives the number of prime sites in a prefix. This also specifies exactly what is recoverable at finite binary precision.

Let P≥4 be a power of two. For 0≤a<P/4 put n=2P−4a−1 and let R_a=δ_n/δ_n^+ be the positive integer ratio of admissible palette densities. Then
```
v₂(R_a) = π(P+1) − π(P−2a).
```
Each factor of the product at this address is 4(a−j)+2 for one prime site P+1−2j with 0≤j≤a. Every factor is exactly 2 modulo 4. Thus each prime contributes exactly one unit to v₂ and no rearrangement of the odd parts can affect it. Adjacent valuation differences give the prime indicator, and differences over any two addresses give the prime count in the intervening range without inspecting individual earlier sites. The case a=0 is the Fermat bit.

## Sharp worst-case precision in the abstract mask model

Replace primality by any binary mask on M=P/4 candidate sites. Suppose every ratio R_a is supplied modulo 2^B, with B≥1. Then its valuation clipped at B is read exactly (the residue is zero precisely when the true valuation is at least B). The clipped counts recover the mask through the site of its B-th one, inclusive, or recover the whole mask if there are fewer. Once a prefix has B ones, all later residues vanish, not just their valuations. Hence no decoder using this modulus can recover a later bit uniformly across masks. For all masks of at most K ones, the exact worst-case precision for full recovery is min(M,K+1) for K≥1: the clipped counts suffice at B=K+1, or at B=M since a first saturation there can occur only at the last site; any B<min(M,K+1) permits identical early B ones followed by two different tails of allowed weight. This argument uses every ratio, including its odd part.

The density quotient must be formed before reducing it modulo a power of two. Reducing separate densities would not be the same operation: their CRT denominators may not be units. The construction is an exact prime-mask dictionary, not a computational improvement over a sieve, a claim about actual prime-run frequencies, or a restriction on the existence of further Fermat primes.
