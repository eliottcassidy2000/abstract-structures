# Rule 90 across real comparison chambers, sevenfold tournament symmetry, and a Frobenius lift

Scope: exact statements about finite Gilbreath cones and a local linear model. None proves Gilbreath, the Chan–Pak target, or constructs an absolute shtuka.

## 1. The parity layer and marked 2-adic limits

Write D x_i = |x_(i+1)−x_i| and Sx_i = x_(i+1). Modulo 2, D = 1+S, or centered Rule 90 after the spacetime reindexing. Thus D^(2^k) = 1+S^(2^k) on the binary factor only.

Fix depth d and write F_d(x) = D^d x_0. On the real domain x_0=1, x_i>0 for i>0, F_d is piecewise affine. On each full-dimensional comparison chamber C it has an affine formula L_C. Any 2-adic cluster value along positive even tails must be one of L_C(x): pass to a subsequence with a common formula from the finite list. Formulas on real chamber boundaries agree with a neighboring formula by real continuity. Conversely, any chamber with a strict positive integral recession direction can attain L_C(x) at every 2-adic even-tail point: for a representative x^(k) modulo 2^k, add a sufficiently large even multiple of 2^k times that direction. No classification of the remaining chambers is asserted.

## 2. An anchored, constructive obstruction at every depth

This family really does have full-dimensional recession cones. Pick signs s_0=+1 and arbitrary s_i for i>0. In the recession direction choose (v_0=0), (v_{i+1}-v_i=s_i,3^{d-1-i}). Every free coordinate of v is positive by geometric dominance. Absolute first differences decrease geometrically and repeated absolute differences are obtained by (1-S) on later rows, since these rows are also strictly decreasing whenever a comparison is needed. For (y=x+2^k Mv) with M even and large these strict choices are unchanged. Therefore
```
F_d(y) = (2^k M) F_d(v) + L_s(x),
L_s(x) = sum_(i=0)^(d-1) (-1)^i binom(d-1,i) s_i (x_(i+1)-x_i).
```
In particular, if (dge2), whenever any consecutive pair among the even tail differs, two attainable 2-adic limits differ (flip just that pair's sign). There is **no continuous 2-adic extension at such a tape**, not just no rule with one global finite modulus. On this anchored domain the first unconstrained comparison is among the even tail, not at the 1 wall. The formulas are distinct as affine functions modulo (2^k) on the anchored even-tail class when (k>2+max_i v_2inom{d-1}{i}): the differences (x_{i+1}-x_i) for (ige1) can be varied independently over (2mathbf Z_2) while fixing (x_1).

There is also an explicit false-positive for *every* prescribed modulus q on every such depth with a nonconstant even tail. Choose signs making each term nonnegative; the leading term (x_1-1) is already positive. Then (L_s(x)=sum_iinom{d-1}{i}|x_{i+1}-x_i|>1). Choose the multiplier divisible by q and a power of 2 exceeding (|L_s(x)-1|); the positive gap tape y matches x mod q and its odd apex is not 1. It preserves positive increasing cumulative positions, not primality or consecutiveness. Example (x=(1,2,2,4)), the first four prime gaps: (F_3(x)=1) and the displayed family gives a 2-adic limit of 3. All longer actual prime-gap prefixes have the same nonconstant-tail witness. Modulo 2 all sheets agree, so Rule 90 remains exact. This sharpens the fixed-modulus objection: the infinite tower of unmarked residues still cannot be handed a continuous integer-fold rule on the ambient tape space. It does **not** disprove a proof using restrictions specific to the actual prime tape.

A computational replay checked 447 constructed sign choices at depths through 12 (the general proof is by the strict comparisons above).

## 3. Sevenfold symmetry: what goes into Chan–Pak

On a seven-position cycle with shift S, use (A=mathbf F_2[S]/(S^7-1)). Remove the constant summand. The two remaining cubic factors are (S^3+S+1) and (S^3+S^2+1), each giving a copy of (mathbf F_8). The one-sided Rule 90 stencil (U=1+S) equals (S^3) on the first factor and (S^5) on the second (invert S to exchange the factors). It is a rotation at different speeds on the two modes; (Smapsto S^2) is Frobenius and has order three on each. These modes are a transfer *of an observer*, not a transfer of a Hamiltonian count.

For a concrete comparison, the seven-label carousel with cyclic winning steps ({1,2,3}) and Paley with ({1,2,4}) have the same seven-position Rule 90 operator and odd path-count parity, but 25 and 27 ordered Hamilton paths starting at the marked vertex, respectively. Enumerate continuations by ((	ext{last vertex}, 	ext{visited subset})); for each legal unseen step add the previous count to the enlarged state. Free rotation multiplies the rooted counts by seven, giving 175 and 189. To carry a target (p) versus (7p) one needs the exact integer path-cover register as well as the rotation modes. See the [24-state refinement and 827 witness](https://github.com/eliottcassidy2000/math/blob/4b3bcaa17e84cc15e94138c93e502764e95f1891/research/chan-pak-sevenfold-counts-refine-eight-board-orbit.md).

## 4. An actual local convergence, not absolute descent

Over (mathbf Z_2[S]/(Phi_7(S))), the two factors lift to unramified cubic integer rings. Let (phi(S)=S^2) fix (mathbf Z_2). For the lift (u=1+S), (u^2-phi(u)=2S), of exact valuation one. At every dyadic depth (2^k), (kge1), the raw expression (u^{2^k}-(1+S^{2^k})) again has exact valuation one: modulo four only the middle binomial coefficient contributes, and its term is twice a unit. Thus doubling time never gives even one more digit in that naive stencil identity.

On each cubic factor let (omega) be the Teichmüller lift of the nonzero residue of u. Then (phi(omega)=omega^2) exactly, and (u^{2^k}equivphi^k(omega)pmod{2^{k+1}}), because (u/omegain 1+2mathcal O) and squaring raises the principal-unit precision by at least one. Along each of the three depth phases (kmod3), the raw powers converge 2-adically to the corresponding marked rotation. This is a concrete **local** passage from a discrete recursive symmetry to a continuous limit. The finite character pair and the integral lift are specified; there is no global base, modification or multi-leg descent here. Compare [Scholze's shtukas-for-Spec-Z discussion](https://www.math.uni-bonn.de/people/scholze/Rio.pdf) and [Fargues–Scholze](https://arxiv.org/abs/2102.13459).

## Archive inputs and next proof test

- [Tournament Cantor charts](https://github.com/eliottcassidy2000/math/blob/cd9c864756b4b9eab4d7d2c0bb6d3661c7c84a12/07-reflections/tournaments-at-infinity.md): the topology depends on which cylinders are declared finite observations. Use this idea for a sign-marked completion, not any classification claimed by that exploratory note.
- [Rational Pythagorean semicircle](https://github.com/eliottcassidy2000/math/blob/1bd9a0c15d0539c6c986cb9c45338745fbb5109c/05-knowledge/results/collatz_mod6_20260917_pythagorean_semicircle.md): Gaussian squaring is angle doubling in a registered chart; both legs recover what a lone squared projection forgets.
- [Lonely-runner subtorus relation lattice](https://github.com/eliottcassidy2000/math/blob/9f885041f258fa24ed4548f4466df2ca0f36c5a9/07-reflections/lrc14-subtorus-relation-lattice-codex.md): keep signed relation coefficients, not just spread. Analogously a chamber records where each binomial coefficient gets its sign, not just the width or the parity of the cone.
- [Earlier marked Pascal rail](gilbreath-half-lattice-pascal-erasures.md) and [dominant pulse decimation](gilbreath-pulse-odd-lane-decimation.md) give exact quotients under stronger height assumptions. For the prime wall, a next test is to bound the **positive even siblings** on the actual odd route using a proved order or magnitude constraint on consecutive primes. More residue digits or the sevenfold character modes alone do not supply that constraint.
