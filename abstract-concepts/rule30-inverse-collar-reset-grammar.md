# Exactly which shared Rule 30 words erase inverse collar state?

The [compact ancestor screen](https://github.com/eliottcassidy2000/abstract-structures/blob/9c1f8ec9f2e68a911aee4458bc804ce788fa0d94/abstract-concepts/rule30-all-symmetric-annulus-edits-ancestor-screen.md) scans a cut from right to left. At output bit s the incoming two predecessor bits (u,v) move to (s XOR (u OR v),u). Start with any of four incoming states. A common output word synchronizes if all four states leave it in the same state. Such a word prevents any dependency on the unknown right boundary from reaching farther left in that reverse step.

**Exact language.** The words that do not synchronize, written in scan order (right to left on the picture), are
```
1*  OR  1* 0 (0 | 110 | 111)* (empty | 1 | 10 | 11).
```
The unique shortest synchronizing words are `0100` and `0101`. These occur in picture order as `0010` and `1010`. No inference about their availability on a particular physical orbit is made just by describing the language.

Proof: number a predecessor state by 2u+v. The zero and one act respectively as [0,2,3,3] and [2,0,1,1]. Encode a reachable set by its four-bit mask. Before absorption into a singleton, masks 15 and 7 are equivalent (both loop on 1; 0 goes to the next class). Masks 13, 9, and 5 are a single class A. A reads 0 back to itself and 1 into mask 6. From 6, 0 goes to mask 12, from which either next bit synchronizes; 1 goes to mask 3, whose next bit (either choice) returns to A. This gives the grammar, including the possible final unfinished loop. Every state and transition is explicitly accounted for.

The complete-loop counts have generating function 1/(1−z−2z³). The number of unsynchronized words of length n is Θ(λ^n), with λ the positive root of λ³−λ²−2=0 (about 1.696). In particular a uniform independent length-n shared collar fails to reset with exponentially small probability; this is a synthetic sampling statement, not a bound on actual Rule 30. The direct Rule 90/150 analogue in this inverse register has permutation transitions instead of these mergers, so it does not supply the same reset.

For the unchanged 17-bit reflected edit rule (fixed relative distances from each rim), the actual singleton cuts at times **96, 128, 256** independently give the same entire admissible-ancestor census: 131071, 131071, 98303, 49151, 30207, 6655, 3871, 1535, 1235, 247, 110, 49, 26, 4, 0. The last four masks at depth 13 are 13040, 21657, 22255, 108219. Time 64 differs, with one additional backward step possible. Use the linked screen with N set to each of those times and edited coordinates I±(N−32+j), 0≤j<17. This observed agreement motivates a periodic collar argument but is not an infinite-time result.

## An obstruction at genuine dyadic cuts: a single edit produces a long inverse tail

Fixed-width independent collar tests cannot be justified merely by letting the physical time grow. In right-rim coordinates j=t−x, take a genuine dyadic cut at t=2^k, k≥34. The first k+1 bits at this cut are the singleton 100…0. Indeed the forward right-frame map is triangular with each bit toggled by a function of lower bits, so on j=0,…,k its order divides 2^k: successively adding one bit multiplies the possible order by at most two, and bit zero is fixed.

Now change the right bit at j=32, with its mirror also toggled as in the 17-bit experiment. For any backwards row constrained by the true right boundary, inversion in the moving coordinates is
```
P_j = R_j XOR (P_{j−1} OR P_{j−2}),   P_{−1}=P_{−2}=0.
```
At reverse depth 1 the genuine prefix is all ones; the edited precursor differs only at j=32 on this prefix. At reverse depth 2 the genuine prefix is the repetition 100, and the edited version shifts that repetition by one phase starting at j=32 (the first edited bit becomes one at j=32). Thus on every j=32,…,k the disagreement is exactly the repeating word 110. The mirror edit is too far away to affect these right-to-left calculations.

Consequently the right-boundary-determined candidate can differ arbitrarily far inward after **only two reverse steps**, despite genuine 16-site exterior collars and a symmetric pair of edits. This is a finite-prefix statement at each actual dyadic time and a nonuniformity statement as k grows. It does not assert that these edited rows have two globally compact parents at all those times. The backward candidates' far-left support still needs to be checked. The key distinction: a common collar *can* reset the inverse memory, but the all-one word encountered here has no such reset.
