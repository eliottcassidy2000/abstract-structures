# Lexicographic span wheel for positive prime-gap differences

**Carrier and marks:** admissible gap words with a fixed cap, the last gap and its absolute first difference, and the residue in a fixed prime wheel. Zero first differences are still legitimate states; equality of successive first differences is a failed output.

**Operation:** use a finite graph on (residue, last gap, last difference) and rank states by maximum future length then minimum total span. A back-edge check certifies acyclicity of the reachable graph in this case; ties recover all shortest extremizers. The unique shortest admissible 16-cell cap-nine extremizer has span 172. [Pinned proof](https://github.com/eliottcassidy2000/math/blob/6767323282bdb53b3ab87ffb2f05580c95b68d7b/research/heraclitus-gilbreath-positive-cap-nine-minimum-span-172.md).

**Preserves and forgets:** admissibility and local rule survive quotienting by the wheel. Actual adjacency does not; the prime scan produces only eight through 100 million, and the 16-cell realization still depends on Dickson. This is not the left-wall conjecture.
