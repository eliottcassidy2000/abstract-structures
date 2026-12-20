# Four cap classes permanently lose the next-to-top height by depth four

Let positive half-gaps be bounded by H and come from primes above 5. The following cutoffs are unconditional for such prime blocks:

| H modulo 15 | all heights at most H−3 from depth |
|---|---:|
| 7 | 3 |
| 4, 10, 13 | 4 |

The cutoff in each class is sharp in the all-prime-admissible offset model. It is not asserted sharp for consecutive primes. The point is not an endpoint optimization: the height H−2 itself has **no** admissible cone at the stated depth, whatever its endpoints.

Every class here has H=1 mod 3, so [the preceding top-height test](https://github.com/eliottcassidy2000/math/blob/196765339d74eacf4507e876af4ad38078d6b731/research/littlewood-gilbreath-cap-six-extreme-cooling-mod-fifteen.md) removes H−1 by depth two. Subtract one from every base half-gap and put M=H−1. The apex H−2 then means M−1 in a nonnegative cap-M triangle. Replay both inverse folds in the [marked unit-deficit model](https://github.com/eliottcassidy2000/math/blob/9c2b742d942d4b7af05b178559b8d7bb1e6b25aa/research/hadamard-gilbreath-unit-deficit-depth-nineteen-and-wheel-interface.md), and test the entire offset set modulo 3 and 5. For depth 4 the stable-cap transfer holds for M>7 (the adjacent-site bound B₄+2B₃=7); at depth 3 it holds for M>4. Thus one template enumeration at M=100 gives the answer in every large cap residue. Only H=4 needs a small-cap depth-four check. Reflection lets the first larger parent be placed on the left; it does not change residue coverage. With the whole row bounded by H−3 at the stated depth, all later rows stay below that bound.

For sharpness, at the previous depth use a single last short half-gap 1 preceded by copies of H−1. For depth 2 this is admissible in every displayed class. For depth 3 and H=4,10,13 mod 15, the 5-wheel passes because the initial four-site progression is invertible and misses one residue, and the final offset does not fill it (H−1 is not 1 mod 5). Larger primes see fewer sites. These cones have apex H−2.

## Short exact replay

```js
function possible(n,M,h){
  function visit(row,p){
    if(row.length===n+1){
      const masks=[1,1];let z=0;
      for(let x of row){
        const b=+(x>M/2);
        z+=b*h+x-b*M+1-b;
        for(let [i,q] of [[0,3],[1,5]])masks[i]|=1<<((z%q+q)%q);
      }
      return masks[0]!==7&&masks[1]!==31;
    }
    for(let t=0;t<(row.length===1?1:2);t++)for(let s=0;s<=M-row[p];s++){
      let b=[]; b[p+t]=row[p]+s; b[p+1-t]=s;
      function left(i){
        if(i<0)return right(p+2);
        const x=b[i+1],y=row[i];
        for(let z of new Set([x+y,x-y]))if(0<=z&&z<=M){b[i]=z;if(left(i-1))return true;}
        return false;
      }
      function right(i){
        if(i>row.length)return visit(b,p+t);
        const x=b[i-1],y=row[i-1];
        for(let z of new Set([x+y,x-y]))if(0<=z&&z<=M){b[i]=z;if(right(i+1))return true;}
        return false;
      }
      if(left(p-1))return true;
    }
    return false;
  }
  return visit([M-1],0);
}
for(let h of [4,7,10,13]){
  const n=h===7?3:4;
  if(possible(n,100,h)||!possible(n-1,100,h))throw Error(h);
}
if(possible(4,3,4))throw Error("H=4");
```

This is a residue-dependent bound for capped half-gap cones, not a leading-one result.
## Structural explanation for every ambient cap H=1 mod 3

[Lagrange's attained-cap case](https://github.com/eliottcassidy2000/math/blob/3a33d3f41895cab2fd0fbd53559d8b8e3b4ebb2b/research/lagrange-gilbreath-near-top-cycle-walk-mod-three.md) and the [one-defect top-height classification](https://github.com/eliottcassidy2000/math/blob/82e094bfde915b01dcee44c0c3f242aa1fa53225/research/littlewood-gilbreath-top-height-one-defect-exact-cutoff.md) together give an exact general reduction. For H=1 mod 3 at depth n≥2, a wheel-admissible cone of apex H−2 cannot actually use H: a positive extremal cone would force all adjacent differences to be 0 or H−2, hence all raw gaps in {2,H}. The two nonzero gap residues then must alternate, and the second difference row is zero. If raw gaps stay at most H−2, positivity rules out apex H−2 too. Therefore **every** such cone has attained cap exactly H−1. Its height H−2 is the top height for that smaller cap.

In particular all admissible cones in this entire ambient-cap class have word (H−1)^a,1,(H−1)^b and are governed by the exact top-height cutoff at H−1. Every positive-gap endpoint score against {0,H} equals 1 whenever a cone exists. The residue cutoffs above are the short modulo-15 instances, and are stronger than a conclusion that assumes the supplied cap H must actually be attained in the base. For a claim about primes rather than all-prime admissibility, apply the smaller-cap wheel with prime sites above its tested primes (or handle small starts separately).
