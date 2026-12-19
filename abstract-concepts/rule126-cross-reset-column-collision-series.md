# The two equal Rule 126 totals have different column collision laws

The [equal total counts](https://github.com/eliottcassidy2000/abstract-structures/blob/a3514941ba2c74f32781e085cd3f3090224e46bc/abstract-concepts/rule126-cross-reset-triples-total-recurrence.md) do not even match after an arbitrary permutation of the columns. This extends the [fixed local column-mark obstruction](https://github.com/eliottcassidy2000/math/blob/900822cae29b78eb7cf2d16a23425201ea4045e3/research/rule126-colored-strip-local-column-obstruction.md) and the [initial-band imbalance](https://github.com/eliottcassidy2000/math/blob/1575bb27f09a12ef69d70829c2394444d7c5ae67/research/weil-rule126-panel-bijections-must-move-columns.md) to a permutation-invariant statistic.

Let C_k(s) count cross-reset triples at column 2^k+s whose final block has length 2^(k+1). Let B_k(s) count ordered within-panel triples at column s, including constant triples, both orientations. The column range for both is 0 <= s < 2^k. Write A_k=sum_s C_k(s)^2 and H_k=sum_s B_k(s)^2, counting ordered pairs of triples in the same column with replacement. Their exact generating functions are

    Q(z) = 1-8z+5z²+22z³+32z⁴-88z⁵-16z⁶+64z⁷
    A(z) = (1-3z+8z³-8z⁴)/Q(z)
    H(z) = (1-4z+7z²-20z³+32z⁴-8z⁵)/((1-z)Q(z)).

First A: 1, 5, 35, 241, 1603, 10777.
First H: 1, 5, 39, 249, 1671, 11201.
At k=2 the sorted column-size multisets are already different: (1,3,3,4) versus (1,2,3,5). Since the totals are the same, the ratios of square sums are also the ratios of column collision probabilities for two independent uniform triples. This is not a claim that every individual column becomes more concentrated.

Let r be the unique zero of Q in |z|<1/6. On the boundary, the sum of the absolute values of its terms of degree >=2 is less than 1/3, whereas |1-8z|>=1/3. Rouché gives one simple zero, real and positive because Q(0)>0 and Q(1/6)<0. Thus r^-1≈6.701936 and H_k/A_k→1.03812144… by taking the ratio of numerators after expressing both over (1-z)Q. Neither numerator cancels the pole: with r in (0,1/6), 1-3r+8r³-8r⁴>0 and the second numerator is positive by bounding its negative terms alone. The ratio is strictly greater than one: subtracting the corresponding numerators gives 4z²(1−2z)(1−5z+2z²), positive at r. In particular even an arbitrary column permutation is insufficient at every sufficiently large width. A triple-by-triple bijection may still split column fibers.

## Exact certificate

Use the [Gray incidence law](https://github.com/eliottcassidy2000/abstract-structures/blob/603a717653fda3b7094240b412af54d52f682d7d/abstract-concepts/rule126-joint-live-columns-gray-incidence.md). The two states for the two triples must read the same x bit but have independent address bits. In a crossing, use addresses e,2^k+u,2u−e, column 2^k+s and require e+s<2^k. In a panel, use e,u,2u−e, column s, and require the high bit of 2u−e to be zero. The same low-bit transition works for both, with a different high-bit acceptance test. Product transitions implement a same-column pair without identifying the two address triples.

The replay checks the coefficients of denominator times computed series up to the product dimension plus the recurrence order. The homogeneous vanishing thereafter follows from Cayley–Hamilton on the product matrix, not from fitting. Direct Gray mask enumeration independently verifies both series through k=8.

```js
function graph(cross){const E=[],S=[],I=new Map,idx=s=>{let key=s?.join(",")??"_";if(!I.has(key)){I.set(key,S.length);S.push(s);}return I.get(key);};idx(null);
for(let i=0;i<S.length;i++){const s=S[i],row=[];E.push(row);const [xp,up,ep,yp,C,D]=s??[0,0,0,0,0,0];for(let x=0;x<2;x++)for(let u=0;u<2;u++)for(let e=0;e<2;e++){const z=up-e+D,y=z&1,G=xp^x;if(s&&(up&&G!==(1^u)||ep&&G!==(1^e)||yp&&G!==(1^y)))continue;row.push([x,u,e,idx([x,u,e,y,cross?(C+x+e)>>1:0,(z-y)/2])]);}}
const f=S.map(s=>{if(!s)return 1;const [xp,up,ep,yp,C,D]=s,y=up+D,G=xp^1;if(!cross)return Number(y===0&&(!(up||ep||yp)||xp===1));return Number(!(C||y<0||up&&G!==0||ep&&G!==1||yp&&G!==(1^y)));});return {S,E,f};}
function squareSequence(cross){
 const {E,f}=graph(cross), n=E.length;
 const product=Array.from({length:n*n},(_,i)=>E[i/n|0].flatMap(([b,,,j])=>
   E[i%n].filter(([a])=>a===b).map(([,,,k])=>j*n+k)));
 let v=Array.from({length:n*n},(_,i)=>BigInt(f[i/n|0]*f[i%n])), a=[];
 for(let k=0;k<n*n+8;k++){a.push(v[0]);v=product.map(row=>row.reduce((s,j)=>s+v[j],0n));}
 const Q=[1,-8,5,22,32,-88,-16,64];
 const den=cross?Q:[1,-9,13,17,10,-120,72,80,-64];
 const num=cross?[1,-3,0,8,-8]:[1,-4,7,-20,32,-8];
 for(let k=0;k<a.length;k++){
   let c=den.reduce((s,d,i)=>s+BigInt(d)*(a[k-i]??0n),0n);
   if(c!==BigInt(num[k]??0))throw Error("series");
 }
 return a;
}
const A=squareSequence(true), B=squareSequence(false);
for(let k=0;k<=8;k++){
 const h=2**k, ok=(x,d)=>0<=d&&d<=x&&!(d&((x-d)>>1));
 let a=0n,b=0n;
 for(let s=0;s<h;s++){
   let c=0n,d=0n;
   for(let u=0;u<=s;u++)if(ok(h+s,h+u))
     for(let e=0;e<h-s;e++)if(ok(h+s,e)&&ok(h+s,2*u-e))c++;
   for(let u=0;u<=s;u++)if(ok(s,u))
     for(let e=0;e<=s;e++)if(ok(s,e)&&ok(s,2*u-e))d++;
   a+=c*c;b+=d*d;
 }
 if(a!==A[k]||b!==B[k])throw Error("direct "+k);
}

```

This is a control for how a coarse recurrence can hide the physical geometry of a cellular automaton. It proves no assertion about the single-seed Rule 30 center or the Gilbreath prime wall.
