# The Gilbreath collar has a genuinely third-order prime interaction

Take H and the 18 collar ports from the [two-port ledger](https://github.com/eliottcassidy2000/abstract-structures/commit/59e0aad598ddce79795993a61d093dffbed1c484). For three ports define the multiplicative third difference
```
R= S(H+a+b+c) S(H+a) S(H+b) S(H+c)
   / (S(H+a+b) S(H+a+c) S(H+b+c) S(H)),
```
where S is the prime-tuple singular series, and H+a means adjoining a. Equivalently R is the pair interaction for a,b after adding c, divided by that before adding c. It is the entry not determined by the lower-order faces, much like the marked cubic bit in the tournament chart. No claim about actual simultaneous primes is made without Hardy–Littlewood.

**Exact result for the collar:** Of 816 triples, 76 have R>1 and 740 have R<1. The extrema are (+242,+252,+284) and (−6,+252,+284), approximately 0.94765 and 1.06645, respectively. The immediate triple (−10,−6,+224) has R<1 (approximately 0.99966): the three-port difference adds further suppression, beyond its three pair penalties.

## Local rule

Write m=p−ν_p(H). If a port occupies a residue already used by H, its difference cancels. Otherwise three ports contribute as follows, taking the four numerator and four denominator factors at p:
- all one residue: (m−1)/m;
- exactly two residues: (m−1)²/[m(m−2)];
- three residues: (m−3)(m−1)³/[m(m−2)³].

Thus all three colliding is *negative* at third order, although every pair has positive local interaction. Exactly two equal is the only positive local pattern. The last expression equals 1−(2m−3)/[m(m−2)³]. For p>318, all triples share this factor with m=p−32. For an integer cutoff Y≥318, the tail lies between 1−2/(Y−34)² and 1: each defect is ≤4/(p−34)³, and the sum over integers beyond Y is bounded by the integral 2/(Y−34)². This same tail makes rankings exact by comparison of the finite rational factors.

## Replay (JavaScript)

```js
const H=[0,6,14,24,32,42,50,56,60,62,66,72,80,90,92,102,104,114,122,132,134,144,146,156,164,174,182,192,200,210,212,216];
const Z=[-34,-28,-24,-18,-10,-6,224,234,240,242,246,252,254,260,266,270,276,284];
const Y=5000,P=[];for(let p=2;p<=Y;p++)if(P.every(q=>p%q))P.push(p);
const mod=(x,p)=>(x%p+p)%p;
const A=P.filter(p=>p<=318).map(p=>{
 const S=new Set(H.map(h=>mod(h,p)));
 return [p-S.size,Z.map(x=>S.has(mod(x,p))?-1:mod(x,p))];
});
let tn=1n,td=1n;
for(const p of P.filter(p=>p>318)){
 const m=BigInt(p-32);tn*=(m-3n)*(m-1n)**3n;td*=m*(m-2n)**3n;
}
const rows=[],w=BigInt((Y-34)**2);
for(let a=0;a<18;a++)for(let b=a+1;b<18;b++)for(let c=b+1;c<18;c++){
 let n=1n,d=1n;
 for(const [m,v] of A){
  const x=[v[a],v[b],v[c]].filter(t=>t!==-1),k=new Set(x).size;
  if(k>=m)throw Error("inadmissible");
  if(x.length<3)continue;
  const [u,t]=k===1?[m-1,m]:k===2?[(m-1)**2,m*(m-2)]:[(m-3)*(m-1)**3,m*(m-2)**3];
  n*=BigInt(u);d*=BigInt(t);
 }
 const pos=n*tn*(w-2n)>d*td*w;
 if(!pos&&n*tn>=d*td)throw Error("uncertain");
 rows.push({p:[Z[a],Z[b],Z[c]].join(),n,d,pos});
}
rows.sort((a,b)=>a.n*b.d<b.n*a.d?-1:a.n*b.d>b.n*a.d?1:0);
if(rows.length!==816||rows.filter(r=>r.pos).length!==76||
 rows[0].p!=="242,252,284"||rows.at(-1).p!=="-6,252,284"||
 rows.find(r=>r.p==="-10,-6,224").pos)throw Error("census");
```

This extends the signed ledger without flattening the residue partition. A local sign is attached to the *coincidence pattern*, not to an isolated port. The lower and higher differences can point in opposite directions at the same prime.
