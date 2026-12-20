# Extremal cap-seven words pin the prime start to six CRT classes

An independent component-by-component replay matches [Gauss's 68-gap ceiling and count](https://github.com/eliottcassidy2000/math/blob/35414d9291b568f4ca8dde12603a9a72eb558a69/research/gauss-gilbreath-full-cap-seven-odd-alphabet-ceiling-68.md) for the full gap alphabet {2,6,10,14}. The new result is a location constraint: all 3,904 admissible words with 68 gaps hit **exactly p−1 residues for every prime p through 23**. Consequently each word forces exactly one starting residue modulo 223092870, and there are only **six** such starting residues in the whole extremal family. This does not claim that any such word is realized as consecutive primes.

| Start residue mod 223092870 | Oriented gap words | Possible spans |
|---:|---:|---|
| 35612363 | 832 | 596,600 |
| 35612371 | 832 | 588,592 |
| 84228701 | 288 | 632 |
| 138863537 | 288 | 632 |
| 187479907 | 832 | 592,600 |
| 187479911 | 832 | 588,596 |

Each short span (588,592,596,600) occurs in 832 words total; span 632 occurs in 576. The rows with two spans come from a start/end rectangle in each of two chambers, exchanged by reversal. For example the starts 187479907 and 187479911 pair with ends 187480499 and 187480507. The other short-span starts pair with ends 35612959 and 35612963. The two isolated long-span placements are exchanged by reversal as well. For the residue claim, if h_p is the unique hole among the offsets modulo p, the start must be −h_p modulo p; this applies to an actual extremal run since its starting prime must exceed 23 (the small-start maximum is three, as checked in the source).

## Independent replay: nested rather than product wheel

Cut the wheel for primes through 17 at the gap between reduced residues 1 and 19, and at every further gap greater than 14. All paths stay in one component. On each component, first omit each possible residue modulo 19, then each possible residue modulo 23; CRT makes the two phases independent on that component. A backward longest-path pass prunes any component whose remaining paths have length below 68. Enumerate the length-68 words, deduplicate oriented words, and test admissibility through 67. No later prime can be filled by 69 marks. This audit branches only on long contributing components, whereas the cited proof scans full phases of a longer base wheel. The compact replay verifies the span counts and that every word forces a unique start phase.

Three analogue checks: [mixed-prime symmetry defects](https://github.com/eliottcassidy2000/math/blob/1e4f40f2d5f9419ed97d1c516d0db0a83c100a38/05-knowledge/results/odd_symmetry_beyond_sylow_and_affine_circulant_rules_20261019.md) explain why the joint CRT phase needs named local holes, not separate totals; [tetrahedral Fano duality](https://github.com/eliottcassidy2000/math/blob/7ffc17fb5e49c18fca14b9c2b58529ca411a9171/05-knowledge/results/tetrahedral_fano_duality_20261021/session23b-duality/PROOF.md) suggests retaining the omitted residue as an incidence mark rather than a mere count; [Legendre recurrence closure](https://github.com/eliottcassidy2000/math/blob/8063b046f28a81ab2bae9f94c3d9d52abca11f96/01-canon/theorems/THM-2021-gmc2-legendre-finite-recurrence-closure.md) illustrates the exact finite blockage role of the cut. These are comparisons, not transfers of the underlying theorems.

```js
function lift(BASE,extra,lower){
const M=BASE.reduce((a,b)=>a*b,1),A=new Uint8Array(M);A.fill(1);for(const p of BASE)for(let i=0;i<M;i+=p)A[i]=0;
let last=0,cut;
for(let x=1;x<M;x++)if(A[x]){if(last&&x-last>14){cut=x;break}last=x}
if(!cut)throw Error("missing cut");
const G=[2,6,10,14], log=[],nr=extra.length;let best=lower-1,wit=null,W=new Map;
function go(v,k){
 if(v.length<=best)return;log[k]=(log[k]||0)+1;
 let d=new Uint16Array(v.length), goTo=new Int32Array(v.length).fill(-1), besthere=0, st=-1, I=new Map(v.map((x,i)=>[x,i]));
 for(let i=v.length-1;i>=0;i--){for(let g of G){const j=I.get(v[i]+g);if(j!==undefined&&1+d[j]>d[i]){d[i]=1+d[j];goTo[i]=j;}}
  if(d[i]>besthere){besthere=d[i];st=i}}
 if(besthere<=best)return;
 if(k===nr){function read(i,demand,w){
  if(!demand){W.set(w.map((x,i)=>i?x-w[i-1]:0).slice(1).join(),w);return;}
  for(let g of G){const j=I.get(v[i]+g);if(j!==undefined&&d[j]>=demand-1)read(j,demand-1,w.concat(v[j]));}}
 for(let i=0;i<v.length;i++)if(d[i]>=lower)read(i,lower,[v[i]]);
 return;}
 const p=extra[k];for(let r=0;r<p;r++)go(v.filter(x=>x%p!==r),k+1);
}
let comp=[];
for(let y=cut;y<M+cut;y++)if(A[y%M]){
 if(comp.length&&y-comp.at(-1)>14){go(comp,0);comp=[];}
 comp.push(y);}
go(comp,0);
return [...W.values()];}
const P=[2,3,5,7,11,13,17,19,23], Q=[29,31,37,41,43,47,53,59,61,67];
const W=lift(P.slice(0,7),P.slice(7),68), H={}, A={};
for (const w of W) if(Q.every(p=>new Set(w.map(x=>x%p)).size<p)) {
 const s=w.at(-1)-w[0];H[s]=(H[s]||0)+1;
 let a=0,M=1;
 for(const p of P){
  const seen=new Set(w.map(x=>(x-w[0])%p));
  const missing=Array.from({length:p},(_,i)=>i).filter(i=>!seen.has(i));
  if(missing.length!==1)throw Error("nonunique phase");
  while((a+missing[0])%p)a+=M;
  M*=p;
 }
 A[a]=(A[a]||0)+1;
}
if(W.length!==4864||JSON.stringify(H)!=='{"588":832,"592":832,"596":832,"600":832,"632":576}'||
 JSON.stringify(A)!=='{"35612363":832,"35612371":832,"84228701":288,"138863537":288,"187479907":832,"187479911":832}')throw Error("census");
```
