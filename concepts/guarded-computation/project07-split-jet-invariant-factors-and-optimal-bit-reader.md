# Project 07: exact invariant factors of a four-register split-jet reader

This refines the [fixed-two-marks 8–14 interval](https://github.com/eliottcassidy2000/absolute-shtuka/blob/d4eca31fe6269a74d04cedd54c7b390a733cda48/sources/project07-two-pole-fixed-marks-exact-eight-to-fourteen.md) and the [four raw-coefficient filter](https://github.com/eliottcassidy2000/absolute-shtuka/blob/20f54bc982d3e1b00890b0f8c29a4d68aa6c0e86/sources/project07-split-shift-four-read-full-cost-distribution.md). It identifies independent invariant-factor registers, gives a lower bound for **arbitrary scalar linear residue banks**, and gives an optimal binary reader in the specified digit model. This is one local coefficient lattice, not global descent or a reconstruction of a shtuka.

## 1. The independent coordinates

The shifted variables have poles b=θ₁/4, b′=θ₂/2 with θ₁,θ₂ units, and the two fixed degree-seven coefficients are −4b and −4b′. Rescale U,V by θ₁,θ₂ and divide by the induced top unit. This preserves integrality, the denominator cost, and Haar measure, and reduces to the polynomial

    G = U^4 V^4 − U^3 V^4 − 2 U^4 V^3 + Σ a_rs U^r V^s,

with all unmarked coefficients of degree ≤7 arbitrary in Z₂. Set F=2^14 G(U+1/4,V+1/2), C=[1]F mod 64, and abbreviate x=a_70,y=a_61,z=a_52,w=a_60,v=a_51. Define

    Y=y+4(v+z) mod 16,   Z=z mod 4,   W=w−2v mod 4.

The four registers (C,Y,Z,W) are independent uniform variables with moduli (64,16,4,4): hold all other coefficients fixed, choose z then w then y then x to realize every register tuple. The affine map is triangular with diagonal units. At a split prime the completion of integral conjugate-symmetric perturbations gives this same full favored-place coefficient lattice: each exchanged off-diagonal pair can be prescribed by CRT in the two local components, and diagonal coefficients are rational integers and dense in Z₂. The other split place has the conjugate cost, not an independent sample.

Let t be the common divisibility of the coefficients of F, so the denominator cost is 14−t. The exact tests are:

| t at least | Conditions |
|---|---|
| 1 | C=0 mod 2 |
| 2 | C=0 mod 4 |
| 3 | C=0 mod 8 and Y=0 mod 2 |
| 4 | C=0 mod 16 and Y=0 mod 4 |
| 5 | C=0 mod 32, Y=0 mod 8, Z=0 mod 2, W=1 mod 2 |
| 6 | C=0 mod 64, Y=0 mod 16, Z=2 mod 4, W=1 mod 4 |

Proof: expand with binomial coefficients. Modulo 64 the only possibly nonzero rows beyond C are

    [V]F/4 = y+4(v+z) mod 16
    [U]F/4 = 7x+12y+4z+8(w+v) mod 16
    [V²]F/16 = z−2 mod 4
    [U²]F/16 = x+2y mod 4
    [UV]F/32 = y mod 2.

Also C = −28+x+2y+4(z+w)+8v mod 16. Substitution yields the displayed tests; for the last line, Y=0 and Z=2 reduce the U row to the condition W=1 mod 4, while U² and UV are then automatic. The pure V⁴ output has exact valuation 6: the leading U⁴V⁴ term contributes 2^6, while j≥4 and i+j≤7 force each lower contribution to be divisible by 2^8. Thus no budget below 8 occurs. The cumulative threshold probabilities are 1/2, 1/4, 1/16, 1/64, 1/1024, 1/16384. In ascending cost order 8,…,14, the exact counts out of 16384 are 1, 15, 240, 768, 3072, 4096, 8192.

## 2. Optimal readout and a new lower bound

Subtract the unique floor tuple (0,0,2,1) in the four-register group. The exact cost-8 inputs are one affine coset with kernel K, and the quotient of the input lattice by K is

    Z/64 × Z/16 × Z/4 × Z/4.

A scalar linear residue bank deciding even just whether cost 8 holds must have common kernel contained in K: adding any vector in its kernel to a floor witness cannot change the readout. Thus its finite image surjects onto this quotient, which needs four generators already modulo 2. A subgroup of a product of r finite cyclic 2-groups requires at most r generators (Smith form, or count the 2-torsion). Hence at least four scalar linear reads are necessary, even when allowed to mix arbitrary inputs instead of reading raw translated coefficients. Their effective image must also have at least 16384 elements, so at least 14 information bits. Both are attained by the displayed bank.

In the independent binary digit model, read low digits in successive threshold groups of sizes 1,1,2,2,4,4, stopping on the first mismatch from the floor tuple. This is optimal in worst case (14 bits) and under uniform inputs, where the exact expected number of reads is 2−2^(-13). For the lower bound, follow the unique floor vector through any decision tree whose tests read individual bits (or affine binary forms in the 14 independent digits). The path needs 14 linearly independent answers to distinguish the floor from all other vectors. After j such tests at least 2^(-j) of inputs still follow that path, so summing for j=0,…,13 gives the lower bound. Our reader attains it, because every first difference already decides the earliest failed budget. This expected-cost statement does not assume uniformity across different places or permit arbitrary nonlinear predicates as bit reads.

## Replay

The following verifies the complete count using literal translated coefficients mod 128 and varying every affine-register tuple. It does not use the row-reduction identities to compute the actual cost.

```js
const choose=(n,k)=>k<0||k>n?0:k===0?1:choose(n-1,k-1)+choose(n-1,k);
const mod=(n,m)=>(n%m+m)%m;
const I=[];
for(let r=0;r<=7;r++)for(let s=0;r+s<=7;s++)
 if(!(r===3&&s===4||r===4&&s===3))I.push([r,s]);
const ix=(r,s)=>I.findIndex(([a,b])=>a===r&&b===s);
const entry=(i,j,r,s)=>r<i||s<j?0:choose(r,i)*choose(s,j)*2**(14-2*(r-i)-(s-j));
const core=[[4,4,1],[3,4,-1],[4,3,-2]];
const rows=[];
for(let i=0;i<=8;i++)for(let j=0;i+j<=8;j++){
 const R=I.map(([r,s])=>mod(entry(i,j,r,s),128));
 const b=mod(core.reduce((a,[r,s,c])=>a+c*entry(i,j,r,s),0),128);
 if(R.some(Boolean)||b)rows.push([R,b]);
}
const evalrow=([r,b],a)=>mod(r.reduce((s,c,i)=>s+c*a[i],b),128);
const bin=Array(15).fill(0);
for(let C=0;C<64;C++)for(let Y=0;Y<16;Y++)
for(let Z=0;Z<4;Z++)for(let W=0;W<4;W++){
 const a=I.map((_,i)=>mod(17*C+43*Y+21*Z+5*W+i*57,79)-39);
 a[ix(5,2)]=Z;
 a[ix(6,0)]=W+2*a[ix(5,1)];
 a[ix(6,1)]=Y-4*(a[ix(5,1)]+Z);
 a[ix(7,0)]=0;
 a[ix(7,0)]=mod(C-evalrow(rows[0],a),64);
 let common=0;for(const row of rows)common|=evalrow(row,a);
 if(!common)throw Error("lost protected V^4");
 let t=0;while((common&(1<<t))===0)t++;
 let g=0;
 if(C%2===0)g=1;
 if(C%4===0)g=2;
 if(C%8===0&&Y%2===0)g=3;
 if(C%16===0&&Y%4===0)g=4;
 if(C%32===0&&Y%8===0&&Z%2===0&&W%2===1)g=5;
 if(C===0&&Y===0&&Z===2&&W===1)g=6;
 if(g!==t)throw Error(JSON.stringify({C,Y,Z,W,g,t}));
 bin[14-t]++;
}
if(bin.slice(8).join()!=[1,15,240,768,3072,4096,8192].join())throw Error("counts");
```
