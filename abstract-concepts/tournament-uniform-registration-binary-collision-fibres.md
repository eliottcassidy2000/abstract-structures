# Binary fibres of all uniformly tied tournament registrations

**Object.** Keep the registrations named and, for each permutation matrix P, read the ordinary characteristic polynomial of AP. The [marked tournament construction](https://github.com/eliottcassidy2000/math/blob/5f6f99932d484d6329027a9b97b209074e57a5b4/research/tournament_tied_pfaffian_characteristic_polynomial.md) produces this read. The [trace quotient and two marked matching repair](https://github.com/eliottcassidy2000/math/blob/e543137257ac7683d270d44af58e3016faf619f1/research/tied_tournament_registration_sharp_recovery_euclid_20261214.md) identify one large fibre. Here is the full binary classification and a smaller adaptive repair away from that fibre.

## Invariant

Write A in blocks (a,b;c,D) on the unit constant line and its zero-sum complement. A registration is 1⊕Q, so trace equals a+tr(DQ). Differences of permutation matrices span the matrices that have zero row and column sums: exchanging two assigned entries gives (e_i−e_j)(e_k−e_l)^T and every such rectangle can occur. Averaging all registrations gives a, then the differences recover D. The traces of squares are a²+tr((DQ)²)+2bQc, so the second coefficient recovers cb by the same span. Conversely, the block determinant shows that the polynomial only depends on (a,D,cb): subtracting (λ−a)det(λI−DQ) leaves −bQ adj(λI−DQ)c. Thus the first two coefficients of the labeled bank already determine the whole bank.

## Classification of different binary boards with the same invariant

Let B−A have entries r_i+s_j. The trace fixes its average to zero. Differences of the r_i, and separately of the s_j, are integers.

1. **Only one potential varies.** The difference is constant along each row, or along each column. In the first case the only permitted changes swap some full-one and full-zero rows, keeping their total numbers; equality of cb forces b=0, i.e. equal column sums. Transpose for columns. These conditions are also sufficient.
2. **Both potentials vary.** Their widths add to the width of the difference, which is at most 2. Both widths must be 1. Write I_0,I_1 and J_0,J_1 for low/high potential levels on the two shores. The difference is −1 on I_0×J_0, +1 on I_1×J_1, and zero on both cross blocks. Equal total mass implies |I_1|+|J_1|=n, so the free cross blocks I_1×J_0 and I_0×J_1 are square. Equality of the outer products forces A's centered row means to be proportional to the row potential and its centered column means to the column potential: expand (c+R)(b+S)−cb=0 and project off R on the left or S on the right. Hence each free square is regular in both its rows and columns.

Conversely put p=|I_1|, q=|I_0|=n−p, and take the two free squares to have degrees u,v. In A the row-mean gap high minus low is α=(u−v−p)/n. Its column-mean gap is β=(v−u−q)/n. Thus α+β=−1. Switching the two constant blocks increases both gaps by 1, and (α+1)(β+1)=αβ. This proves sufficiency, including the zero cases.

## Multiplicity, census and repair

If cb≠0, any distinct mate must be of type 2. Its row partition is fixed by the two levels of A's row means. For a fixed ordering of those levels there are only the two possible signs of a width-one change, and at most one can keep an already nonzero gap in [−1,1]. This fixes the row change; equality of the nonzero outer product then fixes the column change. The entire fibre has at most two boards. A single adaptively selected cell distinguishes them; for any preselected full matching there is a collision with both free squares covering that matching (relabel the shores in the displayed block form). The example with two 2×2 identity free blocks has nonzero cb.

If cb=0 and the two potentials vary, αβ=0 forces either (u,v)=(p,0) or (0,q). These are precisely a full-row board versus a full-column board. That fibre has 2·binom(n,k) boards for 0<k<n. Outside these constant-row/column fibres, a board with equal column sums can only rearrange its full-zero and full-one rows; if their counts are z,o, the fibre size is binom(z+o,o), leaving all mixed rows fixed. Transpose for equal row sums. A board with both margins constant has no distinct mates.

Let R(m) count all labeled square binary matrices of order m with constant row and column sums. The exact number of nonzero-cb two-board fibres is
[
\tfrac12\sum_{p=1}^{n-1}\binom np^2\big(R(p)R(n-p)-2\big).
]
Choose the row and column sets and the two regular free blocks. The two excluded fillings are the full-row/column cases, and switching counts each remaining pair twice. Exhausting the integer invariant for n=2,3,4 gives respectively 4,54,668 nonzero-cb pairs, with 0,306,60720 nonzero-cb singletons. The zero-channel fibre counts by size at n=4 are 3116 of size 1, 168 of size 2, 2 of size 8 and 1 of size 12.

In a uniform random binary board the ambiguity probability tends to zero. For the nonzero sector use R(m)≤2^(m²): its ambiguous fraction is at most 2∑_{1≤p≤n/2}(n²·2^(−n))^p. For the zero sector, row sums are independent binomial variables (and so separately are column sums); the union bound is twice the maximal binomial atom to the power n−1. Thus worst-case non-injectivity and typical recovery coexist.

**Lost mark and cheapest falsifier.** The orbit records the product of row and column couplings, not those couplings separately. A marked bit in either changed constant block breaks each nonzero fibre. This is a finite binary reconstruction theorem; it does not supply semilinear gauges or a global absolute shtuka.
