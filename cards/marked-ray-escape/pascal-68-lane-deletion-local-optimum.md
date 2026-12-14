# The 68-lane witness cannot be shortened by one or two meet-preserving deletions

For the [68-lane chart at prime 84,047](https://github.com/eliottcassidy2000/math/blob/e06d572ca0a41b365e7d31dd4e0ae72922f329e9/research/gilbreath_pascal_two_erasure_68_lanes_and_tree_damage_20261214.md), exactly 23 single deletions and 280 pair deletions preserve meet closure. None still guarantees 35 paid drivers against any two further losses. This is a local irreducibility check, not an optimality proof, and does not reject non-meet-closed shortened layouts.

The separate one-lane and pair-deletion tests matter: a pair can preserve closure even when neither deletion can be made first. A meet witness x=a AND b which is deleted stops blocking a deletion once all pairs meeting at x have themselves been broken; two deletions can thus do something neither does alone. Equivalently, the set being removed must meet every witness pair for each of its members. For example the meet-closed family {0,1,2} cannot first delete 0, but deleting both 0 and 1 leaves the meet-closed singleton {2}. The exact check uses the linked Möbius computation on each reduced layout; it is not a worst-loss estimate inherited from the original layout.

Replay, adding immediately after the linked code's definitions of Q and score:
```js
let one=0,two=0;
for(let i=0;i<Q.length;i++)for(let j=i;j<Q.length;j++){
 const A=Q.filter((_,k)=>k!==i&&k!==j),S=new Set(A);
 if(!A.every(x=>A.every(y=>S.has(x&y))))continue;
 if(i===j)one++;else two++;
 if(score(A).guar>=35)throw Error("successful deletion");
}
if(one!==23||two!==280)throw Error("closure census");
```
