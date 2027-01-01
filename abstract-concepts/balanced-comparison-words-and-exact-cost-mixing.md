# Phase cancellation by balanced comparison words

**Use case:** a positive language has several letter costs, and the observable is measured at an exact total cost, not after a fixed number of letters. Spectral expansion of the unweighted *group* does not by itself control the positive language; a clock character could still survive.

## Uniform exact-cost transfer lemma

Fix positive integer costs $a_1,\ldots,a_s$ of gcd one, $s\ge2$. On each of a family of finite sets $V$ let letters act by permutations $G_i$. Suppose a **fixed** finite list of signed words $w$ in the letters and inverses satisfies:

1. Each word has signed cost zero (more strongly, commutators have zero signed count of each letter).
2. Every mean-zero unit vector in counting $\ell^2(V)$ is moved by at least $\epsilon$ by at least one $w(G)$, with $\epsilon>0$ independent of $V$.

Then, uniformly over starting points and sets, the law of the endpoint of a uniformly chosen positive word of cost $h$ differs from uniform in counting $\ell^2$ norm by $O(e^{-\delta h})$ for some $\delta>0$. This is for all sufficiently large $h$.

Proof: let $r>0$ solve $\sum r^{a_i}=1$. In the unitary permutation representation put $K(z)=\sum z^{a_i}G_i$. For all phases $t$ the phased generators $e^{ita_i}G_i$ give identical comparison words. By telescoping, on any mean-zero unit vector $f$ at least one phased generator has displacement at least $\epsilon/L$, with $L$ the longest comparison length. Consequently
$$2\operatorname{Re}\langle(I-K(re^{it}))f,f\rangle
=\sum_i r^{a_i}\|(I-e^{ita_i}G_i)f\|^2\ge(\min r^{a_i})(\epsilon/L)^2.$$
The inverse on mean-zero vectors is uniformly bounded on the circle and, by a small uniform perturbation, on a larger one. Inside the original circle use the geometric series. Taking coefficients by Cauchy and dividing by the word count $\asymp r^{-h}$ from the simple unique dominant pole of $1/(1-\sum z^{a_i})$ proves the result. A delta mass minus uniform has norm at most one regardless of the state set. Inverse letters occur only in the norm comparison. No reversibility of the positive walk is required.

**Failure test.** A single cycle shift on a two-point set for each of two letters of cost 1 is transitive, and the symmetrized averaging operator has a gap below the constant eigenvalue, but exact-cost endpoints alternate deterministically. Every balanced word acts trivially. Compare the [Walsh/complement sign](https://github.com/eliottcassidy2000/each-problem/commit/d3448263b680fc92e5b2aadd647cd225555b6dbb): the scalar bookkeeping is essential, and here we arrange for the clock scalars to cancel rather than assume they are absent.

## Application: uniform escape after long prescribed tournament prefixes

Fix $0<\alpha<1$. Prescribe **any**, possibly order-dependent, reversed-anchor prefix ending at a positive digit, with coprime $(F,P)$, of order $n_0\le(1-\alpha)n$. Append only the three [safe tournament blocks](https://github.com/eliottcassidy2000/each-problem/commit/af522d15f07bc5e40506d0dee4635f03a17f6197). For every sufficiently large $n$, there are $\exp(\Omega_\alpha(n))$ distinct Hamilton counts of strong extensions to **exactly** $n$ vertices, with all prime factors of both the count and its last-anchor deletion count exceeding $\exp(c_\alpha n)$. In particular the total number of prime factors with multiplicity is bounded solely in terms of $\alpha$.

Indeed the [two explicit commutators, Selberg expansion and two-axis sieve](https://github.com/eliottcassidy2000/each-problem/commit/3da0dc2869f2f32ae1adc288083e3e14ce6d37aa) apply verbatim at cost $h=n-n_0$, because the starting pair reduces to a primitive vector at every odd modulus and the estimate above is independent of that vector. The local excluded proportion is $2/(p+1)$ for the two coordinates together. The sieve retains $\gg h^{-2}$ of suffix words, while any one integer count costs $O(e^{-\delta h/3})$. For the size bound on the prescribed part, the three-coordinate compiler has row-sum norm at most $5$ per zero and at most $1+2^{w+1}\le5^{w+1}$ per positive digit of cost $w+1$. Therefore both final counts are at most $5^n$, establishing the bounded-factor conclusion. Even if the prefix did not start with a triangle, its positive digit supplies a spacer, so the full board has a spanning cycle down the anchors and back through the spacers.

In particular take the 81-site block word 414454344351141 on the triangle, append a zero, then **any** positive digit $w$. The immediate count is covered by seven primes but the pair remains primitive: the one-zero determinant is $-2$, and the new coordinates are odd. Thus even with $83+w\le(1-\alpha)n$ the covered move always has exponentially many almost-prime continuations of order $n$. This includes the start of the continuation $1,0,3$: after the last two digits the one-zero determinant again preserves primitivity. A genuine common-divisor lock would instead persist through all extensions. This theorem does not turn almost-primality into primality.
