# Row 223 deadline: literal left-to-right replay

In [the local clock card](https://github.com/eliottcassidy2000/abstract-structures/blob/f34ed1ed20f64155f30c7540e452822f952defd6/abstract-concepts/gilbreath-row238-local-clock-and-test-five.md), the true (gap 124) entries at rows 227 and 228 are **0 and 1**, not 1 and 0. The alternative (gap 126) gives **2 and 1**. Both first-pass depths, 223 and 228, and the row-238 agreement are unchanged.

To verify without a clock or decision diagram, run the source card's cited trial-division collar for 239 half-gaps ending at 191913031. Iterate literal differences for 238 rows, saving each last entry. Run the same loop with only the last gap changed by +2. The rows 174,222,223,227,228,238 give [27,2,1,0,1,1] and [29,4,3,2,1,1].
