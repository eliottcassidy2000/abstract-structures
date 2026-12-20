# Order-17 Paley mixed bank: full-precision replay correction

The [original note](https://github.com/eliottcassidy2000/abstract-structures/blob/170e0cce30a0cfa09ce5de1c8e3dde87d4765b62/abstract-concepts/paley-seventeen-minimal-lag-precision-bank.md) incorrectly justified omitting *individual* mod-4 reads using redundancy of the *entire* mod-4 bank given the *entire* mod-2 bank. The latter does not imply that a mod-4 read is redundant in a variable-precision subset. The numerical conclusions are unchanged: the exact optimum is **15 bits, with 116 minimizing banks, none using mod 4**. No changes to the two uniform-bank results are needed.

For every same-size pair use four nested separation masks, one per precision. After deduplication there are 1,344 distinct mask tuples. Enumerate all five choices per lag, including absence and mod 4, pruning only costs greater than the current upper bound. Use the original note's exact rows `R` (size, then nine autocorrelations). Replace the mixed-bank enumerator with:

```js
const M=new Map();
for(let i=0;i<R.length;i++)for(let j=0;j<i;j++)if(R[i][0]===R[j][0]){
  const masks=[0,0,0,0];
  for(let k=0;k<9;k++)for(let t=0;t<4;t++)
    if((R[i][k+1]-R[j][k+1])%(2<<t))masks[t]|=1<<k;
  M.set(masks.join(),masks);
}
const P=[...M.values()];
let best=16,n=0,n4=0;
function search(k,c,a,b,d,e){
  if(c>best)return;
  if(k===9){
    if(!P.every(([x,y,z,w])=>(x&a)|(y&b)|(z&d)|(w&e)))return;
    if(c<best){best=c;n=0;n4=0;}
    n++;n4+=Number(b!==0);return;
  }
  const h=1<<k;
  search(k+1,c,a,b,d,e);
  search(k+1,c+1,a|h,b,d,e);
  search(k+1,c+2,a,b|h,d,e);
  search(k+1,c+3,a,b,d|h,e);
  search(k+1,c+4,a,b,d,e|h);
}
search(0,0,0,0,0,0);
if([M.size,best,n,n4].join()!=="1344,15,116,0")throw Error("mixed bank");
```

This is a finite exact result for centered symmetric supports at order 17 with their size given for free. It is not a precision theorem for all primes.
