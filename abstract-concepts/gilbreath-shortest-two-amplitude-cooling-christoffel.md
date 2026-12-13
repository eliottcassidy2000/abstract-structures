# Sharp two-amplitude cooling: every letter count is forced

This closes the general shortest-word question in [Shannon’s two-amplitude Euclidean donor construction](https://github.com/eliottcassidy2000/math/blob/42f8e9ad07b420915735c482254cb51f1706b780/research/gilbreath_two_amplitude_euclidean_donor_words_20261213.md). Compare the [marked chronology and signed partition](https://github.com/eliottcassidy2000/abstract-structures/blob/c6210e646aba2e72982a585c38b1ba7bca20f637/abstract-concepts/gilbreath-post-merge-chronology-loss-and-signed-partition.md): the new count uses signed lifts of a *whole interval*, not one entrance.

**Theorem.** Fix integer amplitudes a>b>0 and g=gcd(a,b). Every ordered word that folds the entire interval [0,a] into [0,g] contains at least **b/g−1 copies of a** and **a/g−1 copies of b**. The Euclidean word attains both independently, so its length (a+b)/g−2 is sharp for every pair. There is also a nonrecursive description of an optimal word: list all *proper* positive multiples of a and b below lcm(a,b), in increasing order, and read the amplitude of each multiple. This word is the central palindromic part of the corresponding two-period cutting sequence.

## Lower bound: each zero needs its marked residue

Divide all inputs and amplitudes by g; write A=a/g, B=b/g, and let α,β be the numbers of the two letters. On an integer input x, output parity is x−αA−βB mod 2 regardless of reflection signs. Because the entire nonnegative entrance interval is sent into [0,1], every input of parity αA+βB in [0,A] goes to zero.

Unfold the absolute values at a zero endpoint. Each occurrence contributes its amplitude with either sign, giving
```
x + m A + n B = 0,
m ≡ α (mod 2),  |m|≤α,
n ≡ β (mod 2),  |n|≤β.
```
Allow signed entrance x as well by running from |x|; for negative x, negate the whole zero relation. Negation preserves both coefficient parities. Thus every integer x of the required parity in [-A,A−1] must have the displayed certificate. There are exactly A distinct such residues modulo 2A. But modulo 2A the contribution mA is fixed by α, and n has only β+1 possible integer values. Therefore β+1≥A. Using instead the signed range [-B,B−1] and reducing modulo 2B gives α+1≥B. No assumption about how often the trajectory actually reflects is needed; keeping the signed coefficient *parities*, not merely a mod-gcd residue, is what supplies the lower bound.

## The optimal word without recursion

For coprime A>B with A=qB+r and r>0, the Euclidean word first reads q copies of B, and then follows the word for (B,r), translating each r-letter to A followed by q copies of B. In the sorted-multiples description there are q B-letters before the first A-letter. More generally, before the j-th A-letter (1≤j≤B−1), the number of B-letters must be floor(jA/B). The recursive word places floor(jr/B) unchanged B-letters before its j-th r-letter; the initial q letters and the q-letter blocks after the preceding j−1 expanded r-letters add qj. Since the two counts agree at every A position and the total counts agree, the words are identical. If r=0, coprimality gives B=1 and the word consists of A−1 copies of B, as required. Reflection about half the common period pairs every multiple of the same amplitude, proving the palindrome.

Example: a=8,b=3 gives multiples 3,6,8,9,12,15,16,18,21 and fold word **3,3,8,3,3,3,8,3,3**. Seven copies of 3 and two copies of 8 are forced in any successful uniform word. The lower bound does not depend on sorting choices, and the theorem does not require that the actual prime diagonal contain this optimal word.
