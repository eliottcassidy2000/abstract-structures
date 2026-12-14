# The quotient can merge many pulses, but needs a mark at their first collision

The [one-integer seam probe](https://github.com/eliottcassidy2000/math/blob/a56b4584abf06d28cf1f9f8fe1723b1ab1a31705/research/gilbreath_single_integer_seam_probe_sharp_three_five_20261214.md) packs a two-route observer. Here is a front-end test for when that observer suffices on a larger cone. It works for arbitrary integer cap and modulus, but does not extend automatically past the first marked collision.

Fix m≥3. Write each input as an integer multiple of m or a nonzero slot in a cell. Replace multiples by their exact quotient and all nonzero slots by their half-integer midpoints. The support of half-integer entries in the formal quotient array is a binary adjacent-XOR array (the four-vertex tournament comparison), whether or not we keep the true fine slots.

As long as an update never compares two half-integers, the quotient tracks the original array exactly: integer–integer is ordinary integer subtraction in absolute value, and integer–half-integer transports the single fine slot either unchanged or reflected. There is no branch ambiguity in either of these operations. Consequently, **the earliest place where the quotient can require any extra mark is determined by the initial support bits alone**: the first row containing two adjacent half-integers that are both parents of a cell in the requested cone. The two paths leading to each such collision can be treated by the existing integer stamped probe, because before this collision each individual nonzero slot follows one named route. If several first collisions are present, none depends on the outcome of any other.

At that collision, with midpoint values A,B and fine slots s,t, the actual seam is

    |m(A−B)+s−t|.

It is a multiple of m iff s=t. If the slots differ, the quotient's output is an integer but the actual output belongs to a half-cell, so the support XOR would thereafter give the wrong input unless we explicitly insert this new marked pulse. In particular at modulus three, on a row with complementary incident slots, coarse zero guarantees a binary local seam but does not by itself say whether that seam introduces a new nonzero slot. The appropriate restart is to take the actual midpoint determined by the signed slot difference and coarse difference, not just the formal XOR output.

## The global first-collision screen is very strict

On a full two-sided tape, an isolated support bit already produces an adjacent pair at the next row. In fact the only binary rows with **no adjacent ones at either of the first two rows** (top and after one difference) are top rows that are identically zero. To prove this, if the top has no adjacent ones then each 1 has two zero neighbors. Its two child cells are therefore both 1 and adjacent. On finite cones this shows that every marked top input that survives two collision-free stages must sit on the cone boundary. This recovers why the two exterior ports are special; a multi-run proof cannot assume a globally collision-free interior. It must cut at actual collisions and carry the new slot forward.
