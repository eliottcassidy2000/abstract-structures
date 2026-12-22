# All unequal designated disjoint cuts optimize at the minimum row budget R=A

**Proved in the full disjoint latent interval sector, k>=3 blocks with l_i>=3.** Resolves the remaining budget question in [Hardy's exact all-unequal Hall optimizer](https://github.com/eliottcassidy2000/math/blob/c9fd3f14bd744cb8533a981a93f2d4672a6cf7c7/research/hardy-gilbreath-all-unequal-disjoint-hall-layout-exact-optimizer.md), via [Cauchy's Hall compiler](https://github.com/eliottcassidy2000/math/blob/33499f653e57d5a3e359223691e3f0aa9b869b95/research/cauchy-gilbreath-unequal-two-triples-large-shore-exact-shared-neutral.md). The physical-layout sufficiency is imported from Hardy's theorem. No primality or original Gilbreath-wall result follows.

Let u=sum l_i, A_i=(u-l_i+1)(l_i-1)+1, A=max A_i. At R>=A put c_i=R-A_i, b=R-u+1, D_i=R-z_i (private shortages), common width w. The exact Hall conditions read

    F_i=c_i-l_i D_i >=0,
    P_i=l_i(D_i-w)_+, G=(b-2w)_+,
    sum P_i+G <= sum F_i,
    P_i <= sum_{j!=i} F_j.

The deficit is delta=(k-1)R+w-sum D_i.

## One-step descent theorem

Every feasible allocation at integer R>A can be replaced by one at R-1 of no larger deficit. Consequently the global optimum always has a witness at R=A. In fact the proof works for arbitrary integer c_i>=1, arbitrary b (where the displayed positive-part expression is used) and l_i>=3.

Let I={i:D_i>0}, t=|I|. Shrink all positive D_i by one, except where explicitly indicated. Reducing R subtracts one from every c_i and from b; every shortened D_i increases F_i by l_i-1, every unshortened one decreases F_i by one.

### Case 1: t<k

Choose D'_i=(D_i-1)_+, w'=w+k-1-t. All F'_i>=0 because c_i>=1. Deficit change is

    -(k-1)+(k-1-t)+t=0.

For an ordinary source i with P'_i>0, D_i>0 and P_i-P'_i=l_i(k-t)>=3(k-t). The sum of recipient capacities excluding i changes by sum_{j in I,j!=i} l_j-(k-1), so any loss is at most k-1-3(t-1)=k-3t+2. Since 3(k-t)>=k-3t+2, every ordinary Hall cut passes; if P'_i=0 it passes trivially.

Total recipient capacity changes by sum_{i in I} l_i-k>=3t-k. If there is any ordinary source with positive remaining demand, its demand alone decreases by at least 3(k-t)>=k-3t, covering any total capacity loss. If only ground has positive remaining demand, G-G'=1+2(k-1-t)=2k-2t-1>=k-3t, covering that loss too. If all demands vanish the sum cut is automatic. Thus the transformed tuple is feasible.

### Case 2: t=k, w>=1

Shrink all D_i and w by one. Deficit change is zero. Each ordinary demand is unchanged, G increases by at most one, and every recipient capacity increases by at least two. Both form of Hall cuts pass.

### Case 3: t=k, w=0

All D_i>0. Sum F_i>=sum P_i+G>0, so some recipient i has F_i>=1. Leave that D_i unchanged and decrease the other k-1 D_j by one; keep w=0. Deficit change is again zero. The exceptional F_i decreases by one but stays nonnegative; each other F_j increases by at least two. Total capacity increases, and every sum excluding one recipient increases by at least 2(k-2)-1>=1 (or more when the exceptional recipient is excluded). All demands weakly decrease. Thus all Hall cuts pass.

This covers all feasible tuples, preserves the exact integer deficit, and terminates after R-A steps. In the original interval observer, realizability at the new tuple follows from Hardy's placement of the common bank between ordinary blocks and his integral flow assignment. The lemma does not assert the same physical bank is relabeled without changes; the attaining layout may change, as allowed in the global-design objective.

## Algorithmic consequence

The R outer loop of the exact optimizer can be removed entirely. Fix R=A from the start. Retain the w bound from the incumbent and the three-coordinate Hall DP; every optimal or feasible deficit from a larger row budget is reproduced at A. This is a genuine descent rather than an observed regularity in numerical examples. Larger R may also tie, but never improves the first deficit.

## Exact arithmetic test

The proof is algebraic; the following deterministic pseudorandom checks verify the three descent branches even on the more general Hall inputs c_i>=1 (not constrained by the original partition formula). There are 275556 feasible tuples through 300000 draws, with branch counts 243874,31278,404.

```js
function hall(l,c,b,D,w){let F=c.map((x,i)=>x-l[i]*D[i]),P=l.map((x,i)=>x*Math.max(0,D[i]-w)),G=Math.max(0,b-2*w),S=F.reduce((a,b)=>a+b,0);return F.every(x=>x>=0)&&P.reduce((a,b)=>a+b,G)<=S&&P.every((x,i)=>x<=S-F[i])}
let seed=7;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let count=0,branches=[0,0,0];
for(let t=0;t<300000;t++){
 let k=3+rand(10),l=Array.from({length:k},()=>3+rand(20)),c=l.map(x=>1+rand(100)),D=l.map((x,i)=>rand(1+Math.floor(c[i]/x))),w=rand(30),b=rand(100);
 if(!hall(l,c,b,D,w))continue;
 let pos=D.filter(x=>x>0).length,D2=D.map(x=>Math.max(0,x-1)),w2;
 if(pos<k){w2=w+k-1-pos;branches[0]++}
 else if(w>0){w2=w-1;branches[1]++}
 else{w2=0;let i=c.findIndex((x,i)=>x-l[i]*D[i]>=1);if(i<0)throw Error("slack");D2[i]=D[i];branches[2]++}
 if(!hall(l,c.map(x=>x-1),b-1,D2,w2))throw Error("descent");
 if(-(k-1)+w2-w+D.reduce((a,b)=>a+b,0)-D2.reduce((a,b)=>a+b,0)!==0)throw Error("deficit");
 count++;
}
if(count!==275556||String(branches)!=="243874,31278,404")throw Error("counts");
```

## Three archival transfers

- [June S613 dimension-descent salience](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-dimension-descent-salience-s613.md): reducing a visible size is not sufficient unless the obligation ledger descends. Here all Hall cuts are transported explicitly through one smaller R, with the same deficit.
- [June Faulhaber anchors and odd-moment addresses](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/faulhaber-anchors-square-pyramids-and-bernoulli-addresses.md): preserving a scalar equality can hide a changed state. Here the compensating common width absorbs the integer shortages, and the Hall ledger verifies genuine feasibility.
- [June S602 p0 collapse and additive chains](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lrc-p0-collapse-additive-chains-s602.md): the zero-common-width wall needs its own branch rather than treating it as the limit of positive width. Our t=k,w=0 case retains one recipient with positive slack, closing exactly that boundary.

No assertion about overlapping designated cuts, fixed geometric layouts, or the actual prime-gap triangle.
