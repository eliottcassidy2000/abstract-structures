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
