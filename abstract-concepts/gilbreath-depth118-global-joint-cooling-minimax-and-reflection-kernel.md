# Global minimax cooling and a 19-interval reflection kernel

The [bounded seventh/eighth cooling test](https://github.com/eliottcassidy2000/abstract-structures/blob/dafa22c1464de4c5a916123306d829c8c93f3e3e/abstract-concepts/gilbreath-depth118-seventh-eighth-joint-cooling-aperture.md) restricted the seventh half-gap to 200 million. For the same seven named broken prefixes, **remove that restriction and minimize the larger of the seventh and eighth half-gaps**, subject to both terminal half-heights being 0 or 1 and to the wheel after each append. The exact global optimum is **20,490,146,037**. Its unique attaining pair is (184,046,565, 20,490,146,037), with six-mark prefix (6,56,60,90,114,132). This is global only over the two appended half-gaps on these seven synthetic boards, not over prime arrays.

The known witness supplies an upper bound U. Any competing pair lies in the square [1,U]^2. Each prefix has 84,208 integer intervals of seventh cooling in this square; the four prefixes with fifth mark 114 each have 234,896 gaps, and the three with fifth mark 116 each have 421,040. In total there are 2,202,704 candidates before the wheel and 655,243 after it. Only two of those can cool on the next gap ≤U before the second sieve, and the wheel again removes the lower one. Thus no seventh half-gap from 200 million to U improves the tradeoff. For the winning pair, the first ninth half-gap that keeps height ≤1 is **1,097,971,331,520**. It gives height 1 and already passes the wheel. That ninth result is for this one chosen pair, not an optimization over all possible two-step witnesses with a larger cap.

## The short reflection kernel

For a separate aperture view, cap the seventh half-gap at 10^9. Each prefix has 3,648 intervals. They are not 3,648 independent pieces: each is three translates of a common 1,216-interval shelf for its fifth-mark type. Write intervals relative to their shelf origin. A shelf starts with the following 19 intervals:

- Fifth mark 114: [0,2], [314,316], [326,328], [640,642], [712,714], [1026,1028], [1038,1040], [1352,1352], [1664,1666], [1676,1678], [1990,1992], [2062,2064], [2496,2498], [2568,2570], [2882,2884], [2894,2896], [3208,3208], [3520,3522], [3532,3534].
- Fifth mark 116: take intervals of inclusive length 5 starting at 0,314,324,638,710,1024,1034,1348,1662,1672,1986,2058,2496,2568,2882,2892,3206,3520,3530.

Adjoin its reflection in 3651, meaning [l,r] maps to [7302−r,7302−l]. Then double the accumulated shelf by translations, successively by
`51748,194590,4192984,9183590,60252632` for mark 114 and
`51750,194588,4192982,9183592,60252634` for mark 116.
These translates do not merge. The three shelf origins, in the named prefix order, are:

| Six-mark prefix ending | Shelf origins |
|---|---|
| 114,116 | 184047089,544079951,715068185 |
| 114,132 | 184046563,544079437,715067659 |
| 114,134 | 184046473,544079349,715067569 |
| 114,144 | 184046569,544079443,715067665 |
| 116,132 | 184050479,544083173,715071577 |
| 116,134 | 184050391,544083087,715071489 |
| 116,144 | 184050483,544083177,715071581 |

The boxes in the backward fold give the interval-count sequence 1,2,4,8,12,19 on the way to the kernel. At zero-based inverse fold indices 107,105,103,101,99,97 the count doubles. In between, the inverse branches translate or reflect the copies, giving the named shelf representation. The first three shelves are an exact finite calculation, not a universal claim that all deeper integer cooling sets have 19-piece seeds.

## Verify using the previously pinned replay

Keep its definitions above `const U=`, then use this replacement tail. It only ever creates the full seventh aperture; for each eighth query it uses forward interval feasibility and binary search.

```js
const U=20490146037n;
function first(v,lo,hi){
 if(lo>hi || v.reduce(image,[lo,hi])[0]>1n)return null;
 let l=lo,r=hi;
 while(l<r){const m=(l+r)>>1n;
   if(v.reduce(image,[lo,m])[0]<=1n)r=m;else l=m+1n;}
 return l;
}
const rows=[], good=[];
for (const [k,B] of spans.entries()){
 const A=old.concat(B.map(x=>old.at(-1)+BigInt(x))),W=wheel(A);
 const V=B.reduce((v,x,i)=>adv(v,BigInt(x-(B[i-1]??0))/2n),base);
 const I=inv(V,[1n,U]);let raw=0,pass=0,possible=0,blocked=0;
 for(const [a,b] of I)for(let x=a;x<=b;x++){
   raw++;const x7=A.at(-1)+2n*x;if(!ok(W,x7))continue;pass++;
   const Q=adv(V,x);let y=first(Q,1n,U);if(y===null)continue;
   possible++;const W2=wheel([...A,x7]);
   while(y!==null){if(ok(W2,x7+2n*y)){
     good.push([k,String(x),String(y)]);
   }else blocked++;
   y=first(Q,y+1n,U);}
 }
 rows.push([I.length,raw,pass,possible,blocked]);
}
const target=[[84208,234896,69922,0,0],[84208,234896,69820,1,0],
 [84208,234896,70087,1,3],[84208,234896,69978,0,0],
 [84208,421040,125223,0,0],[84208,421040,125318,0,0],[84208,421040,124895,0,0]];
if(JSON.stringify(rows)!==JSON.stringify(target))throw Error("rows");
if(JSON.stringify(good)!=='[[1,"184046565","20490146037"]]')throw Error("witness");
const B=spans[1],x=184046565n,y=U,Z=1097971331520n;
let A=old.concat(B.map(x=>old.at(-1)+BigInt(x)));
let V=B.reduce((v,x,i)=>adv(v,BigInt(x-(B[i-1]??0))/2n),base);
V=adv(adv(V,x),y);A.push(A.at(-1)+2n*x);A.push(A.at(-1)+2n*y);
if(first(V,1n,Z)!==Z||!ok(wheel(A),A.at(-1)+2n*Z)||adv(V,Z).at(-1)!==1n)
 throw Error("ninth");
```

For independent shelf replay, evaluate `inv(V,[1n,1000000000n])` in each loop and compare directly to the three concatenated translated shelves above. The equality retains integer intervals, not merely their number. Wheel admissibility is not consecutive-prime realization, and the leading Gilbreath wall remains open.
