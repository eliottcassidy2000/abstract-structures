# Exact transient-depth census for the cap-two zero wall

Use [Gauss's cap-two decomposition](https://github.com/eliottcassidy2000/math/commit/6035930388b79b94ff96ffa6bac30eb4d8cbfb70). For width r and alphabet {0,1,2}, zero boundary, let T be the number of steps before the trajectory becomes periodic. The generating polynomial over all 3^r initial rows is

    Σ_rows z^T = 2^r + Σ_(j=1)^r 2^(j−1) [2^(r−j) + Σ_(k=1)^(r−j) 2^(k−1) 3^(r−j−k) z^k].

The index j is the first 1 measured from the right wall, if any. Rows with none stay on twice the binary Pascal orbit and have T=0. If j exists, its entry stays 1. The suffix farther from the wall becomes binary when no 2 remains, thereafter being a driven binary permutation (an invertible affine map). This also is necessary for periodicity: the binary front eventually reaches every location, so a suffix currently containing a 2 cannot be on a cycle.

To see the exact time, the first k suffix sites are binary after k steps. A 2 at suffix distance k at time zero can leave a trace only out to the current front; rather than track it forward, use the preimage property once the preceding site is binary. At a site with binary right input, if the input is 0 the value 2 persists; if it is 1 the value 2 disappears. A binary right input that has not yet stabilized can have value 0 on the next step and allow a 2 to remain, so the location of the rightmost or leftmost initial 2 alone does not give the claimed polynomial. The displayed census is therefore only a proposed formula, pending exact replay; do not use it as a theorem.
