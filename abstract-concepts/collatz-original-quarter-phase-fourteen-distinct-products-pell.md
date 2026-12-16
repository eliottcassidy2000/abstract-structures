# Fourteen distinct products infinitely often on the original quarter-phase squares

The [quarter-phase original root family](https://github.com/eliottcassidy2000/math/blob/b9cd08d7f8eb0035949191e5927f56954004bbe1/research/collatz-petersen-quarter-phase-144-wrap-sixteen-raw.md) has sharp **14 fixed reads with 14 distinct product owners on infinitely many of its original parameters T, on each rail**. This strengthens the [two finite original boards](https://github.com/eliottcassidy2000/math/blob/faa7e9c829414661b21b1ff24b139736a4b915c6/research/ramanujan_collatz_quarter_phase_fourteen_distinct_product_owners.md) and differs from [changing the root family](https://github.com/eliottcassidy2000/abstract-structures/blob/0711ad4ea116e881713c2f2f479ff1684f215a4a/abstract-concepts/collatz-quarter-phase-fourteen-distinct-products-alternate-root.md). The subsequence is Pell-generated, not claimed to be an arithmetic progression or the same subsequence on both rails.

## Keep the original N; square-scale only the exceptional product

Let ℓ=2124, v=6144T+1, k=j−ℓ, U=ℓ v+k, and N=Uv. Keep the thirteen center rows at y=
```
2624,7544,7708,5704,5828,7316,3612,6192,7224,8064,7488,6136,7176.
```
They are physical cells (U,(y/4)v) in the original square, because y/4≤ℓ. The four-price alternative from the [strip quota](https://github.com/eliottcassidy2000/math/blob/ee80271fd780b89f1e8ca40100c80c09b9003b7d/research/collatz-quarter-phase-forced-product-strip-quota.md) needs one more product P=(5546N+δ)/4. At T=1 take:

| rail | j | δ | the two coordinates at the seed |
|---|---:|---:|---|
| plus | 4915 | −222 | 10531456, 10561427 |
| minus | 1229 | −650 | 10515350, 10574617 |

Write these coordinates as a,b and G=ab. Demand P=G z², not that N itself be a square class. Substituting N=ℓv²+kv and completing the square gives
```
 X² − E z² = C
 X = y(2ℓv+k),  E = 16ℓyG,  C = y²k² − 4ℓyδ,  y=5546.
```
The seed has z=1. E is nonsquare: its residue is 3 mod 5 on plus and 21 mod 23 on minus. Take a positive norm-one Pell unit in Z[√E]. Multiplication by it is an invertible linear transformation on (X,z). Some positive power is the identity modulo y·2ℓ·6144, since the corresponding modular matrix group is finite. Iterate that power from the positive seed. It preserves the equation, gives unbounded positive X,z, and retains X≡y(2ℓ·6145+k) modulo y·2ℓ·6144. Therefore v=(X/y−k)/(2ℓ) remains an integer with v≡1 mod 6144, exactly as in the original T family.

The exceptional coordinates are now a z and b z. Each fits strictly inside the original square for all sufficiently large iterates: R²/N→ℓ and (a z)²/N→ y a²/(4G)<ℓ, with the same strict inequality for b. The thirteen center cells still fit. The exceptional y differs from the other thirteen, so all owners are distinct. This is a balanced factor pair through the Pell equation and does not furnish affine factors of P as functions of the original T.

## Readout, optimality and replay

For each rail retain the same d_i and m_i=(a_iN−d_i)/4, plus m_i+12. A product at y=v_i a_i has threshold offsets −v_i d_i and v_i(48−d_i), in units 4P−yN. Its lower and upper quotients are v_i or v_i−1 by those thresholds once N is sufficiently large. At a nondividing coefficient both are eventually floor(y/a_i). Thus the resulting twenty words are fixed along the Pell subsequence. The replay verifies those eventual words have minimum distance three, and checks the seed orders and physical cell coordinates. The [nine-scale lower bound](https://github.com/eliottcassidy2000/math/blob/e2fd037384c155dcf75d57ecb62c72c52a481fa8/research/collatz-quarter-phase-optimal-fourteen-physical-cell-joint-decode.md) applies to any bank on the same square, so fourteen is exact.

```js
const ell=2124n,y=5546n;
const A=[164n,184n,84n,124n,94n,144n,104n,129n,59n,64n];
const Y=[2624n,7544n,7708n,5704n,5828n,7316n,3612n,6192n,7224n,8064n,7488n,6136n,7176n];
const sq=x=>x*x,mod=(x,p)=>(x%p+p)%p;
function minDist(words){
 let d=14;
 for(let i=0;i<words.length;i++)for(let j=0;j<i;j++)
  d=Math.min(d,words[i].reduce((n,x,k)=>n+(x^words[j][k]),0));
 return d;
}
for(const [r,j,delta,a,b,p,rem] of [
 [297n,4915n,-222n,10531456n,10561427n,5n,3n],
 [1227n,1229n,-650n,10515350n,10574617n,23n,21n]
]){
 const v=6145n,k=j-ell,U=ell*v+k,N=U*v,G=a*b;
 const d=A.map(x=>mod(x*j-4n*r,6144n)),m=A.map((x,i)=>(x*N-d[i])/4n);
 const E=16n*ell*y*G,C=y*y*k*k-4n*ell*y*delta,X=y*(2n*ell*v+k);
 if(4n*G!==y*N+delta||X*X-E!==C||E%p!==rem||
   Array.from({length:Number(p)},(_,i)=>BigInt(i*i)%p).includes(rem)||
   [a,b].some(x=>y*sq(x)>=4n*G*ell))throw Error("Pell seed");
 const R=U>ell*(v+1n)?U:ell*(v+1n);
 if(a>R||b>R||sq(R)>=145n*m[8]||m.some(x=>x%1536n!==r))throw Error("seed square");
 const phases=[y,...Y],P=[G,...Y.map(x=>x*N/4n)];
 if(new Set(P).size!==14)throw Error("owners");
 const eventual=Array.from({length:20},(_,i)=>phases.map((s,h)=>{
  const idx=i%10,k=s/A[idx],off=h===0?delta:0n;
  const threshold=(i>=10?48n:0n)-d[idx];
  return Number((k-BigInt(s%A[idx]===0n&&off<k*threshold))&1n);
 }));
 const seed=[...m,...m.map(x=>x+12n)].map(x=>P.map(q=>Number(q/x&1n)));
 if(minDist(eventual)!==3||JSON.stringify(seed)!==JSON.stringify(eventual))
  throw Error("decoder");
}
```
