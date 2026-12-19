# Exact stationary-center packets for Rule 90 and the Rule 210 parity lane

The [Rule 30 comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/dc81462a2bc4dd56b0f1fef6c51d1290c1291fa8/abstract-concepts/wolfram-quiescent-left-permutive-run-minimum-classification.md) shows why choosing the seed afresh at each depth changes a run problem. Here is a complementary **fixed finite seed, stationary observer** theorem. Rule 90 has an exactly repeating finite packet of center bits immediately *before* each large power of two. If the seed is not reflection-symmetric about the observer, the center is aperiodic but the density of ones is zero. Within any fixed width, every dyadic packet is attainable, independently of what happens during the initial transient.

## Packet formula

Let x be any binary seed supported in [−W,W]; define s_j=x_j XOR x_(−j) for j=1,…,W. Rule 90 is the Laurent multiplier L=X+X⁻¹. For 2^k>4W, on the block [2^(k−1),2^k−1] the only possible nonzero observations are at `t=2^k−h` with 1≤h≤W, and the bit there is

    w_h = XOR of s_j for j≥h, j≡h mod 2,
          where (j−h)/2 is a binary submask of (j+h)/2−1.

Indeed L^(2^(k−1)) is a sum of just the two shifts by ±2^(k−1). The remaining steps have radius t−2^(k−1), which cannot return either shift to the observed center until t≥2^k−W. Within the last W times, the kernel coefficient at j is the parity of binom(t,(t−j)/2). For same parity, let A=(t−j)/2 and B=(t+j)/2; the coefficient is 1 exactly when A and B have disjoint binary supports. If j<h, both A and B have their 2^(k−2) bit set, so the coefficient is zero. If j≥h, write u=(j−h)/2, v=(j+h)/2. Then B=2^(k−1)+u and A=2^(k−1)−v. The low bits of A complement v−1, giving the stated submask test. Symmetry makes the unpaired center input irrelevant at these late times.

In h,j order the packet map is upper triangular with diagonal one, even separately on the two parity classes. For instance the largest nonzero s_j appears unchanged at the earliest possible time in that packet. Consequently all 2^W packets occur, e.g. choosing one-sided seeds. A symmetric seed gives a zero center at all positive times (the center impulse contributes only at time zero by the central binomial parity); every asymmetric seed gives infinitely many 1s and arbitrarily long intervening zero blocks, excluding eventual periodicity. If its fixed packet has weight b, its count of ones through T is b log₂ T+O(W), where W includes the full initial spatial support. In particular an aperiodic center need not be anywhere near fair.

On the single-parity subspace of Rule 210, the same proof applies verbatim: each row stays on one alternating parity class and the dynamics there is literally Rule 90. Its single centered impulse has the zero packet. The Rule 30 impulse cannot be handled by this argument: its nonlinear sources continually refill the cones that the pure additive kernel leaves empty.

## Single-impulse controls in the eight-rule comparison

Rules 90,120,210,240 give center `1000…` (for 120 and 240 the impulse translates). Rule 180 gives `11000…`: a singleton becomes a neighboring pair and then a singleton translated by two, so it is a two-step traveling pattern. Rules 60 and 150 give `111…`: Rule 60's shifted additive kernel has only one way to stay at the origin, and in Rule 150 the largest selected signed power of two in the Frobenius product cannot be canceled by all smaller ones combined. Its origin coefficient is thus always 1. These close the fixed-impulse control cases, not Rule 30.

## Replay

```js
function read(t,x){
 if(x>t||((t-x)&1))return 0;return (((t-x)/2)&t)===(t-x)/2?1:0;
}
function mark(h,x){
 if(x<h||((x-h)&1))return 0;
 const u=(x-h)/2,v=(x+h)/2-1;
 return (u&v)===u?1:0;
}
let tests=0;
for(let k=5;k<=17;k++)for(let w=1;w<=Math.min((1<<(k-2)),100);w++)
 for(let h=1;h<=w;h++)for(let x=0;x<=w;x++){
 if(read((1<<k)-h,x)!==mark(h,x))throw Error([k,w,h,x]);tests++;
}
console.log(tests);
```
