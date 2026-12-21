# Exact least Boolean degree on a specified periodic Collatz parity tape

Principia's publicly readable [finite test for parity readouts](https://www.principia-math.com/api/ws/files/4cd1d1f9eb8fdfd3a700882096546c7e#page=3) studies periodic parity expressed by a Boolean polynomial on a full multiplicative field clock and an ordinary binary clock. It excludes positive nontrivial degree-two cycles; its higher-degree result is a finite reduction, not a proof of Collatz. Here is an exact membership test for an already specified periodic word, with no search over Boolean truth tables or over larger field dimensions. The theorem does not derive a clock representation from an arbitrary orbit, and uses no conjectural automaticity statement.

## Formula

Let a specified binary word have least period 2^v m with m odd, and use CRT to write it as f(j,b), j mod m and b mod 2^v. For m>1 put r₀=ord_m(2), and choose a primitive m-th root γ in F_(2^r₀). For each u∈(Z/m)^× and clock offset c mod 2^v use the unique Fourier expansion
     
    f(j,b+c) = Σ_(0≤e<m) A_e(b) γ^(u e j).
     
Treat A_e as a field-valued Boolean function of the v binary digits of b and compute its coefficient degree by subset inversion. Zero amplitudes are omitted. The exact minimum degree over all permitted field dimensions, primitive field generators, phase offsets and linear field coordinate systems is
     
    min_(u,c) max_(e : A_e≠0) [ popcount(e(2^r₀−1)/m) + deg(A_e) ].
     
For m=1 there is only the clock term and no u; the rule is simply minimization over the binary clock phase. The zero word is the trivial zero-polynomial case.

## Proof

Since the actual parity is independent of all clock bits above v, fixing those bits costs no degree: at every admitted clock state the full field rotation still ranges over all nonzero field values. The lower v clock bits are just a cyclic shift, not an arbitrary permutation. A starting field phase multiplies the corresponding Fourier coefficients by nonzero scalars and does not alter their degrees.

At any compatible field extension F_(2^r), r=h r₀, a Fourier mode e becomes the monomial X^(e(2^r−1)/m) on the punctured field. Its exponent is the concatenation of h copies of the r₀-bit exponent, so its popcount is multiplied by h. Together with the squarefree Boolean monomials in b, the field monomials 1,X,…,X^(2^r−1) form a basis for all field-valued functions on the full product. For any d, those of popcount plus clock degree ≤d are a basis for the degree-≤d subspace: each is a product of that many Frobenius-linear or binary coordinate functions; counting them gives exactly the squarefree coordinate monomial dimension. This shows there is no cancellation trick between distinct exponents or clock monomials. Changing the value at the omitted zero field point can only add C(b)(1+X^(2^r−1)); this moves the constant coefficient but puts the removed term back at weight r, and therefore cannot lower the degree. The canonical extension at zero uses A₀(b) and is binary-valued, as the mean of the m binary values in characteristic two. Hence h=1 is optimal. Every u is available: reduction from the units modulo 2^r₀−1 to those modulo m is surjective, so the prescribed m-th root can arise from a primitive field generator. This proves both lower bound and realizability.

## Small checks and frontier

The length-24 test tape 1[t mod 8<4]·Tr_(F₄/F₂)(γ^t) has field degree 1. Even clock shifts give total degree 2, odd shifts give degree 3 by Boolean subset inversion; this is just a test word, not a Collatz orbit. Thus a phase-free claim that every recorded degree is intrinsic would fail. I also replayed the source's direct shortcut Collatz check on starts through 189 and found the same maximum, 79 steps at 171. The next proof obligation is to **derive** a bounded-degree or other proof-certifying representation from actual parity data, rather than to recognize such a representation once supplied. The exact inverse-pair and common-exit families are natural test cases for which phase information a proposed route actually retains.

Three archive links: [the C9 signed decoder audit](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/collatz_procgen_20260925_incoming_synthesis.md) shows why decoder complexity can change with the digit frame; [the divisor-phase compiler](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/01-canon/theorems/THM-4056-divisor-phase-compiler-and-duffin-schaeffer-lcm-clock.md) tells us to keep exact-denominator unit orbits rather than collapse them all into one period; [the cubic unit-distance phase boundary](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/cubic_boundary_search_20261018a.md) distinguishes a generic algebraic parametrization from the exceptional phases that actually change its boundary tests.
