# Complementary squares strengthen the uniform primitive four-cycle count

Combine [Hadamard's all-width rectangle ensemble](https://github.com/eliottcassidy2000/math/blob/195a4e0dd98aa9e03e351c6a2d8af55ed1647224/research/twin-chowla-squarefree-four-cycle-uniform-rectangle-ensemble.md) with the [large-square complement](https://github.com/eliottcassidy2000/math/blob/63b10ecec48548481926665d5c3088f2abd57dc3/research/twin-chowla-cubic-gate-square-complement-four-fifths.md). Fix an odd named root q=q₀q₂, let s≍q₀+q₂ and m=min(q₀,q₂). For fixed positive slack η, the same ensemble gives
```
 ≫_ε,η X/[q^(1+ε) (q₀+q₂)^2]
```
distinct squarefree-gated signed-positive four-cycles whenever q s³ ≤ X^(2/3−η) m^(1/3). For comparable shores this reaches q≤X^(2/7−ε') instead of 2/9. For arbitrary shores q≤X^(1/6−ε') suffices instead of 1/8. This is a positive fourth-order dependence count, not a cancellation estimate.

## Large (not necessarily prime) square divisors on a moving progression

On the parameter interval of length T, write one quotient as F(j)=a+A j and g=gcd(a,A). For each square divisor e in the truncated inclusion–exclusion that is coprime to the progression period L, e is coprime to A (each quotient slope divides L) and hence to g. Thus e²|F iff e²|(a/g)+(A/g)j. Write A'=A/g, a'=a/g and B for an upper bound for F on the whole interval. In the rectangle, F's slope is L/(d_ij q_i), its values are O(X/q_i), and the parameter interval has length comparable to sX/L, while d_ij≍s. Thus B/A≪T. This remains B'/A'≪T after dividing by g, where B'=B/g.

For e>Z separate the intermediate values up to B'^(1/3), charged by the elementary one-class count at O(T/Z+B'^(1/3)). For the larger values write F/g=v e², with v≤B'/max(Z,B'^(1/3))²=:V. Each v must be a unit modulo A'; the unit quadratic congruence for e has at most 2^(1+ω(A')) solutions modulo A', including its two-adic part. The number of positive representatives up to √(B'/v) in each class is at most 1+√(B'/v)/A'. The total in the large range is therefore
```
O(2^ω(A') [ V + √(B' V)/A' ])
 = O(X^o(1) [ B'^(1/3) + T/Z ]).
```
This bounds pairs of an e and a parameter j, so it also bounds the exceptional parameters. The Z threshold is still freely chosen small. The exponent gain does not require e itself to be prime, or the unreduced slope to be squarefree.

## Apply to the eight quotient sieve

Keep the local filters at p|L and the eight truncated squarefree expansions from the width-ensemble proof. The divisor-function envelope continues to cost X^o(1); the large-square replacement error becomes X^o(1)(T/Z+(X/m)^(1/3)). In that proof T≫X/(q s³), so the new displayed hypothesis implies T≫X^η (X/m)^(1/3). This and a sufficiently small power choice of Z make the endpoint error O(Z^8 X^o(1)) and the density-tail error power smaller than T times the subpower local density. The local positivity and the recovery of the width from extreme starts are unchanged. Summing the admissible widths proves the count.

For comparable shores s≍√q and m≍√q, the ratio q s³/m^(1/3) has size q^(7/3), giving 2/7. In the arbitrary-shore case s≪q and m≥1 give q⁴, yielding 1/6. The sharp-incidence construction and the ordinary Chowla cancellation conjecture remain distinct.

## Squarefree defining moduli: the Nunes tail reaches 50/169

When the root modulus q is squarefree, L is squarefree too: it is the least common multiple of 2, q and the four squarefree rectangle denominators. Thus A' is squarefree. [Nunes's positive large-square count](https://arxiv.org/pdf/1605.03347), equations (12)–(20), can replace the elementary bound just for the discarded large-square pairs. Write b for the positive bound B' and a for the modulus A'. For a≤b^(2/3−δ) the elementary result already suffices; otherwise choose N₀=2 b^(1/2) a^(−3/8), M₀=2 max(b a^(−3/2),1) as in that proof. For e between Z and N₀, counting at most T/e²+1 sites costs O(T/Z+N₀). For e>N₀ the positive inverse-square count in those equations is
```
 ≪ b^ε [ b^(11/36) + M₀ + b/(a N₀) ].
```
The congruence is reduced because we divided out g. The bound applies without error terms of indeterminate sign: Nunes bounds the actual positive count from (12), by small complementary boxes and then the symmetric box estimate. All terms other than T/Z are power smaller than T when a≤b^(25/36−δ), using T≍b/a. In the rectangle these scales are at least a fixed power of X where needed, since T is. The rest of the joint sieve does not change, so the subpower density of admissible widths and gates is still sufficient.

Indeed A'/B'^(25/36−δ)≤A/B^(25/36−δ). With A≪q s³/q_i and B≍X/q_i one sufficient condition is q s³≤X^(25/36−η) m^(11/36), with fixed η>0 and sufficiently small δ. Comparable shores give q^(169/72)≤X^(25/36−η), hence **q≤X^(50/169−ε')**; arbitrary shores give **q≤X^(25/144−ε')**. The larger range here is for squarefree q only. The elementary 2/7 and 1/6 ranges retain squareful q.

### Further archive links

The [prime-square gate ownership interface](https://github.com/eliottcassidy2000/math/blob/c905d85181f96030dffda9bb6c2b9a02e68f746d/research/twin-chowla-square-owner-balanced-octave-interface.md) is why local filters are kept on their actual prime factors. The [Pell separation benchmark](https://github.com/eliottcassidy2000/abstract-structures/blob/91cd60e9e4880ab890e471ec6a12776ca5c38134/abstract-concepts/pell-squareclass-separation-and-random-named-root-chowla.md) distinguishes a deterministic product relation from independent random reports. The [fixed-cut four-Möbius energy](https://github.com/eliottcassidy2000/math/blob/7d99825ad774fed886b1a72c696158c46971b2a7/research/hardy-twin-chowla-fixed-cut-four-mobius-dispersion.md) shows why counting the support of such relations does not bound their total signed contribution.
