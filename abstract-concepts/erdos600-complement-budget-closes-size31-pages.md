# Complement coverage closes the last size-31 Schläfli page

**All isolated size-31 pages are capped at 648.** The [isolation theorem](https://github.com/eliottcassidy2000/math/blob/3b50eac3f67e86b7b14bb6e8a4232fc13f6c0d44/research/erdos600-order62-size31-isolated-page-reduction.md) consequently excludes any order-62 page-local Schläfli lift with largest fiber 31 and more than 648 edges. The last (15,16,31) page is closed by an unconditional cut: all 48 records remaining after the [initial marked scan](https://github.com/eliottcassidy2000/abstract-structures/blob/d39409bfa81a1b13a7322f7bbd9e924328d2212b/abstract-concepts/erdos600-marked-reference-low-hole-coverage.md) have certified bounds ≤641 under the extra cut. The 641 is only a cap on those records; other records were limited to 648 earlier. This is not a solution to [Erdős #600](https://www.erdosproblems.com/600), nor an exclusion of the other largest-fiber ranges.

On the a×b board take the n lowest-hole columns and let S be the proved cap on their total holes. They contain at least B=n·a−S actual board edges. The width calculation bounds incidences inside this set by c_i for ordinary head i, so at least e_i−c_i of its e_i board incidences are outside. The outside set has at most x−B actual board edges, each usable at most twice in all. The reference head already spends at least E−c_ref incidences outside. Subtract:
```
Σ_ordinary (e_i−c_i) ≤ (2x−E) − 2(n·a−S) + c_ref .
```
Run the same cut on rows. Unlike the first-coverage constraint this prices at most two uses **outside** the low-hole set. It is especially strong when the full incidence budget is close to tight. No actual hole order is fixed.

## Replay

Use the LP verifier and coupled `lowJoint`/`capJoint` routines in the [marked coverage card](https://github.com/eliottcassidy2000/abstract-structures/blob/c523b992ccdcb236ed596d06817757d00be19ed2/abstract-concepts/erdos600-marked-reference-low-hole-coverage.md). Run `LPGuarded` with no guards. Keep both its threshold low-hole and coupled `"set"` cuts, and append this row after each `"set"` cut:
```js
const outBudget=(2*x-E)-2*(n*aa-s)+cap(UU,VV,E);
if(outBudget<0)return [0,[]];
D.push([outBudget,T.map(([u,v,e])=>e-(swap?cap(v,u,e):cap(u,v,e))),
        ["set",swap,n,h,s,min,"outside"]]);
```
The original four pricing rounds and histogram thresholds 4,…,10 suffice. Every bound is verified by nonnegative integer prices and the exact maximum residual on all permitted types. The following are the 48 records, as x,U,V,E,J,prior bound,refined bound:
```js
const final=[[142,8,9,11,61,649,636],[143,8,9,10,62,649,633],[143,8,9,11,61,651,636],[143,8,9,12,60,650,635],[144,8,9,11,61,651,633],[144,8,9,12,60,653,638],[145,8,9,12,60,652,634],[146,8,9,13,59,649,635],[146,8,9,14,58,650,639],[146,8,9,15,57,650,638],[146,8,9,16,56,649,637],[147,8,9,10,62,650,625],[147,8,9,11,61,649,625],[147,8,9,12,60,649,627],[147,8,9,14,58,650,636],[147,8,9,15,57,651,640],[147,8,9,16,56,650,639],[148,7,10,13,57,649,624],[148,7,10,14,56,649,624],[148,8,9,11,61,652,626],[148,8,9,12,60,651,626],[148,8,9,13,59,649,627],[148,8,9,15,57,652,637],[148,8,9,16,56,652,641],[148,9,8,16,56,649,629],[149,7,10,14,56,650,626],[149,8,9,11,61,654,629],[149,8,9,12,60,653,628],[149,8,9,13,59,651,627],[149,8,9,14,58,650,628],[149,8,9,15,57,649,629],[149,8,9,16,56,650,638],[150,7,10,12,58,649,621],[150,7,10,13,57,649,620],[150,8,9,12,60,655,628],[150,8,9,13,59,652,627],[150,8,9,14,58,651,626],[150,9,8,12,60,649,618],[151,7,10,13,57,650,622],[151,7,10,14,56,650,622],[151,8,9,11,61,649,624],[151,8,9,12,60,650,623],[151,8,9,13,59,654,629],[151,8,9,14,58,654,628],[152,7,10,14,56,651,624],[152,8,9,12,60,651,626],[152,8,9,13,59,649,622],[152,8,9,14,58,653,630]];
const caps=final.map(([x,U,V,E,J,old,bound])=>{
  const got=LPGuarded([15,16,31,x,U,V,E,J])[0];
  if(got!==bound)throw Error([x,U,V,E,J,old,got,bound]);
  return got;
});
if(caps.length!==48||Math.max(...caps)!==641)throw Error(caps);
```
