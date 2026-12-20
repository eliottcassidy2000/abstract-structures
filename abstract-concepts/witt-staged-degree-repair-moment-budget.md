# Moment budgets for the middle of a geodesic repair

[The top-bit syndrome](https://github.com/eliottcassidy2000/abstract-structures/blob/b59b4fdef42480e42da8106de98b8ba60d3900a8/abstract-concepts/witt-radial-intermediate-degree-syndrome.md) prices one degree drop. Here is an exact finite-state test for every intermediate degree cap, for a fixed nearest endpoint. It allows arbitrary odd Frobenius clock length and unequal orbit sizes.

Let N=2m−1 be the dimension of the intermediate Boolean quotient U, where m is odd. Subtract the trace as before. Take a nearest final map A, its cheapest geodesic intermediate I0, and optional orbit advances i of costs w_i=2|O_i|. Each advance adds a fixed two-bit vector delta_i on one pair in each square of O_i. All the differences are additive with the endpoint fixed. Let D≥1, let s=N−D−1, and let T_s be the scalar invariant Boolean polynomials on U of degree at most s (the zero space if s<0). Form the syndrome of I0 by recording XOR_u P(u) I0(u) for each basis test P of T_s. For every optional advance record the corresponding delta_i-weighted moments of its support, giving a column c_i.

**Exact cost:** minimize Σ w_i over subsets of columns whose XOR equals the syndrome. The shortest-path recurrence is M_new(v)=min(M_old(v), w_i+M_old(v XOR c_i)), starting with M(0)=0 and infinity elsewhere. Replacing min-plus by a two-branch generating polynomial counts routes by cost. This is an exact priced condition even when A itself has degree above D. For A of degree at most D, all advances yield A, so a feasible subset always exists. A basis of the column span uses at most 2 dim T_s columns, giving extra first-stage cost at most 4m dim T_s, at no extra total cost.

Why these moments suffice: on N binary variables the orthogonal complement of degree ≤D truth tables is degree ≤N−D−1. For monomials this follows by summing their products, which vanish unless the union of their supports is all N variables; complementing subsets gives the dimensions. For invariant I, its pairing with any test equals its pairing with the XOR of the m translates of the test, since m is odd. Hence invariant tests suffice. The single remaining fixed bit of U is the trace of the unpinned lane; all other linear coordinates split into two trace-zero spaces without invariant linear forms. In particular at D=N−2 the two scalar tests are 1 and this trace bit. Equivalently, kill the two XORs on the trace slices separately. At most four advances suffice when A has degree at most N−2.

## Exact finite price on the F32 cap-450 input family

Restrict to the eight palettes whose minimum first-stage cost is 450 for direction 2, with endpoint degree ≤5 and total 500. Four palettes have eight eligible endpoints each; there are five binary optional advances per endpoint. The table counts routes at the **exact** first-stage cost (not cumulatively), but degree caps are cumulative.

| First cost | Middle ≤5 | ≤6 | ≤7 | ≤8 | ≤9 |
|---:|---:|---:|---:|---:|---:|
| 450 | 0 | 0 | 8 | 16 | 32 |
| 460 | 0 | 0 | 16 | 16 | 160 |
| 470 | 0 | 0 | 16 | 112 | 320 |
| 480 | 0 | 0 | 56 | 80 | 320 |
| 490 | 0 | 0 | 0 | 0 | 160 |
| 500 | 32 | 32 | 32 | 32 | 32 |

Thus on these eight inputs, middle degree six does not save even one edit for stage two. In contrast degree seven allows some of stage two to be retained. The extreme no-savings claim is confined to this input family. Here we independently enumerate the 32 subsets of the five marked square orbits; advancing an orbit makes both intermediate entries equal to the final variable on that orbit. The resulting affine Möbius constraints are counted by rank, without enumerating final maps. Neither this calculation nor the moment test proves an arithmetic descent theorem.

Archive comparisons:
- [Mondrian contact wall](https://github.com/eliottcassidy2000/math/blob/96a4a2fd085fb971911989133a73e6f0b1281d1a/research/mondrian-24-electrical-contact-wall-certificate.md): retain the named wall (here, the specific degree cap); the optimum is not read from an unmarked global score.
- [K4 and dyadic toothpicks](https://github.com/eliottcassidy2000/math/blob/96a4a2fd085fb971911989133a73e6f0b1281d1a/research/k4-toothpick-chan-pak-and-signed-partner-read.md): distinct local switches must be kept as named operations before projecting through a small observation map.
- [Aliquot inverse-fiber certificate](https://github.com/eliottcassidy2000/math/blob/96a4a2fd085fb971911989133a73e6f0b1281d1a/05-knowledge/results/session78_fourth_power_aliquot_20261027/check_aliquot.py): prove a finite completeness rule before enumerating the candidates. Here the orbit advance rule proves the finite search is exhaustive.

<details><summary>Exact F32 replay (JavaScript)</summary>

```js
const z=(()=>{
const pop=n=>n?n%2+pop(n>>1):0;
const mul=(a,b)=>{let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&32)a^=37;}return c;};
const sq=a=>mul(a,a), tr=a=>{let s=a;for(let i=0;i<4;i++){a=sq(a);s^=a;}return s;};
const orbit=(N,F)=>{let o=Array(N).fill(-1),r=[];for(let i=0;i<N;i++)if(o[i]<0){let j=i;do{o[j]=r.length;j=F(j);}while(j!==i);r.push(i);}return [o,r];};
const [slope, sr]=orbit(32,sq);
const [o,r]=orbit(256,i=>((sq((i>>4)*2)>>1)<<4)|(sq((i&15)*2)>>1));
const S=(p,x,y)=>x===0?(y===0?0:2):y===0?1:x===y?3:p[slope[Array.from({length:32},(_,i)=>i).find(t=>mul(x,t)===y)]-2];
const M=(arr,w)=>{for(let b=0;b<w;b++)for(let i=0;i<arr.length;i++)if(i>>b&1)arr[i]^=arr[i^(1<<b)];return arr;};
const rhs=1n<<104n;
const V=(i,b)=>1n<<BigInt(2*i+b);
function check(rows, d1,d2, a,b){
 let piv=[], rank=0;
 for(let v of [...rows,...a[0].filter((_,i)=>pop(i)>d1),...a[1].filter((_,i)=>pop(i)>d1),...b[0].filter((_,i)=>pop(i)>d2),...b[1].filter((_,i)=>pop(i)>d2)]){
   while(v&(rhs-1n)){const p=v&-v,k=p.toString();if(piv[k]===undefined){piv[k]=v;rank++;v=0n;break;}v^=piv[k];}if(v)return 0;
 }return 2**(104-rank);
}
let baseHist={},tally={},cases=[],destHist={};
for(let k=0;k<4096;k++){
 const p=Array.from({length:6},(_,i)=>k>>(10-2*i)&3);if([0,1,2,3].some(c=>p.filter(a=>a===c).length%2!==1))continue;
 const votes=Array.from({length:256},(_,i)=>Array.from({length:4},(_,d)=>S(p,(i>>4)*2^(d&1),(i&15)*2^(d>>1))^d^tr((i>>4)*2)^(tr((i&15)*2)<<1)));
 let first=0,dist=0,rows=[],marks=[];
 for(let j=0;j<52;j++){
  const i=r[j],v=votes[i], n=[0,0,0,0];v.forEach(d=>n[d]++);const m=Math.max(...n),A=n.map((x,i)=>x===m?i:-1).filter(x=>x>=0);
  const z=(j===0?1:5);if(v[0]===v[2]&&v[1]===v[3]&&v[0]!==v[1])marks.push(v[0]^v[1]);
  dist+=z*(4-m);
  for(let h=0;h<2;h++){
   const x=v[h],y=v[h+2],a=A[0];first+=z*(x===y?0:1+(a!==x&&a!==y));
  }
  for(let c=1;c<4;c++)if(A.every(x=>pop(x&c)%2===pop(A[0]&c)%2))rows.push((c&1?V(j,0):0n)^(c&2?V(j,1):0n)^(pop(A[0]&c)%2?rhs:0n));
 }
 if(dist!==500||first!==450)continue;
 baseHist[first]=(baseHist[first]??0)+1;
 const end=[0,1].map(b=>M(o.map(j=>V(j,b)),8));
 const mid=[0,1].map(b=>M(Array.from({length:512},(_,u)=>{const i=u>>1,h=u&1;const a=votes[i][h],z=votes[i][h+2];return a===z?(a>>b&1?rhs:0n):V(o[i],b);}),9));

 let opt=r.map((i,j)=>votes[i][0]===votes[i][2]&&votes[i][1]===votes[i][3]&&votes[i][0]!==votes[i][1]?j:-1).filter(j=>j>=0);
 for(let b=0;b<(1<<opt.length);b++){
 const midB=[0,1].map(c=>M(Array.from({length:512},(_,u)=>{const i=u>>1,h=u&1;const a=votes[i][h],z=votes[i][h+2];return a===z&&!(b>>opt.indexOf(o[i])&1)?(a>>c&1?rhs:0n):V(o[i],c);}),9));
 for(let d of [5,6,7,8,9]){const n=check(rows,d,5,midB,end),key=[p.join(""),pop(b),d].join(",");tally[key]=(tally[key]??0)+n;}
 }
}return tally;
})();
const table={};
for(const [key,n] of Object.entries(z)) {
  const [,advance,cap]=key.split(",");
  const k=[450+10*Number(advance),cap].join(",");
  table[k]=(table[k]??0)+n;
}
console.log(table);
```
</details>
