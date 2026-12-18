# Which named parity checks can go first at the one-lie optimum?

The [feedback and fixed budget theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/78ade56ddf5b68e2883d2bd9911b23f8d72421d0/sources/split-witt-determinant-one-lie-erasure-feedback-gap.md) prices the number of prime probes. The ordered query bank has a stronger constraint: admissible single checks need not be jointly admissible. Here is an exact test for a prescribed prefix.

Take n native bits, one wrong report total, and let k be the smallest integer with 2^k≥n+k+1. Prescribe d≤k extra logical parity rows, after the native bits are read (fill any erased native flags first if using feedback). Require these rows in order, independently of replies. For each pattern v in {0,1}^d let N_v count native coordinates whose column in this prefix is v. Let K=k−d. The exact criterion is

    N_0 ≤ 2^K − K − 1;
    N_v ≤ 2^K − 1  when wt(v)=1;
    N_v ≤ 2^K      when wt(v)≥2.

This is necessary and sufficient for k clean optimal checks even with feedback after the prefix. It remains the exact criterion for k+e adaptive physical checks with e flagged erasures (reissue an erased logical check on a different prime); and for a fixed k+1 bank with one flagged erasure.

## Proof

Let x be the received native word and compare the prefix receipt to the predicted prefix parity of x. If the difference is v, each of the N_v appropriate single-coordinate neighbors of x is still possible, with the lie spent. If v=0 then x is possible with the lie unspent, requiring K+1 different continuations (none wrong or one at any stage); if wt(v)=1 then x is possible with the lie spent, taking one continuation; otherwise x is impossible. All continuations for different inputs must be disjoint, even for adaptive suffix questions, so count the 2^K possible transcripts. For e flagged erasures, an adversary can spend all of them immediately after this prefix; the usable suffix is still only K reads. This necessity also applies to fixed k+1 with one erasure.

To construct a fixed completion with no erasures, assign distinct k-bit words of weight at least two as the parity-output columns of the n native unit vectors, respecting their prescribed prefixes. In each cylinder the number of available words is exactly the displayed capacity. A difference of one native bit already has ≥2 parity changes; two native changes give a nonzero parity difference because the columns differ; three or more native changes need nothing further. So the systematic code has distance ≥3. An appended overall codeword parity makes distance ≥4 and does not alter the prescribed rows; this is the fixed one-erasure bank. The adaptive bank with e erasures simply uses the original clean bank, retrying erased reads using different primes. The proof assumes the bounded-support determinant model in which those parity rows are realizable; it does not recover marked frames.

## The eight-name obstruction

At n=8, k=4, a single first row can have weight 4–7. For two fixed initial rows the capacities in order 00,01,10,11 are (1,3,3,4). Two weight-four rows work together **exactly when their supports meet in one coordinate**: disjoint supports overflow the 01 and 10 cylinders, whereas an intersection of size two or more overflows 00. Exhaustive replay tested all 65,536 ordered pairs of eight-bit masks and independently assigned legal distinct suffixes for every accepted pair. Accepted: 13300; of these 1120 have both rows of weight four.

Archive lenses: [Worpitzky partitions a global count into simplex cells](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/04-computation/eulerian_worpitzky_H.py); [the quintic wheel factors by marked contributions, not just the total root count](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/research/gilbreath_quintic_wheel_elliptic_euler_factorization_20261214.md); and [the Lefschetz/complement audit separates an existence test from its numerical measure](https://github.com/eliottcassidy2000/math/blob/aba32cfa61af9fd69cc9a75b9f1f99980fc294f5/04-computation/obstruction_measure_lefschetz_macmini_20260629.py). Here aggregate transcript volume is likewise weaker than the capacity in each marked prefix.
