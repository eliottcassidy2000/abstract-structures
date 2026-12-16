# Robust parity for the Erdős #600 parabola host

The [one-sided spectral and triangle-parity barrier](https://github.com/eliottcassidy2000/math/blob/03d20d76fcd6e1695fa0b314240cf1fed240cbc7/research/erdos600_clone_delete_one_sided_spectral_and_parity_barrier_20261214.md) left an explicit stability problem. It proved that the only exact even triangle words of the following host are even-parity triples of constants. A profitable balanced clone/delete move would require an approximately even word of relative weight nearly 1/2. **That approximate word does not exist.**

Put G=F_p² for prime p≥7 and let S={(u,u²): u in F_p}. There are three copies of G. For binary functions f_i on the three shores, define ε as the fraction of (x,s) in G×S on which
```
f_0(x) + f_1(x+s) + f_2(x+2s) = 0
```
fails, with additions in F₂. There are constants c_0,c_1,c_2 with even total whose normalized Hamming distance from the board is at most 4000ε. In fact when ε<1/4000 the proof gives distance at most 515ε. No asymptotic hypothesis on ε or p is used in the lemma.

## 1. A doubled secant moves only vertically

Use Δ_d f(x)=f(x+d)+f(x) in F₂. Compare the equations at a common middle point with distinct s,t in S. Set d=s−t and w(d)=s+t. The resulting relation is
```
Δ_d f_0(x) = Δ_d f_2(x+w(d)).
```
Its error probability over uniform x and uniform ordered distinct s,t is at most 2ε. Each of the two evaluated triangle equations separately has the original uniform marginal. Write d=(a,b), a≠0. The parabola difference map is a bijection between ordered distinct s,t and all such d: their first-coordinate sum is b/a, and therefore
```
w(a,b) = (b/a, ((b/a)^2+a^2)/2).
```
In particular w(2d)−w(d)=(0,3a²/2).

Compare the relation at 2d with the product (binary sum) of the relations at (x,d) and (x+d,d), using Δ_{2d}f(x)=Δ_df(x)+Δ_df(x+d). Each of the three tests has error probability at most 2ε. Thus with probability of error at most 6ε,
```
Δ_(0,3a²/2) Δ_(2a,2b) f_2(x) = 0 .
```
For fixed a, compare two independent uniform values of b at the same x. Their horizontal displacement 2a cancels, their vertical displacement difference is uniform, and x itself is uniform. It follows that the mean error for Δ_(0,y) Δ_(0,3a²/2) f_2(x), over uniform nonzero a and uniform y,x, is at most 12ε.

## 2. Differences of two squares fill the missing direction

For each fixed nonzero h, write h=(3/2)(a²−b²) with a,b nonzero. There are at least p−5 choices: factor the right-hand side as (a−b)(a+b), and exclude at most four choices with a or b zero. Sample h uniformly and choose uniformly from those representations when h≠0. Ignore h=0, whose vertical derivative is zero. The possibly subprobability marginal of a or b is pointwise at most twice the uniform nonzero marginal: for any fixed a there are at most p−3 possible b and each contributes at most 1/[p(p−5)]; p≥7 gives the stated factor. Since the derivative along a difference is the sum of two translated derivatives, we conclude
```
Pr_(h,y,x)[ Δ_(0,y) Δ_(0,h) f_2(x) ≠ 0 ] ≤ 48ε .
```

For one vertical fiber, let F=(-1)^f and m=|E F|. Write η for the error probability of its unconditioned second derivative. The usual Fourier expansion of the parallelogram gives 1−2η=Σ |F̂|⁴. The nonzero frequencies come in conjugate pairs, so
```
1−2η ≤ m⁴ + (1−m²)²/2.
```
It follows that η≥(1−m²)/4, and the majority correction on that fiber is (1−m)/2≤2η. Hence f_2 differs from a function of its horizontal coordinate alone on at most 96ε of its shore. The symmetry (shore i,x)↦(shore 2−i,−x) preserves the triangle family, giving the same bound for f_0.

## 3. The horizontal test has no nonconstant near-solutions

Replace f_0 and f_2 by these horizontal functions. The resulting triangle failure is at most 193ε. For a fixed horizontal coordinate of the middle vertex and a fixed parameter u, the predictor from the other two shores is constant along the middle vertical fiber, whose coordinate is uniform. The error of its majority is no larger than that of any such predictor. Thus middle-shore horizontal correction costs at most 193ε, and the horizontal board fails at rate η_h≤386ε.

In one horizontal dimension, the end coordinates of the triangle are independent uniform a,b; the middle is (a+b)/2. In signs, the trilinear average is 1−2η_h. Fourier expansion and Cauchy–Schwarz bound its magnitude by the largest Fourier coefficient in absolute value of *each* input (rescale the middle input by 1/2 first). Any nonzero frequency of a real sign function has magnitude at most 1/√2 by its distinct conjugate. If ε<1/4000 then 1−2η_h>1/√2, so each largest coefficient is the mean, and taking its majority corrects at most η_h of that shore. The three constants have even total: otherwise the horizontal test, using a union bound over the three change sets, would fail with probability at least 1−3η_h>η_h.

Add the changes, averaging over the three equal shores: (96+193+96)ε/3+386ε≤515ε. For ε≥1/4000 the bound 4000ε follows by choosing any even triple of constants.

## Consequence for the batch barrier

In the parabola host, the spectral lemma forces a profitable balanced batch to delete relative weight r=1/2−O(p^(-1/2)) or more, with r≤1/2. It also bounds the fraction of odd triangles by O(p^(-1/2)). An even shore-constant word has weight 0 or 2/3, so the normalized Hamming distance of the deleted set to every exact even word is bounded below by a positive constant. This contradicts robust parity for all sufficiently large p. Thus **no balanced batch cloning/deletion of the stated form improves these specific hosts for large p**. The hosts are not asserted extremal; other modifications and Erdős #600 itself remain open.

The reusable observation is that the secant midpoint has a quadratic vertical component while its horizontal component depends only on slope. Comparing d to 2d isolates the quadratic component; sampling the difference of two resulting square shifts recovers the full vertical direction. This is unlike just taking the rank of the parity matrix over F₂, which cannot control near-solutions.
