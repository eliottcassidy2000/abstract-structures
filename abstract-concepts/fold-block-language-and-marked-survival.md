# Fold-block language and marked survival

**Carrier:** width-W intervals with their left location, not a scalar width. **Move:** absolute reflection, retained only if isometric on the interval. **Invariant:** existence of a path through one component. Each fold word has an isometric subinterval covering its full image, so no information is lost by asking for such a path.

**Smallest kind of failure:** seeing every k-letter word somewhere in a stream supplies word existence but not a global reset until the block bank contains a word that destroys width W in every interval. With all centers 1,…,M, every k-word can recur periodically while ceil(M/2^k)+1 addresses survive. For the extreme pair it can be max(1,M−ceil(k/2))+1.

**Exact repair:** check the one-component language, not just the substrings or individual letter frequencies. Reversibility of isometric edges makes a closed-walk certificate possible. Neighbor: [staircase address and survival](gilbreath-staircase-address-survival.md). [Proof and sharp families](https://github.com/eliottcassidy2000/each-problem/blob/710bbeec95e07b9c317b8db6c57c34d21efb464f/gilbreath/fold-register-universal-block-width.md). No actual-prime realization is asserted.
