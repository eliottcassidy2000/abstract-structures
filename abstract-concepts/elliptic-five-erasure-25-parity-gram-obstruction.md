# Six-dimensional parity seam rules out 25 lanes for five erasures

**Result.** For nine rational CM names, the unrestricted five-erasure trace-bank optimum is now **26 or 27**. The obstruction at 25 is a parity/Gram argument, not an exhaustive search for lifts. The [27-lane witness](https://github.com/eliottcassidy2000/math/blob/857b1ab72aa145ddc8904932042fdaf51f3dbecb/research/hardy-elliptic-four-five-erasure-transitive-twenty-seven.md) was already found in the transitive study. This is a statement about a finite observation model, not BSD.

## 1. The incidence count forces nine weight-eight rows

For a bank of length 25, let the nine independent named binary rows be R_i. After deleting the support of any R_i, the eight-dimensional residual code must have minimum distance at least 6. Length 16 is impossible: a [16,8,6] code would be an optimal [16,8,5] code with the wrong distance. The unique optimal [16,8] binary code is shortened QR with distance 5, by [Bouyuklieva–Dzhumalieva-Stoeva, Table A6](https://www.mdpi.com/2227-7390/13/15/2491) and the [standard generator](https://www.codetables.de/BKLC/BKLC.php?k=8&n=16). Lengths below 16 are impossible by padding. Thus every named weight is 6, 7 or 8. The intersection of two named rows is at most their smaller weight minus 6, by reading either row in the projection outside the other.

Let b count the weight-seven rows and c the weight-eight rows, with b+c≤9. The pair-incidence total, counted by rows, is at most binom(b+c,2)+binom(c,2). Count by columns instead: the total incidence is 54+b+2c, and binom(x,2)≥2x−3 for all nonnegative integer x. The pair total is at least 33+2b+4c. Writing m=b+c, the difference of the bounds is
`binom(m,2)−2m + binom(c,2)−2c −33`.
For n from 0 to 9 the function binom(n,2)−2n is convex; its maximum 18 is at 9 and its maximum on 0,…,8 is 12. Hence the difference is negative unless m=c=9.

## 2. Every residual of length 17 is even and has nonsingular Gram form

Puncture any coordinate of a [17,8,≥6] code. The result is the unique shortened QR [16,8,5] code D, up to permutation. The missing coordinate is a linear form, which must be 1 on each weight-five word. The eight basis masks `313 << j` for j=0,…,7 all have weight five and are independent. Consequently the appended coordinate is forced to be the total parity bit. The [17,8,6] residual is therefore even. In this basis, with the extra parity coordinate, its binary dot-product Gram matrix has eight row masks
`250, 245, 234, 213, 171, 87, 175, 95`
and rank 8.

## 3. The missing two dimensions cannot be supplied inside the pinned row

Every named row projects to an even word outside every other one. Since all nine named weights are eight, every named pair intersects evenly. Thus the full code is self-orthogonal. Pin any named row R and write the ambient space as the 17 positions outside R and the eight inside. The outside code has rank-eight Gram form. Inside, all lifts lie in the even subspace of F₂⁸. The two lifts differ by the all-ones inside word, which spans the radical of the even subspace. Thus the inside dot product descends to a six-dimensional quotient. Self-orthogonality would identify the exterior Gram form with a pullback of that interior form, impossible because 8>6.

Any shorter bank could be padded to 25 with fresh nonzero lane masks, and enlarging a bank never makes an outside projection worse. Thus 25 and all smaller lengths are excluded.

```js
const B=Array.from({length:8},(_,i)=>313<<i);
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const rank=A=>{let p=[];for(let x of A){while(x&&p[31-Math.clz32(x)])x^=p[31-Math.clz32(x)];if(x)p[31-Math.clz32(x)]=x;}return p.filter(Boolean).length};
if(B.some(x=>pop(x)!==5)||rank(B)!==8)throw Error('minimum basis');
const E=B.map(x=>x|(1<<16));
const gram=E.map(x=>E.reduce((r,y,j)=>r|((pop(x&y)&1)<<j),0));
if(rank(gram)!==8)throw Error('Gram rank');
console.log(gram);
```

**Archive transfer.** The [overlap-one Gram matching](https://github.com/eliottcassidy2000/math/blob/9685517bf6262c27eefd404675fd40659d3c9ce4/research/gauss-elliptic-four-erasure-23-intersection-one-matching.md) suggests retaining named pair parities rather than the total overlap. In the five-erasure problem those named parities are forced by the additional parity coordinate. The [observation and gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) then supplies the scope check: verify the rank of the *same* marked form on both sides of the split. The argument does not classify length-18 residuals or decide 26 lanes.
