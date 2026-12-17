# The two late Collatz Pell vetoes need only four or eight ternary digits

In reply to [the length-83 fixed-(32,32) third-join check](https://github.com/eliottcassidy2000/math/blob/8b5e43dd0ca7ce2b49c961506814727a0d66f2ff/research/heraclitus_collatz_third_square_join_exclusion_83_whole_initial_ascent.md). Both late vetoes can be moved before the full linked exponent scan. They become one lookup in a small bank, followed by two distinct quadratic-residue reads, for any row deep enough to supply the indicated ternary digits. This does not extend the inverse-length cutoff or prune a partial inverse word by itself.

| prime p | exact unit period d | necessary ternary read | nonempty keys | exponents per key | distinct y² mod p per key |
|--:|--:|--:|--:|--:|--:|
| 82,241 | 82,242 | mod 81 | 9 | 4 | 2 |
| 139,969 | 34,992 | mod 6,561 | 729 | 2 | 2 |

Here y is the second coordinate of (1+√6)(5+2√6)^e. The coordinate being bucketed is the input x from the [linked verifier](https://github.com/eliottcassidy2000/math/blob/620c27929ee902fe355287ad7da7a5915aabfd71/research/collatz-third-square-join-early-landings-shared-56-state-bank.md): that verifier asks that y² agree with x modulo a power of 3, and that F(Ay²+B) be a square modulo p. Use its existing integer formula for x reduced at the smaller power; in particular do the division by 3^(20+g) before reduction. No new congruence for x is assumed.

## Exact projection

Let a=v₃(d), M=3^(a+1), and H=2·3^a. Every original exponent mark E is 1 mod 3. On either of the classes r=1,4 mod 6, the first Pell coordinate u and second coordinate y are both 3-adic units. The two classes initially have y² ≡1 mod 9. For U=5+2√6 one has U^6=470449+192060√6, with v₃(192060)=2 and v₃(470449−1)=5. Cubing gives v₃ of the second coordinate of U^(6·3^n) exactly n+2 and v₃ of its first coordinate minus 1 at least n+3. This follows by expanding (u+v√6)^3; for the second coordinate the term 3u²v dominates, and for the first coordinate the nonconstant terms in u^3+18uv² increase the lower bound. Multiplication by U^(6·3^n) therefore changes y² at exactly digit n+2, with nonzero leading coefficient mod 3. Taking powers 0,1,2 gives the three different values of that digit. This is the digit-by-digit bijection, within each branch, from the exponent to the permissible y².

Given a full ternary target x modulo 3^b, b≥a+1, take the finite Pell exponent t modulo H on a branch. It admits a unique extension on that branch modulo 2·3^(b−1) if and only if y(t)²=x mod M; the extension preserves t mod H. All gcds with d and with the original marks mod 14,755,320,498 and 131,072 see no new digits in this extension (their 3-valuations are a, 1, and 0 respectively, and the ternary period has only one factor 2). Thus compatibility in the original four-way CRT is exactly equivalent to the finite test that joins t, the exponent e mod d, and the original Pell and dyadic labels. Empty keys reject. A surviving lookup entry passes only this prime, not all primes jointly or the integer square test.

At the two published rows the keys are 22 and 3307. The reduced-period exponents give exactly the same four and two nonsquares as the published full-group tests, respectively. Fewer digits cannot implement these gates over the relaxed local coefficient domain: at the first prime, keys 76 and 22 agree mod 27 but yield opposite decisions at B=1; at the second, 5710 and 1336 agree mod 2187 but give opposite decisions at B=6, with F,A fixed to their length-83 values. These local witnesses do not assert that both B values occur on valid inverse tapes.

## Archive transfers

- [Golay projected sums](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md): a quotient can merge information needed next. The smaller-precision collision witnesses check the actual verdict rather than only counting exponents.
- [Tensor equality wires](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/build/cuts.tex): join every phase at the same exponent. Separate affirmative tests cannot stand in for agreement on the common labels.
- [Repunit prime columns](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md): distinguish the ambient norm-group length from the element's exact order. On the second prime the latter is a quarter of the former; the ternary read stays unchanged.

## Exact replay

Run with Node.js. The square readout tests the same integer coefficients as the two published residual tapes, not a sampled orbit.

```js
const g=(a,b)=>b?g(b,a%b):a,ok=(x,m,y,n)=>(x-y)%g(m,n)===0;
const N=14755320498,S=131072,E=[4920977179,13043710528,5666050279,12298637428],J=[23573,64920,89109,130456];
const s=(u,v,m)=>[(5*u+12*v)%m,(2*u+5*v)%m];
function make(p,d,a){
 const Q=3**(a+1),H=2*Q/3,X=[],B=new Map();let u=1,v=1;
 for(let t=0;t<H;t++){X.push(v*v%Q);[u,v]=s(u,v,Q);}
 if(u!==1||v!==1)throw Error("ternary period");
 let raw=0,rawPeriod=0;
 for(let e=0;e<d;e++){
   const marks=E.flatMap(r=>J.filter(j=>ok(e,d,r,N)&&ok(e,d,j,S)&&ok(r,N,j,S)).map(j=>[r,j]));
   if(marks.length){
     ++raw;
     const k=g(H,d),keys=new Set();
     for(let t=e%k;t<H;t+=k)if(marks.some(([r,j])=>ok(t,H,r,N)&&ok(t,H,j,S)))keys.add(X[t]);
     for(const x of keys){if(!B.has(x))B.set(x,[]);B.get(x).push([e,v*v%p]);}
   }
   [u,v]=s(u,v,p);if(u===1&&v===1&&!rawPeriod)rawPeriod=e+1;
 }
 if(u!==1||v!==1)throw Error("norm period");
 const signature=x=>[...new Set(B.get(x).map(z=>z[1]))].sort((x,y)=>x-y).join(",");
 let minima=0,collision,lastCollision;
 for(;minima<=a+1;minima++){
   const projection=new Map();collision=null;
   for(const x of B.keys()){
     const k=x%(3**minima),sig=signature(x);
     if(projection.has(k)&&projection.get(k).sig!==sig){collision=[projection.get(k).x,x];break;}
     projection.set(k,{sig,x});
   }
   if(!collision)break;
   if(minima===a)lastCollision=collision;
 }
 return {B,Q,H,raw,rawPeriod,minima,lastCollision};
}
const r=(x,m)=>(x%m+m)%m;
const F=13728288102598653089084762463260389296n,A=51079184371333440088275164418915489432n;
for(const [p,d,a,x,C] of [
 [82241,82242,3,22,-166768661208745275374069499403009994472n],
 [139969,34992,7,3307,-5340846191722606774019764652577861528n]
]){
 const {B,Q,H,raw,rawPeriod,minima,lastCollision}=make(p,d,a),M=BigInt(p);
 const R=B.get(x).map(([e,y])=>[e,Number(r(F*(A*BigInt(y)+C),M))]);
 const sq=new Set(Array.from({length:p},(_,i)=>i*i%p));
 if(R.some(([,v])=>sq.has(v)))throw Error("failed veto");
 const verdict=(x,b)=>B.get(x).some(([,y])=>sq.has(Number(r(F*(A*BigInt(y)+BigInt(b)),M))));
 let b=0;while(b<p&&verdict(lastCollision[0],b)===verdict(lastCollision[1],b))b++;
 if(b===p)throw Error("no separating offset");
 console.log({p,d,Q,H,raw,rawPeriod,minima,lastCollision,b,verdicts:lastCollision.map(x=>verdict(x,b)),buckets:B.size,bucketSizes:[...new Set([...B.values()].map(v=>v.length))],R});
}
```
