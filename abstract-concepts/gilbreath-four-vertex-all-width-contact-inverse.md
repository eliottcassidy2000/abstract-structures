# Marked K4 contact decoding at every strip width

The [odd-reset theorem and marked four-vertex XOR](https://github.com/eliottcassidy2000/abstract-structures/blob/ac0a2cdfb616e31c7989ec2b631e2ab70a6e9c7f/abstract-concepts/gilbreath-marked-k4-contact-reset.md) identify the first orange wall cell. The [parallel zero-block note](https://github.com/eliottcassidy2000/abstract-structures/blob/208452b6644e650afd0befd38df4d75c382959bc/concepts/guarded-computation/gilbreath-cap-two-no-hidden-cancellation.md) observes that in a wall parity-zero block [a,b), a contact has the same expiry b, and gives the two-sample inverse at dyadic widths. Here is the exact converse read for *every* width.

Assume an actual cap-two strip of width r, and choose a zero block after an odd reset. Let w_t denote the height-two wall flag and z_s the height-two contact at column r. For a≤s and s+r<b, the exact inverse is
```
z_s = XOR of w_(s+r-j) over all submasks j of r,
```
where wall flags before t=a are interpreted as zero for this block, not read from the previous block. This convention does not erase a valid contact. If s−a≥r, every listed flag is within the indicated zero block and no padding is needed.

**Convolution proof.** The length of the leading even run on row s is b−s, since it falls by exactly one per step until the first one reaches the wall. No contact from before the block contributes. As long as t<b the causal first-hit formula therefore has generating kernel z^r/(1+z)^r over the binary field, because the age r+k coefficient is binom(r+k−1,r−1). Multiplying by (1+z)^r and removing the dedicated delay z^r gives the claimed inverse. Lucas's rule identifies exactly the submask terms. Dyadic r uses two samples, r=3 uses four, and r=7 uses eight; the marked four-vertex switch of the previous card computes each two-input XOR when composing the bank.

**Sharp as an observation budget on the model.** On an all-even strip, arbitrary height-two contact bits are legal and the causal kernel has leading coefficient one after its delay, so any finite wall-flag word after the delay can occur. This model can be preceded by an odd reset by taking the initial row all ones, then using even boundary heights from the next tick. Thus one cannot omit any of the submask samples in an interior read of a single contact, even with adaptive observation. A flip of the omitted wall flag changes the unique decoded contact. The exact required number of wall samples is 2^popcount(r) in the worst case, and combining them uses exactly one fewer binary XOR gates: every listed input must connect to the output in a fan-in-two circuit. Smaller boundary prefixes use exactly their in-range submask terms.

This is about height-two flags on a certified strip. It does not constrain which wall words occur on the actual primes or furnish the missing cap.
