# Spaced repunit-square carries freeze on prime half-gap tapes

Let M_m(h)=∑_{j=0}^{m-1}10^{jh}, h≥1 and 2≤m≤8. If a number x has an eventual decimal tail over {6,7} and its normalized bit tape has arbitrarily late zero runs of length (2m−1)h, then an eventual {6,7} tail for M_m(h)²x forces x to be eventually all 6. This does not assert the required input property for π.

## Proof

On the common tail let u_i and v_i be the input and output digits minus 6, and w_i=∑_{j=0}^{2m-2}(m−|m−1−j|)u_{i+jh}. Since M_m(h)²≡1 mod 3, subtracting 2/3 from both shifted tails yields the integer c_i=∑_{t≥0}(w_{i+t}−v_{i+t})10^{−1−t}. It lies in [0,floor(m²/9)]. The recurrence is w_i+c_{i+1}=10c_i+v_i.

The triangular coefficients have positive first-difference mass m and negative mass m. Hence |w_{i+h}−w_i|≤m. Equality with one sign cannot persist down the entire tail, because it would make w drift unboundedly along a stride-h rail. Thus |c_{i+h}−c_i|<(m+1)/9≤1, and the integer carry is constant on each lane. The zero run gives h successive zeros of w, so the recurrence with c_{i+1}≤7 forces c_i=0 on every lane. Now w_i≤1. Its central term m u_{i+(m−1)h} forces every sufficiently late bit to vanish.

For the actual sequence u_i=((p_{i+1}−p_i)/2) mod 2 (odd primes only), [Shiu's theorem](https://doi.org/10.1112/S0024610799007863) provides arbitrarily late zero runs, whereas the infinitude of primes in each odd class mod 4 ensures infinitely many flips, hence infinitely many ones. So M_m(h)² times its 6+u decimal has infinitely many outsider digits. This uses adjacency but not magnitudes and is not a Gilbreath wall certificate.

## Seven marks branch; four plus seven kill all branches

For m=7, use the 12-bit state 101011010101 and append either 011010101 or 1010101. Each word returns to the same state. The first word's windows weigh 27 seven times then 28 twice; the second's all weigh 28. Arbitrary concatenations preserve the binary literal output at carry 3. Interleaving h identical copies gives the same construction for lag h. The branching is independent of the [published five-mark non-rigidity and eight-mark rigidity examples](https://github.com/eliottcassidy2000/math/commit/193612922972cb41cec2f713c07de842b602bd8a).

For the joint claim, the four-mark carry ceiling is 1. A zero-carry lane is zero. In a carry-one lane the 7-bit windows must weigh 9/10 or 10/11 according to the next lane's carry. Use states of six bits, edges append the new bit, and retain only edges on an infinite forward walk. Repeatedly trimming vertices of zero in-degree and out-degree leaves exactly rotations of 00111 and 01011 for 9/10, and 011 for 10/11. In the 9/10 case the resulting directed components are two disjoint cycles; in the 10/11 case it is one cycle, so an eventual lane is periodic. This is a recheck by enumeration of 128 windows, not a general rigidity claim.

The seven-mark triangular stencil on lane 011 produces 32/33 (write the repunit operator as 2J+I on the 3-cycle, J=I+S+S²). No carry pair in [0,5] yields these two values. On the 5-cycle the stencil is 9J+(I+S)², with J holding the five shifts, so 00111 has range 28–31 and cannot land in a two-digit band. The other pattern 01011 gives 29/30 and requires c_i=3, c_{i+1}=1. The latter is impossible on the following lane: a zero lane requires zero carry, and all nonzero possibilities from the four-mark list have seven-mark values ≥28 and cannot use carry 1. The eventual all-6 case itself is attained at x=2/3.

A related consequence for the [signed-trinomial classification](https://github.com/eliottcassidy2000/math/commit/a3419f1bfff0dbae41fbddaef435cfb422bd73e0) is that none of its eventual periodic families can contain this actual half-gap tape: bounded zero runs or eventual all zero are the only periodic choices.

Atlas: [decimal Cantor plane](../concepts/marked-binary-matrix-halves/decimal-cantor-plane-flip-geometry.md) retains the binary address but has no arithmetic selector. Carry freezing adds such a selector for prime indices via Shiu, not for π.
Archive checks: [frieze Pfaffian](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md), [Vieta/perfect-aliquot carrier](https://github.com/eliottcassidy2000/math/blob/8f7e73b7589c84362992545318c6defb6c48db57/05-knowledge/hypotheses/HYP-2220-vieta-perfect-aliquot-carriers.md), [polyomino reflection fixed classes](https://github.com/eliottcassidy2000/math/blob/ed57e95290b44438dacbb74e83d4a4fb7e29bc05/research/weil-level-five-polyomino-chirality-and-bernoulli-hull-correction.md). Checked local certificate, not a proof of the π restriction or of Gilbreath. AI-assisted.
