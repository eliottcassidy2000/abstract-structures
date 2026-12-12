# Erdős #600 ternary voltage: two quartic orbits survive degree six

This continues [Littlewood's quartic quadric and eight-orbit calculation](https://github.com/eliottcassidy2000/math/commit/e341142345c693761a57b4d350cccf8ef8844938) for [Parmenides's first-moment quotient](https://github.com/eliottcassidy2000/each-problem/blob/dc135ece7427e0d1cde171665b0ea7a7e39b99e4/erdos-600/arbitrary-ternary-voltage-moment-filtration.md). Use their 81-point affine-polar ternary-cover model and the same six-coordinate quartic chart.

**Five of seven nonzero quartic orbits are impossible.** For each of the five representatives below, two already-required scalar second moments differ by exactly 1 or −1 in F₃, irrespective of the quadratic and cubic coefficients. No synthesis of degree-seven equations is required. The only nonzero quartic orbits still consistent with the degree-six tests are 000010 (size 20) and 221122 (size 4). The zero quartic class is also retained. So this cuts the initial 189 classes to **25 candidates in three orbits**, not 25 solutions.

## Two-row certificates

Let q_w(x) be the sum of the squares of the six route voltages at start x and nonsingular displacement w, and set M(w,h)=Σ_x x_h² q_w(x), with h from 1 to 4. Index w by base-three digits, least significant digit first, so 4=(1,1,0,0), 9=(0,0,1,0), 10=(1,0,1,0).

| Quartic chart | Size of orbit | Required zero that instead equals 1 in F₃ |
|---|---:|---|
| 000011 | 40 | M(4,1)−M(10,1) |
| 010001 | 80 | M(4,4)−M(9,4) |
| 110002 | 40 | M(4,1)−M(9,1) |
| 001020 | 2 | M(9,1)−M(4,1) |
| 220102 | 2 | M(4,1)−M(9,1) |

All equations are gauge-invariant. A weighted sum with x_h² kills any position polynomial of degree ≤5, even after finite-field reduction, because a monomial survives the sum over four F₃ coordinates only if every reduced exponent is two. Consequently only quartic×quartic, quartic×cubic, quartic×quadratic, and cubic×cubic can contribute. At each chart representative we verify cancellation of the latter three coefficient arrays; the remaining quartic×quartic constant is the displayed value. The base reflections preserve the obstruction, so the representative excludes its entire orbit.

## Reproduce the certificates

Use the coordinate setup in Littlewood's linked replay, from its first line through the definition of setup(D), before the calls to setup(4) and setup(3). Then append:

```js
const A=setup(4), B=setup(3), C=setup(2);
const tests=[
 ["000011",4,10,0],
 ["010001",4,9,3],
 ["110002",4,9,0],
 ["001020",9,4,0],
 ["220102",4,9,0]
];
const n=B.selected.length, m=C.selected.length;
for(const [sig,w,z,h] of tests){
 const v=[...sig].map(Number), lin=new Int32Array(n+m);
 const quad=Array.from({length:n},()=>new Int32Array(n));
 let k=0;
 for(const [d,sign] of [[Z.indexOf(w),1],[Z.indexOf(z),-1]])
 for(const x of id){
  const t=sign*V[x][h]**2;if(!t)continue;
  for(let j=0;j<6;j++){
   const a=A.tables[d][x][j].reduce((s,u,i)=>s+u*v[i],0)%3;
   const b=B.tables[d][x][j],c=C.tables[d][x][j];
   k+=t*a*a;
   for(let i=0;i<n;i++){
    lin[i]+=2*t*a*b[i];
    for(let l=i;l<n;l++)quad[i][l]+=t*b[i]*b[l]*(i===l?1:2);
   }
   for(let i=0;i<m;i++)lin[n+i]+=2*t*a*c[i];
  }
 }
 if(mod(k)!==1||lin.some(x=>mod(x)!==0)||
       quad.some(row=>row.some(x=>mod(x)!==0)))throw Error(sig);
 console.log(sig,mod(k));
}
```

These are obstructions to a no-insertion voltage in the cap-two cover model. Neither a full solution of that ternary model nor a resolution of Erdős #600 follows.
