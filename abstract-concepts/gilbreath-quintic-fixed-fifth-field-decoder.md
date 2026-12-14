# One fixed extension degree for the quintic wheel: five is sharp

The [exact Bring wheel](gilbreath-quintic-elliptic-trace.md) and [Gauss's degree chosen by rational 3-torsion](https://github.com/eliottcassidy2000/math/blob/e4e195c56859c4527db5cc4fba06c4ea000c2ce1/research/gauss_gilbreath_quintic_one_field_trace_by_torsion_20261214.md) separate two problems: select the smallest extension at a given prime, or use the same extension degree at every prime. This note gives the smallest universal degree in the unmarked trace-candidate model; it is not a statement about enumeration time, and it does not require rational 3-torsion for its upper bound.

For p>5 let a be an integer in the Hasse interval, and put
```
T_d = alpha^d + beta^d, alpha+beta=a, alpha beta=p;
U_d = 30 W(p^d)−11p^d+4+24[p^d=1 mod 5] = T_d+15[T_d even].
```
The wheel identity for F_(p^d) comes from the same branch calculation and the [critical cubic/2-torsion identification](https://github.com/eliottcassidy2000/math/commit/cd07650a2fa5cded4b0a2be15a6e549b803f220e).

**Step 1: separate the hidden 15 using just mod 25.** Let f_5(x)=x^5−5px³+5p²x. Then U_5≡f_5(a)≡a mod 5. Moreover f_5(x+5t)≡f_5(x) mod 25 for integers x,t, by the binomial theorem (or f'_5 divisible by 5). For any lift a0 of U_5 mod 5, the difference U_5−f_5(a0) is therefore either 0 or 15 mod 25 and selects the correction uniquely. Subtract it in the integers to recover T_5. This step resolves the very parity that the unmarked output hides at base degree.

**Step 2: invert the fifth trace uniformly.** If another candidate b gives T_5, the two multisets of fifth powers of roots are equal: they solve the same quadratic with constant p^5. Choosing roots to match gives alpha/gamma a fifth root of unity. But the compositum of the two quadratic root fields over Q has Galois group of exponent dividing two. It cannot contain Q(zeta_5), whose Galois group is cyclic of order four. Thus alpha=gamma, and the base traces coincide. Search the short Hasse interval or use any exact polynomial root method. In particular, an exact unmarked F_(p^5) count alone recovers the signed trace for every p>5 without splitting p into congruence cases.

**Lower bound for a fixed degree (an information statement).** Even granting a≡p+1 mod 3 and the forced even trace when (−2/p)=−1, literal candidate ambiguities remain at all smaller fixed degrees:
- d=1, p=73: a=−10 and a=5 give U_1=5.
- d=2 and 4, p=17: a=−6 and a=6 give the same trace at either even degree, hence the same wheel read.
- d=3, p=19: a=−7 and a=−1 both give T_3=56 and U_3=71. This is one instance of the [Eisenstein-norm alias](https://github.com/eliottcassidy2000/abstract-structures/commit/7d769fa4852875a306ed6a6c8e7ebf617d9996b2).

All pairs satisfy Hasse, the stated torsion congruence and quadratic-character parity restriction. They certify a lower bound in that data model, not that both traces can occur at the same prime for the fixed Bring quotient. The formula plus mod-25 decoder was replayed on 87,625 Hasse-admissible traces for primes 7≤p<4000; no use of the rational 3-torsion restriction was needed for that check. The optimized prime-dependent decoder and the single Z/p²Z decoder remain smaller reads when those domains are permitted.

## Complete collision relation for exact extension traces

[The degree-d trace has the same aliases as degree gcd(d,12)](https://github.com/eliottcassidy2000/math/blob/822db8ab6f06ca4f1069bd93485baaad787e8212/research/gilbreath_extension_trace_collision_gcd_twelve_20261214.md). Distinct candidates with equal extension trace must live in the same imaginary quadratic field, not merely in its biquadratic compositum with another field. Otherwise conjugating only one root forces its trace to vanish, and the reverse conjugation forces the other to vanish too. Within a single field only roots of unity of orders 1,2,3,4,6 are available. Joint reads retain the gcd of their exponents. The mod-25 parity trick extends the unmarked decoder to every multiple of 5 coprime to 6; degrees even or divisible by 3 retain explicit aliases.
