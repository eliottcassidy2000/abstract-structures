# A slack certificate for exact Gilbreath catalogue diameters through depth 128

Extend the [exact depth-five calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/6f8b048a3f6ad5cce852f0c2cd81d79da1223f77/concepts/guarded-computation/gilbreath-deletion-proof-exact-diameters-through-depth-five.md). For each 3≤d≤128 and every K≥d+2, the minimum diameter of an integer catalogue whose every d+1-subset has all positive signed differences is the endpoint of the following explicit recurrence. Reflection handles all-down comparisons after the gap row. The result is computer-assisted in the bounded depth range, with no bound on K. It concerns catalogues, not selected prime spans or the distinguished left edge.

For a vector x with x_0=0 write C_r(x)=Σ_(j=2)^r (-1)^j binom(r,j) x_(r−j); set C_1=0. Define X_0=0, and at i≥1 take r=i for i≤3 and r=i−1 otherwise, setting X_i=r X_(i−1)−C_r(X)+1. End this prefix at i=d. For i>d use X_i=d X_(i−1)−C_d(X)+1. The result is X_(K−1); for the separately known K=d+1 boundary the answer is 2^d−1, not this recurrence. The first spare-label spans at d=6,7,8 are respectively 1,443, 9,255, 68,967. The recurrence begins 0,1,3,7,19,63,271,1443,9255,68967.

## Lower certificate

In any admissible catalogue x, keep the same prefix recurrence but place an independent nonnegative integer slack e_i in addition to its displayed unit increment. Indeed the first r−1 labels together with x_(i−1),x_i give the order-r test. They can be padded on the right by d−r labels since K≥d+2 (at i≥4, d−r=d−i+1). This gives the claimed slack parametrization without assuming anything about unused catalogue inequalities. Every later x_i similarly satisfies the single order-d bound x_i≥d x_(i−1)−C_d(x)+1.

Let F=(C_d(x)−1)/(d−1). Then x_(K−1)≥F+d^(K−1−d)(x_d−F). Both F and x_d−F are affine in the prefix slacks. The verifier tests their nonnegative directional coefficients one at a time. This certificate proves the claimed lower bound for unbounded K; no enumeration of catalogues is needed.

## Upper certificate

Write G_i=X_i−X_(i−1). The checks imply increasing positive labels and 3G_(i+1)≥min(i,d)G_i wherever needed. The inequality is checked on the prefix and at the first tail step; thereafter the tail gaps multiply by d. For any r≤d and any r+1-subset, the early coefficient terms of its r-th difference, before the last two labels, have their minimum at the earliest r−1 labels. To see this, pair the positive coefficient j (even j in 2..r) with its following negative coefficient j+1. Their selected indices are u>v; minimize over v by v=u−1. The resulting pair expression increases weakly with u: the coefficient ratio is (r−j)/(j+1)≤min(u,d)/3, since u≥r−j. Thus each pair is minimized at the earliest possible indices, simultaneously for all pairs. Any last unpaired positive term is minimized at index zero. The last two terms need only be checked for consecutive labels, because the larger label has coefficient +1. Therefore all subsets are valid if X_i≥r X_(i−1)−C_r(X)+1 for each eligible r≤min(i,d). These inequalities are checked through the first tail step. The d-slope tail dominates all lower slopes for all later labels, so the check proves every catalogue size.

## Exact replay

```js
const n=128, bin=[[1n]];
for(let r=1;r<=n;r++) bin.push(Array.from({length:r+1},(_,j)=>(bin[r-1][j-1]??0n)+(bin[r-1][j]??0n)));
function C(r,x,j=0){
 let s=0n;
 for(let k=2;k<=r;k++) s+=(k%2?-1n:1n)*bin[r][k]*(x[r-k][j]??0n);
 return s;
}
const x=[[0n]];
for(let i=1;i<=n;i++){
 const r=i<=3?i:i-1;
 x.push(Array.from({length:i+1},(_,j)=>BigInt(r)*(x[i-1][j]??0n)-C(r,x,j)+BigInt(j===0||j===i)));
}
let checked=0;
for(let d=3;d<=n;d++){
 const a=x[d][0], c=C(d,x), last=BigInt(d)*a-c+1n;
 if(last<=a) throw Error("nonpositive first tail gap");
 for(let j=1;j<=d;j++){
  const v=C(d,x,j);
  if(v<0n||BigInt(d-1)*x[d][j]<v) throw Error("negative slack coefficient");
  checked++;
 }
 for(let i=1;i<d;i++) if(3n*(x[i+1][0]-x[i][0])<BigInt(i)*(x[i][0]-x[i-1][0])) throw Error("prefix gap");
 if(3n*(last-a)<BigInt(d)*(a-x[d-1][0])) throw Error("tail gap");
 for(let i=2;i<=d+1;i++){
  const z=i===d+1?last:x[i][0];
  for(let r=2;r<=Math.min(i,d);r++)
   if(z<BigInt(r)*x[i-1][0]-C(r,x)+1n) throw Error("upper inequality");
 }
}
if(checked!==8253) throw Error("slack count");
```

Proving the needed coefficient signs uniformly in unbounded d is still a separate mathematical task.

## Archive transfers

- [Krawtchouk shell audit](https://github.com/eliottcassidy2000/math/blob/08f87934132b2706f4dcc1752f4da58227eab06a/05-knowledge/results/hadamard_exchangeable_krawtchouk_shell_thm3417.out): compression by a symmetric signature needs an exact check for every residual direction; here the slack vectors, not just the zero-slack catalogue, certify the minimum.
- [Supersingular level-two resultant](https://github.com/eliottcassidy2000/math/blob/08f87934132b2706f4dcc1752f4da58227eab06a/05-knowledge/results/session32_square_monster_20261023/monster/audit_level_two.py): squarefree projection preserves point counts but discards multiplicity. Here replacing the full sequence by its top recurrence similarly loses the lower guards.
- [Primitive triple codec](https://github.com/eliottcassidy2000/math/blob/08f87934132b2706f4dcc1752f4da58227eab06a/05-knowledge/results/session163_ternary_triples_20261103/triple_codec/audit_codec.py): its reduced affine step is verified in each divisibility case, including the reversed hostile control. Here the same separation appears as an invariant tail recurrence and a different, finite collection of entry checks.

The [Rule 30 scattered-anchor result](https://github.com/eliottcassidy2000/math/blob/dffe56bff7c3ae52286b7a148182d2e864390401/research/rule30-pivot10-one-lie-scattered-anchor-repair-exact-frontier.md) also separates the geometry of a fixed anchor from its verifier budget. This catalogue calculation optimizes span, not the number of read sites or errors.
