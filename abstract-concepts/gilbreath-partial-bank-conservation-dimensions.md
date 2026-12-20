# Exact sliding conservation dimensions for partial dyadic Gilbreath banks

The [full-bank rotation ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/6ff5b7273cf8ca371b7c66641543e9cc620a8a31/abstract-concepts/gilbreath-opposite-endpoint-sliding-balance.md) classifies model-free bounded signed sums on opposite endpoints. The dimensions for every partial budget are also explicit, and the analogous agreeing-endpoint problem has a different answer. This is complementary to [Lagrange's model-dependent slowest-mask switch](https://github.com/eliottcassidy2000/math/blob/1edf32021f513bdfe3cda0edae948fbccb691e65/research/lagrange-gilbreath-five-read-markov-slowest-mask-switch.md): no probabilistic model is used here.

Let k terminal reads include the apex and take B the smallest power of two at least k, with B dividing the dyadic gap count n. Let D_- and D_+ be the dimensions of the real tests on the visible k−1 remaining bits whose unnormalized sums on their respective apex slices are uniformly bounded on every finite sign tape. Then, writing g_j=gcd(B,j),
```
D_- = (1/B) sum_{j=0}^{B−1} 2^min(g_j,k−1) − 1,
D_+ = 2^(k−1)/B − 1.
```
For k=1,…,8 the pairs are (0,0),(1,0),(2,0),(3,1),(5,1),(7,3),(11,7),(19,15).

## Fourier proof

In the lane-product coordinates P_0,…,P_(B−1), each gap-mask character is sent to its cyclic derivative in the pool signs; a wrapped edge only adds the fixed apex sign. The accessible pool character space, encoded by binary polynomials modulo x^B−1, is exactly the ideal (1+x)^(B−k+1). Indeed the last k low Pascal masks x^d(1+x)^(B−1−d), d=0,…,k−1, have distinct orders at x=1, so span the ideal (1+x)^(B−k). The derivative multiplies by 1+x and drops the apex, leaving dimension k−1. In particular the visible character space is rotation invariant and contains only even character supports.

As in the ledger, the state graph has rotation R on agreeing steps and signed rotation S=R F_0 on disagreeing steps, where F_0 flips coordinate zero. Any sequence of the two step types is realizable. A bounded sum is exactly a potential difference, with the potential invariant under the uncounted step. In both cases the tested difference is h(P)−h(F_0P): for the negative slice use h∘R=h; for the positive slice use h∘S=h and R=S F_0. Thus the difference retains precisely the Fourier coefficients of h on supports containing coordinate zero, doubled. The invariance propagates each coefficient around its support orbit, with the appropriate signs for S. Since visibility is rotation invariant, the difference is visible precisely when every nonconstant support of h is visible. Constants form the entire kernel.

For the negative slice, the dimension before discarding constants is the number of rotation orbits in the ideal. A support fixed by rotation j repeats a block of length g_j. Its polynomial is Q(x)(1+x)^(B−g_j), since B and g_j are powers of two. Therefore the number of fixed supports is 2^min(g_j,k−1), and averaging gives D_-.

For the positive slice, average the signed rotation operator on visible Fourier coefficients. On this even space S^B acts trivially. The identity trace is 2^(k−1). At any nonzero j the sign on a fixed support is (−1)^wt(Q): the flipped coordinates fill j/g_j whole periods, and that quotient is odd. Since B is the least power of two at least k, g_j≤B/2≤k−1. The fixed block Q is therefore unrestricted and its signs cancel in pairs. The average trace is just 2^(k−1)/B, proving the formula.

## First agreeing-endpoint conservation law

There is no nonzero bounded statistic on the agreeing slice using just two or three terminal reads. At four reads let U,V,W denote raw signs at offsets 1,2,3 from the apex. On the agreeing slice the fourth read balances on the windows where the second and third reads *disagree*, with sharp signed imbalance at most one. More precisely,
```
W · 1[U≠V] = h(P)−h(RP),
```
where h is minus the indicator of the signed-rotation orbit of the all-plus vector. This identity follows on the eight normalized vectors P_0=+1 using U=p0p1p2p3, V=p0p2, W=p0p3. The range of h is one; the state graph is strongly connected, so a path between its two values realizes the bound. Compare the opposite slice, where the fourth read balances on U=V with sharp bound two. Both identities apply to prime residue signs, but neither controls all agreeing-endpoint windows or the integer prime-2 wall.

## Cancellation across slices: a third-read law that neither slice has alone

Allow a pair of scores (F_+,F_−) with success judged by their *combined* sum, each score depending only on its own k-read slice. Uniformly bounded combined sums again correspond exactly to graph potentials, but now neither family of edges needs zero score. The potential can be any function with visible Fourier support, modulo constants. Indeed both differences h−h∘R and h−h∘S must be visible. An invisible Fourier component would therefore be invariant under both generators, hence constant, which is impossible for a nonzero invisible component. Conversely the two operations preserve the code-support subspace. The dimension is 2^(k−1)−1. After accounting for D_++D_− laws that already work on their separate slices, there are 2^(k−1)−1−D_+−D_− genuinely cross-slice laws.

The first is at **three reads**, with B=4, where there is exactly one extra law. Write E,U,V for the three raw signs. For a lane state P define h(P)=p0p2. On either transition its value at the next state is p1p3, so
```
(h(P)−h(P_next))/2 = E V · 1[U ≠ E].
```
Here U=E·p0p1p2p3 and V=E·p0p2. Therefore the signed V sum on agreeing endpoints with U negative and the signed V sum on opposite endpoints with U positive **differ by at most one**, even though neither sum is bounded separately. The period-three tape (−,+,+) with n=4 gives −1 per period on both sides, so separate boundedness really fails.

An actual-prime check using all odd primes through 30,000,000:
```
dyadic n   V-sum on E=+, U=−    V-sum on E=−, U=+
4          −16335               −16335
8          704                  705
32         −396                 −396
512        596                  595
8192       −352                 −352
524288     −229                 −230
```
To replay, E uses the first and last colors, U is the product of all colors except the first, and V is the product of the even-indexed relative colors 2,4,…,n. The sums are finite illustrations of the deterministic identity, not evidence of independence or a test of the Gaussian tangent-tail cutoff.

### Sliding cutoffs retain the signed boundary

This cross-slice observable also has an exact weighted form. Write L_i=h(P_i)∈{−1,+1}. For weights w_i on starts a,…,b, the weighted difference of the two signed phase sums is
```
( w_a L_a − w_b L_(b+1) + sum_(i=a+1..b) (w_i−w_(i−1)) L_i ) / 2.
```
Consequently any nonnegative monotone weights give discrepancy at most max(w_a,w_b), for example an exponential or power weight in the numerical starting prime. For arbitrary weights the bound is half the sum of the absolute endpoint weights and their total variation. Unlike replacing a cutoff cell with its average, this ledger explicitly retains the two boundary terms. It is a different signed statistic from the Gaussian tangent-tail measure.
