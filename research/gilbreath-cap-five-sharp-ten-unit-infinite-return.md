# Cap-five Gilbreath right edge: the sharp ten-unit infinite return

This continues the [one-zero Pascal return](https://github.com/eliottcassidy2000/math/blob/835b2c470748d55b9ab268f30378c3b41af71b52/research/hardy-gilbreath-cap-five-three-unit-deficit-pascal-return.md). Take positive half-gaps at most 5, whose cumulative positions are units modulo a fixed wheel. Let D be the sum over exposed left-edge deficits against quotas 5, 4, 3, 3, …. All deficits are nonnegative: first differences are at most 4, and the only way a second difference could be 4 is an adjacent pair of first differences 0 and 4. The corresponding gaps would repeat 1 or 5 consecutively, impossible at three consecutive positions on the 3-wheel. Later rows retain cap 3.

## Exact horizons

| Wheel | D≤0 | ≤1 | ≤2 | ≤3 | ≤4 | ≤5 | ≤6 | ≤7 | ≤8 | ≤9 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 7# | 32 | 32 | 32 | 33 | 34 | 35 | 60 | 60 | 60 | 62 |
| 11# | 22 | 23 | 24 | 25 | 26 | 26 | 27 | 27 | 28 | 29 |
| 13# | 21 | 21 | 21 | 21 | 22 | 22 | 22 | 22 | 22 | 24 |

For example on 7#, start at 53 mod 105 and read
`512123432345454323454543234545154543234545432345454321234321`.
Only landings 31,32 cost anything, three each. All subsequent exposed entries through landing 60 are 3.

## First infinite continuation: exactly ten units on 7#

Start at 61 mod 105. Read the prefix `15432`, then repeat
`3454543234545432343212151512343212345454323454543234545151543212`
forever. After the prefix the residue is 76; the 64-gap block sums to 210 and all visited positions are units. The only exposed deficits are 4 at landing 1 and 3 each at landings 29 and 30.

For the exact infinite calculation, let d_i be the first differences, indexed from 0. Then d_0=4, and d_{i+1} is obtained from d_i by swapping 1 and 4 on the bit
`[i=0] XOR binom(i+1,27) mod 2`.
This follows by comparing one prefix/block plus the seam: the mask is 32-periodic away from its index-0 pulse and the differences have period 64 after the prefix. Thus the second row divided by 3 is that bit sequence. The unsigned differencing of values in {0,3} is exact XOR. Over F₂ the Pascal transform is its own inverse; since binom(i+1,27)=binom(i,26)+binom(i,27), the exposed second-row edge after scaling is 1 everywhere except indices 26 and 27. The length table below proves no infinite tape with nine units, so ten is sharp.

## Exhaustive replay for finite horizons

The full right column of a current triangle suffices for every future continuation, even after a drop. When appending g, set q_0=g and update q_{j+1}=|old right edge at j − q_j|. The very last value is the new exposed left-edge entry at the added depth. Merge exactly equal states (wheel residue, right column), keeping the smallest accumulated deficit; all future charges agree. Because charges are nonnegative an empty front is permanent. The D=9 fronts first empty at lengths 63,30,25; this is an exhaustion check, not a numerical horizon imposed on the loop.

```js
const h=(P,D)=>{const C=3,ok=Array.from({length:P},(_,i)=>[3,5,7,11,13].every(p=>P%p||i%p));let S=new Map, ns=[],best=Array(D+1).fill(0);for(let i=0;i<P;i++)if(ok[i])S.set(i+"|",{i,key:"",d:0});for(let n=1;S.size;n++){let T=new Map;for(let {i,key,d} of S.values())for(let g=1;g<=5;g++){let j=(i+g)%P;if(!ok[j])continue;let v=g,out=""+v;for(let l=0;l<key.length;l++){v=Math.abs(+key[l]-v);out+=v;}let nd=d+(n==1?5:n==2?4:3)-v;if(nd>D)continue;let k=j+"|"+out, prior=T.get(k);if(!prior||nd<prior.d) T.set(k,{i:j,key:out,d:nd});for(let x=nd;x<=D;x++)best[x]=n;}S=T;ns.push(S.size);}return {best,peak:Math.max(...ns),tail:ns.slice(-10)}};
for(const P of [105,1155,15015]) console.log(P,h(P,9));
```

Cross-checks from the archive:
- [Collatz common suffix key](https://github.com/eliottcassidy2000/abstract-structures/blob/4f81f2f31a2f82200acdf1d380662eaba16dad12/abstract-concepts/phase-keys-and-common-suffix-masks.md): keep the continuation state before merging outcomes; here it is the full right column, not merely the deficit or last gap.
- [Post-spill two-thirds law](https://github.com/eliottcassidy2000/abstract-structures/blob/322c31cd9f4e5ab1f9f52ba4a60d734c80f45c25/research/collatz-common-suffix-sharp-post-spill-two-thirds-law.md): an exact shifted-clock return suggests looking for periodic reinjection rather than only charging the first failure.
- [Petersen-shell and cap-14 strip](https://github.com/eliottcassidy2000/numerology/blob/main/60/petersen-shell-neighbors-and-cap14-prime-strip.md): a different 60 occurs there. Neither the shell count nor the cap-14 extremum predicts the cap-five length-60 return.

All assertions concern wheel-unit half-gap tapes and their exposed edge. No claim is made about consecutive-prime realization or Gilbreath’s prime-2 wall.
