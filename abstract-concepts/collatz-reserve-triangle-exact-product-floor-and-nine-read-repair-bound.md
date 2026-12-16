# Exact product floor for the Collatz reserve triangle, and a nine-read repair lower bound

On the fixed T=1373 minus board, dropping the full-price restriction gives a nondegenerate physical XOR triangle on all 20 tables. In fact, **the smallest achievable maximum product among its three reads is 11147054047568630836**. The minimizing bank has coordinates
```
17917453517 × 303685669
17917453517 × 396478512
772112381 × 14437087556
```
All fit the old square. They are fresh and realize all four two-bit patterns. This minimizes the largest *product*, not the largest coordinate. Compare the [18-row full-price triangle](https://github.com/eliottcassidy2000/math/blob/2922b9329cbea286bdeed58af6d5a3aa1f23ba52/research/collatz-physical-reserve-triangle-eighteen-tables.md) and the [single-swap repair](https://github.com/eliottcassidy2000/math/blob/18d4afc1191034c91f6f56f926b3ed3d73d7a973/research/collatz-physical-reserve-price-zero-all-twenty.md). There is no repair keeping *both* original phases 3776 and 2944, even with any integer product in the entire physical range: their required XOR word never occurs.

The same sweep answers a separate question about the [sharp eleven-read centered repair](https://github.com/eliottcassidy2000/math/blob/da2977df624b0c0750eeb60fbe0a8aa8bedfbb0b/research/collatz-physical-two-error-bank-sharp-centered-repair.md). Even allowing arbitrary displaced physical products, *at least nine* new reads are necessary. Among the first nine named twin pairs, each starts at distance three and thus needs two distinctions. The full quotient sweep shows that any read can distinguish at most two of these nine at once. The tenth pair is excluded from this charge deliberately: some reads distinguish three twins, but in every such instance the tenth is one of them. Unlike the centered lower bound, this charges every integer product up to the square cap before imposing factorability. Nine is a lower bound, not a construction.

## Why the sweep certifies both claims

A bit can change only at a multiple of its table order. Sort those multiples, run each half-closed interval once, and retain the least product for each full word. Compare every pair of words, look up their XOR, and require four distinct two-bit patterns. The best integer floor is P0=11147054047568630835. Its prime factor 56200327951643 exceeds the side, so no two in-square factors multiply to P0. The given third read realizes P0+1, while the other two products are smaller. The factor is certified below by Lucas' criterion, not probable primality.

```js
const a=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n];
const v=6144n*1373n+1n,R=2124n*v-895n,N=v*R;
const M=a.map(c=>(c*N-(c*1229n-4n*1227n+6144n)%6144n)/4n);
M.push(...M.map(x=>x+12n));
const bit=P=>M.reduce((s,m,i)=>s|(Number(P/m&1n)<<i),0);
const base=[[3612,0],[4032,0],[5704,0],[6016,-376],[6136,0],[6192,-387],[7176,0],[7224,0],[7316,0],[7316,-165],[7488,0],[7544,0],[7708,0],[7708,25]].map(([y,d])=>BigInt(y)*N/4n+BigInt(d));
const BW=base.map(bit);
const C=new Set([1n]);
for(const m of M)for(let P=m;P<=R*R;P+=m)C.add(P);
const first=new Map(), pc=x=>{let k=0;for(;x;x&=x-1)k++;return k;};
for(const p of [...C].sort((x,y)=>x<y?-1:x>y?1:0)){
 const w=bit(p); if(!first.has(w))first.set(w,p);
 if(pc((w^(w>>10))&511)>2)throw Error('pair charge');
}
for(let i=0;i<9;i++)if(BW.filter(w=>(w>>i^(w>>(i+10)))&1).length!==3)throw Error('base distance');
const nondeg=(x,y)=>(x&y)&&(x&~y)&&(~x&y)&&((~x&~y)&1048575);
let best=R*R;
for(const [x,p] of first)for(const [y,q] of first)if(x<y&&nondeg(x,y)){
 const r=first.get(x^y);
 if(r!==undefined){const z=[p,q,r].reduce((m,t)=>t>m?t:m);if(z<best)best=z;}
}
const P0=11147054047568630835n, Q=56200327951643n;
if(best!==P0||P0%Q||Q<=R||first.has(bit(3776n*N/4n)^bit(2944n*N/4n)))throw Error('floor or fixed-pair veto');
const f=[2n,7n,967n,14447n,287347n];
const prime=p=>{for(let d=2n;d*d<=p;d++)if(p%d===0n)return false;return true;};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function pow(e){let z=1n,x=2n;for(;e;e>>=1n,x=x*x%Q)if(e&1n)z=z*x%Q;return z;}
if(!f.every(prime)||f.reduce((x,y)=>x*y,1n)!==Q-1n||pow(Q-1n)!==1n||f.some(p=>gcd(pow((Q-1n)/p)+Q-1n,Q)!==1n))throw Error('Lucas');
const F=[[R,303685669n],[R,396478512n],[772112381n,14437087556n]];
const V=F.map(([x,y])=>{if(x<1n||y<1n||x>R||y>R||base.includes(x*y))throw Error('physical');return x*y;});
const [x,y,z]=V.map(bit);
if((x^y)!==z||!nondeg(x,y)||V[2]!==P0+1n||V[0]>V[2]||V[1]>V[2])throw Error('reserve');
```

This is a finite statement about quotient codes on the specified signed-table board, not a Collatz convergence claim. The next exact target is a displaced repair of the full distance-five code with nine or ten fresh products and 190 pairwise checks.
