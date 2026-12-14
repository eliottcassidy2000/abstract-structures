# Marked compatible overlaps give quantitative near-Haar divisor covers

[Hadamard's bounded compatible-overlap criterion](https://github.com/eliottcassidy2000/math/commit/3ac2482617e7e23ba7968504a46ae77a10c7968a) proves natural density with no bound on prime rank. The following strengthens the output: a single summable bank of containing divisor-period cylinders can be made arbitrarily close to the original Haar union, with a uniform cost bound. It extends the earlier [fixed shared-core divisor bank](divisor-bank-null-address-core.md) in a different direction. This is a restricted theorem, not a resolution of #25.

Each row e is one congruence cylinder of modulus m_e, and distinct rows have distinct moduli. List its self mark and, for every row with compatible residue, its marked gcd when this gcd is >1. Suppose every list has size at most D. A virtual guard has a divisor period, agrees with the row residue, and contains that full cylinder. For every 0<ε<1 there is a countable bank of guards covering every row, whose union adds at most ε Haar mass and whose sum of reciprocal periods is at most
```
A_D ε^(-(2^D−1)), where A_0=1 and A_D=A_(D−1) D^(2^D) for D≥1.
```
The bank may buy period 1 when a conditional union is already almost full. The result applies also to arbitrary residues with bounded Ω(m), since their whole divisor lists are bounded, or to squarefree bounded-rank boards. Arbitrary prime exponents are admitted whenever the actual marked-overlap condition holds.

## Finite packing implies a uniform price for a coarse cover

For each marked guard f of modulus g, impose Σ_(e listing f) x_e≤1/g. The weighted Haar count Z=Σ m_e x_e [row e hits] has mean M=Σ x_e. Incompatible pairs have nonpositive covariance. For a compatible pair the shared gcd mark contributes at most g x_e x_(e') to the second moment after subtracting the independent part; for gcd 1 covariance is zero. The self marks cover diagonal terms. Thus Var Z≤D M and μ≥M/(M+D), with μ the full union mass. Finite LP duality and threshold 1/D give integral cover cost ≤D² μ/(1−μ) whenever μ<1. Passing to the countable board by diagonal compactness is legitimate: a row has only D possible guards, so coverage persists; bounded finite-subset guard cost persists too. This is the same packing ledger as Hadamard's proof.

A guard of period g can protect at most X/g activated integers n≤X: the first allowed n is at least g and successive ones are g apart. Therefore whenever μ≤1/2 the coarse bank gives the uniform estimate #activated hits through X ≤2D² μ X. For μ>1/2 use the trivial bound X, proving the same estimate (nonempty case D≥1). This is stronger than an upper asymptotic estimate for small Haar mass.

## Spend an accuracy budget, not a tail enumeration

Induct on D, taking the empty board as D=0. If μ≥1−ε, buying the full space costs one and gives the permitted excess. Otherwise the coarse bank has total cost S≤D²/ε. Assign every row to one guard on its mark list. In a guard of period g and residue a use the profinite coordinate n=a+g t. The assigned family has quotient periods m_e/g. The marked overlaps of its quotient rows inject into the old marked overlaps by multiplying the period by g and transporting the residue. The chosen mark itself becomes period 1, and no longer counts; if an assigned row itself has period g it fills the guard, so simply buy the guard with no excess. Hence each nontrivial quotient family has mark complexity ≤D−1.

Give every quotient the same conditional accuracy η=ε²/D². Lift its recursively bought screens into its parent guard. Every lifted period divides its originating row's period. The excess over the union of all assigned rows is at most Σ_f η/g_f=η S≤ε. This union bound remains valid even if guards overlap. The total cost is bounded by
```
S A_(D−1) η^(-(2^(D−1)−1))
  ≤ A_(D−1) D^(2^D) ε^(-(2^D−1)).
```
Empty assignments cost nothing. This proves the claimed explicit, not necessarily sharp, bound. It gives one bank covering the actual cylinders, rather than merely a finite subunion that works in logarithmic or natural average.

For natural density, any such summable bank can be approximated by finitely many activated guards with uniform activated tail cost at most the sum of omitted reciprocals; its natural density is its Haar mass. Original hits are covered since each guard period divides its parent modulus. Finite original subunions furnish the lower bound. The new statement is the near-Haar guard certificate and its price, not a claim of a new unrestricted density theorem.


## Better base case: incompatible overlaps cost only a logarithm

For D=1, distinct rows sharing a prime are incompatible, because only the self mark is listed. Order any finite list of rows. For a row e, split the preceding rows into those whose prime supports are disjoint from e and the rest. The avoidance of the first group is independent of e; the second group is automatically avoided whenever e hits. Hence, conditional on all preceding rows being avoided (when the conditioning event is nonnull), e hits with probability at least 1/m_e. Multiplying the avoidance bounds gives
```
1−μ ≥ 0,     1−μ ≤ product_e(1−1/m_e) ≤ exp(−sum_e 1/m_e).
```
The infinite case follows by exhaustion. Thus for μ<1 the entire row bank costs at most −log(1−μ). This is sharp in order on many very small independent single-prime events. If μ≥1−ε we buy period 1 as before; otherwise the coarse exact bank costs O(log(2/ε)).

Plug this into the same recurrence for D≥2. The exponent of ε^−1 starts at 0 instead of 1, and the single log factor remains logarithmic after η=ε²/D². Consequently the full cost bound can be improved to
```
O_D( ε^(-(2^(D−1)−1)) · log(2/ε) )   for every D≥1.
```
This refinement needs no negative-association claim for overlapping compatible rows: it is only used at the final mutually incompatible leaf.
