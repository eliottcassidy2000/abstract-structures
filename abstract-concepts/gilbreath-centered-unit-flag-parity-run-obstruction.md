# An isolated central Gilbreath flag has two infinite reverse parity lineages

Take the five-cell reverse crop from the [integer height-ten certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/103c8693d3933f9f096f39e9ad12670709820d18/abstract-concepts/gilbreath-reverse-crop-interior-height-ten-half-depth-seventeen.md), in the specific terminal parity word 00100. The parity update is D(x)_i=x_i⊕x_(i+1). In an **integer** flag-free reverse path, any consecutive run of r odd entries in an output row forces an upward walk of r positive increments in its predecessor, so that predecessor's height is at least r. This necessary test is sometimes usable without tracking the even values.

**Exact obstruction:** the parity run-length test cannot give even a depth-dependent lower bound above three for this terminal word. At every reverse depth d≥1, exactly two parity histories avoid four consecutive 1s in every row, and each belongs to an infinite lineage. They are mirror images, not freely switchable.

The right lineage at depth d≥1 is `0^(d+2) w_d`, where the length-three suffix follows the period-four cycle
```
d mod 4:     1    2    3    0
w_d:        111  101  110  100
```
The left lineage reverses each row. At depth one, the only preimages of 00100 are 000111 and 111000, so no path passes even the run cap two. In general a binary D-preimage is uniquely determined by its first bit; the two choices are bitwise complements. With first bit zero, the displayed suffix recurrence is obtained by taking prefix XOR sums, adding one zero to the initial padding. The other choice starts with at least four 1s from the second reverse step on, so is inadmissible. Reversal commutes with D, proving the same uniqueness on the left. This proves the depth-uniform classification without enumerating full integer seeds.

In the right lineage the parity support stays within three cells of the right boundary, while the number of zeros grows with depth. Those zeros can hide *nonzero even* entries. The theorem therefore does not construct a height-three, or any uniformly bounded-height, integer lift. It localizes the failure of this run-only screen: one must pay attention to the even bridge through the growing zero-parity strip or retain more comparison data. It is a statement about the off-wall crop, not a result about consecutive primes or the prime-2 wall.
