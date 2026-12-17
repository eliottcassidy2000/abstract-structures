# Coefficient height meets fixed error correction in the 24-ray mod-12 chart

Combine the [height cutoffs](https://github.com/eliottcassidy2000/math/blob/5c73755f3be0a89b64c1845e17d273b018ed4c4e/research/project03-designated-projective-ray-optimal-height-and-query-budget.md), [unrestricted fixed budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/13941489ba51b79cc2b8af91aa536a49556e9b0a/research/project03-mod12-projective-fixed-no-reread-distance-spectrum.md) and the [unique two-prime-power maximal bank](https://github.com/eliottcassidy2000/abstract-structures/blob/6d4666efec67365ecf5f38dfc57589b408cc9cf4/research/project03-projective-maximum-distance-unique-two-prime-bank.md).

| Requested distance | Minimum height | Minimum read count at that height |
|---|---:|---:|
| 1 | 1 | 8 |
| 2 | 2 | 10 |
| 3 | 3 | 29 |
| 4 | 6 | 34 |

At the intervening heights 4 and 5 the maximum distance stays three. Not just the minimum heights, but the globally shortest fixed banks can be attained at all four thresholds.

Height one and distance one come from the clean theorem. For distance two take all pure leaves: mod 4 has full height two and mod 3 has full height one. For distance three the following 29 distinct gates have height at most three. A triple [d,u,v] reads uP+vQ=0 mod d. At distance four the unique optimal construction uses 24 full-level leaves and the 10 pure leaves. Its minimum height is six.

### Exact replay

For heights 1,…,6 enumerate primitive coefficient pairs and eliminate duplicate masks. Nonprimitive pairs need not be considered, since canceling their common divisor with d only lowers the height. The full height-restricted bank has distances [1,2,3,3,3,4]; no subset exceeds the full bank. The replay also checks the 29-read certificate directly, without search.

```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a), m=12;
const P=new Map();
for(let x=0;x<m;x++)for(let y=0;y<m;y++)if(gcd(gcd(x,y),m)===1){
 const k=Math.min(...[1,5,7,11].map(c=>m*(c*x%m)+c*y%m));
 P.set(k,[Math.floor(k/m),k%m]);
}
const rays=[...P.values()];if(rays.length!==24)throw Error("ray count");
const f=([d,u,v])=>rays.reduce((b,[x,y],i)=>(u*x+v*y)%d===0?b|1<<i:b,0);
function dist(B){
 let ans=Infinity;
 for(let i=0;i<24;i++)for(let j=0;j<i;j++)ans=Math.min(ans,B.reduce((s,b)=>s+((b>>i^b>>j)&1),0));
 return ans;
}
const B=new Set(), D=[], Ns=[];
for(let H=1;H<=6;H++){
 for(const d of [2,3,4,6,12])for(let u=-H;u<=H;u++)for(let v=-H;v<=H;v++)
  if(Math.max(Math.abs(u),Math.abs(v))===H&&gcd(gcd(u,v),d)===1)B.add(f([d,u,v]));
 D.push(dist([...B])); Ns.push(B.size);
}
if(D.join()!=="1,2,3,3,3,4"||Ns.join()!=="19,29,39,45,47,49")throw Error("frontier");
const G=[[3,0,-1],[3,-1,1],[3,-1,-1],[3,-1,0],[4,-1,0],[12,-1,0],[4,-1,-2],[6,-1,-2],[6,-1,2],[12,-1,-2],[12,-1,2],[12,-3,-2],[2,0,-1],[4,0,-1],[12,0,-1],[4,-2,-1],[6,-2,-1],[6,-2,1],[12,-2,-1],[12,-2,1],[12,-2,-3],[4,-1,-1],[4,-1,1],[12,-1,-1],[12,-1,1],[6,-3,-1],[6,-1,-3],[12,-3,-1],[12,-1,-3]];
const bits=new Set(G.map(f));
if(bits.size!==29||dist([...bits])!==3||G.some(([d,u,v])=>Math.max(Math.abs(u),Math.abs(v))>3))throw Error("29-read certificate");
```

### General endpoint obstruction

For any product of prime-power trees, at the maximum distance of the full bank each singleton at the **full modulus** is forced. Indeed choose a max-depth coordinate and compare two sister leaves over any fixed values in all other coordinates. Exactly the gates having one of the two leaf factors and one ancestor in every other coordinate can distinguish the pair. Equality forces them all, including both full-level singletons. Conversely, if the height allows every full-level singleton, all proper cylinders are available too: extend the desired cylinder to any full ray, use a short primitive annihilator for that ray, and reduce it at the desired divisor. Thus the max-distance height always equals the full-palette height, even though the noiseless single-ray height can be lower. With the [composite palette height theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/93b6c87fe5254634176b390ded898f7ac2a54080/research/project03-affine-projective-height-all-composite-moduli.md) this cutoff is M divided by its least prime divisor for composite M.

The height experiment identifies one designated mathematical ray with faulty reads. It says nothing about which ray the Lean angle actually supplies.
