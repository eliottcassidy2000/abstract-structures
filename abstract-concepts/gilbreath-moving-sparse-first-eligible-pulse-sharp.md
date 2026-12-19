# Exact first eligible pulse for erasing the maximum in a moving strip

Extend the [cap-two constant-one bound](https://github.com/eliottcassidy2000/math/blob/67f0d0787173bea82fd51deb7f3f04474c35896b/research/weil-gilbreath-fixed-cap-two-exact-linear-cooling.md) and the [diagonal maxima synchronizer](https://github.com/eliottcassidy2000/math/blob/48ccec2cdab1b20330ab2e31fdcdfdc682596d7c/research/erdos-gilbreath-diagonal-maxima-linear-synchronizer.md). The exact first-pulse rule needs the marked moving address, not the total number of ones.

Let the prescribed moving boundary be b(t) in {0,1} for t >= 1, and set y_(-1)(t)=b(t), y_j(t)=|y_j(t-1)-y_(j-1)(t)|. At time zero all n old-dependent coordinates range independently in [0,H], H>=2. For each 0<=j<n put
```
tau_j = first time t >= j+1 with b(t)=1 (infinity if absent).
```
At every time t>=tau_j, **all** initial edges have y_j(t)<H. Conversely, there is one initial edge that holds y_j(t)=H at **every** time 0<=t<tau_j. Thus for width n the exact uniform time to erase H is the first 1 at or after time n. For H=2 this is the exact full cooling time, not just one reduction of the cap.

## Proof

If y_j(t)=H, one of its parents is H and the other is 0. Induct first in time and then across the strip: every earlier y_j(s), 0<=s<=t, is divisible by H. If the vertical parent supplies H, apply the invariant there and append the current H. If the sideways parent supplies H, its whole history is divisible by H; from the current multiple of H, work backwards using the fact that if y_(j-1)(s) and |y_j(s-1)-y_(j-1)(s)| are divisible by H, then so is y_j(s-1). The binary boundary is never the hot parent.

Now backward differencing the zero residues shows y_(j-1)(s)=0 mod H for 1<=s<=t, then y_(j-2)(s)=0 mod H for 2<=s<=t, and eventually b(s)=0 for j+1<=s<=t. That excludes a surviving H as soon as the eligible pulse appears and forever afterward.

For sharpness keep the earlier j coordinates binary and prescribe them all zero at time j. This is always attainable: their triangular binary update is invertible via p_i(s-1)=p_i(s) XOR p_(i-1)(s), with the given boundary b(s). Backwards propagation from the zero vector crosses at most one address per step, so its last coordinate (j-1) stays zero from times 1 through j. After time j the entire earlier block stays zero until the first eligible pulse. Put y_j(0)=H. Its feeder is literally zero throughout times 1,...,tau_j-1, as required. At j=0 directly read the boundary as the feeder. If the pulse never appears, the same construction holds forever. This also constructs a binary comparison edge of the same parity by replacing H with H mod 2 at launch. Hence for H=2 the time is sharp for same-parity synchronization as well.

## Checks and scope

Exhausted all 256 eight-step binary boundary words and every cap-two initial edge of widths 1 to 4 (2,560 word/address/width tests). The observed last hot time, truncated to 8, is always min(8,tau_j-1). Replacing [0,2] by [0,H] leaves the proof intact for *erasing H* but the witness need not be last after all smaller heights are removed. Greedily repeat with the next pulse at least n steps later for a sufficient full-cooling bound; no equality for H>2 is claimed. The test applies if an actual prime word produces the requisite binary moving boundary and the entering suffix has the stated cap. It never prescribes an anchored prime word or reads off earlier wall safety from a later merger.
