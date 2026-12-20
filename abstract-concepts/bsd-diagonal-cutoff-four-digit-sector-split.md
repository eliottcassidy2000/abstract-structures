# The three-divisor cutoff splits by sector at the fourth digit

[Euclid's special-fiber computation](https://github.com/eliottcassidy2000/math/blob/4361b9233bc27d16891762fdd35a0102ccc9ab3c/research/euclid-bsd-frobenius-diagonal-no-carry-thickness.md) gives the sharp power 5 at q=5 for xz and yz orders 4 and 20 and bracket order 4. In the same ordinary model the first killing powers at precisions 5,25,125 are **5,10,10**. At precision 625 the first power is **10 in the zero chart sector and 11 in any nonzero finite chart sector** where the pencil is étale. This is a difference between genuine intrinsic ordinary quotients, not a claim about abstract kernel transfer.

Use the affine pencil w=u(z), U=u(x)−w, V=u(y)−w, F=u(x)−u(y)^5. At an étale pencil point, U,F,V are integral formal coordinates: with U,V fixed the derivative of F in w is 1−5(w+V)^4, a unit. Set Q=Z_5[[U,F,V]]/(U^4,F^4,V^20). In the chosen local branch set g=w^5−w, L=U−F−V^5. The exact Frobenius correction has the form g=L+5C with

    C = −Σ_{j=1}^4 (binomial(5,j)/5) w^(5−j) V^j.

Modulo 5, L^5 vanishes in the quotient, and L^4 does not (e.g. U³F has a nonzero coefficient). Put H=L^5/5 in Q; this is integral by the monomial basis. Assign weights 1,1,1/5 to U,F,V. Every surviving monomial has weight at most 3+3+19/5<10, so H²=0 exactly. The binomial expansion now gives

    g^5 = 5H + 25L^4 C  (mod 125),
    g^9 = L^9          (mod 25),
    g^10 = 250 H L^4 C (mod 625).

In the second identity, use g^5=L^5 mod25, L^5≡0 mod5 and g^4=L^4 mod5. In the third, square the first identity and use H²=0. The only surviving monomial of L^9 is U³F³V^15, with coefficient up to sign 9!/(3!)³=1680, of exact valuation one. Thus g^9 does not vanish mod25, g^10 does vanish mod125, and modulo 625 its divided top digit is a nonzero scalar times U³F³V^15 times the reduction of C. If the residue w₀ is nonzero, the V-linear coefficient of C is −w₀^4, so it survives. If w₀=0, set U=F=0 and use w^5−w=−V^5 mod5; it implies that w has V-order 5. Each summand of C then has V-order at least 9, too large to survive after V^15. Lastly the displayed top digit of g^10 is killed by L mod5, since U and F already have exponent 3 and V^5 hits exponent 20. Hence g^11 vanishes mod625 even in a nonzero sector. For concrete points with both types, take x=0 or x=1, y=1, on the good reduction of y²=x³−x+1 at 5; the x-pencil is étale at both, and the unit derivative permits integral lifts.

**Three archive mechanisms.** [Witt digit persistency](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/witt-clock-digit-loss-lp-persistency.md) motivates holding the first certified grades still while examining the exceptional next grade. [The Kummer sensor spectrum](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/research/gilbreath-signed-shell-kummer-sensor-spectrum.md) distinguishes a sector-specific survival from one universal threshold. [Paley wheel trace fits](https://github.com/eliottcassidy2000/math/blob/af5883368905d7d43530cb9224b5b6d4546f53dc/04-computation/experiments/paley_wheel_ladder_fit_20261014.py) suggest checking the actual multiplied coefficient instead of extrapolating from matching small-modulus values. These are comparisons, not implications for the archived problems.

A same-source ordinary multiplier audit must therefore retain the pencil sector when it tries to improve the thickened exponent. This calculation does not identify manuscript-selected arithmetic cuts or prove the endpoint embedding.

**All-precision two-sector forms.** At an étale unramified pencil the zero sector is a pure-power stencil after absorbing a unit; the nonzero sector divides both marked coordinates by Zᵖ and uses T=V/Z to obtain a binomial stencil. Both give exact arbitrary-thickness cutoff formulas; the first is a multinomial carry test, the second adds a named coefficient valuation. [Proof and exact replays](https://github.com/eliottcassidy2000/math/blob/f754fcbe32fe56dccaf79f7e81a7f40a51c43830/research/bsd-ordinary-three-divisor-two-integral-sector-normal-forms.md).
