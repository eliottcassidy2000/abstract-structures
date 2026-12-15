# Exact two-pulse cancellation with a marked companion

[Forward cap-frontier read](https://github.com/eliottcassidy2000/each-problem/commit/9bcc56d132a671d638f1df0b5f4b8be130e9734a) · [distinct incoming companion formula](https://github.com/eliottcassidy2000/math/blob/35a6f004fc92e5d44eac33eaaddc3f50b56c8552/research/gilbreath_first_depth161_breaker_companion_controls_reverse_response.md).

Let D≥4 be even. Put nonnegative heights w,h,v at positions 0,2,D+2 in an otherwise zero seed of length D+3. Let F_h(x)=|x−h|. The exact final apex under adjacent absolute differences is

    A = ||h−v| − F_h^(D/2)(w)|.

This is a local signed-magnitude formula, not a prime-gap realization claim. In particular when w≤h, the inner companion is w for D=0 mod 4 and h−w for D=2 mod 4. In the first phase the raw cap C holds iff the separation in *heights* satisfies

    max(0,w−C) ≤ |h−v| ≤ w+C.

This characterizes both the failure caused by a too-low h and (for w>C) a possible failure from making h and v too close.

## Why the two phases differ

Before depth D−4 the right endpoint v cannot enter any surviving cone except the rightmost one, in which all other seed entries are zero; that rightmost value stays v. When observing the leftmost value, its neighbor evolves as though w and v were absent. It sees the single h at position 2 with local offset 1, so its value is h at odd time and 0 at even time, by Pascal parity on the binary alphabet {0,h}. Thus the leftmost height applies F_h exactly once in every two steps. At depth D−4, which is even, the remaining seven-cell seed is

    (u,0,h,0,0,0,v),  u = F_h^((D−4)/2)(w).

Its fourth row is (||u−h|−h|,0,|h−v|), and the final two steps prove the formula. Storing a spin bit (time mod four) and one companion suffices when w≤h. Just recording which pulses are present modulo two loses the last height comparison.

## Exact local occurrence

At the first additional hot mark in the forward prime chart, the last depth-161 face is (2,0,8,0,0,0,14), with D=4. The depth-167 apex is 4. Substituting 4 or 0 for the central 8, with all other data fixed, gives 8 or 12. In fact for this exact cold background, the cap-four condition for all h≥0 is **8≤h≤20**, with no hidden second interval: h<2 gives apex >10, and h≥2 reduces to the separation threshold |h−14|≤6. The two-sided threshold is the transferable feature; the edited seeds are synthetic.

A direct replay agreed at all 32,955 points with even 4≤D≤32 and integer w,h,v in [0,12].
