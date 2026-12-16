# The 38-cycle: load 150 and peak 16 in the ten-bit shortened Hamming carrier

The [38-cycle closure gap](https://github.com/eliottcassidy2000/math/blob/431c09b52e6a8ce36b3a73d9a23fe2b9a7e87551/research/pooled-cycle-nine-cut-interval-and-thirty-eight-gap.md) forces ten fixed pooled reads by an independent classification. Here we optimize their physical support **within the ten-bit shortened Hamming carrier**, allowing all cosets. The signatures are 38 words from a coset of the code with parity-check columns 1 through 10 in four-bit notation. A closed word set has XOR zero. Its total incidence equals the sum of word weights.

**Exact within the carrier:** minimum total incidence 150, minimum largest support 16, simultaneously. One winning closed set has sorted column loads 14,14,14,14,14,16,16,16,16,16. The witness is also an unconditional upper bound on the two support objectives among all ten-read pooled banks. Neither lower bound is claimed outside the specified carrier.

For a fixed syndrome, the recurrence stores the least weight for each chosen cardinality and running XOR while scanning the distinct words. Appending word w adds its weight, increments cardinality, and toggles the XOR by w; keeping the other option leaves the entry unchanged. This exhausts subsets of all 16 cosets. The minimal total by syndrome is 150 at 0; 154 at 1,2,3; and 152 at 4 through 15. Since each column must have even weight for closure, peak 14 would imply total at most 140, so 16 is also necessary.

The 16-bit ceiling is not the earlier question of finding a bank with a prescribed geometry. It prices the sizes of the *actual cut boundaries* induced by the signatures: prefix XOR on the cycle gives one physical read per column. Duplicate and empty columns are checked.

```js
const pc=x=>x?1+pc(x&(x-1)):0;
function syn(x){let h=0;for(let i=0;i<10;i++)if(x>>i&1)h^=i+1;return h;}
const opt=[];
for(let j=0;j<16;j++){
 const dp=Array.from({length:39},()=>new Uint16Array(1024).fill(999));
 dp[0][0]=0;
 for(let w=0;w<1024;w++)if(syn(w)===j)
   for(let k=38;k>0;k--)for(let s=0;s<1024;s++)
     dp[k][s^w]=Math.min(dp[k][s^w],dp[k-1][s]+pc(w));
 opt.push(dp[38][0]);
}
if(opt.join()!==[150,154,154,154,...Array(12).fill(152)].join())throw Error("optima");
const V=[0,7,25,30,42,45,51,52,75,76,82,85,97,102,120,385,390,408,427,428,434,458,468,480,642,645,668,680,689,720,740,771,772,794,809,816,840,849];
const cols=Array.from({length:10},(_,i)=>V.map(w=>w>>i&1).join(""));
if(V.length!==38||new Set(V).size!==38||V.some(syn)||V.reduce((s,w)=>s^w,0)||
 new Set(cols).size!==10||cols.map(c=>c.replaceAll("0","").length).sort().join()!==[14,14,14,14,14,16,16,16,16,16].join())
 throw Error("witness");
```
