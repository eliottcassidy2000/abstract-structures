# Three reflected Pascal fibers at the first odd symmetric saving

At 35 omission labels, height two can have degree 34 even when every proper weight has binary height. The [finite degree proof](https://github.com/eliottcassidy2000/math/blob/cdef097659a485b00d9c65e4a315ff037bd638e1/research/lagrange-gilbreath-symmetric-height-two-first-odd-degree-saving.md) and [independent count of 28 tables](https://github.com/eliottcassidy2000/abstract-structures/blob/272eb518c2e1df9f54c7bcb8561b031326533045/concepts/marked-path-jet-comparison/gilbreath-symmetric-height-degree-prime-gap-and-35.md) can be refined to a full support polynomial.

Pair the 34 interior weights by reflection. The two signed Pascal coefficients in a pair differ by sign. If the pair contribution is zero, choose neither layer or both, giving the support factor (1+x²). If it is nonzero, exactly one layer is chosen, determined by the sign. The weight-zero bit is unpaired. There are exactly three ternary cancellation patterns: one uses 13 nonzero pairs with weight-zero bit unset; two use 14 and 15 with that bit set. The proper height-one support enumerator is therefore **x¹³(1+x²)⁴ + x¹⁵(1+x²)³ + x¹⁶(1+x²)²**. This is a reversible decomposition of the 28 tables into fibers of sizes 16, 8 and 4. The 13-layer witness is the unique sparsest. The factorization is on abstract integer height tables, not on realized prime tapes.

The following meet-in-the-middle count is over signs, not over all binary sections of a reflected fiber.

```js
function spectrum(k,H){
 let L=[1n];for(let i=1;i<=(k-1)/2;i++)L.push(L.at(-1)*BigInt(k-i+1)/BigInt(i));
 L=L.map((x,i)=>i&1?x:-x).slice(1);const m=L.length>>1,M=new Map(), C=new Map();
 function walk(i,j,z,u,f){if(i===j){f(z,u);return;}walk(i+1,j,z,u,f);walk(i+1,j,z+L[i],u+1,f);walk(i+1,j,z-L[i],u+1,f);}
 walk(0,m,0n,0,(z,u)=>{const a=M.get(z)??[];a[u]=(a[u]??0)+1;M.set(z,a);});
 walk(m,L.length,0n,0,(z,u)=>{const a=M.get(-BigInt(H)-z)??[];for(let j=0;j<a.length;j++)if(a[j])C.set(j+u,(C.get(j+u)??0)+a[j]);});
 const P=Array(k+1).fill(0);for(let [u,mul] of C){let a=[mul];for(let i=u;i<L.length;i++){let b=a.concat([0,0]);for(let j=0;j<a.length;j++)b[j+2]+=a[j];a=b;}for(let j=0;j<a.length;j++)P[u+j+(2-H)]+=a[j];}
 return {sparse:[...C.entries()].sort((a,b)=>a[0]-b[0]),weight:P.map((v,j)=>[j,v]).filter(x=>x[1])};
}
const a=spectrum(35,2),b=spectrum(35,1); // targets -2 and -1
if(JSON.stringify(a.sparse)!=="[[13,1]]"||JSON.stringify(b.sparse)!=="[[14,1],[15,1]]")throw Error("fiber count");
console.log(a,b);
```
