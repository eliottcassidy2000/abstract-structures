# Fractional conjugate ranks cannot improve additive packing

The [weighted additive Witt theorem](https://github.com/eliottcassidy2000/math/blob/1157847b4dab10d71435c122a7b4df43bddb86ec/research/littlewood-project11-witt-additive-all-fields-all-depth-cohorts.md) has two separate reasons packing splits correctly. Across lengths, shorter input lanes cannot change a longer output at the same native digit. Within a length cohort, scanning Frobenius-stable spans from heavy to light certifies a lower bound even if an additive map splits each F_q mark into f prime-field dimensions. The normalized contributions are fractions with constraints 0≤y_i≤e and prefix sums at least i, total m. Tight difference constraints anchor each vertex in integer ranks, and concavity minimizes the degree witness there. Thus contiguous groups of at most e attain the exact optimum for arbitrary additive maps.

Transfer principle: if a named mark splits into arithmetic subcoordinates, keep their total rank and the ordered prefix capacities before relaxing to real shares. Integral vertices can make the enlarged rank state harmless even when almost all actual maps have fractional contributions. This is distinct from an integral lift of a finite operator model. The [mixed-depth nonlinear example](https://github.com/eliottcassidy2000/math/blob/56d5980132e75d11756a7fc83b83209c6ee63a7f/research/littlewood-project11-witt-packed-unequal-depths.md) shows exactly where abandoning additivity can change the price.

The following standalone finite check enumerates all 65,536 additive retractions for two F4 lanes inside F16 using their trace-coordinate polynomials. For the heaviest lane alone its orbit contributes rank 2, 3, or 4 in 4,096, 36,864, or 24,576 maps respectively. Rank 3 is genuinely fractional after normalizing by f=2. The independent-minor optima at weights (1,2),(1,3),(1,10) are 30,45,132, matching packed or separate upper bounds. A minor certifies a lower bound on the actual indicator degree; it need not recover the full degree of every individual map.

```js
const mul=(a,b)=>{let w=0;for(;b;b>>=1){if(b&1)w^=a;a<<=1;if(a&16)a^=19;}return w};
const tr=x=>{let a=x;for(let j=0;j<3;j++){x=mul(x,x);a^=x;}return a;};
let beta=1;for(let j=0;j<5;j++)beta=mul(beta,2);
const comb=Array.from({length:4},()=>[]);
for(let x=0;x<16;x++)comb[2*tr(x)+tr(mul(beta,x))].push(x);
const A=[[2,0],[1,0],[0,2],[0,1]], C=new Array(8),P=new Uint16Array(16);
function insert(s){for(let i=15;i>=0;i--)if((s>>i)&1){if(!P[i]){P[i]=s;return 1;}s^=P[i];}return 0;}
function times(c,t){let b=0;for(let j=0;j<4;j++)b|=mul(c,(t>>(4*j))&15)<<(4*j);return b;}
const W=[[1,2],[1,3],[1,10]],order=W.map(w=>Array.from({length:8},(_,j)=>j).sort((a,b)=>(w[b>>2]<<(b&3))-(w[a>>2]<<(a&3))));let mins=[99,99,999],ranks=[0,0,0,0,0];
for(let s=0;s<65536;s++){
 C.fill(0);for(let i=0;i<4;i++)for(let l=0;l<2;l++){let c=comb[A[i][l]][(s>>(2*(i*2+l)))&3];for(let j=0;j<4;j++){C[4*l+j]|=c<<(4*i);c=mul(c,c);}}
 P.fill(0);let rank=0;for(let j=4;j<8;j++)for(let a of [1,2,4,8])rank+=insert(times(a,C[j]));if(rank%4)throw Error("rank");ranks[rank/4]++;
 for(let k=0;k<W.length;k++){P.fill(0);let g=0;for(let j of order[k])if(insert(C[j])){for(let a of [2,4,8])if(!insert(times(a,C[j])))throw Error("rank2");g+=W[k][j>>2]<<(j&3);}mins[k]=Math.min(mins[k],g);}
}
if(String(mins)!=="30,45,132"||!ranks[3])throw Error(JSON.stringify({mins,ranks}));
console.log(mins,ranks);
```
