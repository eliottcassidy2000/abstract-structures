# The E8 marked distance at arbitrary clocks

For the canonical 28-read [zero-graph bank](https://github.com/eliottcassidy2000/math/blob/ee6e1277a91363447c0432f24a17817bf29bdf08/research/hardy-kummer-e8-low-weight-spectrum-zero-graph.md), the marked distance at every modulus m≥2 is

    7   if 5 divides m;
    12  if 3 divides m and 5 does not;
    13  otherwise.

Here marked distance means the minimum report weight on differences whose marked input x is nonzero. The last case combines the dyadic result with the odd calculation below. Thus the minimum distance comes from an arithmetically special equality pattern, not a universal property of the underlying complete graph.

At odd m use directly v_i=2u_i+x at i≤7 and v_8=−2Σu_i−x, with u_7=0. Division by 2 is allowed, so this is a bijection between differences and tuples satisfying Σv_i=6v_7, and x=v_7. The zero edges join opposite labels. There is only one self-opposite label, 0. The zero graph is therefore one zero-label clique alongside complete bipartite components of opposite nonzero labels and possibly isolated vertices. If the zero clique has size at most five, there are at most 16 zero edges, and reaching 16 requires K_(4,4). Indeed with zero-clique size c, the remaining edges total at most floor((8−c)^2/4), and adding binom(c,2) yields this assertion.

* Seven zero labels give 21 zero edges; for a marked difference the unique nonzero label must be v_7, and the relation becomes 5v_7=0. This exists exactly when 5 divides m. Eight zero labels cannot be marked.
* In the absence of 5-torsion, six zero labels can yield at most 16 zero edges. Equality requires opposite outsiders, so their sum is zero and 6v_7=0. The alternative K_(4,4) likewise has total label sum zero. Thus distance 12 is possible only with 3-torsion; it is then realized by six zeros and (v_7,−v_7) with v_7 of order three.
* If neither 3 nor 5 divides the odd modulus, set six labels to zero and the marked and other remaining label to (x,5x), x nonzero. Neither vanishes and they are not opposite. This gives exactly 15 zero edges, hence distance 13.

For a composite clock split by CRT into its two-power and odd parts, omitting factors equal to one. At least one component of any marked difference is marked and a row is nonzero modulo m whenever one of its components is nonzero. This gives the minimum of the component distances as a lower bound. Lifting a minimizing component with all other components zero attains it. The formulas concern the integer read bank; realizing a chosen row at a Kummer prime is a separate constraint.

The mechanism retains the named vertex in the zero graph: the seven-vertex clique acts as a one-outlier seam and tests 5x=0; the next two extremal shapes test 3x=0 in the odd clock.
