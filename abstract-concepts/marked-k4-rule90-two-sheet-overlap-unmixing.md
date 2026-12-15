# Marked K4 Rule 90 overlap: two-sheet separation

The [fixed directed square](marked-k4-xor-and-gilbreath-even-block-restart.md) retains two independently marked diagonals. The signed Pfaffian reads the XOR, the simultaneous labelled test reads their product. For overlapping Sierpiński sheets, the product is a marked collision, not a third isomorphism class or a second parity count.

Given the initial XOR and initial collisions, each consecutive live-site pair contributes one resolving collision exactly at its gap depth. At observation depth T the only ambiguity is one simultaneous sheet swap per component formed by cutting gaps larger than T. Depth cutoff is the largest line gap (second-largest circular gap). The proof counts |A|−1 later binary probes for recovery modulo one swap, and proves no fewer can suffice. The distinction is between connectivity of marked stitches and the geometric area of the overlap.

[Proof and 2,048 exact rank checks](https://github.com/eliottcassidy2000/math/blob/3e83bad85830687d6ab012d5039d115d95ae2bec/research/fermat-k4-rule90-two-sheet-unmixing-sharp-gap-20261215.md). This does not supply sign marks or an integer-height bound for the physical prime triangle.
