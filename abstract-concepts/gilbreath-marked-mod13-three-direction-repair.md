# The minimum mod-13 marked pool has exactly three directions

For the [64-lift first join](https://github.com/eliottcassidy2000/math/blob/9ea8ba8af6a63995ec394a2a1d2d1ceb1ddb48e8/research/gilbreath-first-join-optimal-finite-additive-pools.md), keep the same safe region and marked point (1,1,1). Up to multiplication by a nonzero scalar, the complete list of successful mod-13 reads is
```
(1,1,8), (1,5,5), (1,8,1).
```
Thus the marked-point minimum has exactly three directions (36 named coefficient rows). All three marked safe fibers contain exactly three points, namely the marked point and the two swaps of 0 and 2 in the coordinate pair where the coefficients agree. Any two such fibers intersect only at (1,1,1).

This yields an exact error-erasure statement for **distinct directions**: a bank of m=1,2,3 such reads has marked-to-unsafe distance m, since every individual read separates the mark from every unsafe triple. It can therefore certify the marked outgoing value with t arbitrary wrong reads and e erasures iff m≥2t+e+1. In particular one wrong read, no erasures, needs all three. This is a marked-receipt guarantee: acceptance must be correct for the marked triple and rejection for unsafe triples, and nothing is prescribed for other safe triples. If scalar copies are allowed as separate physical reads, the same distance conclusion holds but the uniqueness of the three-direction bank no longer follows. This distinction is necessary because separate mod-13 row coefficients may encode the same modular information.

## Replay

```js
const T=Array.from({length:64},(_,u)=>[u>>4,(u>>2)&3,u&3]);
const safe=([i,j,k])=>i<=2&&j<=2&&(k<=2||(i===1&&j===2));
const R=[];
for(let a=0;a<13;a++)for(let b=0;b<13;b++)for(let c=0;c<13;c++){
 const x=[a,b,c];if(x.find(Boolean)!==1)continue;
 const f=T.filter(y=>y.reduce((v,z,i)=>v+(z-1)*x[i],0)%13===0);
 if(f.every(safe))R.push([x,f]);
}
if(JSON.stringify(R)!=='[[[1,1,8],[[0,2,1],[1,1,1],[2,0,1]]],[[1,5,5],[[1,0,2],[1,1,1],[1,2,0]]],[[1,8,1],[[0,1,2],[1,1,1],[2,1,0]]]]')throw Error('direction census');
```

The three matched coordinate pairs form a triangle of pairwise swaps, while the recovery uses the mark common to all three fibers. This is a local finite read register, not regeneration of the whole safe region or an arithmetic method for choosing those pools.
