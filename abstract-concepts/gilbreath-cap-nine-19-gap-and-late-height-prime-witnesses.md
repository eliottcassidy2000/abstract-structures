# Three cap-nine witnesses on actual consecutive primes below 200 million

A direct prime sieve through 200,000,000, with the cap-nine alphabet {2,6,10,14,18}, yields the following explicit witnesses. Every marked prime and every skipped integer was independently checked by trial division.

| Start | End | Gaps | What the block certifies |
|---:|---:|---:|---|
| 112338409 | 112338631 | 19 | a cap-nine run of length 19 |
| 139379467 | 139379561 | 11 | value 8 at depth 10 |
| 143631883 | 143632009 | 9 | value 12 at depth 8, on the two-gap alphabet {6,18} |

These improve the observed depth-eight 8 and depth-six 12 reported in the [50-million local scan](https://github.com/eliottcassidy2000/math/blob/ed62dc81bbea37bd6f429ff81cbd4f9af301ac71/research/gauss-gilbreath-cap-nine-maximal-heights-4-and-32.md). They do not improve the uniform upper bound on run length, the admissible cooling cutoff, or the prime-2 wall. On {6,18}, all rows after the first are 12 times binary differences simply because the inputs are 6 plus 12 times a bit.

## Standalone certificate

```js
console.log((()=>{
const W=[[112338409,[18,10,2,10,18,14,10,6,6,18,18,18,14,10,6,6,14,10,14],19,null],[139379467,[10,2,10,2,18,10,2,10,2,18,10],10,8],[143631883,[6,18,6,18,18,18,6,18,18],8,12]];
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true;};
return W.map(([start,g,depth,target])=>{
 if(!prime(start))throw Error("start");let p=start;
 for(const h of g){for(let i=1;i<h;i++)if(prime(p+i))throw Error("skip");p+=h;if(!prime(p))throw Error("mark");}
 let a=g.slice();while(a.length>1)a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));
 if(target!==null&&(g.length!==depth+1||a[0]!==target))throw Error("height");
 return [start,p,g.length,a[0]];
});})());
```
