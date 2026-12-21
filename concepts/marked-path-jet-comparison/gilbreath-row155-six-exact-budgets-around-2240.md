# Six exact no-reread budgets around distance 2240

Starting with the [4,256-read maximum uniform bank](./gilbreath-row155-exact-2240-simple-uniform-bank.md), all six adjacent distances below attain the unrestricted lower bounds without repeating a logical read.

| Distance | Minimum distinct reads | Operation |
|---:|---:|---|
| 2237 | 4252 | Remove 127, 1966, 2001, 190 |
| 2238 | 4253 | Remove 127, 1966, 2001 |
| 2239 | 4255 | Remove 127 |
| 2240 | 4256 | Original bank |
| 2241 | 4260 | Remove 27524; add 26788, 3529, 25475, 21069, 11164 |
| 2242 | 4261 | Same replacement; also add 5307 |

The 2237–2240 lower bounds are pair counting. The three puncture masks XOR to zero, so every pair loses at most two disagreements. The 2241 lower bound is [Hardy's residue-one obstruction](https://github.com/eliottcassidy2000/math/blob/5f2c2a5e9fa2537fb083d9eb58cbedb17b201938/research/hardy-gilbreath-row155-two-four-spaces-new-residue-obstruction.md), already attained without a global no-reread condition by the [five-mask trade](./gilbreath-row155-exact-distance-41-42.md). Here a circuit-preserving relabeling of that trade avoids the whole 4256-mask bank. The 2242 lower bound follows by deletion of one arbitrary mask; 5307 is the XOR of the 4260-mask bank and is fresh. The upper two constructions do not require balance. The result does not partition the uniform bank into minimum-period blocks, and does not prove infinite prime renewal.

```js
const C=[0,1,2,4,8,14,16,32,64,96,128,256,512,1024,1216,2048,4096,8192,16384,16400];
const B=hex.replace(/\s/g,"").match(/.{4}/g).map(x=>parseInt(x,16)); // literal from uniform bank
const T=B.filter(m=>m!==27524).concat(26788,3529,25475,21069,11164);
const data=[
 [2237,4252,B.filter(m=>![127,1966,2001,190].includes(m))],
 [2238,4253,B.filter(m=>![127,1966,2001].includes(m))],
 [2239,4255,B.filter(m=>m!==127)],[2240,4256,B],[2241,4260,T],[2242,4261,T.concat(5307)]
];
const p=x=>{let z=0;for(;x;x&=x-1)z^=1;return z;};
if((127^1966^2001)!==0||T.reduce((s,m)=>s^m,0)!==5307)throw Error("parity");
for(const [d,n,M] of data){
 if(M.length!==n||new Set(M).size!==n||M.some(m=>m<=0||m>=32768))throw Error("mask");
 let low=Infinity;for(let i=0;i<20;i++)for(let j=0;j<i;j++)
  low=Math.min(low,M.reduce((s,m)=>s+p(m&(C[i]^C[j])),0));
 if(low!==d)throw Error("distance");
}
```

Archive comparisons: [local puncture exactness](https://github.com/eliottcassidy2000/math/blob/a85cdee935525096fc4e2d30311119b5bd4cd518/research/weil-gilbreath-row155-fundamental-40-period-and-punctures.md) prices the removal; [nineteen independent periods](https://github.com/eliottcassidy2000/math/blob/df609c0cf4a65824c033b55471665274fa27f977/research/shannon-gilbreath-row155-19-disjoint-blocks-exact-puncture-banks.md) give a different route via packing; [relabeled upgrades](https://github.com/eliottcassidy2000/math/blob/c720f4827b703c72943c6e1df8c3399ac2ec5a2e/research/riemann-gilbreath-row155-19-blocks-exact-plus-one-and-two.md) isolate the need for new reads to avoid the entire previous bank, not merely the punctured block.
