# Charging a missing Pascal monomial certifies a 265th Gilbreath gap

With the prime half-gap ancestry frozen through **80,420,113**, every choice of up to **265** positive terminal half-gaps at most **8,192** gives only ones in the original prime-2 left wall, through the extended apex. No parity reads of the appended gaps are needed. This is finite, not a result for arbitrary later consecutive primes. The preceding [independent-phase certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/9a3338b1f498f1899d96dab54e9896ab7df20ea9/abstract-concepts/gilbreath-264-gap-charge-lanes-and-endpoint-only-apex.md) certified 264 at this cap.

## Where the extra charges come from

For a site numbered j≥1 from zero, its predecessor's parity is the baseline plus f(r), where r is the residue of time modulo the next power of two R≥j. Lucas's criterion writes f(r)=XOR_{i<j} b_i [i is a submask of r]. This is a Boolean polynomial in the bits of r with all monomial indices less than j.

Take a top-bit mask c≥j with c<R (if one exists) and divide time lanes into blocks that vary the bits of c and fix the remaining bits. The XOR of f across each block is zero: for every monomial i<j, some bit in c is absent from i, so its values cancel in pairs. Hence the putative independent minimizing flips must contain an even number of complements in each block. If the preferred choices have odd parity, at least one lane flips away from its preference. The exact additional charge for this block relaxation is the smallest absolute difference of its baseline zero and one counts. Ties incur zero. Different blocks or different times may be more constrained than this test, so there is no claim of a sharp underlying cap.

Run the old ordered payment argument with this extra charge. The implementation checks the bonus every eight times and may therefore wait past the first available payment; the bound stays valid. By depth **4,680,672** every appended site is permanently binary. The next payment is not certified before the end of the old edge by this replay. The checked old prefix through the verified binary row and this new binary cone overlap in time. [Shannon's prime-2 transfer](https://github.com/eliottcassidy2000/math/blob/fefdf10d46b53e5f2164c14a1acc39a8fad03303/research/shannon-gilbreath-264-terminal-gaps-original-left-wall.md) therefore extends verbatim: c_(t+1)=|2H^t_0−c_t| preserves c_t=1 whenever H^t_0 is binary, and the short initial collar was checked directly.

At normalized apex depth **4,692,783**, the frozen contribution is zero. The 41 selected gap parities come in three contiguous runs: 1–9, 218–233 and 250–265. Hence the normalized apex can be read instead from the endpoint residues mod 4 at indices 9, 217, 233, 249, 265 and the known anchor at index 0. This is a separate quantity from the original prime-2 wall.

## Archival mechanisms

- [Pell rank and odd multipliers](https://github.com/eliottcassidy2000/math/blob/a1a785d78cd40eb8cf834b3a1a6e4494f1466443/research/erdos935-pell-rank-eliminates-composite-odd-index-part.md): an invariant excludes entire classes surviving one-coordinate tests, as the missing monomial excludes inconsistent sign choices.
- [De Moivre's bounded-core resolvent](https://github.com/eliottcassidy2000/math/blob/d7a9b3f53d112734c2dca2e5dc777a00faea47d0/07-reflections/the-k8-hard-row-is-a-solvable-de-moivre-resolvent.md): use an exact lower-dimensional identity for the hard row instead of a larger search, paralleling the one parity constraint per block.
- [Disjoint Cauchy–Davenport sum blocks](https://github.com/eliottcassidy2000/math/blob/5a347221e32dd397ffcb91439f68a299db9ed1b8/04-computation/lean/TournamentH7/TournamentH7/LRCBurdenGap.lean): partition the contributions into nonoverlapping blocks before summing local lower bounds.

## Replay (JavaScript)

```js
const run=function(K=256,B=8192){
const X=80420113,N=4692519,z=new Uint8Array((X>>1)+1);z[0]=1;
for(let p=3;p*p<=X;p+=2)if(!z[p>>1])for(let q=p*p;q<=X;q+=2*p)z[q>>1]=1;
const E=new Uint8Array(N);let at=N,last=3,max=0;
for(let p=5;p<=X;p+=2)if(!z[p>>1]){const h=(p-last)/2;max=Math.max(max,h);E[--at]=h&1;last=p}
if(at||last!==X||max!==110)throw Error("anchor");
const aps=[];
for(let k=1;k<=K;k++){const d=N+k-1;let b=0,wt=0,first=-1,last=-1;
for(let s=d;;s=(s-1)&d){if(s<N)b^=E[N-1-s];else {wt++;if(last<0)last=s-N+1;first=s-N+1}if(!s)break;}
aps.push([k,d,b,wt,first,last]);}
for(let h=1;h<N;h*=2)for(let i=0;i<N;i+=2*h)for(let j=i+h;j<Math.min(i+2*h,N);j++)E[j]^=E[j-h];
const keep=(1n<<BigInt(K))-1n;let W=0n,t=0;const steps=[];
const adv=()=>{W=(W^(W<<1n)^BigInt(E[t]))&keep;t++;};
while(t<16)adv();
for(let j=0;j<K;j++){
const R=1<<Math.ceil(Math.log2(Math.max(1,j)));const a=new Int32Array(R),b=new Int32Array(R),mask=j>0?1n<<BigInt(j-1):0n;let usable=0,o=t;
let G=R;while(G>1&&R-G<j)G>>=1;
const use=j>0&&G<R&&R-G>=j;
function bonus(){
 if(!use)return 0;
 let extra=0;for(let low=0;low<G;low++){let par=0,md=Infinity;for(let r=low;r<R;r+=G){let e=a[r]-b[r];if(e>0)par^=1;md=Math.min(md,Math.abs(e));}if(par)extra+=md;}
 return extra;
}
while(t<N){
const r=t&(R-1);
if(!j)usable+=E[t];else if(W&mask){if(a[r]<b[r])usable++;a[r]++;}else {if(b[r]<a[r])usable++;b[r]++;}
adv();
if(usable>=B-1||(use&&(t-o>=15000)&&(!(t&7)||t===N)&&usable+bonus()>=B-1))break;
}
if(usable+bonus()<B-1)break;
steps.push([j+1,t,t-o]);
}
return {checked:steps.length,last:steps.at(-1),examples:steps.filter(([k])=>[9,16,32,64,128,192,224,240,248,250,251,252,253,254,255,256,264,265,266,267,268].includes(k)),ap:aps.filter(([k])=>[9,64,128,192,224,240,248,250,251,252,253,254,255,256].includes(k)),active264:Array.from({length:K},(_,j)=>j+1).filter(j=>j<=264&&((N+j-1)&(N+263))===N+j-1),ap217:aps[216],lastApex:aps[263],ap265:aps[264],active256:Array.from({length:K},(_,j)=>j+1).filter(j=>j<=256&&((N+j-1)&(N+255))===N+j-1),allSlots:aps.filter(([k,,,wt])=>k===wt).map(x=>x[0])};
};
const r=run(300);
if(r.checked!==265||r.last[1]!==4680672||r.ap265.join(",")!=="265,4692783,0,41,1,265")throw Error(JSON.stringify(r));
const N=4692519,d=N+264,runs=[];
for(let j=1;j<=265;j++)if(((N+j-1)&d)===N+j-1){if(runs.length&&runs.at(-1)[1]===j-1)runs.at(-1)[1]=j;else runs.push([j,j]);}
if(JSON.stringify(runs)!=="[[1,9],[218,233],[250,265]]")throw Error("mask runs");
```
