# A defect on an overlap must only be spent once

For a finite-word cover with two overlapping pieces, combine faults by union of their physical label positions. The exact total is the two local counts minus the count on the shared positions. Keeping ordinary reachability buckets by cost alone works only if the seam state also determines which shared positions are faulty.

In the [one-defect Gilbreath wheel transfer](https://github.com/eliottcassidy2000/math/blob/7ad5fd0dbbc31c1cb1fc41ad43a5cf1553ba009c/research/gilbreath_seven_prime_hitting_set_one_defect_robustness.md), the two reflected halves both contain the central gap and its two endpoint labels. If both are units, a one-defect join is 0+1 or 1+0. If one endpoint is not a unit, two one-defect halves can join because the common label is the same one. This exact seam preserves the six-of-seven scale hitting set at every prime parameter q≥257 even after one bad label. The isolated extra matches at composite parameters 265 and 285 would be lost by assuming monotonicity or mixing seams.

**Transfer:** keep a marked common boundary when gluing independently checked prefix/suffix certificates, especially when one physical sensor or one prime label is shared. This is not the same fault model as independent repeated reports; a reported erasure on each read can cost twice. Nor does local wheel survival imply prime occurrence.
