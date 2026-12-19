# Rule 30's two characteristic guards and the Gilbreath order mark

Follow-up to the [exact staircase defect front](https://github.com/eliottcassidy2000/math/blob/a6c61ff7f53a972dfd671f71550858bf5edffe12/research/rule30-transparent-staircase-exact-defect-front.md) and the [parity intertwiner](./elementary-automata-gilbreath-parity-intertwiner.md).

## A two-guard criterion

Let X start with only site zero occupied. Let Y have Y_0(0)=1 and Y_0(i)=0 for i<0. Set w_i(t)=Y_t(t+i), i>=0. Then w_i(t+1)=w_i(t) XOR (w_(i+1)(t) OR w_(i+2)(t)). Equality Y_t(x)=X_t(x) for *all x<t and t* holds iff the following tests pass for every t:
- even t: w_0(t)=1;
- odd t: w_0(t) OR w_1(t)=1.

More precisely, the first failed test at t gives the first wedge violation at t+1. Indeed X_t(t)=1 and X_t(t-1)=t mod 2 by the moving recurrence. If equality holds strictly left of t, the only sites newly at risk are t-1 and t. The first compares OR(t mod 2,w_0) with OR(t mod 2,1); the second compares OR(w_0,w_1) with 1. This gives exactly the two tests. No assumption of linear propagation is used.

If the tail has finite rightmost site m>=0, the moving word returns after a divisor of 2^m: site m is constant; a period P of the higher bits makes each lower bit return after P or 2P. Check one full phase-aware cycle (use an even multiple for periods 1). Exact census through m<=16: with rightmost site *at most* m, precisely m+1 words pass, agreeing with the two published staircase families. This is not an all-width classification. The latest first violation at m<=16 is at time 42, first at x=41, attained by the seed with bitmask 66309 (site i corresponds to bit i). Direct spacetime updates independently agree on that witness and on a deterministic sample of 551 words through the same horizon.

```js
for (let m=0; m<=16; m++) {
  let pass=0, latest=0;
  for (let seed=1; seed<(1<<(m+1)); seed+=2) {
    let w=seed, t=0;
    const cap=1<<Math.max(1,m);
    for (; t<cap; t++) {
      if ((t&1) ? !(w&3) : !(w&1)) break;
      w ^= (w>>1) | (w>>2);
      if (w===seed && (t&1)) { t=cap; break; }
    }
    if (t===cap) pass++; else latest=Math.max(latest,t+1);
  }
  console.log(m, pass, latest);
}
```

## The only transparent stationary tails

Suppose further that Y_t(x)=b_x for every x>t, where b is independent of t. At the first update, for all x>=2 stationarity implies b_(x-1)=b_(x+1)(1-b_x). Thus adjacent ones are forbidden, and every zero has equal neighbors. On x>=1 this gives the all-zero tail or one of the two alternating phases. The phase with b_1=1 fails: at t=1 the two moving guard bits are both zero. The zero tail is the original seed. The other phase works: for even t its first three bits are (1,0,1); for odd t they are (0,1,0), and the rules at the interface and in the stationary bulk verify both successive rows. So the stationary staircase limit is unique apart from the original zero tail. This says nothing about stationarity of the center.

## Exact order-source transfer for integer folds

Let a,b be two integer rows with the same parity p, and e=(b-a)/2 mod 2. At each pair flag epsilon_a=1 if a_i-a_(i+1)<0 and similarly for b (ties can be assigned 0). With D=1+S, their next half-discrepancy is exactly
```
e_next = D e + (D p) * (epsilon_a + epsilon_b)  over F2
```
where multiplication is pointwise. Indeed |z|=z-2 epsilon z, so dividing the two output differences by two leaves the XOR of the order flags weighted by the common difference parity. Iterating gives D^t e_0 plus a sum of Pascal cones, one from each parity-gated comparison flip. This gives an exact mark for which hidden comparisons can reach a wall mod 4, not control of actual prime gap signs. In contrast, the Rule 30 wedge guards are directly visible on the binary row. On an integer-fold cone with constant initial parity there are no such gates in the cone, and the half-discrepancy is therefore just the Pascal evolution.

## Three archive comparisons and next tests

- [Tournament arcs as a staircase automaton](https://github.com/eliottcassidy2000/math/blob/f5b9c05fb952335b32d78706784f83bef0835dc9/04-computation/tournament_as_ca_s25.py): the old global Hamilton-count readout forgets the marked incidence needed to distinguish local first hits. A useful test is to retain the witness edge whenever a projected state is accepted instead of treating the count as a complete state.
- [Harmonic-over-triangular deep wells](https://github.com/eliottcassidy2000/math/blob/a4fd662bf4e0d50e5d5163dd2e616e4a2e18c992/01-canon/theorems/THM-1985-reciprocal-sums-the-harmonic-scale-of-tournament-sequences.md): keep the number of first-hit words separate from their waiting time. The proposed comparison is a cumulative waiting-time census by width, rather than normalizing by the number of accepted tapes and implying a density statement.
- [Path-polynomial matching bandwidth](https://github.com/eliottcassidy2000/math/blob/bc53be1df5a202d8fddd44d2a0c83633e4566093/session197/path-polynomials/CONSEQUENCES.md): the earlier exact extreme coefficient comes from a disjoint witness packing. Here the width of the mod-4 source cone is exact as a dependency bound, but XOR superposition can cancel witnesses. Track parity of the surviving witnesses, not the number of available paths.

The next test is to establish whether a nonstationary, nonstaircase finite right tail can satisfy the two guards forever, not to extrapolate from the first 17 widths. None of the [Rule 30 prize questions](https://rule30prize.org/) or Gilbreath's conjecture is resolved here.
