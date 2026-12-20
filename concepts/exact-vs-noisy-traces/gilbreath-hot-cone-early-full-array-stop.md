# Stop the 30-million Gilbreath full-array replay at row 128

This is a finite strengthening of [Littlewood's prebinary row-160 audit](https://github.com/eliottcassidy2000/math/blob/e89df10ae9c799ffe619d6186a81e9f3df120088/research/littlewood-gilbreath-debt-isolation-before-binary-row.md). Unlike an early binary-reset assertion, it retains all nonbinary cells until they really disappear. It does not prove the conjecture.

Use the [right-fringe append budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/930d321d1adfb0d6d4845e27299ab3172eec9443/concepts/exact-vs-noisy-traces/sharp-joint-atom-floor-at-early-plateau-and-dyadic-append-typeset.md). In depth r call a position hot if its half-gap entry exceeds 1. If both parents of a cell are not hot, its absolute difference is at most 1. With right-endpoint indexing, each hot cell at i can therefore make only i or i+1 hot at the next depth. Check just these candidates exactly, via a memoized local backwards calculation. The hot list is complete by induction, including across temporary expansions; once empty it stays empty.

An endpoint not yet certified at depth r belongs to the union of (i) columns with a currently insufficient append budget and (ii) every column ever hot from depth r onward. For all other columns the depth-r budget suffices, and nothing later can create new debt. For those in the union, compute individual entries through the binary reset and thereafter only until the budget clears. The full pass to r already evaluates all earlier, shorter columns, as in the prior check; the 2,3,5 seed is immediate.

| Last full row | Initial hot cells | Columns in sparse debt union | Distinct base cells used by sparse pass | Last depth reached |
| ---: | ---: | ---: | ---: | ---: |
| 128 | 59 | 411 | 1257 | 169 |
| 144 | 22 | 128 | 253 | 169 |
| 152 | 19 | 103 | 138 | 169 |
| 156 | 15 | 78 | 111 | 169 |
| 159 | 10 | 32 | 63 | 169 |

On the row-128 option the sparse hot front expands from 59 to 106 by row 131 and reaches 101 again at row 135. It is empty at row 161. Twelve columns still need binary tail reads there; the deepest sparse read occurs at depth 169. The base-cell count measures distinct depth-128 entries read by the *sparse tail*, not the cost of constructing earlier full rows or locating the base hot cells. Every bound concerns the finite prime range.

```javascript
console.log((function () {
const N=30000000,S=new Uint8Array(N),p=[];for(let i=2;i<N;i++)if(!S[i]){p.push(i);if(i*i<N)for(let j=i*i;j<N;j+=i)S[j]=1;}
const G=p.slice(2).map((x,j)=>(x-p[j+1])/2), END=G.length-1;
let row=Int32Array.from(G.slice(0,END)),pre=new Int32Array(END),req=Int32Array.from(G.slice(1),g=>g-1),r=0;
const result=[];
for(const start of [128,144,152,156,159]){
 while(r<start){
  for(let i=r;i<END;i++){const a=row[i];if(a>1)req[i]=Math.max(req[i],pre[i]+2*a-1);pre[i]+=a;}
  for(let i=END-1;i>r;i--)row[i]=Math.abs(row[i]-row[i-1]);row[r]=0;r++;
 }
 for(let i=0;i<r;i++)if(pre[i]<req[i])throw Error(['short column',r,i]);
 const touched=new Set(),M=[null];function get(t,i){if(i<r+t||i>=END)throw Error([r,t,i]);if(t===0){touched.add(i);return row[i];}
  const a=M[t]??(M[t]=new Map());if(a.has(i))return a.get(i);
  const v=Math.abs(get(t-1,i)-get(t-1,i-1));a.set(i,v);return v;
 }
 const hot=[];const debt=new Set();for(let i=r;i<END;i++){if(row[i]>1){hot.push(i);debt.add(i);}
  if(pre[i]+row[i]<req[i])debt.add(i);}
 let cur=hot,t=0;const widths=[hot.length];
 while(cur.length){t++;const next=[];for(const i of new Set(cur.flatMap(x=>[x,x+1])))if(i>=r+t&&i<END&&get(t,i)>1){next.push(i);debt.add(i);}widths.push(next.length);cur=next;}
 const hotSlots=touched.size;let max=0,late=0;
 for(const i of debt){let a=pre[i],need=req[i];
   for(let k=0;k<=t&&r+k<=i;k++){const v=get(k,i);if(v>1)need=Math.max(need,a+2*v-1);a+=v;}
   let k=t; if(a<need)late++;
   while(a<need){k++;a+=get(k,i);}max=Math.max(max,k);
 }
 result.push({start,hot:hot.length,hotSlots,debt:debt.size,late,max,maxDepth:start+max,baseSlots:touched.size,widths});
}
return result;
})());
```
