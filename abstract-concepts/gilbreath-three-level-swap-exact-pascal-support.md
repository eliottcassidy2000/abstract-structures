# Exactly which adjacent swaps can change a three-level Gilbreath apex?

The [actual prime-window swap](https://github.com/eliottcassidy2000/abstract-structures/blob/6c1c366fafa011b338fb709ca05d650f573dcb52/abstract-concepts/first25-two-lies-touch-threshold-gilbreath-swapped-gaps.md) found two tapes with the same half-gap multiset and parity but different apices at consecutive-prime windows starting at 241 and 541. Here is an all-width law for its mechanism.

Take any tape of M≥2 positive half-gaps taking values in {a−h,a,a+h}, with integer h>0, and forbid neighboring opposite extremes a−h,a+h. Let e_i mark a noncentral value (indices 0,…,M−1). The first absolute-difference row is exactly h times (e_i XOR e_(i+1)): neighboring extremes of opposite sign are the only case that could produce 2h and break this rule. All subsequent rows are h times the binary Pascal-XOR difference array. Therefore the top apex of the original tape is

    h · (XOR over i⊆(M−1) of e_i).

Now swap positions i and i+1, provided the new tape still has no neighboring opposite extremes. If the swapped entries are one central and one noncentral, the two apices differ exactly when

    binom(M−1,i) + binom(M−1,i+1) = binom(M,i+1) is odd.

When they differ, the absolute change is exactly h. If both marks are the same, the apices stay the same. All h-even examples preserve the full original parity word, as well as the multiset. The sensitive centers i+1 are exactly the proper nonempty submasks of M, so there are 2^popcount(M)−2 of them. Every such position is realized by a single noncentral pulse on an otherwise central tape; thus this support is exact, not just an upper limit.

- At power-of-two M, no adjacent swap of this form affects the apex.
- At M=2^b−1, every admissible central/noncentral adjacent swap is sensitive.
- The observed tapes (5,3,3,3,1) and (3,5,3,3,1) have a=3, h=2 and M=5. Their swapped center is 1, a submask of 5. More explicitly M−1=4 has submasks 0,4; the first tape's endpoint marks cancel and the second tape's do not. Thus the apices are 0 and 2 without reconstructing their arrays.

The location of the moved pulse is the missing read; its size and histogram cannot substitute. This is a restricted consecutive-window mechanism with actual examples, not an assertion that arbitrary pulses arise on consecutive primes or that the leading prime-2 wall fails.
