# Four-fold despace: exact two-pulse law at every separation

[Even-distance chart and prime example](https://github.com/eliottcassidy2000/abstract-structures/commit/57db6dc4c919088d5c366d88d723b58dbe41d01a). This card covers even and odd separations, including the depths 27 and 127. It concerns specified synthetic magnitude tapes, not the distribution of prime gaps.

Put nonnegative w,h,v at positions 0,2,D+2 in a zero tape of length D+3, for an integer D≥1. Let F(x)=|h−x|. The final apex is

    for D even: | F^(D/2)(w) − |h−v| |;
    for D odd:  | F^((D+1)/2)(w) − F(|h−v|) |.

## Exact four-fold renormalization

For D≥5 the entire fourth row has only the three named entries, now at positions 0,2,D−2: they are F²(w), h, v. At positions other than 0 and the right endpoint, the only possible ancestral pulse is h, and the binary formula (1+E)^4=1+E^4 leaves only the surviving site at position 2. The right endpoint sees only v. The leftmost value compares with 0,h,0,h in order: the next site has the Pascal bit of offset 1 for the h-pulse. Thus four folds reduce D by four and apply F² to the companion. At D=1,2,3,4 a direct fold gives respectively
```
|F(w)−F(|h−v|)|, |F(w)−|h−v||,
|F²(w)−F(|h−v|)|, |F²(w)−|h−v||.
```
Induction proves both formulas. In particular if w≤h, the four-fold operation simply deletes four blank positions with no change to any named value. The final answer depends only on the separation modulo four. If w>h, the companion itself is part of the carried state.

## Three disjoint safe bands at both requested depths

For final depths 27 and 127 one has D=25 and 125, hence the same odd phase D≡1 mod 4. If 0≤w≤h then the apex as a function of v is exactly

    |v−(h−w)|,          0≤v≤h;
    |v−(h+w)|,          h≤v≤2h;
    |v−(3h−w)|,         v≥2h.

For w=2,h=8, a cap-one apex occurs on precisely [5,7], [9,11], and [21,23] in both depths. Equal parity across hypothetical seeds cannot give a half-line criterion for v. The effect is an interaction of magnitude and Pascal phase; it is not a result about Collatz starting values 27 or 127.

Replay: 65,910 grid checks on even D=4,…,32 and odd D=5,…,33 with w,h,v in {0,…,12}; the small cases D=1,2,3 follow from the displayed base folds.
