# Dyadic rotations and cleared shadows: equal information, unequal moves

**Common operation.** Sample a hidden nonnegative integer $R$. Apply one
of a list of permutations to a uniform input, independently of $R$.
If, at every input, the list separates exactly the classes of $R\bmod n$,
both marginal distributions are uniform and the conditional entropy of
the output given the input is exactly $H(R\bmod n)$. Indeed each row
is an injective recoding of that residue. This need not make the two
permutation lists conjugate.

**Tournament carrier.** Let $n=2^d$, $d\ge1$, and rotate labels on an
arbitrary tournament on $\mathbb Z/n$ by $R$. The rotation action is
free: every nontrivial subgroup contains the half-turn, reversing
each diametral arc. This is the even-cycle obstruction in the
[cycle-type chart of A000568](https://github.com/eliottcassidy2000/math/blob/21adc125a6f60087255a64277a30e30572c1ca52/research/shannon-a000568-divisor-dynkin-recursion-low-digits-level11.md).
It does not require all automorphisms to be trivial. Compare the
[full symmetric relabeling entropy](https://github.com/eliottcassidy2000/each-problem/commit/4a318e4dabcd3434ffe87e4f4eb924ca83ca09ec).

For a uniform labelled input the mutual information in bits is
$\binom n2-H(R\bmod n)$. For any fixed reference board, **the $n/2$
diametral arc reads are sufficient and worst-case optimal for a fixed
nonadaptive subset of output arcs**, even when that subset may depend
on the reference. Indeed the sequence of orientations from $i$ to
$i+n/2$ is complemented after half a turn, so cannot have smaller
period. Conversely orient all nondiametral edges by short clockwise
distance; orient the diameters from the first half to the second.
Consecutive rotations differ on just one diameter, and each diameter
occurs in such a pair. Omitting any one therefore loses injectivity.
This concerns a known board and unknown shift, not reconstruction of a
general tournament. If $n$ has an odd divisor $t>1$, the translation
of order $t$ has no edge inversion, so orienting one representative
per pair orbit gives a counterexample to universal freeness.

**Shadow carrier.** In the ideal finite model of the
[clearance calendar](https://github.com/eliottcassidy2000/each-problem/commit/d5c2a86ac3d321c474929fda7805421b0eb35d5d)
remove the parity-word bijections. The output on $\mathbb Z/2^\ell$
is $x-3^R u$ for fixed odd $u$. For $\ell=d+2$ this separates precisely
$R\bmod n$. Hence the two carriers lose the very same conditional bits
for every common noise law. This statement is exact for the model;
approximating actual free-head words needs the continuation hypotheses
of the linked note. Passing to unlabelled tournaments instead erases
the entire shift.

**Smallest failure of a separate read on either side.** Can we recode
the actual and shadow coordinates separately into cyclic phases so
that their difference is the hidden shift? That would require maps
$f,g:\mathbb Z/2^\ell\to\mathbb Z/n$ such that
$g(x-3^h u)=f(x)+h$ for all $x,h$. At $h=0$ this determines $g$.
At $h=1$ it forces $f(x-2u)=f(x)+1$. Iterating four times grants
$f(x-8u)=f(x)+4$, but $h=2$ requires $+2$. For $n\ge4$ this is
impossible even with arbitrary nonlinear maps and even using only
$h=0,1,2$. For $n=2$ the two orbits of the step $-2u$ modulo eight
have even length: color each alternately, then set $g(z)=f(z+u)$.
That works because $3^h\bmod8$ has period two. The first failure
is therefore the four-shift case, not some large-board entropy effect.
