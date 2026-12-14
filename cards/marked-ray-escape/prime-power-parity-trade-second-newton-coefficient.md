# The next Newton coefficient of a parity trade reads the unit-step center

Extend the [prime-power leading-unit theorem](https://github.com/eliottcassidy2000/math/blob/6b63f78b2902f3978b0a9717bd2c1109b62e2357/research/gilbreath_parity_trade_all_prime_power_digits_and_support_20261214.md). Work on a pure clock of odd prime order p^e with e≥2, no step zero on the clock. Let D=∏(1−X^h), Y=1−X, let p^k be the exact content, and let ρ be the first nonzero mod-p Newton degree of D/p^k, with leading coefficient U. If ρ+1<p^e, then
```
 [Y^(ρ+1)](D/p^k mod p) = −(U/2) Σ_{h:p∤h}(h−1)   in F_p.
```
Steps divisible by p can affect k, ρ, and U; **they do not enter this relative next coefficient**. In particular matching the leading unit as well as the order still does not make two parity trades equivalent at their first visible digit.

For k=0 work directly in F_p[Y]/Y^(p^e): a unit step begins hY−h(h−1)Y²/2, whereas a nonunit step has only powers of Y^(p^v), so its normalized factor has no linear term.

For k≥1 put q=p^(e−1) and φ=(p−1)q. At the primitive root write π=1−ζ. After removing its leading power π^(p^v), a nonunit step still has no linear correction modulo π²: below order p^v+2 all extra binomial terms either have coefficient divisible by p (valuation at least φ+1>p^v+1), or have degree a multiple of p^v. Also p/π^φ≡−1 modulo π². Indeed Φ_(p^e)(1−Y)=Σ_{j=0}^{p−1}(1−Y)^(jq); its constant is p, linear coefficient is −pq(p−1)/2, middle coefficients are divisible by p, and the leading coefficient is 1. The linear coefficient divided by p vanishes modulo p because e≥2. Evaluating at π and rearranging gives the claimed congruence. Thus dividing by p^k has no linear effect on the primitive normalized unit.

Transfer through the integral overlap as in the leading-unit theorem: write D/p^k=(X^q−1)V+p²W. The p² term has valuation 2φ≥p^e, and (ζ^q−1)/π^q≡−1 modulo π² by the same binomial check. Accordingly the primitive coefficients through degree ρ+1 agree with those of the clock reduction; the needed polynomial orders remain below p^e by assumption. This proves the formula. The e=1 and p=2 cases are deliberately excluded; the argument for the absent linear correction uses both conditions.

Exact replay of 475 nontruncated cases at p=3,5,7 and p^e<150 compared the coefficient with direct cyclic convolution in Z[X]/(X^(p^e)−1), division of every coefficient by p^k, and substitution X=1−Y modulo p. The signed comparison persists beyond an XOR bit, but this symbolic filter still needs a physical marked path factorization for Chan–Pak, or a corresponding actual prime-gap mechanism for Gilbreath.
