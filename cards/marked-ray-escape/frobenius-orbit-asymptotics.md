# A random projective bank almost never survives quadratic Frobenius

Use the [even-field coset cycle index](https://github.com/eliottcassidy2000/math/blob/2ba6d94d72545e1d4222637582a27f5e9e432984/research/pgl2_quadratic_frobenius_coset_exact_even_field_cycle_index_20261214.md), which extends the [exact F16 orbit census](frobenius-orbit-census.md). Let q grow through powers of two. On the projective line of n=q²+1 points over F_(q²), choose uniformly among projective equivalence classes of subsets. The fraction fixed by quadratic Frobenius is

    (1+o(1)) q(q²+1) · 2^(-(q²−q)/2).

If instead the choice is uniform among projective classes of size floor(n/2), the fraction is

    (1+o(1)) q(q²+1)/sqrt(2) · 2^(-(q²−q)/2).

This compares *classes*, not subsets sampled before taking the projective quotient. In either experiment the involution exchanges almost all classes in pairs. This is about quadratic Frobenius; it does not claim that general power comparisons with a prescribed phase count behave this way.

## Why only pure Frobenius contributes at leading order

The identity contributes 2^n/|G| to the ordinary total orbit count for G=PGL₂(F_(q²)). Any other projectivity has at most two fixed sites, so its number of cycles is at most floor((n+2)/2). The nonidentity total is at most 2^floor((n+2)/2), negligible next to the identity term. The same bound works for any coefficient of the ordinary fixed-subset polynomial, and the identity's middle coefficient is asymptotic to 2^n sqrt(2/(πn))/|G|.

The pure Frobenius class in the twisted coset contributes 2^(A+B)/|PGL₂(F_q)| to the number of fixed projective classes, with A=q+1 singleton cycles and B=(q²−q)/2 two-cycles. The translated class has 1+q²/4 cycles. The two torus families have d≥3 and at most 2+(q+1)/3+(q²−q)/6 cycles. Therefore their total and any of their coefficients are at most 2^(q²/4+O(q)), negligible even next to the central coefficient from pure Frobenius. The ratio of the group orders is q(q²+1), and n−A−B=B, yielding the first formula.

## The middle coefficient and its extra factor

Normalize the pure class polynomial (1+t)^A(1+t²)^B by 2^(A+B). Its coefficient at k=floor(n/2) is P(X+2Y=k) for independent fair binomials X with A trials and Y with B trials. On |X−A/2|≤sqrt(A) log q, whenever the parity of X matches k, the required Y is within O(sqrt(q) log q) of B/2. Stirling gives P(Y=(k−X)/2)=(1+o(1))sqrt(2/(πB)) uniformly there, since the squared deviation divided by B tends to zero. Outside that window the maximum Y point mass is O(B^(-1/2)) and the X probability tends to zero. The parity match has probability exactly 1/2, so the pure class probability is (1+o(1))/sqrt(2π B). Dividing by the ordinary identity's normalized middle coefficient sqrt(2/(πn)) gives sqrt(n)/(2 sqrt(B))→1/sqrt(2).

The comparable arithmetic is the one in the [marked pair versus scalar census](README.md): taking the ordinary and twisted averages before comparing is essential. Here the leading asymptotic is proved by the gap in site-orbit counts, not by extrapolating the F16 exception.
