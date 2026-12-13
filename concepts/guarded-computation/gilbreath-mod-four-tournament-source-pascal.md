# Tournament XOR plus a signed height comparison gives the exact mod-four array

The [four-vertex XOR chart](https://github.com/eliottcassidy2000/abstract-structures/commit/0c59c9e61adfce42316ed7e0636cd5f4bceefa4e) reads two marked input bits. It can be lifted exactly one bit without retaining full heights in every *output*, provided one keeps the ordered comparison precisely at mixed-parity folds. This is an exact representation of the integer array modulo four, not a rule for determining those comparisons from residues alone.

Write H(t,i)=b(t,i)+2e(t,i) mod 4, with bits b,e. Define the source c(t,i) to be one exactly if the two parent heights have opposite parity and the smaller parent is the odd one. Then with (D f)_i=f_i XOR f_(i+1),
```
 b_(t+1)=D b_t,
 e_(t+1)=D e_t XOR c_t,
 e_t = D^t e_0 XOR Σ_(s<t) D^(t-1-s)c_s.
```
Indeed |x−y|=x+y−2 min(x,y); the carry in x+y from the low bits is their AND, which cancels the minimum's low bit on equal-parity parents. On mixed parity there is no carry and the minimum contributes the stated ordered mark. Thus same-parity contacts do not need an ordered comparison for this precision. Each summand is the same marked K4 parity read, with a separate source exactly where the local XOR was insufficient.

At the wall, a single source at (s,i) can first arrive at time s+1+i. Later it arrives at time s+1+d exactly where the binary digits of i are a subset of those of d. This follows from expanding D^d, or by factoring (1+z)^d into its binary powers. For 0≤d<2^m and i<2^m, the packet has exactly 2^(m−popcount(i)) arrivals. Multiple packets superpose by XOR, so the height-comparison ledger is indexed by its wall footprints and not merely by how many mixed comparisons occurred.

The input second-bit term must be kept too. A nonzero second bit certifies a nonbinary half-gap output, but its vanishing alone cannot rule out height four or higher. On a certified cap-three strip this bit exactly detects nonbinary values. Nothing here bounds the ordering sources on actual primes, or supplies an integral global object.
