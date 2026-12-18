# At weight 115 the cap-76 Witt line does not transport to the next chart

This refines [Hadamard's chart symmetry at weight 114](https://github.com/eliottcassidy2000/math/blob/ca414d3466d6f3fbea6971390df899b5fef42af7/research/witt-order75-cap75-fence-and-triangle-symmetry.md) and [Lagrange's named generator at weight 115](https://github.com/eliottcassidy2000/math/blob/3aceb6cf10d558f6026cc026bcb71ffdecce3326/research/witt-order75-weight115-new-generator-and-cap76.md). The parameters are the original p=5, e=2, depth-three, common raw cut 75. The equal-slot cap is always measured in the pair chart being discussed.

Let H=(xyu)^38, u=x−y, and put
```
F=(xyu)^35 [2y^5 A−2x^5 B+x^4y^4 u(x+y)].
```
Here A,B are the first tails and F is the unique cap-76 line at weight 115 in the original X,Y chart. The two weight-114 common directions are fixed by all chart permutations. Let s swap X,Y, and let t act by (X,Y)↦(X−_W Y,−Y). The exact actions on F are
```
s F=F,              t F=F+3y H.
```
Therefore the three cap-76 lines (one for each pair chart) are **different**, and have zero common intersection. Their span has dimension three. Cap 77 retains the entire five-dimensional common space in all three charts. In particular the least common cap at weight 115 becomes 77 if one demands that the *same vector* fit all pair charts, not merely that each chart have a vector of its own. At weight 114 it was 76.

## Checking the nontrivial transport

On heads t sends (x,y,u) to (u,−y,x), and on first tails it sends A to A−B+C, B to −B, with the genuine divided Witt carry
```
C = (x^5−y^5−(x−y)^5)/5
  = x^4y−2x³y²+2x²y³−xy⁴.
```
Track the sign of the prefactor, which changes by −1. The transformed tail part is unchanged, since u^5+y^5=x^5. The head difference after the common prefactor is exactly
```
2y^5 C−u^4 y^4 x(x−2y)−x^4 y^4 u(x+y)
  = 3x³y⁴u³   (mod 5).
```
Multiplying back gives 3yH. Thus the orbit of the line of F has size three (s fixes it and t moves it). In fact the orbit is represented by F, F+3yH, F+3xH; their differences span the two head multiples.

The unmarked S₃ module has a particularly simple decomposition. The head representation span{x,y} is the standard two-dimensional representation over F₅; multiplying by the two independent invariant weight-114 forms gives two independent copies. The added line may be taken to be
```
F_inv = F+(x+y)H .
```
It is fixed by s and t, because t(x+y)−(x+y)=−3y. This is the unique invariant line, and its slot cap is 77 (the old F has cap 76 and the added head term attains 77). The three cap-76 lines thus form a permutation orbit rather than an invariant low-cap register, even though their ambient five-dimensional common space has a trivial summand.

This is the precise distinction behind the [Mac Lane/Neményi coherence comparison](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-mac-lane-global-pressure-monodromy.md): knowing each chart has the same local budget does not pick the same global state. The [root-packet precision note](https://github.com/eliottcassidy2000/abstract-structures/blob/b5a6d1e3bbee2d8c9e90d46cf1ae550f99a49d77/abstract-concepts/witt-two-moving-packets-exact-root-matching-precision.md) similarly distinguishes an available matching from coherent transport. The [Gilbreath causal probe check](https://github.com/eliottcassidy2000/math/blob/690982bb310a850b1fd5c078affc5bed432b33ee/research/heraclitus-gilbreath-causal-boundary-probe-exact-caps.md) is a separate example of a whole compatible read costing more than local access. These statements do not apply cap 77 to every later degree or settle global descent.
