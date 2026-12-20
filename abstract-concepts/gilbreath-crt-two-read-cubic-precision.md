# The cubic precision scale in sparse CRT tail decoding

[Two-read rigidity](https://github.com/eliottcassidy2000/math/blob/f6999f909328b03326ec8e8de68731f20bd7dd75/research/hardy-gilbreath-crt-sparse-tail-two-read-rigidity.md) decodes exact R=∏(1−z), H=∏(1−3z), for normalized weights z=1/(p−28), first weight at most 2^−1024, and successive weights at most 2^14 z^(4/3). Here are a finite-precision bound even when both coordinates vary, and a matching-scale ambiguity for the odd-reciprocal relaxation.

## Different first marks separate even when R is not fixed

Compare the two remaining suffixes after removing the entire common prefix. Let d=max(1−R₁,1−R₂). If |R₁−R₂|≥d³/64 we are done. Otherwise the two leading weights, if they exist, lie between 7d/10 and d: each is at least three quarters of its own deficit by the exact rigidity estimate. The empty side cannot occur in this case. At fixed R=1−d, write L_a(R)=(1−3a)(3R/(1−a)−2). Its derivative in a is 6−6R/(1−a)², below −2d for a in [7d/10,d] at these scales. Two distinct first marks have odd denominators, so their leading weights differ by at least 2a₁a₂≥0.98d², and their lines at this common R differ by more than d³. Changing R to the other suffix's actual value moves its line by at most 3d³/64. Each nonnegative line residual is at most d³/4 by the named-mark strip, so the H values differ by more than d³/2. 

Putting back the common prefix multiplies the two coordinates by its two positive products, each greater than 1/2 because the complete sparse weight sum is less than 2·2^−1024. Therefore the original readouts differ in sup norm by at least d³/128. In particular measurements with error ε in each coordinate cannot hide a first mismatch whose suffix deficit exceeds (256ε)^(1/3). This is a finite prefix guarantee, not a uniform resolution for the whole infinite tail.

## The exponent three is sharp on the parity lattice

For n≡1 mod 4 take one weight a=1/n, versus two weights b=1/(n+2) and c=2/[n(n+1)]. All three reciprocals have odd denominators, and the two-weight list satisfies the separation assumption for arbitrarily large n. Then a=b+c−bc, so the R values agree exactly. The H difference is 6bc=12/[n(n+1)(n+2)], of order d³. Thus no exponent smaller than three can work uniformly for this relaxation.

There is also a finite genuine-prime illustration at n=1,001,521: the three associated primes are 1,001,549; 1,001,551; and 501,522,657,509, checked by trial division. This proves that one R read alone can collide on sufficiently separated finite prime lists at this scale. It does not prove a collision beyond the astronomical cutoff, or sharpness at arbitrarily large *prime* scales. Nothing here adjudicates tied optimizer masses or consecutive-prime adjacency.

## Archive comparisons

- [Exact Golay glue tape](https://github.com/eliottcassidy2000/math/blob/51b464606d7632b7b2f78df580207587e3f25c91/05-knowledge/results/monster_24_pairing_20261125/paired-glue-and-golay-check.py): the size or density of a read is different from its decision margin; test the smallest distinguishable change.
- [Cantor versus Sierpiński synthesis](https://github.com/eliottcassidy2000/math/blob/51b464606d7632b7b2f78df580207587e3f25c91/05-knowledge/results/two_three_wheels_synthesis_20261116/LIST.md): nested addresses keep resolving further detail as precision rises, but no fixed precision resolves all of them.
- [Rule 126 marked Stern pair](https://github.com/eliottcassidy2000/math/blob/51b464606d7632b7b2f78df580207587e3f25c91/research/rule126-dyadic-live-column-stern-brocot-count.md): an extra read distinguishes reset choices lost by a pooled count. Here the second channel distinguishes a genuine one-weight/two-weight collision with exactly matched first channel.
