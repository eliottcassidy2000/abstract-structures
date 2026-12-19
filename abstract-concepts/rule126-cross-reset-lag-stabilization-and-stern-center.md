# The lag histogram of Rule 126 triples crossing a reset

This concerns elementary Rule 126, started from one live cell. It uses the [global crossing and fixed-column offset description](https://github.com/eliottcassidy2000/math/blob/386e91ec541faba014b3564cd70c266033b764b7/research/fermat-rule126-global-fixed-column-four-progression-obstruction.md), not any pseudorandomness or generator model. It does not transfer a theorem to Rule 30 or the prime-gap fold.

Reflect to a positive column x and write x=X+k with X a power of two and 0≤k<X. In a cross-reset triple the last two times lie in a common block of length L with x<L≤2x. Thus L=2X, uniquely. Write their offsets from 2L−1 as d=x−i and j, respectively. The first time lies in the previous block, at offset e from L−1. The progression equation becomes

    e=2k−2i−j,   r=X+k−i−j,

where r is its positive lag. The complete count is one contribution at lag r for each i,j≥0 with 2i+j≤2k, e<X, and L−1−e≥x, such that d,j,e each pass

    z & floor((x−z)/2) = 0.

There is no overcount: the first time and lag recover the three offsets. For sufficiency, d and j are valid offsets in L, e is in the previous block, and the right-lobe Pascal index of each offset z is floor((x−z)/2). Its one remaining bound, that the index is at most the lobe row (block size−1−z), is automatic in the last block, and in the earlier block follows from x≤L−1−e. The mask is then exactly the binomial parity criterion.

## Stable near the power-of-two columns

For X≥8(k+1), the histogram as a function of *lag minus X* is independent of X. Indeed the temporal bounds on e become automatic. For d=X+k−i, the relevant bits are (k−i)&floor(i/2). For j and e, they are at most 2k, so the high summand X/2 in floor((x−z)/2) has no effect on the low bits they inspect. Equivalently one may use floor((k−z)/2) modulo any power of two greater than 2k and dividing X/2. This handles negative floors without a signed-bit convention. Swapping j and e fixes i and sends r−X to its negative, proving exact reflection symmetry.

The center r=X has j=e=k−i and count s(k)+s(k+1)=s(2k+1), for Stern's diatomic sequence s(0)=0, s(1)=1, s(2n)=s(n), s(2n+1)=s(n)+s(n+1). In fact, with z=k−i the surviving criterion is z & floor((k−z)/2)=0. Writing k=z+2u+ε with ε=0,1, this says the supports of z and u are disjoint. The disjoint bits give exactly the hyperbinary expansions of k−ε, whose counts are s(k−ε+1) by splitting on the units digit. In particular a power-of-two column X has exactly one crossing triple: (2X−1,3X−1,4X−1), including the small powers by the unsimplified test.

Direct iteration through time 2047 checked the exact (first time, lag) sets for columns 1–256, not just their totals. All 8731 triples agreed. Stable total counts for k=0,…,11 are 1, 2, 5, 3, 8, 9, 7, 4, 11, 15, 22, 13.

## Archive transfers

- April [Paley triple incidence](https://github.com/eliottcassidy2000/math/blob/f6a17c8a84854159bb95d0abd6f0f9685cbcdc81/05-knowledge/results/five_cycle_3design_s24e.out) has a conservation total that can hide marked incidence classes. Keep centered and signed lag counts separately, rather than only totals.
- August [delayed-word typing](https://github.com/eliottcassidy2000/math/blob/bf12ed9b60d798baec9b8b402e32fc991c735de9/01-canon/theorems/THM-3682-lrc-pure-role-to-lawful-target-leak-tariff.md) distinguishes present and transported rows. In the reset calculation the early offset e belongs to its own block; replacing it by a final-block address before reading can mask the required finite-propagation bound.
- November [fixed two-port compiler obstruction](https://github.com/eliottcassidy2000/math/blob/971e0f75fcbb9cb8d3d022956083dce9d2f18609/session203/twoport-digit-obstruction/PROOF.md) excludes a particular lossy fixed state. Here retaining i and one of j,e avoids identifying the two signs of a noncentral lag before they have been counted.
