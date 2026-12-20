# Exact influence of one prime mark on maximal Gilbreath carry eligibility

For N=2^k half-gaps at depth N-1, write h=k-2 and m=2^h. The top
carry has 3^h eligibility slots. [Odd-site compression](https://github.com/eliottcassidy2000/math/blob/9a6e1ed0c605facb1bdd68ae66ed8b2389b3c2b2/research/hadamard-gilbreath-max-carry-activation-odd-site-compression.md)
shows that only the 2m odd-indexed prime marks mod 4 are needed, up to common
flip. How many eligibility slots actually change when one of these marks flips?

The first and last of the odd sites each affect just **one** slot. The two
middle odd sites each affect **(3^h+1)/2** slots, the exact maximum. For h=2
(depth 15) the full influence profile is **1,2,3,5,5,3,2,1**. This is a claim
about eligibility, not the signs, the final apex, or realizability by primes.

## Proof and exact profile

Index odd sites by j=0,...,2m-1. In the source polynomial, passing from
pair differences to original odd-site marks multiplies the query by (1+y).
Thus the influence at j counts the pairs (u,s), 0<=u<m, s a submask of u,
such that j is in the support of y^(m-1-s)(1+y)^(u+1) over F2.
Equivalently j=m-1-s+r where r is a submask of u+1. There is at most
one such r per slot, so these are ordinary counts, not parity counts.

Write c_l(x) for the Laurent coefficient at x of integral
`product_{i=0}^{l-1} (y^(-2^i)+3+y^(2^i))`; c_0 is a unit mass at 0.
With delta=j-(m-1), the influence is
```
W_h(j) = 1 + sum_{t=0}^{h-1} c_{h-t-1}(floor((delta+2^t-1)/2^(t+1))).
```
For u=m-1, r is 0 or m and s is arbitrary: exactly one contribution per j.
Otherwise t counts trailing ones of u. The low digits of r-s run once each
through the consecutive representatives from -(2^t-1) to 2^t. Higher
digits of u and u+1 coincide; each high digit of r-s has multiplicities
1,3,1 for -1,0,1. This gives the displayed formula. The coefficient
recurrence is c_l(2x)=3c_(l-1)(x), c_l(2x+1)=c_(l-1)(x)+c_(l-1)(x+1).
Its maximum is 3^l only at zero, so delta=0,1 give the exact maximum and
no other sites do (for h=0 there are only those two sites). Both outer
sites are outside every t-band; t=0 covers all interior sites. Hence the
minimum is one and exactly at the ends. In particular there cannot be an
all-site single-erasure repair just from these eligibility reads.

The sum of all column influences is
2m+sum_t 2^(t+1)5^(h-t-1)=(2/3)(5^h+2*2^h).
Direct binary support enumeration through h=8 agrees with the formula.
Preserving even all site marks still does not fix the fold signs; the
source's actual-prime examples test that distinct obstruction.

## Three archive bridges

* [Rule 126 fixed columns](https://github.com/eliottcassidy2000/math/blob/2dc90de911f1b7c4e4d4d68a0e1d702cda1f69ec/research/hardy-rule126-stern-hyperbinary-fixed-column-counts.md): its ordinary Stern recursion and this weighted one share the odd-index sum; the even index here carries a factor of three due to the three distinct zero-displacement choices.
* [Powerful-window same-site allocation](https://github.com/eliottcassidy2000/math/blob/2dc90de911f1b7c4e4d4d68a0e1d702cda1f69ec/research/weil-powerful-mixed-layers-total-site-share-box-spline.md): adding two hidden layer allocations yields a box spline; here the analogous pushforward is the discrete convolution of a block interval with the high signed-digit measure.
* [Tournament Gray cube](https://github.com/eliottcassidy2000/math/blob/2dc90de911f1b7c4e4d4d68a0e1d702cda1f69ec/04-computation/gray_code_s160.py): Gray order is a walk of single-input flips. On this activation image its steps have the fixed, highly nonuniform Hamming costs W_h(j), rather than unit cost.
