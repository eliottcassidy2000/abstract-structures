# When can an odd prime read a new Collatz rung?

Extends the [first-visible-prime result for the final length-67 tape](https://github.com/eliottcassidy2000/math/blob/282c9338301e824d9e54c27fb64a299ef29ca2dc/research/collatz-length67-exact-rungs-and-first-dyadic-visible-prime.md). This measures visibility on the exact dyadic fibers with a fixed odd clock phase, not survival of integrality, ternary, or third-join tests.

## Resolution and saturation

For two exponents on the same parity branch, the [exact rung law](https://github.com/eliottcassidy2000/math/blob/002fabd78610fec5e7a7e48458506d28a7e81891/research/collatz-winning-pair-exact-dyadic-rung-fibers.md) gives v2(B(e)−B(f))=v2(e−f)+5. Thus rung k and *any* later rung have exponent difference of valuation 3k−5. For an exponent clock with 2-part 2^d and the odd phase held fixed:

- all exact rungs k≥ceil((d+5)/3) give the same read on each parity branch;
- seeing rung k against the stabilized tail requires d≥3k−4;
- even then a yes/no flag can stay unchanged when the full square residue changes. If d>3k−2, rung k contains multiple compatible clock residues, which must not be reported as one determined bit.

At p≠2,3 let 2^s be the 2-part of the order of U mod p. At every power p^j, reduction has p-group kernel, so s is unchanged. When s>0, half the actual order gives −1 (the only order-two element in the unramified norm-one group, split or nonsplit). Thus v_e², and every flag that factors through it locally, has d≤max(0,s−1). A necessary condition for visibility at any precision p^j is 2^(3k−3) | p−(6/p). Higher precision can reject more square inputs but cannot increase dyadic resolution. The [49 veto](https://github.com/eliottcassidy2000/math/blob/fa9d1e019fa32a98724235ca877f1223413a9b98/research/collatz-three-tapes-first-lift-smaller-vetoes.md) illustrates the distinction: its extra digit rejects the tape without seeing a new rung.

## Exact least primes on the length-67 tape

A *changing flag* means some member of the exact rung differs from the same parity and odd phase in the tail; a *separating flag* means all members of that rung in the chosen phase disagree with the tail. The odd phase is allowed to vary between comparisons, never within one. The tail uses the completed B=0 fiber, the same finite phase as all sufficiently late rungs. These are comparisons with the tail, not consecutive-rung comparisons.

| Rung | Full square residue | Changing pass/fail flag | Separating flag |
|---:|---:|---:|---:|
| 7 | 524287 | 524287 | 524287 |
| 8 | 14680063 | 14680063 | 14680063 |
| 9 | 738197503 | 1392508927 | 1392508927 |
| 10 | 2147483647 | 2147483647 | 3221225473 |
| 11 | 2147483647 | 2147483647 | 2147483647 |
| 12 | 206158430209 | 206158430209 | 206158430209 |

For k=9 at 738197503 the residue changes but the pass/fail read is identical for every matched phase. At 1392508927, in the even branch and odd clock phase 0, e=694746520 passes on the rung and e=346619288 fails in the tail. For k=10 at 2147483647, the even branch contains both 245955992 (passes like the tail) and 514391448 (fails). Zero is counted as a square. No conclusion about surviving joins follows.

Archive comparisons:
- [Berggren irrational angle walls](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/01-canon/theorems/THM-3536-berggren-angle-languages-signed-c4-and-harmonic-density.md): a periodic address can certify a boundary itinerary, but intervening heights are a separate read; likewise the 2-adic first difference determines a required precision, not a square flag.
- [Lonely Runner signed Dedekind curvature](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/05-knowledge/results/lrc14_curvature_dedekind_claudeopus_0621.out): a newly covered arc and a redundant one must use the same shift M; here the rung/tail pair must use the same odd phase before comparing two flags.
- [Brownian gate Bessel truncation](https://github.com/eliottcassidy2000/math/blob/f5d54e9568204aa2fac704031d16ca93f485d79a/05-knowledge/results/kaczynski_brownian_gate_overlap_bessel_spectrum_20261212.md): truncation there gives a quantitative tail, while clock stabilization here is exact after a finite precision threshold. The two controls should not be interchanged.

## Standalone exact replay

Candidates are enumerated in increasing order via the necessary congruence, with trial division and exact ring arithmetic. For finiteness the loop cap is 400, but every output row terminates as soon as it has all three witnesses. The odd part n of the ambient norm-one order is safe to retain even when the actual odd order divides it strictly.

```js

const mod=(x,n)=>(x%n+n)%n;
function pow(a,e,p){let r=1n;for(;e;e>>=1n,a=a*a%p)if(e&1n)r=r*a%p;return r;}
function mp([a,b],[c,d],p){return [mod(a*c+6n*b*d,p),mod(a*d+b*c,p)];}
function up(e,p){let r=[1n,0n],a=[5n,2n];for(;e;e>>=1n,a=mp(a,a,p))if(e&1n)r=mp(r,a,p);return r;}
function prime(p){if(p%2n===0n)return p===2n;if(p<2n)return false;for(let q=3n;q*q<=p;q+=2n)if(p%q===0n)return false;return true;}
const P=14755320499n,J=3n**20n,K=92064214136n;
function lift(par,target,w){let e=BigInt(par);for(let t=1;t<w;t++){const M=1n<<BigInt(t+6),v=mp([1n,1n],up(e,M),M)[1];if(mod(8n*J*v*v+K-P*target,M))e+=1n<<BigInt(t);}return e;}
const l=67,h=44,w="0011100011111110000110110110110110001111111101111101100111011010111";
let c=-7n,H=1n;for(const a of w){c=2n*c-(a==="1"?H:0n);if(a==="1")H*=3n;}
const ca=27n*((1n<<67n)+H),co=c-7n*H;

function row(k){
const M=1n<<BigInt(3*k-3);let raw=null,flag=null,strong=null;
for(let m=1n;m<=400n;m++)for(const sgn of [-1n,1n]){
 const p=m*M+sgn;if(!prime(p)||pow(6n,(p-1n)/2n,p)!==mod(sgn,p)||P%p===0n)continue;
 let n=m*M;while(!(n&1n))n/=2n;
 let x=up(n,p),ord=0;while(x[0]!==1n||x[1]!==0n){x=mp(x,x,p);ord++;}
 if(ord<3*k-3)continue;
 const d=ord-1,D=1n<<BigInt(d), step=1n<<BigInt(Math.min(d,3*k-2));
 const invp=pow(P,p-2n,p),invh=pow(mod(16n*H,p),p-2n,p);
 const base=(e)=>{const v=mp([1n,1n],up(e,p),p)[1],sq=v*v%p,b=mod((8n*J*sq+K)*invp,p),z=mod((ca*b+16n*co)*invh,p);return [sq,z===0n||pow(z,(p-1n)/2n,p)===1n?1:0];};
 for(const par of [0,1]){
  const tail=lift(par,0n,d), start=lift(par,1n<<BigInt(3*k),Math.min(d,3*k-2));
  const rowT=new Map;for(let z=tail;z<tail+D*n;z+=D)rowT.set(String(z%n),[z,base(z)]);
  for(let r=0n;r<n;r++){const [y,t]=rowT.get(String(r));let sf=true, any=false;
   for(let j=start;j<D;j+=step){let z=j;while(z%n!==r)z+=D;const a=base(z);
    if(a[0]!==t[0]&&!raw)raw=[p,ord,par,r,z,y,a[0],t[0]];
    if(a[1]!==t[1]&&!flag)flag=[p,ord,par,r,z,y,a[1],t[1]];
    if(a[1]===t[1])sf=false;any=true;
   }
   if(sf&&any&&!strong)strong=[p,ord,par,r,y,t[1]];
  }
 }
 if(raw&&flag&&strong)return {k,raw,flag,strong};
}
return {k,raw,flag,strong};}

const actual=[];
for(let k=7;k<=12;k++){
 const x=row(k);
 actual.push([x.raw?.[0],x.flag?.[0],x.strong?.[0]].map(String).join("/"));
}
if(actual.join(",")!=="524287/524287/524287,14680063/14680063/14680063,738197503/1392508927/1392508927,2147483647/2147483647/3221225473,2147483647/2147483647/2147483647,206158430209/206158430209/206158430209")throw Error(actual);
```
