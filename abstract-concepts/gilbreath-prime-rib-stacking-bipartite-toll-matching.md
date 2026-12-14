# Stacking prime-gap rib tolls by endpoint matching

Start with the [positional carry atlas](figurate-four-zero-grid-curried-gilbreath-carry.md), [growing hot ribs](https://github.com/eliottcassidy2000/math/blob/31c59ed25a856f91df5d54f5410f571f0104bf69/research/gilbreath_growing_hot_ribs_prime_barrier_20261214.md) and the [single-run exit toll](https://github.com/eliottcassidy2000/math/blob/b34fb2fa6a87ac10c5879498862220379fefddbc/research/gilbreath_marked_provenance_exit_toll_20261214.md). The extra move is to stack several certificates without charging one edge twice.

Let A(t,x)=|A(t−1,x+1)−A(t−1,x)|, with top tape a. A marked run [l,r] has strict interior l<x<r−t at depth t. Suppose both ribs x=l and x=r−t are at least b(l,r) at all depths before they meet. Fix a target (t,x) not in this strict interior and a possible top origin j with l<j<r.

Trace any positive target backward via its larger parent. Its height equals the top height at its origin minus the sum of all skipped sibling heights. For each such run containing j, the path must first enter its strict interior. Entering via the left rib increments x from l to l+1; the skipped sibling still has x=l. Entering via the right rib keeps x while decreasing t from a cell on x+t=r; the skipped sibling still has x+t=r. No step skips these gates. So each run certifies a charge of b(l,r).

Distinct left endpoints ensure the left-entry steps do not repeat, and distinct right endpoints ensure the right-entry steps do not repeat. The two types cannot be the same step, since one increments x and the other does not. Therefore for each origin j form a bipartite graph of eligible intervals, one endpoint on each shore, and weight an edge by b(l,r). Write W_j for its maximum matching weight. Then
```
A(t,x) ≤ max(0, max_{x≤j≤x+t}(a_j−W_j)).
```
This is a sufficient upper bound, not an exact distance formula. If endpoints repeat, orientation may permit additional charges, but simply adding both can double count. At depth t≥r−l−1 the strict interior of [l,r] is already empty. The proof uses neither cancellation at the first meeting nor an assumption that a wall spine touches a prescribed rib.

## Actual consecutive-prime example

The consecutive primes (1733, 1741, 1747, 1753, 1759, 1777, 1783, 1787) have half-gaps (4, 3, 3, 3, 9, 3, 2). The run 1741 through 1783 is 1 modulo 3, and its neighbors have the other residue. Thus [0,6] has rib floor 1. Inside it, 1759 and 1777 are 4 modulo 9; both adjoining half-gaps are 3. Thus [3,5] has floor 3. In each case the middle is all zero modulo the modulus, so the rib residue persists up to sign. For the depth-six apex the crude cap 9 decreases to 8 with only the outer certificate and to 5 with both. The exact apex is 4.

```js
const p=[1733,1741,1747,1753,1759,1777,1783,1787];
function prime(n){for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>=2;}
let audit=[];for(let q=p[0];q<=p.at(-1);q++)if(prime(q))audit.push(q);
if(audit.join()!==p.join())throw Error("consecutiveness");
const a=p.slice(1).map((q,i)=>(q-p[i])/2),rows=[a];
for(let t=1;t<a.length;t++)rows.push(rows[t-1].slice(1).map((q,i)=>Math.abs(q-rows[t-1][i])));
const f=(l,r)=>Math.min(...Array.from({length:r-l},(_,t)=>Math.min(rows[t][l],rows[t][r-t])));
const cap=(out,inn)=>Math.max(...a.map((v,j)=>v-(out&&j>0&&j<6?1:0)-(inn&&j>3&&j<5?3:0)));
if(f(0,6)<1||f(3,5)<3||rows[6][0]!==4||cap(0,0)!==9||cap(1,0)!==8||cap(1,1)!==5)throw Error("replay");
```

At any fixed target the proof uses only finite ancestor data; it applies verbatim to the infinite prime half-gap tape. What is missing is arithmetic control of the possible large origins near the wall: bulk abundance of hot ribs alone does not give enough matched toll at the relevant origin addresses or turn the resulting half-gap bound into a prime-3 wall proof.
