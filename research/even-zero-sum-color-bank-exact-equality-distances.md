# Exactly when the even-color circuit lower bounds are attained

For even n≥6 zero-sum colors over any abelian coefficient group, [Heraclitus’s full-block law](https://github.com/eliottcassidy2000/math/blob/48a8320b581045d384bba05ebd990b5f4fdb2cc8/research/even-color-closed-circuit-optimal-full-block-law.md) gives lower bounds (n+3)d/4 reports and (3n+13)d/2 traversals, with equality at every multiple of 2n. Here is the exact equality set, including the gaps between full blocks. This is the abstract singleton/pair bank with repeatable reads; it is not a claim about circuits in a new physical graph.

Write d=4k. The two lower bounds are attained simultaneously, or neither is attained. They are attained exactly when k lies in one of the integer intervals
```
[n/2−1, n/2]                       (h=1),
[(n−4)h/2, nh/2]                   (h=2,3,4,...).
```
No nonmultiple of four attains them. Thus for twelve colors the first tight distances are 20 and 24, then every multiple of four from 32 onward: 28 is a genuine hole. In general the first positive integer K such that **every** k≥K works is
```
K = max(n/2−1, ((n−4)/2) ceil((n−6)/4)).
```
For the separate n=4 case, [Heraclitus’s star bank](https://github.com/eliottcassidy2000/math/blob/48a8320b581045d384bba05ebd990b5f4fdb2cc8/research/even-color-closed-circuit-optimal-full-block-law.md#integral-obstructions-between-full-blocks) already attains every positive multiple of four. The formulas here decide tightness, not the exact rounded budgets at the holes.

## All integral equality banks

The all-one binary difference and the averaged weight-two binary differences force total singleton multiplicity S=d and tightness of every individual weight-two test. Put t_i=s_i+Σ_{j≠i}p_ij for the total of singleton reads at i and incident pair reads. Tightness gives t_i+t_j−2p_ij=d. Therefore d is even, all t_i have the same parity, and their sum (n+1)d/2 is even; since n is even, d is a multiple of four. Substituting t_i=2k+u_i gives exactly
```
Σ u_i=2k; all u_i have the same parity;
p_ij=(u_i+u_j)/2;  s_i=k−(n−4)u_i/2.
```
Thus the remaining candidate conditions are u_i+u_j≥0 on distinct i,j and u_i≤2k/(n−4). These conditions are also sufficient for **every coefficient group**, not just the average binary inequalities.

For sufficiency apply [Euler’s minimal-support tests](https://github.com/eliottcassidy2000/abstract-structures/blob/01840250018c3b28814810496523ce19c0adb1df/abstract-concepts/zero-sum-color-bank-minimal-supports-and-ghost-groups.md). A support B of size r gets at least
```
Σ_(i in B) s_i + Σ_(i in B,j outside B) p_ij
     = 2rk − (r−2) Σ_(i in B) u_i .
```
If the complement has at least two colors, its sum is nonnegative: at most one u_i is negative, and pairing it with any other cancels its magnitude. Thus the displayed lower bound is at least 4k. Full support already hits all d singleton reads. For r=n−1, if the omitted u is nonnegative the same inequality works. Otherwise write it as −a, a>0. Every u on B is at least a, and every internal pair has multiplicity at least a. The only Euler tests of this odd size have their zero internal pairs in a complete bipartite graph. For r=2b+1 the number of surviving internal pairs is at least b², because the balanced split maximizes the bipartite count. Since b²≥2b−1=r−2, these internal hits pay for the entire deficit (r−2)a. This closes the arbitrary-group check.

## Which totals can occur?

If the u_i are even, a bound h on all of them, with h positive even, permits all even totals from 0 to nh using just nonnegative entries. Necessity of 2k≤nh is immediate. If they are odd, take h positive odd. At most one is negative; if that one is −a, all others are at least a. Hence the total is at least n−2. Every even total from n to nh is realizable with positive odd entries, and n−2 is realized by (−1,1,…,1). Applying h≤2k/(n−4) gives exactly the displayed interval union. The n−2 restriction only changes the bottom of h=1. Neighboring intervals h and h+1 have no integer hole iff 4h≥n−6; the last such gap gives the threshold formula.

A direct test enumerated the Euler supports for 66 constructed banks at n=6,8,10 and k≤24, giving 286,014 support checks. All attained distance exactly 4k. The criterion itself is proved by the preceding inequalities, not inferred from enumeration.

## Three archive transfers

The [joint switch legality atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md) suggests checking joint test feasibility after solving the scalar equalities. The [balanced cross-comparisons](https://github.com/eliottcassidy2000/math/commit/80c285243b5f08dbf5c6d09ee6baac2c186ceb98) motivate keeping named comparisons after collapsing to totals; [mixed-depth odd components](https://github.com/eliottcassidy2000/math/commit/29ed1747e91e0bbe3e67fb5a8cb9c41048b0b20b) supplied the warning that an odd leftover need not obey the binary accounting; the [marked odd-cycle endpoint equality profiles](https://github.com/eliottcassidy2000/math/commit/fd35452f8b1c8beb36b43f35181f18ec133a385e) suggest classifying all integral equality fibers, not merely one repeated full block. These are finite repair budgets and do not estimate fixed-prime cancellation.
