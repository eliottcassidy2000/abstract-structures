# Odd extensions transport the four-anchor parity question exactly

The [Paley four-face census](https://github.com/eliottcassidy2000/abstract-structures/blob/3c277d255fee5b4cc0589be6058f2e3d4f944875/abstract-concepts/elliptic-paley-four-value-fiber-and-prime-power.md) asks if equal face signatures force quartic traces to agree modulo 32. Passing from a field to an odd-degree extension neither improves nor weakens that congruence, **to any power of two**. Even degrees improve it by an exact amount. This gives a transfer rule, not a proof of the original base-field conjecture.

For odd q≡3 mod 4, let a,b be the traces of two split four-branch covers over F_q and a_n,b_n their traces over F_(q^n). Both a,b are multiples of four because full rational two-torsion gives four dividing q+1−a and q+1−b. For n=d·2^s with d odd,
```
s=0:  ν₂(a_n−b_n) = ν₂(a−b).
s≥1:  ν₂(a_n−b_n) = ν₂(a−b)+ν₂(a+b)+2(s−1).
```
Use ν₂(0)=∞. For example the Paley(103) traces −20 and +12 differ at valuation five on *every* odd extension, at valuation eight on twice an odd degree, and at valuation ten on four times an odd degree. The Paley(79) sign-twist pair agrees exactly on even extensions.

## Proof

Use the integral trace polynomials D_0=2, D_1=X, D_(n+1)=X D_n−q D_(n−1). The parity of D_n as a polynomial matches n. For odd n its linear coefficient is odd: the recurrence for derivatives at zero reduces mod 2 to multiplication by q on the previous odd index, since every D_(2j)(0)=2(−q)^j is even. At even inputs u,v the quotient (D_n(u)−D_n(v))/(u−v) is therefore odd, with the polynomial divided difference interpretation when u=v. For odd d apply this to (a,b) and (a,−b) to get both the difference and sum valuations unchanged. Also D_d(a),D_d(b) are still multiples of four.

Now D_(2j)(a)=D_j(a)^2−2q^j, and subtracting the analogous identity for b gives the first doubling valuation as the sum of the odd-degree difference and sum valuations. After the first doubling, the two traces are congruent to each other modulo 8 and both equal either 2 or 6 modulo 8: a multiple of four squares to zero modulo 8, and twice an odd power of q has that form. The next doubling preserves the property: a trace congruent to 2 or 6 has square 4 modulo 8, and q^j≡1 mod 8 for even j. Thus at every later doubling the sum has valuation exactly two, giving the formula.

Equal labeled faces remain equal under odd extension by the same trace recurrence and by preservation of the signs of the base-field arcs (see [the Paley(79) replay](https://github.com/eliottcassidy2000/abstract-structures/blob/fd7ed33c3e6d0e0fec7d90e18262b580c5ff299a/abstract-concepts/elliptic-paley-trace-defect-all-odd-extensions.md)). Hence every base-field counterexample to the mod-32 claim would propagate to infinitely many odd-degree fields with those same named anchors. Checking lifted base anchors at higher odd degrees does not add evidence for a further bit; genuinely new anchor configurations can.
