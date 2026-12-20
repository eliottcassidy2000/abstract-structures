# The Paley mod-32 affine rule on five nonprime fields

The [corrected mod-16 offset table](https://github.com/eliottcassidy2000/abstract-structures/blob/d022f77d0a2f0a0c900e2be333c7b109b58a859/abstract-concepts/paley-quartic-mod32-affine-face-predictor.md) passes **6,711,332** normalized marked charts over five nonprime fields, including charts not defined over the prime field.

| q | Polynomial over the prime field | Ordered charts | Failures |
| ---: | --- | ---: | ---: |
| 27 | t³−t+1 | 600 | 0 |
| 243 | t⁵−t+1 | 57,840 | 0 |
| 343 | t³+2 | 115,940 | 0 |
| 1331 | t³+t+4 | 1,764,912 | 0 |
| 2187 | t⁷+t²+2 | 4,772,040 | 0 |

The earlier mod-8 offset does fail over nonprime fields too, including 168 of the 600 charts at 27. The all-field identity remains open, but no new coefficient fit was needed.

## Exact transport for a chart defined over a smaller field

The affine identity itself, not only equality of two marked charts, transports in both directions along odd extension degrees. For an odd degree d the usual trace polynomial has linear term d(−q)^((d−1)/2)·t and all other terms divisible by t³. All five elliptic traces are multiples of four, since their full two-torsion is rational and q≡3 mod 4. Thus modulo 32 every trace scales by the same odd unit λ=d(−q)^((d−1)/2). The arc signs do not change.

Let K(q,e)=q+1+4·offset[q mod 16,e], with e the five-bit arc record. A small exact check gives **K(q^d,e)≡λK(q,e) mod 32** for every arc mask and odd d. It suffices to check q mod 32 and d mod 32: the odd unit group modulo 32 has exponent eight, and q and −q are units. Hence every marked chart defined over F_q satisfies the affine formula over F_q if and only if it satisfies it over F_(q^d). Genuinely new charts over F_(q^d), rather than repeated charts from below, are what the table above tests beyond this transport.

```js
const off={3:"06002000000200600020000660000200",7:"04000400444044400404040444440000",11:"02006000000600200060000220000600",15:"00004400444444000444040004440400"};
const pow=(a,n)=>{let b=1;while(n--)b=(a*b)&31;return b};
for(let q=3;q<32;q+=4)for(let d=1;d<32;d+=2)for(let e=0;e<32;e++){
 const r=pow(q,d),K=(p)=>p+1+4*Number(off[p%16][e]);
 if((K(r)-d*pow(-q,(d-1)/2)*K(q))&31)throw Error([q,d,e]);
}
```

## Nonprime replay

```js
const run = (p,f)=>{
const n=f.length,q=p**n,E=Array.from({length:q},(_,x)=>Array.from({length:n},(_,i)=>Math.floor(x/p**i)%p));
const from=d=>d.reduceRight((a,v)=>a*p+(v%p+p)%p,0);
const mul=(a,b)=>{const D=Array(2*n-1).fill(0);for(let j=0;j<n;j++)for(let k=0;k<n;k++)D[j+k]+=E[a][j]*E[b][k];for(let j=D.length-1;j>=n;j--)for(let k=0;k<n;k++)D[j-n+k]-=D[j]*f[k];return from(D.slice(0,n));};
const M=Array.from({length:q},(_,a)=>Uint16Array.from({length:q},(_,b)=>mul(a,b))), S=Array.from({length:q},(_,a)=>Uint16Array.from({length:q},(_,b)=>from(E[a].map((x,i)=>x-E[b][i]))));
const C=new Int8Array(q).fill(-1),I=new Uint16Array(q); C[0]=0;for(let x=1;x<q;x++){C[M[x][x]]=1;I[x]=M[x].indexOf(1);}if(I.slice(1).includes(65535))throw Error('not a field');
const F=new Int16Array(q);for(let x=2;x<q;x++)for(let a=2;a<q;a++)F[a]-=C[x]*C[S[x][1]]*C[S[x][a]];
const ms="673523ac96c469e6a52a3c6eba3598ca", off={"3":"06002000000200600020000660000200","7":"04000400444044400404040444440000","11":"02006000000600200060000220000600","15":"00004400444444000444040004440400"}[q%16];
let fail=0,count=0,ex=null,parities=new Map();
for(let a=2;a<q;a++)for(let b=2;b<q;b++)if(a!==b){const v=[C[a],C[b],C[S[a][1]],C[S[b][1]],C[S[b][a]]],idx=[v[2],v[0],v[1],v[3],v[4]].reduce((x,y,i)=>x|((y>0)<<i),0),f=[F[a],F[b],C[a]*F[M[b][I[a]]],C[S[a][1]]*F[M[S[b][1]][I[S[a][1]]]]],tr=C[S[a][b]]*F[M[M[a][S[b][1]]][I[S[b][a]]]],rhs=q+1+4*+off[idx]+f.reduce((s,r,i)=>s+r*(1+2*((parseInt(ms[idx],16)>>(3-i))&1)),0);
if((tr-rhs)&31){fail++;ex??={a,b,f,tr,rhs,idx};}count++;
}
return {q,count,fail,ex};
};
for(const [p,f] of [[3,[1,2,0]],[3,[1,2,0,0,0]],[7,[2,0,0]],[11,[4,1,0]],[3,[2,0,1,0,0,0,0]]]){
 const result=run(p,f);
 if(result.fail)throw Error(JSON.stringify(result));
 console.log(result);
}
```

This refines the [odd-extension transport of the defect](https://github.com/eliottcassidy2000/abstract-structures/blob/6f80c1bab920c8c031cf69e8b2ebda58099960f9/abstract-concepts/paley-face-alias-odd-extension-parity-transport.md). The field computations are classical point counts, not a global rank statement.
