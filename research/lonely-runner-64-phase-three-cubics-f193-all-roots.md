# Three fixed cubic patterns repair every root over three fields

Follow up the [fixed two-pattern obstruction](https://github.com/eliottcassidy2000/math/blob/18deef86b9a8c81c175170257baea5033d45720b/research/lonely-runner-64-phase-no-fixed-two-cubic-bank.md). Let f be any ±1 sign function with f(i+32)=−f(i). For a primitive 64th root z, define C_(a,b)(z)=Σ_(i=0)^31 z^i f(i)f(i+a)f(i+b); C_(0,0) is the singleton. Over **each of F_193, F_257 and F_449, at every primitive root**, the singleton and the three cubics indexed by **(1,2), (1,4), (3,22)** have no common zero. Hence the exact minimum number of fixed cubic translate patterns for these three fields jointly is **three**, by the two-pattern obstruction at F_193.

This is pointwise across roots: a different polynomial can repair each root. Equivalently the four polynomials generate the unit ideal in F_p[X]/(X^32+1), for each of the three named primes and every f. It is not a claim that one polynomial works at all roots, a result for every prime, or a proof of the continuous inequality.

## Exact census and why it covers all masks and roots

1. Translate a shape to put one of its marks at 0. Change any shift by 32 at the cost of a sign. The remaining triples reduce to 155 classes, represented by the least of the three translates in the parent note. The census considers all triples of distinct classes.
2. Fix a primitive root z. A sign word is encoded by its 32 positive-bit flags. The singleton is zero iff the weights on its positive bits sum to half the total in F_p. Meet in the middle on two 16-bit halves to enumerate exactly these words. For cubic tests, multiply signs by XORing a mask with the two twisted shifts (wrapped bits are complemented).
3. A twist of the original sign word multiplies each evaluation by a root unit. Global negation multiplies each evaluation by −1. The 64 twisted translates are all distinct: a proper period dividing 64 divides 32, contradicting antiperiodicity. Thus we keep just the least unsigned mask in each orbit. In the replay, restricting the high 16-bit half below 2^15 first chooses the normalized sign. Taking the minimum over the normalized translates then chooses the orbit representative.
4. For every representative mark each triple of cubics vanishing at this fixed root. At z^h for h odd, reindex the full 64-term sum by i↦hi. Each half is identical, as both the cubic and z are antiperiodic. Therefore the vanishing test ranges over the same masks after multiplying both offsets by h and reducing to translate classes. Odd h modulo 32 suffices because translating one offset by 32 only changes its sign. This step was also checked directly for 12,800 small modular evaluations.

Exact counts, with the fields accumulated in this order:

| p | singleton-zero orbits at one root | triples failing at one root | surviving banks jointly across all roots of fields so far |
| ---: | ---: | ---: | ---: |
| 193 | 347712 | 110773 | 158648 |
| 257 | 261124 | 87655 | 106464 |
| 449 | 149461 | 49668 | 89816 |

The least bank for F_193 alone is (1,2), (1,3), (2,14), and that particular bank does **not** transfer to F_257: mask 1521788074 at root 44 gives the four raw sums −514, 514, 0, −514 (each power reduced to 0,…,256 before forming the sum). That is why the field is part of the marked arithmetic state.

## Archive draws

- [Aliquot compression and independent fibers](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/independent/checkpoint1/check.py): distinct local representatives do not imply distinct states. Here every sign orbit has exactly 64 representatives, so division by 64 is justified.
- [Petersen pentagon XOR code](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/research/petersen-pentagon-xor-noisy-boolean-code.md): a common binary representation can still have different bad-read sets. Here the sign mask is binary but the cubic dot product is over an odd prime field.
- [Mondrian Pell root-29 clock](https://github.com/eliottcassidy2000/math/blob/2cdd5c12c4a3ae197c72744e195b34c15edc4879/research/mondrian-pell-root-29-log-rounding-law.md): a prime-specific mark changes which row or phase is legal. The explicit F_257 failure illustrates why a small fixed bank should be tested after changing characteristic.

## Replay

```js
function field(p) {
 const pow=(a,n)=>{let x=1;while(n){if(n&1)x=x*a%p;a=a*a%p;n>>=1}return x};let z=2;while(pow(z,32)!==p-1)z++;const w=[1];for(let j=1;j<32;j++)w[j]=w[j-1]*z%p;
 const target=w.reduce((a,b)=>a+b,0)*((p+1)/2)%p,A=[];
 for(let k=0;k<2;k++){let T=new Uint16Array(65536);for(let i=1;i<T.length;i++){let b=i&-i;T[i]=(T[i^b]+w[k*16+31-Math.clz32(b)])%p;}A.push(T)}
 const [L,R]=A,g=Array.from({length:p},()=>[]);for(let x=0;x<32768;x++)g[R[x]].push(x);
 const ev=m=>{let y=L[m&65535]+R[m>>>16];return y===target||y===target+p};
 const twist=(m,a)=>(m>>>a)|(~m<<(32-a));
 function rep(a,b){if(a>b)[a,b]=[b,a];return Math.min(a*32+b,(b-a)*32+32-a,(32-b)*32+32-b+a)}
 const set=new Set();for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)set.add(rep(a,b));
 const shapes=[...set].sort((x,y)=>x-y),idx=new Map(shapes.map((s,i)=>[s,i])),n=shapes.length;
 const v=new Uint32Array(n*n*n),pairs=new Uint32Array(n*n);
 const sh=new Int32Array(32),hits=new Int32Array(n);
 let clipped=0,orbits=0,dead=0;
 for(let lo=0;lo<65536;lo++) {
  const bucket=g[(target+p-L[lo])%p];
  for(let h=0;h<bucket.length;h++){
   const m=lo|(bucket[h]<<16);clipped++;
   let cand=true;
   for(let a=1;a<32;a++){let x=twist(m,a);if(x<0)x=~x;if(x<m){cand=false;break}sh[a]=twist(m,a)}
   if(!cand)continue;
   orbits++;let k=0;
   for(let i=0;i<n;i++){const s=shapes[i];if(ev(m^sh[s>>>5]^sh[s&31]))hits[k++]=i}
   for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
    const ij=hits[i]*n+hits[j];pairs[ij]=m+1;
    for(let l=j+1;l<k;l++){const ijl=ij*n+hits[l];if(!v[ijl]){v[ijl]=m+1;dead++}}
   }
  }
 }
 let ps=0;
 for(const t of pairs)if(t)ps++;
 const maps=[];for(let j=1;j<32;j+=2)maps.push(shapes.map(s=>idx.get(rep((j*(s>>>5))&31,(j*(s&31))&31))));
return {v,n,maps,dead,clipped,orbits,shapes};}
function joint(ps){const acc=ps.map(field), {n,maps,shapes}=acc[0], count=ps.map(()=>0), first=ps.map(()=>null);
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 for(let s=0;s<acc.length;s++){
 if(!maps.every(mp=>{let a=mp[i],b=mp[j],c=mp[k];if(a>b)[a,b]=[b,a];if(b>c)[b,c]=[c,b];if(a>b)[a,b]=[b,a];return !acc[s].v[(a*n+b)*n+c]}))break;
 count[s]++;if(!first[s])first[s]=[i,j,k].map(h=>[shapes[h]>>>5,shapes[h]&31]);
 }}
return {ps,count,first,counts:acc.map(({dead,clipped,orbits})=>({dead,clipped,orbits}))};}
const ans=joint([193,257,449]);
if(String(ans.count)!=="158648,106464,89816"||String(ans.first[2])!=="1,2,1,4,3,22")throw Error(JSON.stringify(ans));
console.log(ans);
function audit() {
 const p=193,w=[1];for(let j=1;j<32;j++)w[j]=w[j-1]*11%p;
 let n=0,x=34816659;const F=(m,i)=>((m>>>(i&31)&1)?1:-1)*(i&32?-1:1);
 const V=(m,a,b,h)=>w.reduce((s,u,i)=>s+w[(h*i)&31]*((h*i)&32?-1:1)*F(m,i)*F(m,i+a)*F(m,i+b),0);
 for(let h=1;h<64;h+=2)for(let t=0;t<100;t++){
 x^=x<<13;x^=x>>>17;x^=x<<5;let y=0;
 for(let i=0;i<32;i++)if(F(x,i)>0)y|=1<<((h*i)&31);
 for(let i=0;i<32;i++)if((h*i)&32)y^=1<<((h*i)&31);
 for(const [a,b] of [[0,0],[1,2],[1,3],[2,14]]){
  if((V(x,a,b,h)-V(y,a*h,b*h,1))%p)throw [x,y,h,a,b];
  n++;
 }
 } return n;}
if(audit()!==12800)throw Error("transport");
```
