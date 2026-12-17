# Both earliest 5/13 cylinders exclude two square rivals through cap 81

The two first ordinary fresh-join cylinders for square chords at landings 5 and 13 have `v=693064755647` and `7208444259323 mod 3^28`, where `x=1019+512·3^14·(12+16v)`. These are the [sharp length-71 cylinders](https://github.com/eliottcassidy2000/math/blob/4061f001fdf255b38b2eb9caf02b41e5b582ca74/research/ramanujan-collatz-first-double-square-shared-fresh-joins-at-71.md). They both occur in the [depth-64 corridor](https://github.com/eliottcassidy2000/math/blob/881cf35401ac01c727a56b66ac2c2b1c644f88c5/research/collatz-depth64-all-9365-pin12-words-and-sharp-71-double-square-joins.md).

On **these two original cylinders**, no seed above the original floor has both square chords and two **square** smaller fresh rivals with both reverse lengths at most 81. This does not rule out other ternary cylinders that first acquire ordinary joins after 71. At 82, nine overlapping word pairs remain after the stated screens, not nine actual witnesses.

## Keep searching past the first smaller rival

In reverse, E sends z to 2z and O sends z to (2z−1)/3 when z≡2 mod 3. For a word of length d, the output modulo 2^d is independent of its landing: run the word from zero using 3⁻¹. Thus the three-letter suffix OOO always gives 7 mod 8, an absolute square veto on all the named earliest words. More generally compute the necessary square condition modulo 2^d, including the zero residue. Use the original affine height prune, but do **not** stop on meeting the first smaller ordinary rival: later descendants can pass the square condition. At every smaller hit the least eligible seed and slopes certify that the rival stays smaller; the replay asserts that condition. Any actual positive reverse path remains legal, so the affine enumeration includes all target candidates.

Intersect the 2-adically eligible words on their common ternary cylinder. On that cylinder the two rivals and the two chords are four integer affine forms in one parameter. A necessary condition for a prime-power test is that all four are squares at a *single* parameter residue. The replay uses 81 and the primes 5 through 101. The first dyadic-only overlap is at 73, on the second branch; its landing-13 rival is 8 mod 9 regardless of the free parameter. There are 59 dyadic-only overlaps at 79 but none survive the four-form screens.

| Cap | Dyadic square word pairs, first/second | After four-form modular tests | After difference-of-squares bound |
| ---: | --- | --- | --- |
| 73 | 0 / 1 | 0 / 0 | 0 / 0 |
| 78 | 0 / 18 | 0 / 0 | 0 / 0 |
| 79 | 9 / 50 | 0 / 0 | 0 / 0 |
| 80 | 30 / 101 | 0 / 1 | 0 / 0 |
| 81 | 156 / 327 | 0 / 1 | 0 / 0 |
| 82 | 459 / 768 | 6 / 8 | 3 / 6 |

The sole modular survivor through 81 has lengths (74,80) on `v=167345991444050 mod 205891132094649`. Across the entire cylinder the two rival values satisfy **Y₅−4Y₁₃=5**. If both are squares, write Y₅=a² and Y₁₃=b². The positive factors (a−2b)(a+2b)=5 force (a,b)=(3,1), but both rivals are already larger than 9 at the least lift. More generally if the reduced ratio of slopes is i:j with i=s²,j=t², the fixed difference jY₅−iY₁₃ is (ta−sb)(ta+sb). Its nonzero absolute value must dominate the second factor. This also excludes five pairs at cap 82. No assumption on the abundance of Pell exponents enters the exclusion.

## Archive transfers

- [Repunit prime columns](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/prime_quartet_27_41_marked_1009_repunit_20261208.md): preserve one common exponent class, not a collection of independently passing prime columns. Here this becomes the common parameter for all four forms at each prime.
- [Golay pants](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/golay23_89_torsion_pants_minimal_gluing_erdos_20261212.md): check that a compressed coordinate can actually compose. In contrast to the centroid, the modular reverse suffix provably forgets the input because each added map multiplies input differences by 2 times a unit.
- [Discrete Gram gap](https://github.com/ascendnoosphere/Stuff/blob/80eba2dbf934d773e6c0e06b559bfb1aab9b7b06/Dec11/SecondLevel.tex#L526-L665): a relaxed envelope is not a classification of the integral objects. Here the 80-step survivor is real in the modular envelope; the exact constant product, not another marginal score, rules it out.

## Exact replay (JavaScript/BigInt)

```js


function census(R,r0,keep,rr,MM){
const X0=1019n+512n*3n**14n*BigInt(r0),S0=8192n*3n**14n,L=27584393904123n;
const P=[1n],Q=[1n];for(let i=0;i<R;i++){P.push(3n*P.at(-1));Q.push(2n*Q.at(-1));}
const mod=(a,m)=>(a%m+m)%m;
const out=[];let y0=X0,a0=S0;
for(let j=1;j<=13;j++){
 const odd=y0%2n===1n;
 if(a0%2n)throw Error("forward");
 y0=odd?(3n*y0+1n)/2n:y0/2n;a0=odd?3n*a0/2n:a0/2n;
 if(!keep.includes(j))continue;
 const hits=[], square=[];let n=0;
 function visit(y,a,r,M,d,w,tr){
if(tr&&!tr.hit&&!tr.some(Boolean))return;
 n++;const X=X0+S0*r,S=S0*M,h=X>=L?0n:(L-X+S-1n)/S;
 const Y=y+a*h,xx=X+S*h;
 if(d&&(a<S||Y<xx)){
 if(!(a<=S&&Y<xx))throw Error("height exception");
 hits.push([r,M,d,w,y,a]);if(square2(w))square.push([r,M,d,w,y,a]);
 }
 if(d===R)return;
 const l=R-d;
 if(a*Q[l]>=S*P[l]&&(Y+1n)*Q[l]>=(xx+1n)*P[l])return;
 if(d||odd)visit(2n*y,2n*a,r,M,d+1,w+"0",tr);
 if(!d&&odd)return;
 if(a%3n===0n){if(mod(y,3n)===2n)visit((2n*y-1n)/3n,2n*a/3n,r,M,d+1,w+"1",tr);}
 else {let i=0n;while(mod(y+a*i,3n)!==2n)i++;visit((2n*(y+a*i)-1n)/3n,2n*a,r+M*i,3n*M,d+1,w+"1",tr?.hit?tr:tr?tr[Number(i)]??[]:null);}
 }
 visit(y0+a0*rr,a0*MM,rr,MM,0,"",null);
 out.push({j,n,hits,square,X0,S0,y0,a0});
}
return out; }

function square2(w){
 const N=1n<<BigInt(w.length),i=(2n*N+1n)%3n===0n?(2n*N+1n)/3n:(N+1n)/3n;
 let x=0n;for(const c of w)x=c==="0"?2n*x%N:((2n*x-1n+N)*i)%N;
 if(!x)return true;let k=0,s=w.length;while(!(x&1n)){x>>=1n;k++;s--;}
 return k%2===0 && x%(1n<<BigInt(Math.min(s,3)))===1n;
}
const X0=1019n+512n*3n**14n*12n,S0=8192n*3n**14n;
const primes=[81,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101];
const square=primes.map(p=>new Set(Array.from({length:p},(_,i)=>BigInt(i*i%p))));
function paired(d,u){
 const [p,q]=census(d,12,[5,13],u,3n**28n),out=[],reject=Array(primes.length).fill(0);let both=0;
 for(const x of p.square)for(const y of q.square){const [r,M]=x[1]>=y[1]?x:y;
   if((x[0]-y[0])%(x[1]<y[1]?x[1]:y[1]))continue;
   both++;
   const T=[x,y].map(([s,m,d,w,b,a])=>[b+a*(r-s)/m,a*M/m]);
   const X=X0+S0*r,S=S0*M;
   T.push([(113n*X+85n)/32n,113n*S/32n],[(27875n*X+44143n)/8192n,27875n*S/8192n]);
   let j=0;for(;j<primes.length;j++){const p=BigInt(primes[j]);
    if(!Array.from({length:Number(p)},(_,i)=>BigInt(i)).some(k=>T.every(([b,a])=>square[j].has((b+a*k)%p))))break;}
   if(j<primes.length)reject[j]++;
   else out.push([String(r),String(M),x[2],y[2],x[3],y[3],T.map(a=>a.map(String))]);
 }
 return {both,reject,out};
}
function gcd(a,b){return b?gcd(b,a%b):a}
function squareRoot(x){let a=0n,b=x+1n;while(a+1n<b){const m=(a+b)/2n;if(m*m<=x)a=m;else b=m;}return a;}
function bounded(q){
 const [[b,a],[d,c]]=q[6].map(row=>row.map(BigInt)),g=gcd(a,c);
 const i=a/g,j=c/g,s=squareRoot(i),t=squareRoot(j);
 if(s*s!==i||t*t!==j)return null;
 const N=j*b-i*d,P=N<0n?-N:N;
 if(N===0n)return null;
 if(P<t*(b>0n?squareRoot(b):0n)+s*(d>0n?squareRoot(d):0n))return [String(i),String(j),String(N)];
 return null;
}

const summary=[];
for(const R of [73,78,79,80,81,82]){
  const rows=[693064755647n,7208444259323n].map(u=>{
    const z=paired(R,u);
    return [z.both,z.out.length,z.out.filter(q=>!bounded(q)).length];
  });
  summary.push(rows);
}
if(JSON.stringify(summary)!==JSON.stringify([
 [[0,0,0],[1,0,0]], [[0,0,0],[18,0,0]], [[9,0,0],[50,0,0]],
 [[30,0,0],[101,1,0]], [[156,0,0],[327,1,0]], [[459,6,3],[768,8,6]]
]))throw Error('census');
const q=paired(81,7208444259323n).out[0];
if(q.slice(0,4).join()!=='167345991444050,205891132094649,74,80'||
   bounded(q)?.join()!=='4,1,5')throw Error('factor lock');

```
