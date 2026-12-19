# Genuine consecutive-prime silent swaps and their local stencil

The [46-gap silent move](https://github.com/eliottcassidy2000/math/blob/9e29d8072660511c16786f7b3f3d72d8f59e4ff2/research/nemenyi-gilbreath-cap-ten-frontier-four-admissible-words.md) has no known realization on consecutive primes. A different eight-gap stencil with the same central swap (3,5)↔(5,3) in half-gap units does have genuine realizations. For example:
```
21143 21149 21157 21163 21169 21179 21187 21191 21193
35963 35969 35977 35983 35993 35999 36007 36011 36013
```
Their half-gap rows are (3,4,3,3,5,4,2,1) and (3,4,3,5,3,4,2,1). The first two absolute-difference rows are distinct; at depth three both become (0,1,1,2,0). Thus named relative prime adjacency is genuinely lost, not merely possible under Dickson. This is an interior collision, not a conclusion about the wall starting at 2 or about realizing the 46-gap tape.

Let D denote absolute neighboring difference. At depth d, only windows touching the swap can change, and precisely d flanking symbols on either side suffice to test every such window. If these affected cells agree at depth d, any common continuation on either side leaves all later rows equal. If the two swapped values differ in parity, a window of length d+1 ending at the first changed site has one flipped input at an extreme carrying Pascal coefficient 1 mod 2. It never matches at any depth for which that flank exists. For an immediate merge, the values next to the swap on both sides must each equal the arithmetic midpoint, directly from |x−a|=|x−c|.

The exhaustive depth-three local census over half-gaps 1..5 with three flank symbols on both sides gives these numbers of flank pairs (first merge at the indicated depth):
```
swapped pair   depth 1  depth 2  depth 3
(1,3)              625      275     4576
(1,5)              625        0     1976
(2,4)              625      600     4104
(3,5)              625      275     4576
```
Opposite-parity pairs have zero matches at each depth. Direct replay: enumerate all 5^6 flank pairs for each central pair, apply D to both arrays for three rounds and increment only the first exact equality. The (1,3) and (3,5) counts agree also by the alphabet reflection x↦6−x, which preserves D. No general assumption of prime feasibility enters that table.

The complete prime scan through 10 million checks all eight-gap windows with gaps ≤10 and unequal central pair. An Eratosthenes sieve marks composites; insert each qualifying window into a dictionary keyed by the six ordered flank half-gaps and the unordered central pair, recording both central orientations separately. There were 935 qualifying occurrences and 38 distinct keys with both orientations. Of those, 1 merges at depth 1, 0 at depth 2, 3 at depth 3, and 34 do not merge by depth 3. The exact first-read witnesses for the four merging keys are:
```
[3,"3,4,3,3,5,4,2,1",[[21143,21149,21157,21163,21169,21179,21187,21191,21193],[35963,35969,35977,35983,35993,35999,36007,36011,36013]]]
[3,"1,2,3,1,3,3,2,1",[[416387,416389,416393,416399,416401,416407,416413,416417,416419],[41,43,47,53,59,61,67,71,73]]]
[3,"3,3,4,3,5,3,4,3",[[61631,61637,61643,61651,61657,61667,61673,61681,61687],[1202807,1202813,1202819,1202827,1202837,1202843,1202849,1202857,1202863]]]
[1,"2,3,4,3,5,4,5,1",[[780799,780803,780809,780817,780823,780833,780841,780851,780853],[2910199,2910203,2910209,2910217,2910227,2910233,2910241,2910251,2910253]]]
```

Atlas transfers: [marked cubic normalization branches](https://github.com/eliottcassidy2000/math/blob/a24ee520656aeb6420abe1c291ce629768eb3c7b/01-canon/theorems/THM-3908-quadratic-depth-common-zero-one-point-sextic-two-place-obstruction.md) gives a warning that agreement after projection does not identify an incoming branch; [geometric fibre reconstruction](https://github.com/eliottcassidy2000/math/blob/1d099f2c66dff8165559c48962b6f97fadd4c061/05-knowledge/results/continuing14_20260908_geometric_fibre_reconstruction.md) motivates adding a finer witness (here one named comparison at the changed gap); the [ramified named-port equality count](https://github.com/eliottcassidy2000/math/blob/c99c7ec6e6e65fd0e81c8f2d2211bfed050efed2/05-knowledge/results/session111_scale_connections_20261030/PORT_INFORMATION.md) gives a comparison with genuinely linear constraints. Here opposite-parity exclusion is linear, but the different same-parity equality counts require the integer folds.
