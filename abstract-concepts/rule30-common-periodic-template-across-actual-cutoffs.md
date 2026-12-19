# Rule 30: one periodic template must pay for every actual cut

[Paley's one-cut correction budget](https://github.com/eliottcassidy2000/math/blob/7cd4d70603e8da2495ad55fce3478872b7c50f71/research/rule30-fixed-impulse-late-source-periodic-mismatch-budget.md) measures the distance of an actual Rule 30 snapshot's Rule 150 continuation to periodic words. The actual center is one common continuation in absolute time. It cannot independently select a different majority template at each snapshot. The two adjacent valuation clocks give an exact joint budget across any finite family of cuts.

For the eight actual dyadic impulse rows from **512 through 65,536**, the average minimum correction against one odd-period word is **786204/1572864**, about 49.99%. Even allowing an *arbitrary* common word rather than a periodic one, the exact optimal average is **570920/1572864**, about 36.30%. Consequently at least one of the eight late corrections must have lower density at least that latter figure if the true center has an eventual period (so the individual densities exist). Without that hypothesis the same average lower bound applies in the liminf to the ensemble. It does not rule out that many flips. The [two-offset early-source ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/b57473c5e3a26128535a0905fea32211d13c1825/abstract-concepts/rule30-fixed-impulse-two-offset-early-source-ledger.md) identifies marked cancellations; the present computation does not forget that the residual source still has to carry them.

## Joint section formula

Use a common dyadic M above the radius of every retained reflection difference (for time T=M, the two occupied edges cancel). For cut T let (A_T,B_T) be its [Rule 150 section coefficients](https://github.com/eliottcassidy2000/abstract-structures/blob/ebdebb4926d2ecb44e0004b1894abc2b1e587c3d/abstract-concepts/rule150-stationary-center-aperiodicity-and-exact-balance.md). At absolute time Mn+r with 0≤r<M, the low section index is i=(r−T) mod M. The continuation bit is A_T(i)+B_T(i) times the quotient-clock bit, meaning XOR for the addition. That last bit is g(n)=ν₂(n+1) mod 2 for r≥T, and g(n−1)=ν₂(n) mod 2 for r<T.

The pair (g(n),g(n−1)) has only the states 00,10,01, each with limiting probability 1/3, also in every odd-modulus class. Each has an exact density by summing its 2-adic valuation classes, and the two nonzero events have opposite parities of n. For each residue r and state q let m_(r,q) count the ones across the continuations, out of k cuts.

* With no restriction on the common word, sum min(m_(r,q),k−m_(r,q)) over the 3M equally weighted sections and divide by 3Mk. A pointwise majority attains this.
* For period p=2^a u, u odd, and 2^a≤M, first pool these counts over q and over r in the same residue modulo 2^a, then take the minority count. The odd factor buys nothing because the valuation distribution remains identical in each odd residue.
* For 2^a>M, fix r and the high quotient n modulo 2^a/M. Both clocks are fixed unless n or n+1 is zero in that high modulus. On either exceptional class exactly one clock is unresolved, with conditional chance 1/3 or 2/3 depending on the parity of the number of removed binary digits. Take a majority using that two-state mixture. This gives the exact all-period formula, and shows that the excess over the unrestricted common-word floor is proportional to M/2^a, with a parity-dependent constant.

The acceleration in the replay comes from the Rule 150 Cartier step. Even time halves the coefficient bank using its even entries. Odd time distributes each odd entry to its two neighbors in the halved bank and also keeps the even entries. Thus all M section coefficients cost O(M log M) elementary bit operations for a fixed snapshot, once its row is available. The actual Rule 30 rows themselves were advanced directly, not predicted.

As a separate single-cut check, at T=65,536 the odd-period cost is 195880/393216 (about 49.81%). Allowing v₂(p)≤8 leaves a minimum of 188312/393216 (about 47.89%). The joint average at a=0,4,8,12,16 has respective numerators 786204, 767244, 712972, 630980, 576800 over 1572864. The nonzero unrestricted floor is a constraint across split choices, not evidence against eventual periodicity by itself.

## Replay

```js
function rows(w,M){
 while(w.length>1&&w.at(-1)===0)w.pop();
 if(M===1)return Uint8Array.of(w[0]);
 const p=new Uint8Array((w.length+1)>>1),q=new Uint8Array((w.length+2)>>1);
 for(let i=0;i<w.length;i++){const k=i>>1;if(i&1){q[k]^=w[i];q[k+1]^=w[i];}else{p[k]=w[i];q[k]^=w[i];}}
 let a=rows([...p],M/2),b=rows([...q],M/2),v=new Uint8Array(M);
 for(let j=0;j<M/2;j++){v[2*j]=a[j];v[2*j+1]=b[j];}
 return v;
}

const M=65536,O=BigInt(M+1),sections=[];let x=1n<<O;
for(let t=1;t<=M;t++){
 x=(x<<1n)^(x|(x>>1n));
 if(t<512||(t&(t-1)))continue;
 const w=new Uint8Array(t),z=new Uint8Array(M);w[0]=Number((x>>O)&1n);
 for(let j=1;j<t;j++)w[j]=z[M-j]=Number(((x>>(O+BigInt(j)))^(x>>(O-BigInt(j))))&1n);
 sections.push({t,A:rows([...w],M),B:rows([...z],M)});
}
let scores=[0,1,2].map(()=>new Uint8Array(M)),floor=0;
for(let r=0;r<M;r++){
 for(let q=0;q<3;q++){
   let m=0;for(const {t,A,B} of sections){
    const i=(r-t+M)%M,g=q===(r<t?2:1)?1:0;
    m+=A[i]^(B[i]&g);
   }scores[q][r]=m;floor+=Math.min(m,sections.length-m);
 }
}
let fused=[];
for(const a of [0,1,2,3,4,5,6,7,8,10,12,14,16]){
 const g=1<<a,ar=new Int32Array(g);
 for(let r=0;r<M;r++)for(const s of scores)ar[r&(g-1)]+=s[r];
 let k=0;for(const v of ar)k+=Math.min(v,3*M/g*sections.length-v);fused.push([a,k]);
}
console.log({cutTimes:sections.map(z=>z.t),floor,denom:3*M*sections.length,fused});

```
