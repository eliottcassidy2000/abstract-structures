# CRT guards preserve any Gilbreath mask while requiring consecutiveness

Companion to [the unconditional prime-subsequence theorem](gilbreath-tie-rank-prime-subsequences.md) and [Hadamard's cubic wheel repair](https://github.com/eliottcassidy2000/math/blob/b676cde443969532b45abafbe7de3d952fb59983/research/hadamard_gilbreath_cubic_prime_wheel_pascal_marks_20261214.md). Here we only need a finite prefix, not admissibility of all values of a cubic.

## Exact finite reduction to a prime-tuple problem

Any realizable mask has an increasing integer witness: approximate in the rational tie subspace, retaining each strict sign, and clear denominators. Translate its positions so the first is zero, then multiply them by the product of primes at most m, where m is the number of positions. Write A for the resulting offsets, D=max A. Positive scaling preserves every comparison and tie. For p<=m, A occupies only residue zero; for p>m it cannot fill all residues. Thus the tuple is admissible.

For each integer b in [0,D] outside A, pick a distinct prime q_b>D. By CRT choose u such that u+b=0 modulo q_b, and put Q=product q_b (Q=1 if there are no missing offsets). For each a in A use the affine-linear form Qt+u+a. At a prime dividing Q these forms are nonzero, since a-b is nonzero and has absolute value at most D. At a prime not dividing Q, admissibility follows by the invertible change of variable Qt+u. Thus the forms are admissible. For large positive t each untargeted position Qt+u+b is composite: it is divisible by q_b and larger than q_b. Whenever the m forms are simultaneously prime they are *consecutive* and give exactly the prescribed mask.

Dickson's conjecture applied to this one parallel system would therefore give infinitely many consecutive-prime realizations of every finite realizable mask. This does not follow from the finite-complexity prime theorem: all these forms have the same linear part. Nor does it follow merely from a theorem finding some unspecified subtuple, since that may delete a target.

## Sharpness of the distinction

The all-tie mask is exactly an arithmetic progression of the input primes. Realizing it on consecutive primes of arbitrary prescribed lengths would imply [Erdős #141](https://www.erdosproblems.com/141). This special case shows why the unconditional subsequence theorem cannot just be described as a consecutive-prime result. Neither the conditional reduction nor arbitrary mask occurrence resolves the prime-3 wall.
