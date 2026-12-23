# Factorial observability lattice

[Main proof, S210](https://github.com/eliottcassidy2000/each-problem/commit/a679d5accb7b149a02b825040c97db20a588aa7f) · [Source gate operator](https://github.com/eliottcassidy2000/math/blob/259d6b2b5f60cb1da3c860cdfd80f24469364cd7/session210/graded-spectrum-gates/PROOF.md)

A scalar recursive observation may be injective over Q yet lose irreversible arithmetic information. For Lf(x)=x²f(x)+x[f(x+1)-f(x-1)], observe (L^r f)(1) on polynomials x^e g(x²), e=1 or2. In the integral Newton basis b_j=x^e ∏_{i=1}^j(x²-i²), every read is divisible by j!(j+1)^(e-1)(2j+1)!; its first nonzero read is exactly that integer. The argument shift must cross every intermediate integer, providing j!, and the symmetric stencil provides (2j+1)!. Thus the full infinite read operator has a finite exact Smith image on bounded degree. Extra reads cannot restore a missing modular digit.

Reusable test: identify a basis whose first live row has the minimum arithmetic content over ALL later rows. This yields Smith diagonalization if the first-live indices are distinct and the diagonal factors form a divisibility chain. Merely triangular rational recovery does not suffice.

Links: S207 Tribonacci diagonal receiver (determinant4); simplex partial-jet budget (crypto-notes211); absolute-shtuka prime-local reduction/height (analogy, not equivalence). The physical subset of attainable tournament polynomials is smaller than the abstract lattice.