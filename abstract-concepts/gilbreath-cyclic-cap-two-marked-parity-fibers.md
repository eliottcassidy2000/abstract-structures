# Cyclic cap-two Gilbreath: exact integer fibers behind the same binary output

For the synthetic cyclic strip let T(a)_j=|a_j−a_(j−1)| on a ring of width n, all initial values in {0,1,2}. Write S for the shift and D=I+S over F₂. This transports the [path-strip marked fiber mechanism](https://github.com/eliottcassidy2000/abstract-structures/blob/134e891a66a312a97f73868c4d955458431027a0/abstract-concepts/gilbreath-cap-two-sparse-clock-all-iterate-fibers.md) around a ring. The [positive seam](https://github.com/eliottcassidy2000/math/blob/3ac6b7fecbece3a15f4487583b3afa1f645980a5/research/koizumi-positive-cycle-complete-smith-form.md) and [negative seam](https://github.com/eliottcassidy2000/math/blob/e8b5f0d58b0bc09e8ba7d978a178dd7a60594379/research/koizumi-negative-cycle-fold-and-smith-defect.md) both use layer elimination and a cyclic polynomial to recover hidden independent directions. Here those directions index nonlinear integer fibers; only the all-even initial branch uses the uncut cyclic operator.

Fix initial parity p. If p is nonzero, call j eligible if its entire backward interval j−t,…,j avoids the ones of p. Let m be the number of even initial sites and r the number of eligible sites. Then above final parity D^t p, all 2^r assignments of height 2 at eligible sites occur independently. Each has exactly 2^(m−r) initial lifts of parity p. To combine different p with the same final parity, sum these contributions for the chosen named set of height-two sites.

Proof: a site of height 2 has identically zero parity at that site through its history. Induct on time. If the vertical parent supplied 2, use its trace. If the left parent supplied 2, that left site's parity was zero at every earlier time, so the terminal site's parity was constant by D; it finishes zero. The trace vanishes iff the initial interval is entirely even: each successive parity equation reaches one new left endpoint with coefficient 1, so it is triangular. On that interval the hot bits a/2 update by D. Choose any initial odd site as the cut. Every eligible interval avoids it, hence the marked output rows cut into line intervals and are triangular with self-coefficient 1. If p=0 there is no such cut: the entire hot vector evolves by D^t and has the cyclic rank instead.

## Exact overrepresentation of the integer zero

Put e=2^v₂(n), k=min(t,e). Multiplication by (1+X)^t modulo X^n−1 has binary nullity k. No nonzero parity word p with D^t p=0 has t+1 consecutive zero bits; the monic recurrence of order t would propagate those zeros through the ring. Thus all the nonzero phases that map to binary zero feed just *one* integer output: the zero array. The all-even phase gives the image of D^t on the hot vector, of size 2^(n−k), and supplies 2^k lifts of every one of those outputs, including zero.

For e a power of two let W(e,k;z) count the Hamming weights in the kernel of D^k on the e-ring. Then the total number of lifts of the integer zero (with no restriction on initial parity) is
```
2^k + 2^n [ W(e,k;2^(−n/e)) −1 ].
```
Indeed every kernel word on the n-ring repeats an e-block, since D^e=I+S^e and ker D^t=ker D^k. Its initial ternary lifts number 2 to the number of even sites. At t≥e the formula simplifies to 2^e+(2^(n/e)+1)^e−2^n. For example on an 8-ring at t=8 all 3^8 initial ternary words yield zero; on a 12-ring at t=4, zero has 2,481 lifts, while each of the other 255 even outputs has only 16 lifts.

For fast exact evaluation at e=2l, split into two halves. If k≤l the halves coincide, giving W(e,k;z)=W(l,k;z²). If k=l+r, the XOR of the halves lies in the l-ring kernel at depth r; each position of its weight w contributes 2z, and every other position contributes 1+z². Thus W(e,k;z)=(1+z²)^l W(l,r;2z/(1+z²)). Start with W(e,0;z)=1 and W(1,1;z)=1+z. This recovers the weighted hidden phases rather than just the dimension.

Checked by direct ternary replay: 80 width/time censuses for final even output, and 2,223 initial nonzero-parity branches. Reproduce by enumerating n=1…8, t=0…9 for the first claim, and n=1…7, t=0…8 for the second; within each branch enumerate choices 0/2 at even input sites, enter 1 at odd sites, iterate T, then histogram the final words. A ring with artificial wraparound is not the open prime array. No prime parity law, entrance into cap two, or Gilbreath conjecture is inferred.


## Exact nonlinear preperiod and eventual clock

The entire recurrent set is C ∪ 2C, where C = im D^e is the stable binary ring. Its size is 2^(n−e+1)−1. The first time at which the full ternary image equals this set is max(e,n−1).

Indeed the all-even initial branch always remains all-even and, by time e, reaches exactly 2C. Every other branch is binary by time n−1 because every backward interval then sees the whole ring and contains an initial odd site. After time e its parity is already in C. Conversely all of C and 2C occur at every time by invertibility of D on C. Sharpness of e follows by restricting to binary seeds with nonzero nilpotent component after e−1 steps. For n≥2, sharpness of n−1 follows from one odd site and one height-two bit at the unique address whose n−1-cell backward interval avoids the odd site at time n−2. Then it still has a 2, but by time n−1 it is forever binary.

The nonlinear eventual global period is therefore exactly the multiplicative order of 1+X modulo (X^n−1)/(X+1)^e over F₂ (period 1 on the trivial stable space). On odd rings this is the inverse of the [moving Koizumi–Gilbreath clock](https://github.com/eliottcassidy2000/math/blob/2f3ee85096ead9462e5948b2c345565912c77c9e/research/littlewood-koizumi-seam-gilbreath-mersenne-clock.md) on the same even-sum subspace. Thus the odd Mersenne widths n>1 have exact integer eventual global period n, but the integer full-image transient is n−1, not the binary transient of one. Exhaustive image iteration checked widths 1 through 10.
