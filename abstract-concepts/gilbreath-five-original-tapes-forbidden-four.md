# An actual five-tape offset board with a forbidden four

The [eight-trillion start-spread census](https://github.com/eliottcassidy2000/math/blob/dd5c58612c6732bd73ca0c73dc00cbbf83e037e6/research/erdos-gilbreath-mixed-five-fence-pareto-census.md) has no minimal forbidden hole set of size four. This does not persist under wider relative placement. Use exactly the existing templates **A,A,A,A,C**, with no changes to their internal widths or marks. Four holes in the first A, at offsets **58, 142, 150, 162**, fill the four remaining residues modulo 83. Every proper subset remains admissible at every prime. This answers the wider-spread question about the same templates, not about arbitrary hole shapes.

The shift digits of the five blocks modulo 83 are **0,8,73,10,76**. The four hole residues are **58,59,67,79**. At every other prime q≤239, choose a safe translated digit for the first A with all four named holes included. Shift every other block so that its own safe digit coincides with that digit. CRT makes the shifts simultaneous, and adding ordered multiples of the modulus makes the blocks disjoint. There are only 239 marked slots after adjoining all four holes, so no prime >239 can obstruct a subset. At 83 all four holes are needed. Repeat the CRT lifts to get arbitrarily wide placements with this obstruction. This proves compatibility for the selected proper hole sets, not actual prime windows; no assertion is made that all unnamed holes can simultaneously be made composite at this placement.

Exact independent replay using the concrete lifts:
```js
const A=[0,10,12,16,18,28,30,36,40,42,46,52,60,66,72,78,88,96,100,106,112,120,130,138,148,156,166,168,178,186,196,198,208,210,220,228,238,240,250,252,256,262,270,276,280,282,292];
const C=[0,8,18,24,30,38,44,50,60,68,72,78,84,92,102,108,110,114,122,128,134,138,140,144,152,162,170,180,182,192,194,198,204,212,222,224,234,242,248,254,260,270,278,282,284,290,294];
const start=["0","2081067190606268246493114372310377717263403213548610699806774505952112841909043696974749980140510","2874675742333536244358075939657470120589073998126097563447183631478838678214594596502482662086930","3527482776818869597440544325701046129776319320923707725473971783121790575820773562243036964978340","4965758902449792133017436861969866482859225247004468177672795923701976474906306358107150028322358"].map(BigInt);
const W=[A,A,A,A,C], H=[58n,142n,150n,162n];
const M=W.flatMap((A,i)=>A.map(x=>start[i]+BigInt(x)));
const P=Array.from({length:238},(_,i)=>i+2).filter(p=>{
  for(let j=2;j*j<=p;j++)if(p%j===0)return false;return true;
});
const obstructions=S=>P.filter(p=>new Set(S.map(x=>x%BigInt(p))).size===p);
if(H.some(h=>M.includes(h))||new Set(M).size!==235)throw Error("marks");
if(String(obstructions([...M,...H]))!=="83")throw Error("four");
for(let i=0;i<4;i++)if(obstructions([...M,...H.filter((_,j)=>j!==i)]).length)throw Error(i);
if(String(start.map(x=>x%83n))!=="0,8,73,10,76")throw Error("digits");
```
