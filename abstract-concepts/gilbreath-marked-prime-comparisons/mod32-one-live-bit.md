# A single live comparison defeats even a mod-32 prime tape

This strengthens the [mod-eight actual-prime witness](https://github.com/eliottcassidy2000/math/commit/c57aafea51543587a7e4f1c54d2c415dbbf52b07). The following two blocks consist of consecutive primes, have identical full order-sensitive residue word modulo 32, and have a cap-two row before the apex:
```
201947, 201953, 201961, 201973, 201979, 201997, 202001
3676187,3676193,3676201,3676213,3676219,3676237,3676273
common residues: 27,1,9,21,27,13,17
```
The first six actual prime offsets from the two starts even agree over the integers. Only the last half-gap changes, from 2 to 18. Literal difference triangles (rows from depth zero) are:
```
3 4 6 3 9 2     | 3 4 6 3 9 18
1 2 3 6 7       | 1 2 3 6 9
1 1 3 1         | 1 1 3 3
0 2 2           | 0 2 0
2 0             | 2 2
2               | 0
```
For signed left-minus-right folded mod 4, correction is 2 precisely for a negative odd comparison. At depth t only offsets which are submasks of 5−t can affect the apex. The unique live differing correction occurs at (1,4), the very first comparison of the changed half-gap. Even *all* later live corrections agree. The sharp marked answer is therefore one early sign bit, not any additional count at the cap-two row. This is the four-vertex XOR chart with a single changed operand entering the Lucas transport.

Replay in JavaScript:
```js
const blocks=[[201947,201953,201961,201973,201979,201997,202001],[3676187,3676193,3676201,3676213,3676219,3676237,3676273]];
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;}
const chart=blocks.map(s=>{
 const actual=[];for(let i=s[0];i<=s.at(-1);i++)if(prime(i))actual.push(i);
 if(String(actual)!==String(s))throw Error("not consecutive");
 let r=s.slice(1).map((p,i)=>(p-s[i])/2),live=[];
 for(let t=1;t<=5;t++){
   const z=r.slice(0,-1).map((x,j)=>x-r[j+1]);
   for(let j=0;j<z.length;j++)if((j&(5-t))===j)live.push([t,j,+(z[j]<0&&(z[j]&1)!==0)]);
   r=z.map(Math.abs);if(t===3&&!r.every(x=>x===0||x===2))throw Error("not capped");
 }
 return [r[0],live];
});
if(blocks[0].some((p,i)=>p%32!==blocks[1][i]%32))throw Error("residue mismatch");
if(String(chart.map(x=>x[0]))!=="2,0")throw Error("apex");
if(String(chart[0][1].filter((x,i)=>x[2]!==chart[1][1][i][2]))!=="1,4,0")throw Error("live bit");
```
This is a finite witness away from the prime-3 edge. It does not claim that every fixed precision fails, nor that this comparison threatens the anchored conjecture.

## Minimal-width witness and conditional lift to arbitrary precision

Five consecutive primes suffice and are minimal when the precision is a multiple of 8 and the whole penultimate row is already in {0,2}. At starts 278353 and 883121 the mod-32 tapes agree; only the first half-gap changes, 5→21; the capped rows are (2,2) and (0,2). Its first odd comparison is the single differing carry. A symbolic five-prime family with one altered half-gap yields the same obstruction modulo any fixed R, and an admissible joint ten-offset packet with CRT isolation makes the two windows consecutive conditional on Dickson. The finite examples are unconditional. Neither statement controls the prime-3 apex. [Theorem and replay](https://github.com/eliottcassidy2000/math/blob/9eb061cdaf6fdfa2a100effe52de0564d0aea183/research/gilbreath_five_prime_residue_collision_all_precisions.md).

The same minimum five-prime width also works unconditionally modulo 64: starts 16897483 and 30821387. The first half-gap changes 35→3, the next three agree, and the last capped rows are (0,0) and (2,0). [Witness and replay](https://github.com/eliottcassidy2000/math/blob/4d9b19e6e942f69c69c9c9091655beb768c294bc/research/gilbreath_five_prime_residue_collision_all_precisions.md).
