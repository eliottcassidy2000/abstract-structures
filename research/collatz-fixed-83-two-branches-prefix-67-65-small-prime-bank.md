# Fixed-count length-83 Collatz branches prune at prefixes 67 and 65

This extends [the prefix-80 suffix test](https://github.com/eliottcassidy2000/math/blob/56c851a8c13888e981829a7b6cfdbde3808b7b75/research/collatz-third-square-83-prefix-prune-80-late-primes.md) by combining [the two dyadic-only late primes](https://github.com/eliottcassidy2000/math/blob/ac44c8e400a6e98ef3fc556376e5bc8c32949c54/research/collatz-fixed-83-residual-sharp-prime-and-dyadic-carry-prefilter.md), [the two linked late-prime lookups](https://github.com/eliottcassidy2000/abstract-structures/blob/fded8793496ab6cdee34c41050f3b5eb06ed96e7/research/collatz-two-late-pell-vetoes-early-ternary-lookup.md), and all primes 5 through 499. Fix landing 4, final length 83 and **54 odd inverses**. The first residual branch is ruled out from its prefix of length **67**; the second from **65**. These are sharp for the stated bank of separate prime vetoes plus the exact dyadic screen. This is neither a new length exclusion nor a claim that any remaining suffix from an earlier prefix is integrally realizable. The named (32,32) pair survives.

| Branch | formal completions at prefix 63 | pass dyadic | pass four late primes as well | pass small bank as well | longest matching surviving prefix |
|---|---:|---:|---:|---:|---:|
| first | 38,760 | 2,324 | 727 | 3 | 66 |
| second | 77,520 | 6,085 | 1,924 | 6 | 64 |

The respective sharpness witnesses after those longest prefixes are `01111101111110000` and `1010111110111110000`. “Pass” here means that each prime has a square at some allowed local exponent. Across primes the exponents may differ: inconsistency can only make this sieve weaker. All tests within each suffix use that same suffix.

## Why the prune is safe

In the marked carry recurrence, c maps to 2c on E and 2c−3^h on O, where h counts odds already read. Both length-63 prefixes have at least 40 odd inverses. Thus every later subtraction is zero mod 3^31, and the terminal carry mod 3^31 is independent of the suffix. For the fixed terminal h=54 this is enough to freeze x mod 3^8 in the linked conversion (the division by 3^23 is done first). Use the published x of each residual tape, which agrees with all suffixes through these digits. The rest of the prime calculation reads only terminal c mod p, linked marks, and the fixed coefficients for h=54.

For each prime, enumerate the exact Pell unit period d. With a=v₃(d), compute the ternary shadow at modulus 3^max(2,a+1). Its period may be taken as twice that modulus divided by 3. Retain every prime exponent that joins a ternary index giving x at this precision to the two original exponent marks by generalized CRT. All tested v₃(d) are within the eight-digit budget. These projections are necessary even if the fully retained exponent tuple is stronger. The two dyadic-only read lists are from the pinned prior calculation; using only the dyadic exponent mark is a relaxation.

The dyadic square test separately writes the normalized endpoint as 3^(−54)(ca·2^(3k−4)+co), where co=c−7·3^54. A 2-adic square has even valuation and odd unit 1 mod 8. For each k≥7 inspect just the first 3k−1 low bits. Zero or a unit with too few fixed bits is not rejected. Once 3k−4≥v₂(co)+3 the test is constant, so the finite loop reaches the entire stable tail. The replay's early return at co=0 is a relaxation, but co=0 cannot occur here: every carry c is negative and 7·3^54 is positive.

The length-63 census exhausts every placement of the remaining odds. A matching survivor at depth L and none at L+1 proves the minimum prefix depth in this model. This only settles these two selected cylinders with a fixed odd budget; a width-84 sharder must repeat the test across all target counts, and cache the translated suffix coefficients to avoid paying for a second DFS.

## Archive transfers

- [Fixed-input associativity pentagon](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/QuarterLaw.tex#L151-L223): keep the rejected sets on the same domain before taking their union. Here the domain is suffix words with a specified remaining odd count.
- [Marked tournament metagraph dictionary](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_a000568_cross_field_dictionary_20261211.md): preserve the actual move labels when a quotient loses multiplicity. Here different surviving suffix words cannot be silently replaced by separate per-prime feasibility answers.
- [Raw Ferrers CRT splitting](https://github.com/eliottcassidy2000/absolute-shtuka/blob/3ae21655ad12a79287af77a18982f6cda1638f56/sources/project11-raw-ferrers-residue-crt-splitting.md): group local residue data without reordering or changing the original domain. Here the frozen ternary bucket is fixed while the same suffix sends distinct carry residues to the primes.

## Replay

Node.js, exact integer carry arithmetic. Small-prime products in the Pell and Legendre tables stay safely within the exact integer range of Number.

```js
const g=(a,b)=>b?g(b,a%b):a,ok=(x,m,y,n)=>(x-y)%g(m,n)===0;
const N=14755320498,S=131072,E=[4920977179,13043710528,5666050279,12298637428],J=[23573,64920,89109,130456];
const s=(u,v,m)=>[(5*u+12*v)%m,(2*u+5*v)%m];
function make(p,d,a){
 const Q=3**Math.max(2,a+1),H=2*Q/3,X=[],B=new Map();let u=1,v=1;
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

const R=[{"w":"00111000111111100001101101101101101011110001011100111011011111111111111011001111000","F":"13728288102598653089084762463260389296","A":"51079184371333440088275164418915489432","ca":"1831170876118841513377068579","x":"170884336048798"},{"w":"00111010111111000000100011010110111010111101011101011111111111110101101101011010111","F":"13728288102598653089084762463260389296","A":"51079184371333440088275164418915489432","ca":"1831170876118841513377068579","x":"182546676450940"}];
function m(c,p){return Number((c%BigInt(p)+BigInt(p))%BigInt(p));}
function gate(R,p,ys){
  const F=BigInt(R.F),A=BigInt(R.A),ca=BigInt(R.ca),H=3n**54n;
  const add=m(F*(ca*92064214136n-16n*7n*H*14755320499n),p),slope=m(F*16n*14755320499n,p);
  const offsets=ys.map(y=>(add+(m(F*A,p)*y)%p)%p);
  const squares=new Set(Array.from({length:p},(_,i)=>i*i%p));
  return c=>offsets.some(v=>squares.has((v+slope*m(c,p))%p));
}
const l=make(82241,82242,3),h=make(139969,34992,7);
const dy=[ [131071,[70302,92265]],[51199,[16494,10296]] ];
function st(w){
 let c=0n,h=0;for(let i=0;i<w.length;i++){if(i===0){if(w[i]!=="0")throw Error("fresh");c=-14n;continue;}
 c*=2n;if(w[i]==="1"){c-=3n**BigInt(h);h++;}}
 return [c,h];
}

const primes=Array.from({length:497},(_,i)=>i+5).filter(p=>{for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true;});
function val(c){let e=0;for(;c&&!(c&1n);c/=2n)e++;return e}
function dyad(c,ca,h){
 const H=3n**BigInt(h),co=c-7n*H;
 if(co===0n)return true;
 for(let k=7;k<=Math.max(7,Math.floor((val(co)+9)/3));k++){
 const t=3*k-4,n=t+3,md=1n<<BigInt(n);let z=((ca*(1n<<BigInt(t))+co)%md+md)%md;
 if(!z)return true;const v=val(z);
 if(v%2===0&&((z>>BigInt(v))*H)%(1n<<BigInt(Math.min(3,n-v)))===1n)return true;
 }
 return false;
}
function small(p){
 let d=0,u=1,v=1;do{[u,v]=s(u,v,p);d++;}while(u!==1||v!==1);
 let a=0,h=d;while(h%3===0){a++;h/=3;}
 return [p,make(p,d,a)];
}
const smallBank=primes.map(small);
function walk(z,L){
 const [start,h0]=st(z.w.slice(0,L)),x=BigInt(z.x),ca=BigInt(z.ca);
 const G=[gate(z,82241,l.B.get(m(x,81)).map(z=>z[1])),gate(z,139969,h.B.get(m(x,6561)).map(z=>z[1])),...dy.map(([p,ys])=>gate(z,p,ys))], U=smallBank.map(([p,r])=>[p,r.Q,r.B.get(m(x,r.Q))]).map(([p,Q,b])=>[p,Q,b?gate(z,p,b.map(t=>t[1])):()=>false]);
 if(h0<31)throw Error("prefix insufficient");
 let leaves=0,dyads=0,late=0;const live=[],saved=[], hist={};
 function go(c,k,n,s){
 if(k>54||k+n<54)return;
 if(!n){
  leaves++;if(!dyad(c,ca,54))return;dyads++;if(!G.every(g=>g(c)))return;late++;
  const q=U.find(([p,Q,f])=>!f(c));
  if(q){hist[q[0]]=(hist[q[0]]??0)+1;return;}
  live.push(s);return;
 }
 go(2n*c,k,n-1,s+"0");go(2n*c-3n**BigInt(k),k+1,n-1,s+"1");
 }go(start,h0,83-L,"");
 let max=L-1;for(const s of live){let k=L;while(k<83&&s[k-L]===z.w[k])k++;max=Math.max(max,k);}
 return {L,h0,leaves,dyads,late,nlive:live.length,max,witness:live.find(s=>s.slice(0,max-L)===z.w.slice(L,max)),hist};
}
const data=R.map(z=>walk(z,63));
if(JSON.stringify(data.map(z=>[z.leaves,z.dyads,z.late,z.nlive,z.max]))!==JSON.stringify([[38760,2324,727,3,66],[77520,6085,1924,6,64]]))throw Error("bad ledger");
console.log(data);

```
