# Rule 30 inverse stacks first beat 3r+1 at seven layers

The [alternating reset](https://github.com/eliottcassidy2000/abstract-structures/blob/19e81a568d8d7f95b99ff6645917cf12c195d66a/abstract-concepts/rule30-deterministic-inverse-stack-reset-length.md) is not optimal at every depth. In right-to-left scan order, the exact minima at depths 1 through 8 are **4,7,10,13,16,19,20,22**. In particular the shortest seven-layer reset needs 20 rather than 22 symbols. One is

    01001010101100000110

and flipping its last bit works too. Appending 10 or 11 to the displayed word gives the depth-eight optimum. This is a deterministic shared-input result, not the distributional [2r mixing law](https://github.com/eliottcassidy2000/abstract-structures/blob/9e1b6fe77d3747c1eff09630f267d2a176b54d54/abstract-concepts/rule30-two-reverse-tail-law.md).

## The seven-layer word gives a repeatable 18-symbol block

The bottom two emissions of the displayed word are 01, in scan order, for *every* entering state. They already supply the first two inputs of the same word for the next seven layers. Once the upper seven-layer state is known, each newly emitted symbol can be set to either value: the new top input is XORed with a known bit at each layer. Thus append only the remaining 18 prescribed symbols at the seam, compiled through the upper stack. The new deepest layer again ends with 01. The compiled word is deterministic: no observation of the entering state is needed. The same overlap lets a final alternating reset start using those two bits.

For r=7q+s, q≥1 and 0≤s<7, the universal reset length is therefore at most **18q+2** when s=0 and **18q+3s+1** otherwise. The asymptotic upper slope drops to 18/7; the optimal slope remains open. No deterministic lower bound is inferred from fair mixing.

## Finite exact replay

Encode each layer's two bits as previous·2 + current. For input bit a, put b=a XOR (pair!=0), update the pair to 2·current+b and send b to the next layer. Enumerate subset states starting at all 4^r packed states:
1. For each unseen reachable subset, apply both symbol transitions.
2. Store sorted deduplicated images by their integer-list key, globally across lengths.
3. Stop at the first singleton. Keeping only the first occurrence of each subset cannot discard a shorter reset.

For r=6,7,8 the preceding frontiers have 26,694; 96,198; and 470,130 previously unseen nonsingleton subsets respectively, at lengths 18,19,21. Checking the witnesses on every state also gives bottom common suffix 101 at depth seven and 10 at depth eight. The penultimate and last emissions suffice for the splice above. None of this shows that the compiled words occur on the physical impulse orbit.

## Why a layer-at-a-time proof cannot find the improvement

Consider a deliberately restricted certificate: at each seam retain only the longest common output suffix from the layer above, discard the earlier history, and let the next layer enter that suffix in any of its four states. The best possible r-layer certificate of this kind takes **3r+1** input symbols, even if the input need not be periodic.

Indeed, encode the state as (previous,current). On the last merging step the previous image cannot be a singleton and every pair that merges must have the same current bit (the update retains that bit). States 00 and 10 have different OR values and do not merge. The only possible premerge set is therefore {01,11}. The two emissions immediately preceding the merge are, in temporal order: a disagreement (the previous bits of 01 and 11) and unanimous 1 (their current bit). Thus the common suffix begins **one step before the merge**, with a 1. The earliest one-layer merge is tick 4 (words 0100 and 0101); starting with 1 it is tick 5 (10100 and 10101). These small claims follow by applying the four-state transition to the sixteen four-bit words and the thirty-two five-bit words. Thus each seam costs a loss of at least two symbols at the first layer and at least three at every later layer, as its input starts with 1. Add two symbols for the final state's two agreed bits: 2+3(r−1)+2=3r+1. Alternating input attains the staged bound (its first common suffix starts with 1010… and the following layers lose three symbols each).

The seven-layer witness instead retains correlations between layers: on all 4^7 entering states, the first indices of the final common output suffix, zero-based, are **2,6,9,13,17,18,17** at layers 1 through 7. In particular, at index 17 the seventh layer emits a universal 1 even while the sixth layer's emission varies. Its state-dependent OR absorbs that disagreement. This is a named-input cancellation that a layerwise suffix certificate deliberately forgets. It also explains why searching only cycles of synchronized periodic suffixes cannot beat the alternating slope of three.
