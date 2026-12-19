# Rule 90 strip distance has information dimension about 0.9887658714

The [distance collision law](https://github.com/eliottcassidy2000/math/blob/46226a408ab132562daf423b2e3b54708b2c7a4b/research/rule90-strip-distance-marginal-carry-collision.md) gives order-two dimension about 0.9804. Its information dimension is different: a two-state carry calculation gives monotone upper and lower entropy enclosures, whose gap is at most (2/3)^n/(n+2) after n observed bits. At n=16 the exact two expressions, numerically evaluated, are about 0.9887658713597 and 0.9887658714097.

## Information dimension and the half-strip

Use the [unconditioned two-state carry process](https://github.com/eliottcassidy2000/math/blob/46226a408ab132562daf423b2e3b54708b2c7a4b/research/rule90-strip-distance-marginal-carry-collision.md), in its right-to-left order. The stationary carry law is uniform. If B_i is its emitted bit and S_0 is the starting carry, define

    L_n = H(B_(n+1) | B_1,…,B_n,S_0),
    U_n = H(B_(n+1) | B_1,…,B_n).

The entropy rate h lies between them. The upper bound is from conditioning on a finite rather than infinite past. For the lower bound, add S_0 to the infinite past; earlier emissions then give no extra information about the future given S_0 and the displayed bits. In particular U_n decreases and L_n increases: one can shift the known carry one step later, giving more direct information than the older known carry after the displayed emissions. Equivalently this follows by inserting that newer carry and using the Markov property.

A block entropy does not change when its order is reversed. Conditioning on the final carry gives the half-strip distribution; the two conditioned block distributions have equal entropy by bit reflection. Their stationary mixture differs from either entropy by the mutual information with that final carry, at most one bit. Hence the normalized dyadic block entropies of the half-strip limit to h, the information dimension.

## An explicit determinant bound

For a fixed emitted word w of length n let P_w be its product of the normalized emission matrices. Write s_0,s_1 for their positive row sums. When starting from a known carry, the two posterior probabilities for the ending carry differ by det(P_w)/(s_0 s_1). Here det(P_w)=3^(−2n). The conditional probabilities for the *next output* differ by at most that much, because they are affine functions of the carry probability with slope magnitude at most one. All next-output probabilities lie in [1/3,2/3], where binary entropy is 1-Lipschitz.

Given w, the two initial carry weights are s_i/(s_0+s_1). The difference between entropy of the mixed next-bit prediction and the mean of the two conditional entropies is bounded by the mean displacement from the mixed prediction. Including the probability (s_0+s_1)/2 of w gives an upper bound det(P_w)/(s_0+s_1). The integer matrices before division by 3 are the two coordinate-addition matrices. The sum of all their product's entries grows by at least one each step starting at two, so s_0+s_1≥(n+2)/3^n. Summing over the 2^n words proves

    0 ≤ U_n−L_n ≤ (2/3)^n/(n+2).

The actual gap is much smaller at n=16 (about 5.0·10^−11). The replay evaluates the finite expressions using binary entropy of rational probabilities; the determinant estimate is analytic and independent of floating-point evaluation. This is an information statistic of the public additive strip geometry only.

## Replay

~~~js

const ent=p=>-p*Math.log2(p)-(1-p)*Math.log2(1-p);
function enclosure(n){
 let lo=0,hi=0,z=3**n;
 function visit(a,b,c,d,k){
  if(k){visit(a,a+b,c,c+d,k-1);visit(a+b,b,c+d,d,k-1);return;}
  const s=a+b,t=c+d;
  hi+=(s+t)/(2*z)*ent((2*(a+c)+b+d)/(3*(s+t)));
  lo+=(s*ent((2*a+b)/(3*s))+t*ent((2*c+d)/(3*t)))/(2*z);
 }
 visit(1,0,0,1,n);return [lo,hi,((2/3)**n)/(n+2)];
}
for(const n of [0,2,4,8,12,16])console.log(n,enclosure(n));
~~~

## Sharp exponential rate of the entropy enclosure

The entropy enclosure actually shrinks at exponential rate **1/3**, not merely 2/3. For n≥1 it satisfies

    2·3^(−n)/(9 ln(2)(n+1)(n+2)) ≤ U_n−L_n ≤ 3^(−n)/(8 ln(2)(n+2)).

For an emitted word let s,t be the two row sums of its *integer* matrix product. Its probability is (s+t)/(2·3^n); its known-initial-carry predictions differ by exactly 1/(3st), since the product has determinant one and the final expected emission has slope magnitude 1/3 in the ending carry probability. The mixing weights are s/(s+t) and t/(s+t). Throughout [1/3,2/3], binary entropy has negative second derivative between 4/ln(2) and 9/(2 ln(2)) in magnitude. The two-point Jensen gap lies between half these constants times the variance. Multiplying by the word probability shows that its contribution is bounded below and above by

    3^(−n)/(9 ln(2) st(s+t)),     3^(−n)/(8 ln(2) st(s+t)),

respectively. Generate all (s,t) by prepending the two symbols: each pair has children (s,s+t) and (s+t,t), starting from (1,1). The identity

    1/[s(s+t)] + 1/[t(s+t)] = 1/(st)

makes the sum of 1/(st) over every level exactly one. Since s+t≥n+2, this proves the upper bound. The two extreme words contribute the pairs (1,n+1) and (n+1,1), proving the lower bound. Taking nth roots gives exactly 1/3 for the width of these specifically defined upper and lower entropy bounds. The reciprocal identity resembles a Farey refinement, but here its role is literal: it sums the carry determinants over all observations.

For an independently certified numerical bracket and exact dimensionality see the [stationary carry entropy calculation](https://github.com/eliottcassidy2000/math/blob/6caaca3a68189ef5b78046b7974872e00ea4e584/research/rule90-radius-information-dimension-certified-entropy.md).
