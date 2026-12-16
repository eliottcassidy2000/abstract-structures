# Triple packing raises the unrestricted C38 incidence floor to 134

In the [fixed ten-cut C38 model](https://github.com/eliottcassidy2000/math/blob/a01e5e93f90446761d8ccfb277ff5048d17bc407/research/pooled-cycle-thirty-eight-exact-nonlinear-peak-fourteen.md), there are 38 signatures on ten coordinates, pairwise distance at least three and XOR zero. A cut's support is its column weight; total incidence is the sum of word weights. The known balanced nonlinear witness has total 140. The following elementary bound reduces the unconditional interval to **134–140**, without classifying nonlinear codes.

Let a,b,c be counts of weights 2,3,4. The a two-sets are disjoint. No other support of size three or four can contain one of those two-sets, since the distance would be at most two. No two triples can share a pair; in addition every four-set uses four distinct triples, none shared with another four-set or with a word of weight three. A two-set eliminates exactly eight of the 120 triples and the eliminated triples for disjoint pairs are disjoint. Hence
```
3b+a ≤ 45,     b+4c+8a ≤ 120.
```
If a weight-one word occurs it is unique, and the two-sets and triples must avoid its coordinate. In that case a≤4 and 3b+a≤36. If zero occurs then a=0 and no singleton occurs. In all cases charge weight at least five to every remaining word. The minimal rounded-even total under these inequalities is 134 in each of the three cases. Rounding is valid because the XOR condition makes each column weight even. The bound concerns total incidence, not the already sharp peak 14.

For a second comparison, applying [the same weight/XOR subset recursion](https://github.com/eliottcassidy2000/abstract-structures/blob/eb72975c9a5c4e4ec36420a34e6eb304eee72aeb/concepts/cut-codes/c38-ten-cut-shortened-hamming-exact-load.md) to all four omitted-column types of the linked classification gives exact closed minima **152,148,150,148**, respectively. The corresponding unclosed floors are 150,148,149,148. Thus closure costs two in the rank-three type and one in the rank-four circuit-length-four type, rather than raising every affine floor.

```js
const lower=[];
for (let e of [-1,0,1]) { // neither, zero word, singleton
 let low=999;
 for(let a=0;a<=(e<0?5:e===0?0:4);a++)
 for(let b=0;b<=15;b++)
 for(let c=0;c<=38;c++){
   const d=38-Number(e>=0)-a-b-c;
   if(d<0||3*b+a>(e===1?36:45)||b+4*c+8*a>120)continue;
   const w=Math.max(e,0)+2*a+3*b+4*c+5*d;
   low=Math.min(low,w+(w&1));
 }
 lower.push(low);
}
if(lower.join()!=="134,134,134")throw Error("triple floor");
const pc=x=>x?1+pc(x&(x-1)):0;
const all=[];
for(const omit of [[1,2,3,4,5],[1,2,3,4,8],[1,2,4,7,8],[1,2,4,8,15]]){
 const col=Array.from({length:15},(_,i)=>i+1).filter(x=>!omit.includes(x));
 const G=Array.from({length:16},()=>[]);
 for(let w=0;w<1024;w++)G[col.reduce((s,a,i)=>s^((w>>i&1)*a),0)].push(w);
 all.push(Math.min(...G.map(V=>{
   const d=Array.from({length:39},()=>new Uint16Array(1024).fill(999));d[0][0]=0;
   for(let w of V)for(let k=38;k>0;k--)for(let x=0;x<1024;x++)
     d[k][x^w]=Math.min(d[k][x^w],d[k-1][x]+pc(w));
   return d[38][0];
 })));
}
if(all.join()!=="152,148,150,148")throw Error("affine floors");
```
