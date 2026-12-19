# A strict single-cycle trap for wired polarization

The [fixed-cycle-rank carry program](https://github.com/eliottcassidy2000/abstract-structures/blob/d27e683020668b1554e011e42060aa51fa9265b3/research/euler-voa-wired-polarization-cycle-rank-carry-dp.md) separates edge-disjoint cactus cycles. The next test is whether one can still optimize by cycling one loop at a time when loops overlap. Even allowing an arbitrary integral move along any simple cycle, not just a unit move or a chosen basis, the answer is no.

In the complete bipartite wiring K_(2,3), use column margins (1,1,4) and row margins (2,4). Specify a flow by its first row x; the second row is the column margins minus x. The feasible first rows and total binary digit scores are:

| x | score |
|---|---:|
| (0,0,2) | 4 |
| (1,0,1) | 5 |
| (0,1,1) | 5 |
| (1,1,0) | 3 |

Every simple cycle uses exactly two columns. At (0,0,2) it can only move to one of the score-5 states. The unique optimum (1,1,0) changes all three columns and needs both loops together. By Legendre's formula the four valuations relative to the optimum are 1,2,2,0: the constant part is fixed and the binary digit-score difference is exactly the valuation difference. Enumeration of the positive column partitions and positive row splits shows no smaller total margin on K_(2,3) has even a nonstrict nonglobal single-cycle minimum; the check below includes arbitrary feasible transfer amounts.

## Independent control of barrier and gain, at every prime

Fix a prime p and integers t>r≥1. In K_(2,p^r+1), give p^r columns unit margins and the last column margin p^t. The first row has margin p^r. Let a be its occupancy in the last column, so the p^r unit columns contribute a constant digit score p^r. The last column contributes
`s_p(a)+s_p(p^t−a)=1+(p−1)(t−v_p(a))` for 0<a<p^t, and contributes 1 at a=0. Indeed, p^t−a=(p^t−1)−(a−1), using digit complements; subtracting one from a changes its digit score by (p−1)v_p(a)−1.

Start with a=p^r, so all unit slots are empty in the first row. Every nonzero simple-cycle move transfers exactly one unit to a unit column. It changes a to p^r−1 and raises the valuation by exactly r. The unique optimum fills all unit slots and has a=0, improving the start by exactly t−r valuation units. Along the path that fills the unit slots one at a time, no valuation is more than r above the starting value, so the escape barrier is sharp. This is a formal arithmetic tensor calculation, not a relation in an actual VOA.

## Small finite replay

```js
const pc = x => x.toString(2).replaceAll("0","").length;
for (let S=3; S<=6; S++)
for (let a=1; a<=S-2; a++)
for (let b=a; b<=(S-a)/2; b++)
for (let r=1; r<=S/2; r++) {
  const c=S-a-b, M=[a,b,c], P=[];
  for(let x=0;x<=a;x++) for(let y=0;y<=b;y++){
    const z=r-x-y; if(z<0||z>c)continue;
    const v=[x,y,z];
    P.push({v,f:v.reduce((s,w,j)=>s+pc(w)+pc(M[j]-w),0)});
  }
  const m=Math.min(...P.map(x=>x.f));
  for(const x of P) if(x.f>m &&
    P.every(y=>x===y||y.f>=x.f||!y.v.some((w,j)=>w===x.v[j]))){
    if(S!==6)throw Error("smaller trap");
    console.log(M,r,x);
  }
}
```
