# Three binary gates show a strict gap between path toll and height cooling

Use the [cumulative path bound](https://github.com/eliottcassidy2000/math/blob/c6db6a5186b0271cb75f8ba3ce0b3a05170ebeed/research/littlewood-gilbreath-binary-lane-gate-cost-and-persistent-spike.md), the [exact binary lane and gated odd lane](https://github.com/eliottcassidy2000/math/blob/f17d81d000b58b458bc59ac63ebbe7c091329fdc/research/littlewood-gilbreath-depth122-binary-lane-exact-xor-and-gated-odd-lane.md), and the [periodic gate path rates](https://github.com/eliottcassidy2000/math/blob/ae7bdcf9d0875fe64a3ca9e6d9297c56131e03f1/research/littlewood-gilbreath-periodic-gate-exact-path-rates.md). The local integer update is `G_g(x,y)=||x−g|−|y−g||`. Fix three initial intervening binary gates a,b,c and four arbitrary initial heights bounded by M≥3. After three double steps the exact largest possible height is:

| Gate word | Exact maximum | Attaining initial heights |
|---|---:|---|
| 000 | M | (0,0,0,M) |
| 100 | M−1 | (1,0,0,M) |
| 010 | M−1 | (0,1,0,M) |
| 001 | M−1 | reverse the 100 witness |
| 110 | M−2 | (1,1,0,M) |
| 101 | M−2 | (1,0,M,1) |
| 011 | M−2 | reverse the 110 witness |
| 111 | M−1 | (1,1,1,M) |

The second gate row is (a XOR b,b XOR c) and the last gate is a XOR c. Evaluating the displayed witnesses gives equality. The cumulative path bound proves every upper bound *except* 101, whose minimum path toll is just one.

## Why the extra unit is forced

For 101 the gate rows are (1,0,1), (1,1), and (0). The two outside entries after the first step are at most M−1, because they use gate one. The middle is at most M. The two entries at the next step are at most M−1. If the last difference attained M−1, one of these two would have to be M−1 and the other zero. Attaining M−1 with gate one at the second step requires the unordered inputs {M,1}; hence its M must be the **middle** entry of the first row. The other second-row entry can be zero only if the other outside entry x of that first row satisfies |x−1|=M−1. For M≥3 this requires x=M, contradicting its cap M−1. Thus 101 costs two units, strictly more than any estimate using just the cheapest path.

## A separation of asymptotic rates on the smallest nontrivial clock

For the periodic gate 101101…, each evolving binary row is a cyclic shift of the original and every length-three substring has weight two. Therefore each three double steps lowers the entire height cap from M to M−2, down to 1; for M=2, the one-active-gate lower bound in every three-step cone suffices. In particular all lanes cool by 3·ceil((M−1)/2) double steps. This bound is not asserted optimal for every initial height. On the same period, a gate phase moves by 1 or 2 mod 3 on each step along a path (time adds 2, and the spatial motion is 0 or −1). Thus no two successive visits can see the unique zero phase, but a path can alternate it with a chosen one phase. The minimum asymptotic path toll is exactly **1/2**, while the true integer cap drops at least **2/3 per step** in height blocks. Shared parents, not a better path cost, account for the gain.

This is a deterministic periodic model. It is not a premise that actual prime rows have such gates or a proof of the leading Gilbreath conjecture.