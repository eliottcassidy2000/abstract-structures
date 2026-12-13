# Two and three globally coherent sections of the mod-seven Farey carrier

The [sharp single-section budget](https://github.com/eliottcassidy2000/abstract-structures/commit/2f871041e7c8da504b6378e4a07eb208f9b39c3c) and the [harmonic annuli](https://github.com/eliottcassidy2000/abstract-structures/blob/33b4e9043a4b7dad5d0a207b9c1c49932c704e02/marked-tournament-projection/optimal-sections-harmonic-annuli.md) describe one mark per anchor. The next test retains a base edge if **one** section has its two marks adjacent, with no mixing of marks between sections on a comparison. It is a bank of shared assignments, not a single assignment with a changing meaning along a loop.

- Two arbitrary sections retain at most **26 of 28** comparisons. Exactly 42 unordered pairs attain 26; each uses one 16-edge section and one 14-edge section.
- Two 16-edge annuli retain at most **25**: intersections of their comparison masks have sizes 7,9,12 with multiplicities 84,84,42. Optimizing each constituent in isolation is therefore strictly worse than optimizing their union.
- Three 16-edge annuli can retain all 28. Exactly **224** unordered triples do. Thus three is the sharp number of coherent sections needed to cover all comparisons. This does not turn their union into a globally coherent single section.

```js
const V=Array.from({length:7},(_,a)=>[a,1]).concat([[1,0]]);
const nbit=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const S=Array.from({length:3**8},(_,m)=>{
 let z=m;const r=V.map(()=>{const v=z%3+1;z=Math.floor(z/3);return v});
 let k=0,x=0;
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++,k++){
  const d=((r[i]*r[j]*(V[i][0]*V[j][1]-V[i][1]*V[j][0]))%7+7)%7;
  if(d===1||d===6)x|=1<<k;
 }
 return x;
});
const A=S.map((x,i)=>[x,i]).filter(([x])=>nbit(x)===16);
const hist={},type={};let best=0,which=0;
for(let i=0;i<S.length;i++)for(let j=0;j<i;j++){
 const c=nbit(S[i]|S[j]);
 if(c>best){best=c;which=0;}
 if(c===best)which++;
 if(c===26){const d=[nbit(S[i]),nbit(S[j])].sort().join();type[d]=(type[d]||0)+1;}
}
let triples=0;
for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
 const c=nbit(A[i][0]&A[j][0]);hist[c]=(hist[c]||0)+1;
 for(let k=0;k<j;k++)if(nbit(A[i][0]|A[j][0]|A[k][0])===28)triples++;
}
if(best!==26||which!==42||type['14,16']!==42||hist[7]!==84||hist[9]!==84||hist[12]!==42||triples!==224)throw Error('census');
if(nbit(S[432]|S[170])!==26||nbit(S[6220]|S[6124]|S[432])!==28)throw Error('witness');
```
