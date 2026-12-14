# Marked endpoint insertion and rectangle defects

**Aliases:** fixed-terminal insertion; endpoint transportation move; marked tournament gluing test.

**Carrier.** A labeled tournament and a matrix of Hamilton-path counts indexed by ordered start and end. On a start→end arc, provided the start has an in-neighbor, reinsert it after its last in-neighbor. The endpoint remains fixed, so a count at a single matrix position is bounded by the sum at that column's allowed out-neighbor positions. Transpose and reverse the orientation for the dual gate.

**Preserves / forgets.** A signed 2×2 rectangle keeps both ordinary marginals. A rectangle in forward cells also keeps all closing-edge counts. In a one-reversed-arc tournament it can additionally keep support and every prescribed congruence while violating the marked column bound. Thus the linear registration forgets constraints needed to glue actual paths.

**Scope.** The fixed marked orientation is part of the witness. Neither scalar Chan–Pak nor gluing across absolute shtuka charts follows. [Pinned proof and replay](https://github.com/eliottcassidy2000/math/blob/1bd2b1a241e0965648fdff9cdfa83262cdef5bac/research/heraclitus_chan_pak_marked_endpoint_insertion_and_rectangle_defect_20261214.md).
