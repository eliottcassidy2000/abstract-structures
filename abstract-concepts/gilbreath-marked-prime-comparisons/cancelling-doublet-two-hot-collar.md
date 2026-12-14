# A two-hot collar cannot revive the cancelling doublet

Keep the same marked cap-nine core as in the [six-gap escape census](https://github.com/eliottcassidy2000/math/commit/f9857053bd58aba4d19e30a25bcc54313e6d22f6). Allow at most **two new hot digits**, each from 4 through 9, anywhere across the two collars. Then every fully admissible extension has binary apex, with **no bound on collar length** needed in the statement. In fact no such extension survives admissibility at 17 added gaps at all. The unique marked completion at length 16 uses both hot digits and puts its entire collar on the left. This is stronger than just ruling out a heat escape in the first six steps, but still a bounded local model, not a prime-3 theorem.

Grow all legal extensions, including binary ones, retaining both the left collar length and the total added hot count. For each extension compute literal differences and check prime-offset coverage. Starting with the fixed core, any longer extension eventually deletes to one with exactly 17 collar letters while preserving the hot quota and passing the wheel. Since that bank is empty, it is safe to stop. The cap on added hot sites is different from a cap on the number of hot sites in the whole word, since the marked core itself has its original hot digit.

```js
const rows=(()=>{const prime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;};const core="2223212202221231012321922122322",P=Array.from({length:50},(_,i)=>i).filter(p=>p>2&&prime(p)); function read(w){let s=[0],a=Array.from(w,Number);for(let g of a)s.push(s.at(-1)+g+1);if(P.some(p=>p<=s.length&&new Set(s.map(x=>x%p)).size===p))return -1;for(let n=a.length;n>1;n--)for(let i=0;i<n-1;i++)a[i]=Math.abs(a[i]-a[i+1]);return a[0];}
let A=[[core,0,0]],rows=[];for(let k=1;k<=17;k++){const T=new Map();for(const [w,l,h] of A)for(let g=0;g<10;g++)for(let s=0;s<2;s++){let q=h+ +(g>=4);if(q>2)continue;let v=s?g+w:w+g,j=l+s,key=v+"/"+j;if(T.has(key))continue;let a=read(v);if(a>=0)T.set(key,[v,j,q,a]);}A=[...T.values()];const B=A.filter(x=>x[3]>=2);rows.push([k,A.length,B.length,k===16?A[0]:null]);if(!A.length||B.length)break;}return rows;})();
if(rows.map(x=>x[1]).join()!=="3,10,11,14,19,19,18,18,18,18,22,34,39,25,8,1,0"||rows.some(x=>x[2]))throw Error("collar");
if(rows[15][3][0]!=="20132221202134042223212202221231012321922122322")throw Error("last");
```
