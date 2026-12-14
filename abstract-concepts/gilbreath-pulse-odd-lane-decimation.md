# Decimate a dominant pulse: odd lanes do not amplify the cold cap

Continuation of [the two cooled-return lanes](gilbreath-dominant-pulse-cooled-return-lanes.md). The new statement explains why the third inward lane needs **no** larger cold cap than the second, and gives an exact two-tick equation at every width.

Use depth t and distance s inward from one hot edge. The Pascal bit is beta_s(t)=[s is a binary submask of t]. Debt means height at a cold cell and pulse minus height at a hot cell. When bits differ, debts add; when they agree, take their absolute difference. The recurrences can be defined symbolically; the implementation by actual heights requires dominance wherever the recurrences are applied.

## Exact two-tick rule

At depth 2r all odd lanes are cold. For a fixed s=2u+1 let X be its even-depth debt, E and E' the preceding even lane's debts at depths 2r and 2r+1, and Z the debt of lane 2u−1 at depth 2r (use the outside boundary c_(2r) when u=0). The preceding even lane has the same Pascal bit b=[u is a submask of r] on the two ticks. The odd lane has bit 0 then b. Thus its debt at the next even depth is
```
X_next = ||X−E|−E'|     if b=0;
X_next = |X−Z|         if b=1.
```
For b=1 the intermediate odd-lane debt is X+E. The adjacent hot parent has debt E'=E+Z because the lower odd lane was cold at depth 2r; hence the large E cancels. At rows that stay cold in between, X_mid=|X−E|. It follows directly that a bound on cold values in the preceding even lane, and on even-depth values in lane 2u−1, transfers to all cold entries of lane 2u+1 without a factor increase.

There is also a coupled equation for the even lane 2u, u≥1. At depth 2r let E be lane 2u debt, L the debt of lane 2u−2 and Z the intermediate odd-lane debt. If (b,a) are the Pascal bits of the two even lanes, the debt two ticks later is
```
(1,1): |E−L|;
(1,0): E+Z+|Z−L|;
(0,1): |E−Z|+Z+L;
(0,0): ||E−Z|−|Z−L|| <= |E−L|.
```
Thus equal-bit even lanes also cancel the carried odd-lane value, exactly in the hot case and by a nonexpansion bound in the cold case. The only cases requiring the odd-lane state are the unequal-bit ones.

## A sharp third lane

The earlier result supplies cold cap B in lane 1 and 2B in lane 2. The transferred cap in lane 3 is therefore 2B. Its sole hot phase is t=3 mod 4 and its debt there is the sum of a cold lane-3 entry at the previous even depth and the lane-2 hot debt. It is at most (t+2)B using the earlier bound. A common guard M>(R+4)B suffices for lanes 0 through 3 up to any fixed depth R. Pintz, as used in the earlier card, supplies arbitrarily late actual consecutive-prime windows for each fixed guard and width; no prescribed cold driver or anchored claim follows.

Sharpness as a deterministic height bound: use initial gaps ...,0,0,B,M,0,0,..., with B immediately to the left of M and the next two left gaps zero. Put all right-hand gaps at zero. The three starting inside debts from the edge are B,0,0. Direct iteration gives lane 3 a cold value 2B at depth 5, provided M>9B. This witness is synthetic; the cap itself applies to the marked prime windows.

A potential next step is to close the unequal-bit even-lane dynamics using a finite return register. The calculation here proves the exact two-tick equations, not a uniform cold cap in all even lanes.
