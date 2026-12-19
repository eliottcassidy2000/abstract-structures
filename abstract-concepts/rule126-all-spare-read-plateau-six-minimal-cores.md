# One spare read exhausts the Rule 126 envelope improvement

For the fixed-offset, leading local error envelope in the Rule 126 depth-read model, let e≥1 be the number of arbitrary outliers. At **any** finite read budget m≥2e+4, the optimal leading cost is r^(2e−2)G(2,3,8), with r≈1.63204, precisely the cost already reached by one spare read. More strongly, every optimal bank of any such size contains one of the six known (2e+4)-read banks. Thus there is no larger minimal core. This extends the [one-spare classification](https://github.com/eliottcassidy2000/math/blob/70872446d564dcce500d27fd0cb4dfcd59f2093f/research/rule126-optimal-one-spare-read-all-outliers.md) and the independent [two-spare result](https://github.com/eliottcassidy2000/math/blob/0052779495926d4187111a6085adab1ff63dc456/research/hardy-rule126-two-spare-read-plateau.md).

Use offsets below the deepest allowed depth, with a finite bank of distinct nonnegative integer offsets. The cost G(i,j,k) for one interpolation triple is the sum over its offsets x of r^x divided by the product of the two distances from x. For a bank S, its cost is the maximum, over deleting exactly 2e sites, of the cheapest G among surviving triples. See the one-spare note for why this is the correct linearized minimax quantity. Additional reads cannot increase the cost: after deleting 2e among the larger bank, at most 2e were deleted from the smaller one.

## Capacity lower bound and all minimal cores

For e=1, deleting the two smallest offsets makes the smallest surviving offset at least 2. By G(i+a,j+a,k+a)=r^a G(i,j,k) and the [sharp three-read minimum](https://github.com/eliottcassidy2000/math/blob/51756038056b69ff9fe603df4976a88d392824a8/research/rule126-three-depth-optimal-weighted-spacing.md) at (0,1,6), no matter how many other reads are offered the cost is at least K=G(2,3,8). A triple costing at most K must have largest offset at most 13: its oldest-offset term is at least r^k/k², greater than K at k=14 and increasing thereafter.

View all triples costing at most K as the hyperedges of one 14-vertex graph of triples. There are exactly 51 edges. A set is optimal if and only if deleting any two vertices leaves some entire edge. This is an obstruction to a size-two hitting set, not a search at one budget. Checking the 2^14 vertex sets with exact interval comparisons finds only six inclusion-minimal sets:

    {0,1,2,3} plus {5,8}, {6,8}, {7,8}, {8,9}, {8,10}, or {8,11}.

For e>1, delete the two smallest offsets and let a≥2 be the least remaining offset. Allowing another 2(e−1) deletions and translating down by a proves the lower bound r^a times the optimum for e−1, regardless of how many sites survive. To attain the bound for e, the known one-spare bank suffices. Equality forces a=2 and an optimal translated tail, so the first two offsets are 0,1 and the tail contains an optimal smaller core. Repeating gives the six cores by shifting the base cores by 2e−2 and adjoining 0,…,2e−3. Any augmentation of a core is optimal by monotonicity and the lower bound.

This proves the plateau and the full classification for the limiting error-envelope objective. It does not assert a classification of offsets that grow with the depth, or saturation by actual Rule 126 errors. No Rule 30 statement follows.

```js
const R=100000n,l=163203n,u=163205n,N=14;
function G(i,j,k,r){
 const span=(j-i)*(k-i)*(k-j);
 return [BigInt(k-j)*r**BigInt(i)*R**BigInt(k-i)+
         BigInt(k-i)*r**BigInt(j)*R**BigInt(k-j)+BigInt(j-i)*r**BigInt(k),
         BigInt(span)*R**BigInt(k)];
}
const lt=([a,b],[c,d])=>a*d<c*b;
const low=G(2,3,8,l),high=G(2,3,8,u);
if(!lt(high,[l**14n,196n*R**14n])||l*196n<=R*225n)throw Error("tail cutoff");
const E=[];
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){
 if(i===2&&j===3&&k===8||lt(G(i,j,k,u),low))E.push((1<<i)|(1<<j)|(1<<k));
 else if(!lt(high,G(i,j,k,l)))throw Error("ambiguous comparison");
}
const ok=new Uint8Array(1<<N),min=[];
for(let M=0;M<1<<N;M++){
 let good=true;
 for(let i=0;i<N&&good;i++)for(let j=i+1;j<N&&good;j++){
  const R=M&~((1<<i)|(1<<j));good=E.some(e=>(e&R)===e);
 }
 ok[M]=+good;
 if(good&&Array.from({length:N},(_,i)=>i).every(i=>!(M>>i&1)||!ok[M^(1<<i)]))
   min.push(Array.from({length:N},(_,i)=>i).filter(i=>M>>i&1).join(","));
}
const want=[[5,8],[6,8],[7,8],[8,9],[8,10],[8,11]].map(x=>[0,1,2,3,...x].join(","));
if(E.length!==51||min.sort().join(";")!==want.sort().join(";"))throw Error("cores");

```
