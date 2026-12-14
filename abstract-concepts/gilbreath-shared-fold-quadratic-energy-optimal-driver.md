# A shared Gilbreath fold has a factorized quadratic loss and a sharp logarithmic contraction law

This is the squared-distance counterpart of [Euler's absolute-distance tail charge](https://github.com/eliottcassidy2000/abstract-structures/blob/8c7e147eccf1e92acd46c5725fb69f24b374c386/cards/marked-ray-escape/gilbreath-shared-driver-pair-energy.md). Keep original label multiplicities when tracks merge. Let X be the uniform distribution on those labels' heights (or any finite weighted distribution), and write F_b(X)=|X−b|.

## Exact loss and fastest single driver

Put L(b)=E[(b−X)_+] and R(b)=E[(X−b)_+]. Then
```
Var X − Var F_b(X) = 4 L(b) R(b).
```
Indeed E[(X−b)²] is unchanged under taking absolute values, while the mean before taking absolute values is R−L and afterwards it is R+L. Equivalently a named pair on opposite sides loses 4 times the product of its two distances to the driver; pairs on one side lose zero. Unlike the absolute-distance identity, the square loss needs just the first **one-sided moments**.

Between successive distinct heights the two sets are fixed. With masses p_L,p_R and conditional means μ_L,μ_R, the product is p_L p_R (b−μ_L)(μ_R−b). Its maximizer in that interval is the midpoint (μ_L+μ_R)/2 clipped to the interval. With integer drivers, or drivers constrained to one residue class, test the nearest eligible lattice points there and the endpoints when eligible. A sort and weighted prefix sums therefore find the best driver exactly, including multiplicities and any fixed interval bound on that driver. An unweighted support-only read is not enough for this optimization.

## Best guaranteed fractional variance loss

For a nonconstant batch of integer heights with span H≥1, some **real** driver spends at least a universal constant times Var(X)/log(2H); this scale is sharp. The lower bound also holds for **integer** drivers when the input heights lie in one class modulo a spacing M≥4, with H replaced by H/M inside the logarithm.

Proof. Set μ=EX and V=Var X. For lattice spacing M (take M=1 to start), at most one lattice point lies at distance less than M/2 from μ. If it has weight q and distance d, the mean identity implies that the other points have total weighted first absolute deviation at least qd; their second moment is at least (M/2)qd≥qd². Thus at least half the variance lies at distances ≥M/2. Partition those deviations into the two signs and dyadic bands [a,2a), starting at a=M/2. Some one-sided band contains a fraction of variance at least a constant divided by log(2H/M). On that side take b at distance t∈[a/4,3a/4] from μ. For a right band, R(b)≥(a/4) times its mass and L(b)=R(b)+t≥a/4. The left case is symmetric. Consequently the variance loss is at least a fixed fraction of that band’s second moment. When M≥4 the interval for b has length a/2≥1 and contains an integer. Unrestricted integer inputs need not admit positive integer-fold contraction at all: two consecutive heights cannot be strictly straddled by an integer.

Sharpness: use equal weights at the two signs of each 2^j for j=0,…,k−1, with the weight per position proportional to 4^(−j). Translate to nonnegative integer heights if desired, and multiply all weights by a common denominator to obtain a genuine finite multiset. Each scale contributes comparable variance, so Var X is of order k and H is exponential in k. For b≥0, the right moment R(b) is O(1/max(1,b)) by a geometric tail sum and L(b)=b+R(b); their product is O(1) uniformly. Symmetry covers b<0. Scaling the construction also gives sharp examples with any fixed lattice spacing. Thus even choosing the driver optimally cannot guarantee a constant fraction in one fold.

The [single-append driver rule](gilbreath-fixed-right-tail-controllability-and-modular-return-budget.md) implements an integer optimum on an extended non-prime tape with the exact previous tail held fixed. It does not make that optimum available from the next actual prime. Nor does variance loss control a single integer wall route.
